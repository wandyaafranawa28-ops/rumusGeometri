const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR SETENGAH BOLA");
console.log("=====================");
let r = Number(prompt("Jari-jari : "))
let phi = Math.PI
let volume = (2/3) * phi * (r ** 3)
let luasPermukaan = 3 * phi * r * r
console.log(`
Volume         : ${volume.toFixed(2)} cm3
Luas Permukaan : ${luasPermukaan.toFixed(2)} cm2`)
