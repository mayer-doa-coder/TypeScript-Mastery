function calculateTax(income, taxYear) {
    if (taxYear < 2022) {
        return income * 1.2;
    }
    // undefinded (when not returning anything explicitly)
    return income * 1.3;
}
function calculateTax2(income, taxYear) {
    if (taxYear === void 0) { taxYear = 2022; }
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.3;
}
calculateTax(10000, 2021);
calculateTax2(10000);
