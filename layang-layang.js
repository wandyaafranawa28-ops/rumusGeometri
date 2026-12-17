const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR LAYANG-LAYANG");
console.log("=====================");
let d1 = Number(prompt("Diagonal 1 : "))
let d2 = Number(prompt("Diagonal 2 : "))
let sisiA = Number(prompt("Sisi A     : "))
let sisiB = Number(prompt("Sisi B     : "))
let luas = 0.5 * d1 * d2
let keliling = 2 * (sisiA + sisiB)
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)
