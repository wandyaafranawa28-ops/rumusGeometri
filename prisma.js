const prompt = require("prompt-sync")({ sigint: true });
console.log('=====================')
console.log("KALKULATOR PRISMA SEGITIGA");
console.log("=====================");
let alasSegitiga = Number(prompt("Alas Segitiga   : "))
let tinggiSegitiga = Number(prompt("Tinggi Segitiga : "))
let sisiA = Number(prompt("Sisi Segitiga a : "))
let sisiB = Number(prompt("Sisi Segitiga b : "))
let sisiC = Number(prompt("Sisi Segitiga c : "))
let tinggiPrisma = Number(prompt("Tinggi Prisma   : "))
let luasAlas = 0.5 * alasSegitiga * tinggiSegitiga
let kelilingAlas = sisiA + sisiB + sisiC
let volume = luasAlas * tinggiPrisma
let luasPermukaan = (2 * luasAlas) + (kelilingAlas * tinggiPrisma)
console.log(`
Volume         : ${volume} cm3
Luas Permukaan : ${luasPermukaan} cm2`)
