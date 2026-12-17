const prompt = require("prompt-sync")({ sigint: true });
console.log('==================')
console.log("KALKULATOR PERSEGI PANJANG");
console.log("==================");
let panjang = Number(prompt("Panjang : "));
let lebar = Number(prompt("Lebar   : "));

let luas = panjang * lebar;
let keliling = 2 * (panjang + lebar);

console.log(`Luas      : ${luas} cm²`);
console.log(`Keliling  : ${keliling} cm`); 
