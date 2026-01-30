# What is TypeScript?

TypeScript is a programming language designed to address the shortcomings of JavaScript.

## Benefits

1. **Static Typing** - Catch type errors during development
2. **Code Completion** - Enhanced IDE support and IntelliSense
3. **Refactoring** - Safer code refactoring with type checking
4. **Shorthand Notations** - More concise and expressive syntax

## Static Typing

### Statically-Typed Languages
```
int number = 10;
number = "a"; // ✗ Error: Type mismatch
```

### Dynamically-Typed Languages
```javascript
let number = 10;
number = "a"; // ✓ Allowed but can cause runtime errors
Math.round(number); // Runtime error!
```

TypeScript provides static typing to prevent these runtime errors by catching them during development.

## Drawbacks

1. **Compilation** - Browsers don't understand TypeScript code directly
   - Process: `.ts` → compiler (transpilation) → `.js`
   - Additional build step required
   
2. **Discipline Required** - Developers must follow typing rules and conventions

---

## First TypeScript Program

### Running a TypeScript File

To execute a TypeScript file, follow these steps:

1. **Compile TypeScript to JavaScript**
   ```bash
   tsc index.ts
   ```
   This creates a compiled `index.js` file

2. **Run the JavaScript file**
   ```bash
   node index.js
   ```

3. **Output**
   ```
   Hello World!
   ```

### Transpilation Example

TypeScript code with type annotations:
```typescript
let age: number = 20;
```

Compiles to JavaScript (ES5):
```javascript
var age = 20;
```

**Note:** Type annotations are removed during compilation, and the code is transpiled to an older JavaScript version (ES5 by default) for broader browser compatibility.

---

## Configuring the TypeScript Compiler

### Creating a Configuration File

Initialize a TypeScript configuration file in your project:
```bash
tsc --init
```

This creates a `tsconfig.json` file with compiler options.

### Key Configuration Options

**Target JavaScript Version**
```json
"target": "esnext"
```
Specifies which JavaScript version to compile to (e.g., ES5, ES6, ESNext).

**Source and Output Directories**
```json
"rootDir": "./src",
"outDir": "./dist"
```
- `rootDir`: Location of TypeScript source files
- `outDir`: Location where compiled JavaScript files will be generated

---

## Debugging TypeScript

### Enabling Source Maps

Enable source maps in `tsconfig.json`:
```json
"sourceMap": true
```

**Purpose:** Source maps create a mapping between compiled JavaScript and original TypeScript code, allowing debuggers to show TypeScript code during debugging instead of compiled JavaScript. The mapping data is machine-readable and enables proper debugging experience.

### Setting Up the Debugger

1. **Create a launch configuration**
   - Click on "create a launch.json file" in VS Code's Debug panel
   
2. **Add the preLaunch task**
   ```json
   "preLaunchTask": "tsc: build - tsconfig.json"
   ```
   This ensures TypeScript is compiled before debugging starts.

### Watching Variables

To monitor variable values during debugging:
- Create a **watch** with the variable name
- The watch will display the variable's current value at each breakpoint

---

## Built-in Types

TypeScript supports all JavaScript built-in types plus additional ones:

### Primitive Types
- `number` - For numeric values (integers and floats)
- `string` - For text values
- `boolean` - For true/false values
- `any` - Allows any type (disables type checking)

### Type Annotation vs Type Inference

**Explicit Type Annotation:**
```typescript
let sales: number = 123213;
let book: string = "TypeScript Book";
let is_published: boolean = true;
```

**Type Inference (Automatic Detection):**
```typescript
let another_sales = 1132123;      // Inferred as number
let another_book = "JavaScript";  // Inferred as string
```

When you initialize a variable without specifying a type, TypeScript automatically detects and assigns the appropriate type.

### The `any` Type

**When `any` is Assigned:**
```typescript
let level;        // Type: any (not initialized)
level = 1;        // ✓ Allowed
level = "a lot";  // ✓ Allowed
```

**Function Parameters:**
```typescript
function render(document) {      // document is implicitly 'any'
    console.log(document);
}

function render2(document: any) {  // explicitly 'any'
    console.log(document);
}
```

**Problem with `any`:**
```typescript
let value: any = 5;
value.toUpperCase();  // No compile error, but runtime error!
```

**Configuration:**
```json
// tsconfig.json
"noImplicitAny": true   // Default: prevents implicit any
"noImplicitAny": false  // Allows implicit any (not recommended)
```

**Best Practice:** Avoid `any` - it disables type checking and defeats TypeScript's purpose.

---

## Arrays

### Type Inference
```typescript
let numbers = [1, 2, 3];          // Type: number[]
let strings = ["a", "b", 1];      // ✗ Error in TS (mixed types)
```

### Explicit Type Annotation
```typescript
let values: number[] = [1, 2, 'a'];  // ✗ Error: string not assignable
```

### Empty Arrays
```typescript
let more_values = [];              // Type: any[]
more_values[0] = 1;                // ✓ Allowed
more_values[1] = "a";              // ✓ Allowed

let more_numbers: number[] = [];   // Type: number[]
more_numbers[0] = 1;               // ✓ Allowed
more_numbers[1] = "a";             // ✗ Error
more_numbers[1] = 2;               // ✓ Allowed
```

**Note:** Always specify array types explicitly when declaring empty arrays to maintain type safety.

---

## Tuples

Tuples are fixed-length arrays with specific types for each element at a particular position.

### Basic Syntax
```typescript
let user: [number, string] = [1, 'Tawhid'];  // ✓ Valid
```

### Common Errors
```typescript
let user2: [number, string] = [1];                  // ✗ Error: too few elements
let user3: [number, string] = [1, 'Tawhid', true];  // ✗ Error: too many elements
```

### Limitation
```typescript
let user: [number, string] = [1, 'Tawhid'];
user.push(2);  // ✓ Allowed (TypeScript limitation - doesn't prevent this)
```

**Best Practice:** Restrict tuples to only 2-3 values for better code readability. For more complex data structures, use objects or interfaces instead. 

---

## Enums

Enums (enumerations) represent a list of related constants, similar to enums in C, Java, or C#. They provide a way to define a set of named constants, making code more readable and type-safe.

### Basic Syntax

**Without Explicit Values (Numeric Auto-Increment):**
```typescript
enum Size { Small, Medium, Large }
let mySize: Size = Size.Medium;
console.log(mySize);  // Output: 1
```
- By default, the first member starts at `0`, then `1`, `2`, etc.
- `Small = 0`, `Medium = 1`, `Large = 2`

**With Custom Starting Value:**
```typescript
enum Size { Small = 1, Medium, Large }
```
- `Small = 1`, `Medium = 2`, `Large = 3`

### When to Initialize Values

**String Enums (Always Initialize All Members):**
```typescript
enum Size { Small = 's', Medium = 'm', Large = 'l' }
```
- With string enums, **every member must be explicitly initialized**
- String enums don't auto-increment
- Use when you need specific string values (e.g., for API responses, database values)

**Mixed or Specific Numeric Values:**
```typescript
enum Status { 
    Pending = 0, 
    Active = 1, 
    Inactive = 100,
    Deleted = 999 
}
```
- Initialize when you need specific numeric values that don't follow auto-increment pattern
- Useful for status codes, HTTP codes, or database-specific values

### When NOT to Initialize Values

**Sequential Numeric Values:**
```typescript
enum Color { Red, Green, Blue }  // No initialization needed
```
- When you just need distinct constants and don't care about the actual numeric values
- Auto-increment (0, 1, 2...) works perfectly fine
- Makes code cleaner and more maintainable

### Const Enums

**Regular Enum:**
```typescript
enum Size { Small, Medium, Large }
let mySize: Size = Size.Medium;
```
Generates JavaScript code:
```javascript
var Size;
(function (Size) {
    Size[Size["Small"] = 0] = "Small";
    Size[Size["Medium"] = 1] = "Medium";
    Size[Size["Large"] = 2] = "Large";
})(Size || (Size = {}));
var mySize = Size.Medium;
```

**Const Enum:**
```typescript
const enum Size { Small, Medium, Large }
let mySize: Size = Size.Medium;
```
Generates optimized JavaScript:
```javascript
var mySize = 1;  // Direct value substitution
```

**When to Use `const enum`:**
- Use when you want more optimized and efficient compiled code
- The enum values are replaced with their literal values during compilation
- No enum object is generated in JavaScript
- **Limitation:** Cannot use reverse mapping or iterate over values

### What Enums Are Used For

1. **Grouping Related Constants:**
   ```typescript
   enum Direction { North, South, East, West }
   ```

2. **Making Code Self-Documenting:**
   ```typescript
   // Instead of magic numbers
   if (userRole === 2) { ... }  // ✗ What does 2 mean?
   
   // Use enums
   enum UserRole { Guest, User, Admin }
   if (userRole === UserRole.Admin) { ... }  // ✓ Clear meaning
   ```

3. **Type Safety:**
   ```typescript
   function setSize(size: Size) {
       // Only Size enum values allowed
   }
   setSize(Size.Large);  // ✓ Valid
   setSize(10);          // ✗ Error (with strict settings)
   ```

4. **API/Database Integration:**
   ```typescript
   enum OrderStatus { 
       Pending = 'PENDING', 
       Shipped = 'SHIPPED', 
       Delivered = 'DELIVERED' 
   }
   ```

### Best Practices

- Use **PascalCase** for enum names: `Size`, `UserRole`, `OrderStatus`
- Use `const enum` for better performance when you don't need reverse mapping
- Initialize string enums when you need specific string values
- Keep related constants together in a single enum
- Avoid using enums with `any` type - it defeats the purpose of type safety

---

## Functions

Functions in TypeScript can be annotated with parameter types and return types to ensure type safety and catch errors at compile-time.

### Basic Function Annotations

**Function with Type Annotations:**
```typescript
function calculateTax(income: number, taxYear: number): number {
    if (taxYear < 2022) {
        return income * 1.2;
    }
    return income * 1.3;
}
```
- Parameter types: `income: number`, `taxYear: number`
- Return type: `: number` (after the parameter list)
- TypeScript ensures the function returns a number

### Return Types

**Explicit Return Value:**
```typescript
function add(a: number, b: number): number {
    return a + b;  // Returns 5 (number)
}
```
- If the function returns `0`, the type is `number`
- TypeScript infers the return type, but explicit annotation is recommended

**Void Return Type:**
```typescript
function logMessage(message: string): void {
    console.log(message);
    // No return statement
}
```
- If the function doesn't return a value, the return type is `void`
- `void` means the function performs an action but doesn't return anything

**Implicit Undefined:**
```typescript
function processData(data: string): number {
    if (data) {
        return 100;
    }
    // No return here - implicitly returns undefined
}
```
- Without a return statement, the function returns `undefined`
- This can cause issues - see `noImplicitReturns` below

### Default Parameters

**Setting Default Values:**
```typescript
function calculateTax(income: number, taxYear = 2022): number {
    if (taxYear < 2022) 
        return income * 1.2;    
    return income * 1.3;
}

calculateTax(10_000, 2021);  // Uses provided taxYear
calculateTax(10_000);        // Uses default taxYear (2022)
```
- Default parameters must come after required parameters
- When a default value is provided, TypeScript infers the parameter type
- No need to specify the type: `taxYear = 2022` (inferred as `number`)

### Optional Parameters

**Making Parameters Optional:**
```typescript
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

greet("John");              // ✓ Valid
greet("John", "Welcome");   // ✓ Valid
```
- Optional parameters are marked with `?`
- They must come after required parameters
- Optional parameters have type `T | undefined`

### TypeScript Compiler Options for Functions

These compiler options help maintain code quality and catch potential bugs:

#### `noUnusedLocals`

**Purpose:** Prevents unused local variables

```json
// tsconfig.json
"noUnusedLocals": true
```

**Example:**
```typescript
function calculate(x: number): number {
    let temp = 10;      // ✗ Error: 'temp' is declared but never used
    let result = x * 2;
    return result;
}
```

**Why Use It:**
- Catches dead code and unused variables
- Keeps code clean and maintainable
- Prevents typos where you declare a variable but never use it
- Helps identify refactoring opportunities

#### `noUnusedParameters`

**Purpose:** Prevents unused function parameters

```json
// tsconfig.json
"noUnusedParameters": true
```

**Example:**
```typescript
function greet(firstName: string, lastName: string): string {
    return `Hello, ${firstName}!`;  // ✗ Error: 'lastName' is declared but never used
}
```

**Why Use It:**
- Identifies unnecessary parameters in function signatures
- Improves API clarity - only keep parameters you actually use
- Catches errors where you meant to use a parameter but forgot
- Makes function interfaces cleaner and more intentional

**Exception:** Prefix with underscore for intentionally unused parameters:
```typescript
function onClick(_event: MouseEvent, data: string): void {
    console.log(data);  // ✓ Valid - _event is intentionally unused
}
```

#### `noImplicitReturns`

**Purpose:** Ensures all code paths in a function return a value

```json
// tsconfig.json
"noImplicitReturns": true
```

**Example:**
```typescript
function getDiscount(customerType: string): number {
    if (customerType === 'premium') {
        return 20;
    } else if (customerType === 'regular') {
        return 10;
    }
    // ✗ Error: Not all code paths return a value
}
```

**Fix:**
```typescript
function getDiscount(customerType: string): number {
    if (customerType === 'premium') {
        return 20;
    } else if (customerType === 'regular') {
        return 10;
    }
    return 0;  // ✓ All paths now return a value
}
```

**Why Use It:**
- Prevents runtime errors from unexpected `undefined` returns
- Ensures consistent return behavior across all code paths
- Catches logic errors where you forgot to handle certain cases
- Makes functions more predictable and reliable
- Especially important for functions with complex conditional logic

### Best Practices for Functions

1. **Always annotate parameter and return types explicitly** for better documentation and type safety
2. **Enable strict compiler options** (`noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`)
3. **Use default parameters** instead of checking for `undefined` inside functions
4. **Keep functions focused** - each function should do one thing well
5. **Avoid `any` type** in function signatures - defeats type checking purpose
6. **Use underscore prefix** (`_parameter`) for intentionally unused parameters in callbacks

---

## Objects

Objects are dynamic in nature in JavaScript, but TypeScript adds type safety to prevent errors.

### Type Inference with Objects

```typescript
let employee = { id: 1 };
```
- TypeScript infers the type as `{ id: number }`

**Cannot Add Properties After Creation:**
```typescript
let employee = { id: 1 };
employee.name = "Max";  // ✗ Error: Property 'name' does not exist on type '{ id: number }'
```
- You cannot add new properties that weren't in the original definition

### Annotated Objects

**Explicit Type Definition:**
```typescript
let student: {
    id: number,
    name: string
} = { id: 1, name: 'Tawhid' };
```

**Modifying Properties:**
```typescript
student.id = 2;       // ✓ Valid
student.name = "Max"; // ✓ Valid
```

### Optional Properties (`?`)

```typescript
let person: {
    id: number,
    name?: string
} = { id: 1 };
```

**Note:** Avoid optional properties as much as possible - they don't make sense in most contexts and create uncertainty in your code.

### Readonly Properties

```typescript
let students: {
    readonly id: number,
    name: string
} = { id: 1, name: 'Tawhid' };

students.name = "Max";  // ✓ Valid
students.id = 2;        // ✗ Error: Cannot assign to 'id' because it is a read-only property
```

Use `readonly` for properties that shouldn't be modified (like IDs).

### Methods in Objects

```typescript
let student: {
    readonly id: number,
    name: string,
    retire: (date: Date) => void  // Method signature
} = { 
    id: 1, 
    name: 'Tawhid',
    retire: (date: Date) => {
        console.log(date);
    }
};
```

**Method Signature:** `retire: (date: Date) => void`
- `retire:` - Method name
- `(date: Date)` - Parameter with type
- `=> void` - Return type

### Common Error: Cannot Redeclare Variable

**Error Message:**
```
Cannot redeclare block-scoped variable 'employee'.
```

**Why This Happens:**
When you run `tsc index.ts`, it creates `index.js` in the same folder. TypeScript treats all `.ts` files in the same directory as part of the global scope, so it sees the variable `employee` in both files and throws a redeclaration error.

**Solution 1: Use `export {}` (Quick Fix)**

Add this line at the end of your TypeScript file:
```typescript
export {};
```
- This makes the file a module with its own scope
- Prevents variable name conflicts with other files
- Doesn't actually export anything, just enables module mode

**Solution 2: Separate Source and Output Directories (Recommended)**

Configure `tsconfig.json`:
```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

Project structure:
```
src/
  └── index.ts        (TypeScript source files)
dist/
  └── index.js        (Compiled JavaScript files)
```

- TypeScript only looks at `.ts` files in `src/`, not the compiled `.js` files in `dist/`
- Clean separation of source and compiled code
- Professional project structure  

