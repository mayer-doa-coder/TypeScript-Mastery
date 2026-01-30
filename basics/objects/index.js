var employee = { id: 1 };
// objects are dynamic in nature
// employee.name = "Max";  // Error: Property 'name' does not exist on type '{ id: number; }'.
var student = { id: 1, name: 'Tawhid' };
// annoted object with property types
student.id = 2;
student.name = "Max";
var students = {
    id: 1,
    name: 'Tawhid',
    retire: function (date) {
        console.log(date);
    }
};
