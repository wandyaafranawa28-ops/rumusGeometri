const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR LIMAS SEGIEMPAT");
console.log("=====================");
let sisiAlas = Number(prompt("Sisi Alas    : "))
let tinggi = Number(prompt("Tinggi Limas : "))
let tinggiSisi = Number(prompt("Tinggi Sisi Tegak (slant) : "))
let luasAlas = sisiAlas * sisiAlas
let volume = (1/3) * luasAlas * tinggi
let luasSisiTegak = 4 * (0.5 * sisiAlas * tinggiSisi)
let luasPermukaan = luasAlas + luasSisiTegak
console.log(`
Volume         : ${volume.toFixed(2)} cm3
Luas Permukaan : ${luasPermukaan} cm2`)
