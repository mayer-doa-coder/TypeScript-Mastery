// const small = 1;
// const medium = 2;
// const large = 3;
;
var mySize = 1 /* Size.Medium */;
console.log(mySize);
var AnotherSize;
(function (AnotherSize) {
    AnotherSize["Small"] = "a";
    AnotherSize["Medium"] = "b";
    AnotherSize["Large"] = "c";
})(AnotherSize || (AnotherSize = {}));
;
