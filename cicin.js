const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR CINCIN (ANULUS)");
console.log("=====================");
let R = Number(prompt("Jari-jari Luar (R) : "))
let r = Number(prompt("Jari-jari Dalam (r): "))
let phi = Math.PI
let luas = phi * (R * R - r * r)
let keliling = 2 * phi * (R + r)
console.log(`
Luas     : ${luas.toFixed(2)} cm2
Keliling : ${keliling.toFixed(2)} cm (total kedua lingkaran)`)