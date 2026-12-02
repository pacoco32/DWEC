// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================
"use strict"
// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

/*1- Crea un objeto configuracion congelado con el IVA de tu ámbito y la moneda. */
const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "EUR" 
});

/*2- Crea el objeto del emisor (tu negocio) usando propiedades abreviadas.*/
const nombre = "Casa Paco";
const cif = "A00000000";
const ciudad = "Jaén";
const restaurante = { nombre, cif, ciudad };

/*3- Crea el objeto factura con numero, fecha, un objeto cliente anidado, el emisor, concepto, unidades, precioUnitario y pagada.*/
const cuenta = {
  numero: "A-2026-0001",
  fecha: "2026-12-02", // Texto por ahora; en la sección 5 trabajaremos con Date.
  cliente: {
    nombre: "Pacoco Coco",
    nif: "12345678W",
    email: "pacorro@example.com"
  },
  restaurante,
  concepto: "Menú del día",
  comensales: 2,
  precio_menu: 35,
  pagada: false
};

/*4- Lee varias propiedades con punto, con corchetes y con una variable campo, y muestra los resultados en la consola.*/
console.log(cuenta.fecha);
console.log(cuenta["numero"]);
console.log(cuenta.cliente.nombre);

/*5- Cambia el valor de una propiedad, añade una nueva y elimina otra.*/
cuenta.pagada = true;
cuenta.metodoPago="Tarjeta";
delete cuenta.mail;

/*7- Exigencia propia de tu ámbito. Añade también este requisito, que la tienda no tiene: */
/*Creacion para que no de error*/
/* Restaurante */
const mesa = {
    numero: 5,
    zona: {
        nombre: "Terraza" 
    }
}

/*6- Muestra la ficha con pintarFicha("#ficha-principal", titulo, datos). Incluye el importe (unidades × precioUnitario). */
const importe = cuenta.comensales * cuenta.precio_menu;
pintarFicha("#ficha-principal", `Factura ${cuenta.numero}`, {
  Fecha: cuenta.fecha,
  Cliente: cuenta.cliente.nombre,
  NIF: cuenta.cliente.nif,
  Restaurante: cuenta.restaurante.nombre,
  Concepto: cuenta.concepto,
  Comensales: cuenta.comensales,
  "Precio unitario": `${cuenta.precio_menu} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${importe} ${configuracion.moneda}`,
  Mesa: mesa.numero,
  Zona: mesa.zona.nombre
});

/*Crea en tu proyecto una segunda factura a partir de la primera y muéstrala en #oferta. */
const cuenta2 = structuredClone(cuenta);
cuenta2.numero = "A-2026-0002";
pintarFicha("#oferta", `Factura ${cuenta2.numero}`, {
  Fecha: cuenta2.fecha,
  Cliente: cuenta2.cliente.nombre,
  NIF: cuenta2.cliente.nif,
  Restaurante: cuenta2.restaurante.nombre,
  Concepto: cuenta2.concepto,
  Comensales: cuenta2.comensales,
  "Precio unitario": `${cuenta2.precio_menu} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
  Mesa: mesa.numero,
  Zona: mesa.zona.nombre
});

