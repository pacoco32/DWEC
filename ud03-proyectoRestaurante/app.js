// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================
"use strict";

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

/*1- Crea un objeto configuracion congelado con el IVA de tu ámbito y la moneda.*/
const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "EUR"
});

/*2- Crea el objeto del emisor (tu negocio) usando propiedades abreviadas.*/
const nombre = "Casa Paco";
const cif = "A00000000";
const ciudad = "Jaén";

const restaurante = { nombre, cif, ciudad };

/*3- Crea el objeto factura con numero, fecha, un objeto cliente anidado,
el emisor, concepto, unidades, precioUnitario y pagada.*/

const cuenta = {
  numero: "A-2026-0001",
  fecha: "2026-12-02",

  cliente: {
    nombre: "Pacoco Coco",
    nif: "12345678W",
    email: "pacorro@example.com"
  },

  restaurante,

  // Exigencia propia del ámbito: cada factura tiene una mesa asignada.
  mesa: {
    numero: 5,
    zona: {
      nombre: "Terraza"
    }
  },

  concepto: "Menú del día",
  comensales: 2,
  precio_menu: 35,
  pagada: false
};

/*4- Lee varias propiedades con punto, con corchetes y con una variable campo,
y muestra los resultados en la consola.*/

console.log(cuenta.fecha);
console.log(cuenta["numero"]);

const campo = "concepto";
console.log(cuenta[campo]);

console.log(cuenta.cliente.nombre);

/*5- Cambia el valor de una propiedad, añade una nueva y elimina otra.*/

cuenta.pagada = true;
cuenta.metodoPago = "Tarjeta";
delete cuenta.cliente.email;

/*6- Muestra la ficha con pintarFicha("#ficha-principal", titulo, datos).
Incluye el importe (unidades × precioUnitario).*/

const importe = cuenta.comensales * cuenta.precio_menu;

pintarFicha("#ficha-principal", `Factura ${cuenta.numero}`, {
  Fecha: cuenta.fecha,
  Cliente: cuenta.cliente.nombre,
  NIF: cuenta.cliente.nif,
  Restaurante: cuenta.restaurante.nombre,
  Concepto: cuenta.concepto,
  Comensales: cuenta.comensales,
  "Precio unitario": `${cuenta.precio_menu} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
  Mesa: cuenta.mesa.numero,
  Zona: cuenta.mesa.zona.nombre
});

/*Crea en tu proyecto una segunda factura a partir de la primera
y muéstrala en #oferta.*/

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
  Importe: `${cuenta2.comensales * cuenta2.precio_menu} ${configuracion.moneda}`,
  Mesa: cuenta2.mesa.numero,
  Zona: cuenta2.mesa.zona.nombre
});

/*Punto 1.2*/

/*1- Asigna la factura a una variable alias y comprueba con ===
que las dos llevan al mismo objeto.*/

const alias = cuenta;

console.log(cuenta === alias); // Da true porque apuntan al mismo objeto.

/*2- Crea una copia superficial con ... y guárdala en copiaSuperficial.
Comprueba que el cliente sigue siendo compartido.*/

const copiaSuperficial = { ...cuenta };

console.log(copiaSuperficial.cliente === cuenta.cliente);
//Da true porque el cliente sigue siendo el mismo objeto.

/*3- Crea el duplicado con structuredClone(). Cámbiale el número, las unidades y un dato del cliente.*/

const duplicado = structuredClone(cuenta);

duplicado.numero = "A-2026-0003";
duplicado.comensales = 4;
duplicado.cliente.nombre = "Moco Paco";

/*4- Muestra el duplicado con pintarFicha("#oferta", ...) y comprueba que la ficha principal no ha cambiado.*/

pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
  Fecha: duplicado.fecha,
  Cliente: duplicado.cliente.nombre,
  NIF: duplicado.cliente.nif,
  Restaurante: duplicado.restaurante.nombre,
  Concepto: duplicado.concepto,
  Comensales: duplicado.comensales,
  "Precio unitario": `${duplicado.precio_menu} ${configuracion.moneda}`,
  Importe: `${duplicado.comensales * duplicado.precio_menu} ${configuracion.moneda}`,
  Mesa: duplicado.mesa.numero,
  Zona: duplicado.mesa.zona.nombre
});

console.log(cuenta === duplicado); //Da false porque structuredClone() crea un objeto independiente.

/*5- Escribe un comentario que explique por qué la copia con ... no era suficiente.*/

// La copia con ... es una copia superficial, lo que significa que
// solo copia las propiedades del objeto principal.
// Si una propiedad contiene otro objeto, ambos objetos comparten
// la misma referencia en memoria.
// Por eso, modificar un objeto anidado también puede modificar
// el objeto original.

/*Cuenta de otra mesa: cambia mesa.numero y mesa.zona en el duplicado.*/

//Modificamos la mesa de la factura duplicada.
duplicado.mesa.numero = 2;
duplicado.mesa.zona.nombre = "Salón";

//Volvemos a pintar la ficha para mostrar los cambios en pantalla.
pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
  Fecha: duplicado.fecha,
  Cliente: duplicado.cliente.nombre,
  NIF: duplicado.cliente.nif,
  Restaurante: duplicado.restaurante.nombre,
  Concepto: duplicado.concepto,
  Comensales: duplicado.comensales,
  "Precio unitario": `${duplicado.precio_menu} ${configuracion.moneda}`,
  Importe: `${duplicado.comensales * duplicado.precio_menu} ${configuracion.moneda}`,
  Mesa: duplicado.mesa.numero,
  Zona: duplicado.mesa.zona.nombre
});

console.log("Copia superficial:", copiaSuperficial.cliente === cuenta.cliente);
console.log("Duplicado:", duplicado.cliente === cuenta.cliente);
