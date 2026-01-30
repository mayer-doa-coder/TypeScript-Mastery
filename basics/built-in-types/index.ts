let sales: number = 123213;
let book: string = "TypeScript Book";
let is_published: boolean = true;
let level; // any type
level = 1;
level = "a lot"; // okay

let another_sales = 1132123;
let another_book = "JavaScript Book";

function render(document){
    console.log(document);
}

function render2(document:any){
    console.log(document);
}

// if we have tons of error of this type, we can go
// tsconfig.json and set "noImplicitAny": false (not recommended)


