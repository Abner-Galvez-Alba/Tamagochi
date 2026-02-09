"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Tamagochi_1 = require("./Tamagochi");
const pou = new Tamagochi_1.Tamagochi("pou");
pou.comer(false, 10);
console.log(pou.mostrarEstado());
