function calculateExpenseReport(fields: Record<string, string>): { interest: string; total: string; breakdown: string } {
    const value = parseFloat(fields.a) || 0;
    const rate = parseFloat(fields.b) || 0;
    const years = parseFloat(fields.c) || 0;

    const invalidInput = isNaN(value) || isNaN(rate) || isNaN(years);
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
        breakdown: `Value: $${value.toFixed(2)}\nRate: ${rate}%\nYears: ${years}\nInterest: $${interest.toFixed(2)}\nTotal: $${total.toFixed(2)}`,
    };
}

export { calculateExpenseReport };