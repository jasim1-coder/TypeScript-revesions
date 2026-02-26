"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
    // return "hello";
}
function getUpper(val) {
    return val.toUpperCase();
}
function signUpUser(name, email, password, isPaid) { }
;
var loginUser = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
};
var myValue = addTwo(5);
getUpper("jasim");
signUpUser("jasim", "jasim@gmail.com", "jasim123", true);
loginUser("J", "J@G.COM");
// function getValue(myVal : number) : {
//     if(myVal > 5){
//         return true;
//     }
//     return "200 OK";
// }
var getHello = function (s) {
    return "";
};
var heros = ["thor", "spirderman", "ironman"];
// const heros = [1, 2, 3];
heros.map(function (hero) {
    return "heroo is ".concat(hero);
});
function consoleError(msg) {
    console.log(msg);
}
function handleError(msg) {
    throw new Error(msg);
}
