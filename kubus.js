const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR KUBUS");
console.log("=====================");
let s = Number(prompt("Sisi : "))
let volume = s ** 3
let luasPermukaan = 6 * s * s
console.log(`
Volume         : ${volume} cm3
Luas Permukaan : ${luasPermukaan} cm2`)
