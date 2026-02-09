"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tamagochi = void 0;
class Tamagochi {
    constructor(nombre) {
        this.nombre = nombre;
        this.hambre = 50;
        this.energia = 50;
        this.estadoAnimo = "normal";
        this.vivo = true;
    }
    comer(esVeneno = false, energia = 10) {
        if (!this.vivo)
            return;
        if (esVeneno) {
            this.morir();
            return;
        }
        this.energia += energia;
        this.hambre -= 20;
        this.limitarValores();
        this.actualizarEstado();
    }
    dormir() {
        if (!this.vivo)
            return;
        this.energia += 30;
        this.hambre += 10;
        this.limitarValores();
        this.actualizarEstado();
    }
    jugar() {
        if (!this.vivo)
            return;
        this.energia -= 20;
        this.hambre += 20;
        this.limitarValores();
        this.actualizarEstado();
    }
    mostrarEstado() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Vivo: ${this.vivo}`);
        console.log(`Hambre: ${this.hambre}`);
        console.log(`Energía: ${this.energia}`);
        console.log(`Estado de ánimo: ${this.estadoAnimo}`);
        console.log("--------------");
    }
    actualizarEstado() {
        if (!this.vivo) {
            this.estadoAnimo = "muerto";
        }
        else if (this.energia > 70) {
            this.estadoAnimo = "feliz";
        }
        else if (this.energia > 40) {
            this.estadoAnimo = "normal";
        }
        else if (this.energia > 20) {
            this.estadoAnimo = "cansado";
        }
        else {
            this.estadoAnimo = "triste";
        }
    }
    morir() {
        this.vivo = false;
        this.energia = 0;
        this.estadoAnimo = "muerto";
    }
    limitarValores() {
        this.energia = Math.min(100, Math.max(0, this.energia));
        this.hambre = Math.min(100, Math.max(0, this.hambre));
    }
}
exports.Tamagochi = Tamagochi;
