function calculateTax(income: number, taxYear: number): number {     // annoted function with parameter type and return type
    if (taxYear < 2022) {
        return income * 1.2;
    }
    // undefinded (when not returning anything explicitly)
    return income * 1.3;
}

function calculateTax2(income: number, taxYear = 2022): number {     // annoted function with parameter type and return type
    if (taxYear < 2022) 
        return income * 1.2;    
    return income * 1.3;
}

calculateTax(10_000, 2021);
calculateTax2(10_000);