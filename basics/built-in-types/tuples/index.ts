// 1, 'Tawhid'
let user: [number, string] = [1, 'Tawhid'];
user.push(2); // okay


let user2: [number, string] = [1]; // error: too few elements in tuple
let user3: [number, string] = [1, 'Tawhid', true]; // error: too many elements in tuple
console.log(user);