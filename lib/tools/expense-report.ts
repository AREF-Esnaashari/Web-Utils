function formatMoney(amount: number): string {
    return amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calculateExpenseReport(fields: Record<string, string>): { interest: string; total: string; breakdown: string } {
    const value = parseFloat(fields.a);
    const rate = parseFloat(fields.b);
    const years = parseFloat(fields.c);

    const invalidInput = !Number.isFinite(value) || !Number.isFinite(rate) || !Number.isFinite(years);
    if (invalidInput) {
        return {
            interest: "0.00",
            total: "0.00",
            breakdown: "Invalid input: please enter valid numbers for Value, Rate, and Years.",
        };
    }

    const interest = value * rate * years / 100;
    const total = value + interest;

    return {
        interest: interest.toFixed(2),
        total: total.toFixed(2),
        breakdown: `Value: $${formatMoney(value)}\nRate: ${rate}%\nYears: ${years}\nInterest: $${formatMoney(interest)}\nTotal: $${formatMoney(total)}`,
    };
}

export { calculateExpenseReport };