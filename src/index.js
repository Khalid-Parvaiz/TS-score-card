"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline-sync");
var personName = readline.question("What's your name?");
console.log("Hi! " + personName);
var engTest = readline.question("How many marks did you get in English out of 100?");
var urduTest = readline.question("How many marks did you get in Urdu out of 100?");
var mathTest = readline.question("How many marks did you get in Math out of 100?");
var bioTest = readline.question("How many marks did you get in Biology out of 100?");
var islTest = readline.question("How many marks did you get in Islamiat out of 100?");
var phyTest = readline.question("How many marks did you get in Physics out of 100?");
var total = Number(engTest) + Number(urduTest) + Number(mathTest) + Number(bioTest) + Number(islTest) + Number(phyTest);
var percentage = total / 600 * 100;
if (percentage > 40) {
    console.log(personName + " you are passed");
}
else {
    console.log(personName + " you are failed!");
    console.log("Try again");
}
