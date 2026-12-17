const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR ELIPS");
console.log("=====================");
let a = Number(prompt("Sumbu Panjang (a) : "))
let b = Number(prompt("Sumbu Pendek (b)  : "))
let phi = Math.PI
let luas = phi * a * b
let keliling = phi * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
console.log(`
Luas     : ${luas.toFixed(2)} cm2
Keliling : ${keliling.toFixed(2)} cm (pendekatan Ramanujan)`)
