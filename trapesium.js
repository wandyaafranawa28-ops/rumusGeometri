const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR TRAPESIUM");
console.log("=====================");
let sisiA = Number(prompt("Sisi Sejajar A : "))
let sisiB = Number(prompt("Sisi Sejajar B : "))
let tinggi = Number(prompt("Tinggi         : "))
let sisiC = Number(prompt("Sisi C         : "))
let sisiD = Number(prompt("Sisi D         : "))
let luas = 0.5 * (sisiA + sisiB) * tinggi
let keliling = sisiA + sisiB + sisiC + sisiD
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)
