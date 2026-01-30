let numbers = [1,2,3];
let strings = ["a","b",1]; // valid in JS but not in TS

let values: number[] = [1,2,'a']; // invalid in TS

let more_values = [];
more_values[0] = 1;
more_values[1] = "a";

let more_numbers: number[] = [];
more_numbers[0] = 1;
more_numbers[1] = "a"; // invalid in TS
more_numbers[1] = 2; // valid