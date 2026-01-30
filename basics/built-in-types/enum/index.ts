// const small = 1;
// const medium = 2;
// const large = 3;

// PascalCase
const enum Size { Small, Medium, Large };
let mySize: Size = Size.Medium;
console.log(mySize);

enum AnotherSize {Small = 'a', Medium = 'b', Large = 'c'};