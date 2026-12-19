export interface SplitBillResult { subtotalCents: number; tipCents: number; totalCents: number; lowerShareCents: number; higherShareCount: number; people: number; }
export function splitBill(amount: string, tipPercent: string, people: number): SplitBillResult {
    if (!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(amount)) throw new Error("Enter a bill from 0 to 9999999.99 with at most two decimal places.");
    if (!/^(?:0|[1-9]\d{0,2}|1000)(?:\.\d{1,2})?$/.test(tipPercent) || Number(tipPercent) > 1000) throw new Error("Enter a tip percentage from 0 to 1000 with at most two decimal places.");
    if (!Number.isInteger(people) || people < 1 || people > 1000) throw new Error("Enter a whole number of people from 1 to 1000.");
    const toHundredths = (value: string) => { const [whole, decimal = ""] = value.split("."); return Number(whole) * 100 + Number(decimal.padEnd(2, "0")); };
    const subtotalCents = toHundredths(amount);
    const tipBasisPoints = toHundredths(tipPercent);
    const tipCents = Math.round(subtotalCents * tipBasisPoints / 10000);
    const totalCents = subtotalCents + tipCents;
    return { subtotalCents, tipCents, totalCents, lowerShareCents: Math.floor(totalCents / people), higherShareCount: totalCents % people, people };
}
