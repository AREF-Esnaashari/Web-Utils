/**
 * DOM-free finance and business calculators. Every function takes the raw
 * string values of its form fields and returns either labelled result rows or
 * an error message that says what to fix.
 */

export interface CalcRow {
    label: string;
    value: string;
    /** Highlight the headline figure. */
    primary?: boolean;
}

export type CalcResult = { ok: true; rows: CalcRow[]; note?: string } | { ok: false; error: string };

type Fields = Record<string, string>;

class InputError extends Error {}

function fail(message: string): never {
    throw new InputError(message);
}

function run(fn: () => CalcResult): CalcResult {
    try {
        return fn();
    } catch (error) {
        if (error instanceof InputError) return { ok: false, error: error.message };
        throw error;
    }
}

interface NumOptions {
    min?: number;
    max?: number;
    /** Strictly greater than min. */
    exclusiveMin?: boolean;
    optional?: boolean;
    integer?: boolean;
}

/** Parse a field as a number, allowing thousands separators and currency symbols. */
export function parseAmount(raw: string | undefined): number | null {
    const cleaned = (raw ?? "").replace(/[\s,_$€£₹¥]/g, "");
    if (cleaned === "") return null;
    const value = Number(cleaned);
    return Number.isFinite(value) ? value : Number.NaN;
}

function num(fields: Fields, key: string, label: string, opts: NumOptions = {}): number {
    const value = parseAmount(fields[key]);
    if (value === null) {
        if (opts.optional) return 0;
        fail(`Enter a value for ${label}.`);
    }
    if (Number.isNaN(value)) fail(`${label} must be a number.`);
    if (opts.integer && !Number.isInteger(value)) fail(`${label} must be a whole number.`);
    if (opts.min !== undefined) {
        if (opts.exclusiveMin ? value <= opts.min : value < opts.min) {
            fail(`${label} must be ${opts.exclusiveMin ? "greater than" : "at least"} ${opts.min}.`);
        }
    }
    if (opts.max !== undefined && value > opts.max) fail(`${label} must be at most ${opts.max}.`);
    return value;
}

export function money(value: number): string {
    return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(value: number, digits = 2): string {
    return `${value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`;
}

function fixed(value: number, digits = 2): string {
    return value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Standard amortized payment for a loan: rate is per period. */
export function amortizedPayment(principal: number, ratePerPeriod: number, periods: number): number {
    if (ratePerPeriod === 0) return principal / periods;
    const growth = (1 + ratePerPeriod) ** periods;
    return (principal * ratePerPeriod * growth) / (growth - 1);
}

// ---------------------------------------------------------------- Tip

export function calculateTip(fields: Fields): CalcResult {
    return run(() => {
        const bill = num(fields, "bill", "Bill amount", { min: 0 });
        const tipPct = num(fields, "tip", "Tip percentage", { min: 0, max: 100 });
        const people = num(fields, "people", "Number of people", { min: 1, integer: true });
        const tip = (bill * tipPct) / 100;
        const total = bill + tip;
        return {
            ok: true,
            rows: [
                { label: "Tip", value: money(tip) },
                { label: "Total", value: money(total), primary: true },
                { label: "Tip per person", value: money(tip / people) },
                { label: "Total per person", value: money(total / people), primary: people > 1 },
            ],
        };
    });
}

// ---------------------------------------------------------------- Simple interest

export function calculateSimpleInterest(fields: Fields): CalcResult {
    return run(() => {
        const principal = num(fields, "principal", "Principal", { min: 0 });
        const rate = num(fields, "rate", "Annual interest rate", { min: 0 });
        const years = num(fields, "years", "Time in years", { min: 0 });
        const interest = (principal * rate * years) / 100;
        return {
            ok: true,
            rows: [
                { label: "Interest", value: money(interest), primary: true },
                { label: "Total amount", value: money(principal + interest) },
                { label: "Interest per year", value: money((principal * rate) / 100) },
            ],
            note: "Simple interest = Principal × Rate × Time ÷ 100.",
        };
    });
}

// ---------------------------------------------------------------- Savings goal

export function calculateSavingsGoal(fields: Fields): CalcResult {
    return run(() => {
        const goal = num(fields, "goal", "Savings goal", { min: 0, exclusiveMin: true });
        const current = num(fields, "current", "Current savings", { min: 0, optional: true });
        const annualRate = num(fields, "rate", "Annual return", { min: 0, optional: true });
        const months = num(fields, "months", "Months to goal", { min: 1, integer: true });
        const r = annualRate / 100 / 12;
        const growth = (1 + r) ** months;
        const currentFuture = current * growth;
        if (currentFuture >= goal) {
            return {
                ok: true,
                rows: [
                    { label: "Monthly deposit needed", value: money(0), primary: true },
                    { label: "Current savings at goal date", value: money(currentFuture) },
                ],
                note: "Your current savings already reach the goal by the target date.",
            };
        }
        const monthly = r === 0 ? (goal - currentFuture) / months : ((goal - currentFuture) * r) / (growth - 1);
        const deposited = monthly * months;
        return {
            ok: true,
            rows: [
                { label: "Monthly deposit needed", value: money(monthly), primary: true },
                { label: "Total deposits", value: money(deposited) },
                { label: "Interest earned", value: money(goal - current - deposited) },
                { label: "Goal", value: money(goal) },
            ],
            note: "Deposits are assumed at the end of each month with monthly compounding.",
        };
    });
}

// ---------------------------------------------------------------- Salary converter

export const SALARY_PERIODS = ["hourly", "daily", "weekly", "biweekly", "monthly", "annual"] as const;
export type SalaryPeriod = (typeof SALARY_PERIODS)[number];

export function calculateSalary(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Pay amount", { min: 0 });
        const period = (fields.period ?? "annual") as SalaryPeriod;
        if (!SALARY_PERIODS.includes(period)) fail("Choose a pay period.");
        const hoursPerWeek = num(fields, "hours", "Hours per week", { min: 0, exclusiveMin: true, max: 168 });
        const daysPerWeek = num(fields, "days", "Days per week", { min: 0, exclusiveMin: true, max: 7 });
        const weeksPerYear = num(fields, "weeks", "Weeks per year", { min: 0, exclusiveMin: true, max: 52.18 });
        const perYear: Record<SalaryPeriod, number> = {
            hourly: hoursPerWeek * weeksPerYear,
            daily: daysPerWeek * weeksPerYear,
            weekly: weeksPerYear,
            biweekly: weeksPerYear / 2,
            monthly: 12,
            annual: 1,
        };
        const annual = amount * perYear[period];
        const labels: Record<SalaryPeriod, string> = {
            hourly: "Hourly",
            daily: "Daily",
            weekly: "Weekly",
            biweekly: "Bi-weekly",
            monthly: "Monthly",
            annual: "Annual",
        };
        return {
            ok: true,
            rows: SALARY_PERIODS.map((p) => ({
                label: labels[p],
                value: money(annual / perYear[p]),
                primary: p === "annual",
            })),
        };
    });
}

// ---------------------------------------------------------------- Rule of 72

export function calculateRuleOf72(fields: Fields): CalcResult {
    return run(() => {
        const rate = num(fields, "rate", "Annual return", { min: 0, exclusiveMin: true, max: 1000 });
        const rule72 = 72 / rate;
        const exact = Math.log(2) / Math.log(1 + rate / 100);
        return {
            ok: true,
            rows: [
                { label: "Years to double (Rule of 72)", value: fixed(rule72), primary: true },
                { label: "Years to double (exact)", value: fixed(exact) },
                { label: "Rule of 69.3 estimate", value: fixed(69.3 / rate) },
                { label: "Years to triple (Rule of 114)", value: fixed(114 / rate) },
            ],
            note: "The Rule of 72 is most accurate for rates between about 6% and 10%.",
        };
    });
}

// ---------------------------------------------------------------- ROI

export function calculateRoi(fields: Fields): CalcResult {
    return run(() => {
        const invested = num(fields, "invested", "Amount invested", { min: 0, exclusiveMin: true });
        const returned = num(fields, "returned", "Amount returned", { min: 0 });
        const years = num(fields, "years", "Investment length (years)", { min: 0, optional: true });
        const gain = returned - invested;
        const roi = (gain / invested) * 100;
        const rows: CalcRow[] = [
            { label: "Net gain", value: money(gain) },
            { label: "ROI", value: pct(roi), primary: true },
        ];
        if (years > 0) {
            rows.push({ label: "Annualized ROI", value: pct(((returned / invested) ** (1 / years) - 1) * 100) });
        }
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- ROAS

export function calculateRoas(fields: Fields): CalcResult {
    return run(() => {
        const spend = num(fields, "spend", "Ad spend", { min: 0, exclusiveMin: true });
        const revenue = num(fields, "revenue", "Revenue from ads", { min: 0 });
        const margin = num(fields, "margin", "Profit margin", { min: 0, max: 100, optional: true });
        const roas = revenue / spend;
        const rows: CalcRow[] = [
            { label: "ROAS", value: `${fixed(roas)}x`, primary: true },
            { label: "ROAS (%)", value: pct(roas * 100) },
            { label: "Revenue per 1 spent", value: money(roas) },
        ];
        if (margin > 0) {
            const breakEven = 100 / margin;
            const profit = (revenue * margin) / 100 - spend;
            rows.push({ label: "Break-even ROAS", value: `${fixed(breakEven)}x` });
            rows.push({ label: "Profit after ad spend", value: money(profit) });
        }
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- Profit margin

export function calculateProfitMargin(fields: Fields): CalcResult {
    return run(() => {
        const cost = num(fields, "cost", "Cost", { min: 0 });
        const revenue = num(fields, "revenue", "Revenue", { min: 0, exclusiveMin: true });
        const profit = revenue - cost;
        return {
            ok: true,
            rows: [
                { label: "Profit", value: money(profit) },
                { label: "Profit margin", value: pct((profit / revenue) * 100), primary: true },
                { label: "Markup", value: cost > 0 ? pct((profit / cost) * 100) : "N/A" },
            ],
        };
    });
}

// ---------------------------------------------------------------- Payback period

export function calculatePaybackPeriod(fields: Fields): CalcResult {
    return run(() => {
        const investment = num(fields, "investment", "Initial investment", { min: 0, exclusiveMin: true });
        const inflow = num(fields, "inflow", "Annual cash inflow", { min: 0, exclusiveMin: true });
        const rate = num(fields, "rate", "Discount rate", { min: 0, optional: true });
        const simple = investment / inflow;
        const rows: CalcRow[] = [{ label: "Payback period (years)", value: fixed(simple), primary: true }];
        if (rate > 0) {
            const r = rate / 100;
            // Discounted payback: solve inflow * (1 - (1+r)^-n) / r = investment.
            const x = 1 - (investment * r) / inflow;
            rows.push({
                label: "Discounted payback (years)",
                value: x > 0 ? fixed(-Math.log(x) / Math.log(1 + r)) : "Never",
            });
        }
        const years = Math.floor(simple);
        const months = Math.round((simple - years) * 12);
        rows.push({ label: "As years and months", value: `${years} years, ${months} months` });
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- NPV / IRR

export function parseCashFlows(raw: string): number[] {
    const parts = raw.split(/[\n,;]+/).map((part) => part.trim()).filter(Boolean);
    return parts.map((part) => {
        const value = parseAmount(part);
        if (value === null || Number.isNaN(value)) fail(`"${part}" is not a number. List cash flows separated by commas or new lines.`);
        return value;
    });
}

export function npv(rate: number, flows: number[]): number {
    return flows.reduce((sum, flow, t) => sum + flow / (1 + rate) ** t, 0);
}

/** Internal rate of return by bisection; null when the flows have no sign change. */
export function irr(flows: number[]): number | null {
    if (!flows.some((f) => f < 0) || !flows.some((f) => f > 0)) return null;
    let lo = -0.9999;
    let hi = 10;
    let fLo = npv(lo, flows);
    if (fLo * npv(hi, flows) > 0) return null;
    for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2;
        const fMid = npv(mid, flows);
        if (Math.abs(fMid) < 1e-9) return mid;
        if (fLo * fMid < 0) {
            hi = mid;
        } else {
            lo = mid;
            fLo = fMid;
        }
    }
    return (lo + hi) / 2;
}

export function calculateNpvIrr(fields: Fields): CalcResult {
    return run(() => {
        const rate = num(fields, "rate", "Discount rate", { min: -99 });
        const flows = parseCashFlows(fields.flows ?? "");
        if (flows.length < 2) fail("Enter at least two cash flows: the initial investment (negative) and one later flow.");
        const value = npv(rate / 100, flows);
        const internal = irr(flows);
        return {
            ok: true,
            rows: [
                { label: "NPV", value: money(value), primary: true },
                { label: "IRR", value: internal === null ? "Not defined" : pct(internal * 100), primary: true },
                { label: "Undiscounted net cash flow", value: money(flows.reduce((a, b) => a + b, 0)) },
                { label: "Periods", value: String(flows.length - 1) },
            ],
            note:
                internal === null
                    ? "IRR needs at least one negative and one positive cash flow."
                    : value >= 0
                      ? "NPV is positive at this discount rate."
                      : "NPV is negative at this discount rate.",
        };
    });
}

// ---------------------------------------------------------------- Net worth

/** Parse "Label: 1,000" or "1000" lines and sum the amounts. */
export function sumLines(raw: string, label: string): number {
    let total = 0;
    for (const line of raw.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const amountPart = trimmed.includes(":") ? trimmed.slice(trimmed.lastIndexOf(":") + 1) : trimmed;
        const value = parseAmount(amountPart);
        if (value === null || Number.isNaN(value)) fail(`${label}: "${trimmed}" has no amount. Use "Name: amount".`);
        if (value < 0) fail(`${label}: "${trimmed}" is negative. Enter amounts as positive numbers.`);
        total += value;
    }
    return total;
}

export function calculateNetWorth(fields: Fields): CalcResult {
    return run(() => {
        const assets = sumLines(fields.assets ?? "", "Assets");
        const liabilities = sumLines(fields.liabilities ?? "", "Liabilities");
        if (assets === 0 && liabilities === 0) fail("List at least one asset or liability.");
        return {
            ok: true,
            rows: [
                { label: "Total assets", value: money(assets) },
                { label: "Total liabilities", value: money(liabilities) },
                { label: "Net worth", value: money(assets - liabilities), primary: true },
                { label: "Debt-to-asset ratio", value: assets > 0 ? pct((liabilities / assets) * 100) : "N/A" },
            ],
        };
    });
}

// ---------------------------------------------------------------- Mortgage

export function calculateMortgage(fields: Fields): CalcResult {
    return run(() => {
        const price = num(fields, "price", "Home price", { min: 0, exclusiveMin: true });
        const down = num(fields, "down", "Down payment", { min: 0, optional: true });
        const rate = num(fields, "rate", "Interest rate", { min: 0, max: 100 });
        const years = num(fields, "years", "Loan term (years)", { min: 1, max: 50, integer: true });
        const tax = num(fields, "tax", "Annual property tax", { min: 0, optional: true });
        const insurance = num(fields, "insurance", "Annual home insurance", { min: 0, optional: true });
        if (down >= price) fail("Down payment must be less than the home price.");
        const loan = price - down;
        const n = years * 12;
        const payment = amortizedPayment(loan, rate / 100 / 12, n);
        const escrow = (tax + insurance) / 12;
        const totalInterest = payment * n - loan;
        return {
            ok: true,
            rows: [
                { label: "Loan amount", value: money(loan) },
                { label: "Monthly principal & interest", value: money(payment) },
                { label: "Monthly payment (with tax & insurance)", value: money(payment + escrow), primary: true },
                { label: "Total interest", value: money(totalInterest) },
                { label: "Total of loan payments", value: money(payment * n) },
                { label: "Down payment", value: pct((down / price) * 100) },
            ],
        };
    });
}

// ---------------------------------------------------------------- EMI

export function calculateEmi(fields: Fields): CalcResult {
    return run(() => {
        const principal = num(fields, "principal", "Loan amount", { min: 0, exclusiveMin: true });
        const rate = num(fields, "rate", "Annual interest rate", { min: 0, max: 100 });
        const months = num(fields, "months", "Tenure (months)", { min: 1, max: 600, integer: true });
        const emi = amortizedPayment(principal, rate / 100 / 12, months);
        const total = emi * months;
        return {
            ok: true,
            rows: [
                { label: "Monthly EMI", value: money(emi), primary: true },
                { label: "Total interest", value: money(total - principal) },
                { label: "Total payment", value: money(total) },
            ],
            note: "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), with r the monthly rate.",
        };
    });
}

// ---------------------------------------------------------------- SIP

export function calculateSip(fields: Fields): CalcResult {
    return run(() => {
        const monthly = num(fields, "monthly", "Monthly investment", { min: 0, exclusiveMin: true });
        const rate = num(fields, "rate", "Expected annual return", { min: 0, max: 100 });
        const years = num(fields, "years", "Time period (years)", { min: 0, exclusiveMin: true, max: 100 });
        const n = Math.round(years * 12);
        if (n < 1) fail("Time period must be at least one month.");
        const i = rate / 100 / 12;
        const future = i === 0 ? monthly * n : monthly * (((1 + i) ** n - 1) / i) * (1 + i);
        const invested = monthly * n;
        return {
            ok: true,
            rows: [
                { label: "Amount invested", value: money(invested) },
                { label: "Estimated returns", value: money(future - invested) },
                { label: "Future value", value: money(future), primary: true },
            ],
            note: "Assumes an investment at the start of each month with monthly compounding.",
        };
    });
}

// ---------------------------------------------------------------- VAT / sales tax

export function calculateVat(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Amount", { min: 0 });
        const rate = num(fields, "rate", "Tax rate", { min: 0, max: 100 });
        const mode = fields.mode === "remove" ? "remove" : "add";
        const net = mode === "add" ? amount : amount / (1 + rate / 100);
        const tax = (net * rate) / 100;
        return {
            ok: true,
            rows: [
                { label: "Net amount (excl. tax)", value: money(net), primary: mode === "remove" },
                { label: "Tax", value: money(tax) },
                { label: "Gross amount (incl. tax)", value: money(net + tax), primary: mode === "add" },
            ],
        };
    });
}

// ---------------------------------------------------------------- SaaS metrics

export function calculateSaasMetrics(fields: Fields): CalcResult {
    return run(() => {
        const mrr = num(fields, "mrr", "MRR", { min: 0 });
        const customers = num(fields, "customers", "Customers at start of month", { min: 1 });
        const churned = num(fields, "churned", "Customers lost this month", { min: 0, optional: true });
        const cac = num(fields, "cac", "Customer acquisition cost", { min: 0, optional: true });
        const margin = num(fields, "margin", "Gross margin", { min: 0, max: 100 });
        if (churned > customers) fail("Customers lost cannot exceed customers at the start of the month.");
        const arpu = mrr / customers;
        const churn = churned / customers;
        const marginProfit = (arpu * margin) / 100;
        const ltv = churn > 0 ? marginProfit / churn : null;
        const rows: CalcRow[] = [
            { label: "ARR", value: money(mrr * 12), primary: true },
            { label: "ARPU (monthly)", value: money(arpu) },
            { label: "Monthly churn rate", value: pct(churn * 100) },
            { label: "Average customer lifetime", value: churn > 0 ? `${fixed(1 / churn, 1)} months` : "No churn" },
            { label: "LTV", value: ltv === null ? "No churn" : money(ltv), primary: true },
        ];
        if (cac > 0) {
            rows.push({ label: "LTV : CAC", value: ltv === null ? "N/A" : `${fixed(ltv / cac)} : 1` });
            rows.push({
                label: "CAC payback",
                value: marginProfit > 0 ? `${fixed(cac / marginProfit, 1)} months` : "Never",
            });
        }
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- Revenue

export function calculateRevenue(fields: Fields): CalcResult {
    return run(() => {
        const price = num(fields, "price", "Price per unit", { min: 0 });
        const units = num(fields, "units", "Units sold", { min: 0 });
        const discount = num(fields, "discount", "Average discount", { min: 0, max: 100, optional: true });
        const cost = num(fields, "cost", "Cost per unit", { min: 0, optional: true });
        const gross = price * units;
        const discountAmount = (gross * discount) / 100;
        const net = gross - discountAmount;
        const profit = net - cost * units;
        return {
            ok: true,
            rows: [
                { label: "Gross revenue", value: money(gross) },
                { label: "Discounts", value: money(discountAmount) },
                { label: "Net revenue", value: money(net), primary: true },
                { label: "Gross profit", value: money(profit) },
                { label: "Gross margin", value: net > 0 ? pct((profit / net) * 100) : "N/A" },
            ],
        };
    });
}

// ---------------------------------------------------------------- Discount

export function calculateDiscount(fields: Fields): CalcResult {
    return run(() => {
        const price = num(fields, "price", "Original price", { min: 0 });
        const discount = num(fields, "discount", "Discount", { min: 0, max: 100 });
        const tax = num(fields, "tax", "Sales tax", { min: 0, optional: true });
        const saved = (price * discount) / 100;
        const sale = price - saved;
        const taxAmount = (sale * tax) / 100;
        return {
            ok: true,
            rows: [
                { label: "You save", value: money(saved) },
                { label: "Sale price", value: money(sale), primary: tax === 0 },
                { label: "Tax", value: money(taxAmount) },
                { label: "Final price", value: money(sale + taxAmount), primary: tax > 0 },
            ],
        };
    });
}

// ---------------------------------------------------------------- CAGR

export function calculateCagr(fields: Fields): CalcResult {
    return run(() => {
        const start = num(fields, "start", "Beginning value", { min: 0, exclusiveMin: true });
        const end = num(fields, "end", "Ending value", { min: 0 });
        const years = num(fields, "years", "Number of years", { min: 0, exclusiveMin: true });
        const cagr = ((end / start) ** (1 / years) - 1) * 100;
        return {
            ok: true,
            rows: [
                { label: "CAGR", value: pct(cagr), primary: true },
                { label: "Total growth", value: pct(((end - start) / start) * 100) },
                { label: "Growth multiple", value: `${fixed(end / start)}x` },
            ],
        };
    });
}

// ---------------------------------------------------------------- Marketing ratios

export function calculateCtr(fields: Fields): CalcResult {
    return run(() => {
        const clicks = num(fields, "clicks", "Clicks", { min: 0 });
        const impressions = num(fields, "impressions", "Impressions", { min: 0, exclusiveMin: true });
        if (clicks > impressions) fail("Clicks cannot be more than impressions.");
        return {
            ok: true,
            rows: [
                { label: "Click-through rate", value: pct((clicks / impressions) * 100), primary: true },
                { label: "Impressions per click", value: clicks > 0 ? fixed(impressions / clicks) : "n/a" },
            ],
        };
    });
}

export function calculateCpm(fields: Fields): CalcResult {
    return run(() => {
        const cost = num(fields, "cost", "Campaign cost", { min: 0 });
        const impressions = num(fields, "impressions", "Impressions", { min: 0, exclusiveMin: true });
        return {
            ok: true,
            rows: [
                { label: "CPM (cost per 1,000 impressions)", value: money((cost / impressions) * 1000), primary: true },
                { label: "Cost per impression", value: fixed(cost / impressions, 4) },
            ],
        };
    });
}

export function calculateCpc(fields: Fields): CalcResult {
    return run(() => {
        const cost = num(fields, "cost", "Campaign cost", { min: 0 });
        const clicks = num(fields, "clicks", "Clicks", { min: 0, exclusiveMin: true });
        return { ok: true, rows: [{ label: "Cost per click", value: money(cost / clicks), primary: true }] };
    });
}

export function calculateConversionRate(fields: Fields): CalcResult {
    return run(() => {
        const visitors = num(fields, "visitors", "Visitors", { min: 0, exclusiveMin: true });
        const conversions = num(fields, "conversions", "Conversions", { min: 0 });
        if (conversions > visitors) fail("Conversions cannot be more than visitors.");
        const revenue = num(fields, "revenue", "Revenue", { min: 0, optional: true });
        const rows: CalcRow[] = [{ label: "Conversion rate", value: pct((conversions / visitors) * 100), primary: true }];
        if (revenue > 0) {
            rows.push({ label: "Revenue per visitor", value: money(revenue / visitors) });
            if (conversions > 0) rows.push({ label: "Revenue per conversion", value: money(revenue / conversions) });
        }
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- Compound interest

export function calculateCompoundInterest(fields: Fields): CalcResult {
    return run(() => {
        const principal = num(fields, "principal", "Initial deposit", { min: 0 });
        const rate = num(fields, "rate", "Annual interest rate", { min: 0 });
        const years = num(fields, "years", "Years", { min: 0, exclusiveMin: true, max: 200 });
        const n = num(fields, "frequency", "Compounding frequency", { min: 1, integer: true });
        const monthly = num(fields, "monthly", "Monthly contribution", { min: 0, optional: true });
        const r = rate / 100 / n;
        const periods = Math.round(years * n);
        let balance = principal;
        const perPeriodDeposit = (monthly * 12) / n;
        for (let i = 0; i < periods; i++) balance = balance * (1 + r) + perPeriodDeposit;
        const deposited = principal + perPeriodDeposit * periods;
        return {
            ok: true,
            rows: [
                { label: "Future value", value: money(balance), primary: true },
                { label: "Total deposited", value: money(deposited) },
                { label: "Interest earned", value: money(balance - deposited) },
            ],
        };
    });
}

// ---------------------------------------------------------------- Commission

export function calculateCommission(fields: Fields): CalcResult {
    return run(() => {
        const sales = num(fields, "sales", "Sales amount", { min: 0 });
        const rate = num(fields, "rate", "Commission rate", { min: 0, max: 100 });
        const base = num(fields, "base", "Base pay", { min: 0, optional: true });
        const commission = (sales * rate) / 100;
        return {
            ok: true,
            rows: [
                { label: "Commission", value: money(commission), primary: base === 0 },
                { label: "Total pay", value: money(base + commission), primary: base > 0 },
            ],
        };
    });
}

// ---------------------------------------------------------------- Break-even

export function calculateBreakEven(fields: Fields): CalcResult {
    return run(() => {
        const fixedCosts = num(fields, "fixed", "Fixed costs", { min: 0 });
        const price = num(fields, "price", "Price per unit", { min: 0, exclusiveMin: true });
        const variable = num(fields, "variable", "Variable cost per unit", { min: 0 });
        const margin = price - variable;
        if (margin <= 0) fail("Price per unit must be higher than the variable cost per unit.");
        const units = Math.ceil(fixedCosts / margin);
        return {
            ok: true,
            rows: [
                { label: "Break-even units", value: units.toLocaleString("en-US"), primary: true },
                { label: "Break-even revenue", value: money(units * price) },
                { label: "Contribution margin per unit", value: money(margin) },
                { label: "Contribution margin ratio", value: pct((margin / price) * 100) },
            ],
        };
    });
}

// ---------------------------------------------------------------- Loan

export function calculateLoan(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Loan amount", { min: 0, exclusiveMin: true });
        const rate = num(fields, "rate", "Annual interest rate", { min: 0 });
        const years = num(fields, "years", "Loan term", { min: 0, exclusiveMin: true, max: 100 });
        const months = Math.round(years * 12);
        if (months < 1) fail("Loan term must be at least one month.");
        const payment = amortizedPayment(amount, rate / 100 / 12, months);
        const total = payment * months;
        return {
            ok: true,
            rows: [
                { label: "Monthly payment", value: money(payment), primary: true },
                { label: "Total paid", value: money(total) },
                { label: "Total interest", value: money(total - amount) },
                { label: "Number of payments", value: String(months) },
            ],
        };
    });
}

// ---------------------------------------------------------------- Inflation

export function calculateInflation(fields: Fields): CalcResult {
    return run(() => {
        const amount = num(fields, "amount", "Amount", { min: 0 });
        const rate = num(fields, "rate", "Annual inflation rate", { min: -99 });
        const years = num(fields, "years", "Years", { min: 0, max: 500 });
        const factor = (1 + rate / 100) ** years;
        return {
            ok: true,
            rows: [
                { label: "Future cost of the same goods", value: money(amount * factor), primary: true },
                { label: "Future purchasing power of this amount", value: money(amount / factor) },
                { label: "Cumulative inflation", value: pct((factor - 1) * 100) },
            ],
        };
    });
}

// ---------------------------------------------------------------- Meeting cost

export function calculateMeetingCost(fields: Fields): CalcResult {
    return run(() => {
        const attendees = num(fields, "attendees", "Attendees", { min: 1, integer: true });
        const hourly = num(fields, "hourly", "Average hourly cost", { min: 0 });
        const minutes = num(fields, "minutes", "Duration in minutes", { min: 0, exclusiveMin: true });
        const perWeek = num(fields, "perWeek", "Meetings per week", { min: 0, optional: true });
        const cost = attendees * hourly * (minutes / 60);
        const rows: CalcRow[] = [
            { label: "Cost of this meeting", value: money(cost), primary: true },
            { label: "Cost per minute", value: money(cost / minutes) },
            { label: "Person-hours", value: fixed((attendees * minutes) / 60) },
        ];
        if (perWeek > 0) rows.push({ label: "Yearly cost (52 weeks)", value: money(cost * perWeek * 52) });
        return { ok: true, rows };
    });
}

// ---------------------------------------------------------------- Freelance rate

export function calculateFreelanceRate(fields: Fields): CalcResult {
    return run(() => {
        const income = num(fields, "income", "Target take-home income", { min: 0 });
        const expenses = num(fields, "expenses", "Yearly business expenses", { min: 0, optional: true });
        const tax = num(fields, "tax", "Tax rate", { min: 0, max: 99 });
        const hours = num(fields, "hours", "Billable hours per week", { min: 0, exclusiveMin: true, max: 168 });
        const weeks = num(fields, "weeks", "Working weeks per year", { min: 0, exclusiveMin: true, max: 52 });
        const gross = income / (1 - tax / 100) + expenses;
        const billable = hours * weeks;
        const hourly = gross / billable;
        return {
            ok: true,
            rows: [
                { label: "Hourly rate", value: money(hourly), primary: true },
                { label: "Day rate (8 hours)", value: money(hourly * 8) },
                { label: "Yearly revenue needed", value: money(gross) },
                { label: "Billable hours per year", value: billable.toLocaleString("en-US") },
            ],
        };
    });
}

// ---------------------------------------------------------------- EOQ

export function calculateEoq(fields: Fields): CalcResult {
    return run(() => {
        const demand = num(fields, "demand", "Annual demand", { min: 0, exclusiveMin: true });
        const orderCost = num(fields, "orderCost", "Cost per order", { min: 0, exclusiveMin: true });
        const holding = num(fields, "holding", "Holding cost per unit per year", { min: 0, exclusiveMin: true });
        const eoq = Math.sqrt((2 * demand * orderCost) / holding);
        const orders = demand / eoq;
        return {
            ok: true,
            rows: [
                { label: "Economic order quantity", value: `${fixed(eoq)} units`, primary: true },
                { label: "Orders per year", value: fixed(orders) },
                { label: "Days between orders", value: fixed(365 / orders, 1) },
                { label: "Total yearly ordering + holding cost", value: money(orders * orderCost + (eoq / 2) * holding) },
            ],
        };
    });
}

// ---------------------------------------------------------------- Depreciation

export function calculateDepreciation(fields: Fields): CalcResult {
    return run(() => {
        const cost = num(fields, "cost", "Asset cost", { min: 0, exclusiveMin: true });
        const salvage = num(fields, "salvage", "Salvage value", { min: 0, optional: true });
        const life = num(fields, "life", "Useful life in years", { min: 1, max: 100, integer: true });
        if (salvage > cost) fail("Salvage value cannot be more than the asset cost.");
        const method = fields.method === "declining" ? "declining" : "straight";
        const rows: CalcRow[] = [];
        let book = cost;
        for (let year = 1; year <= life; year++) {
            let dep =
                method === "straight" ? (cost - salvage) / life : year === life ? book - salvage : Math.min(book * (2 / life), book - salvage);
            dep = Math.max(dep, 0);
            book -= dep;
            rows.push({ label: `Year ${year}`, value: `${money(dep)} (book value ${money(book)})` });
        }
        const first = method === "straight" ? (cost - salvage) / life : Math.min(cost * (2 / life), cost - salvage);
        return {
            ok: true,
            rows: [{ label: "First-year depreciation", value: money(first), primary: true }, ...rows],
            note: method === "declining" ? "Double-declining balance; the final year writes the book value down to salvage." : undefined,
        };
    });
}
