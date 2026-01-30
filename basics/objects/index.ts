let employee = { id: 1 };
// objects are dynamic in nature

// employee.name = "Max";  // Error: Property 'name' does not exist on type '{ id: number; }'.

let student: {
  id: number;
  name: string; // '?' doesn't make sense in this context (avoid as much as possible)
} = { id: 1, name: "Tawhid" };
// annoted object with property types

student.id = 2;
student.name = "Max";

let students: {
  readonly id: number;
  name: string;
  retire: (date: Date) => void; // method signature
} = {
  id: 1,
  name: "Tawhid",
  retire: (date: Date) => {
    console.log(date);
  },
};

export {};
