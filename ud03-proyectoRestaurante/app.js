// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Restaurante
// =============================================================================
"use strict";

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga.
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
cuenta2.cliente.nombre = "Moco Paco";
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

console.log(cuenta === alias); // true porque apuntan al mismo objeto.

/*2- Crea una copia superficial con ... y guárdala en copiaSuperficial.
Comprueba que el cliente sigue siendo compartido.*/

const copiaSuperficial = { ...cuenta };

console.log(copiaSuperficial.cliente === cuenta.cliente);
// true porque el cliente sigue siendo el mismo objeto.

/*3- Crea el duplicado con structuredClone(). Cámbiale el número,
las unidades y un dato del cliente.*/

const duplicado = structuredClone(cuenta);

duplicado.numero = "A-2026-0003";
duplicado.comensales = 4;
duplicado.cliente.nombre = "Moco Paco";

/*4- Muestra el duplicado con pintarFicha("#oferta", ...) y comprueba
que la ficha principal no ha cambiado.*/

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

console.log(cuenta === duplicado);
// false porque structuredClone() crea un objeto independiente.

/*5- Escribe un comentario que explique por qué la copia con ...
no era suficiente.*/

// La copia con ... es una copia superficial, lo que significa que
// solo copia las propiedades del objeto principal.
// Si una propiedad contiene otro objeto, ambos objetos comparten
// la misma referencia en memoria.
// Por eso, modificar un objeto anidado también puede modificar
// el objeto original.

/*Cuenta de otra mesa: cambia mesa.numero y mesa.zona en el duplicado.*/

// Modificamos la mesa de la factura duplicada.
duplicado.mesa.numero = 2;
duplicado.mesa.zona.nombre = "Salón";

// Volvemos a pintar la ficha para mostrar los cambios en pantalla.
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

/*Punto 1.3*/

/*1- Escribe un objeto operaciones con los métodos calcularBase(),
calcularIva() y calcularTotal(), usando this.
Añade calcularPorComensal(): total ÷ comensales.*/

const operaciones = {

  calcularBase() {
    return this.comensales * this.precio_menu;
  },

  calcularIva() {
    return this.calcularBase() * configuracion.iva;
  },

  calcularTotal() {
    return this.calcularBase() + this.calcularIva();
  },

  calcularPorComensal() {
    return this.calcularTotal() / this.comensales;
  }

};

/*2- Asigna esos métodos a la factura y al duplicado después de duplicar,
porque structuredClone() da error si el objeto contiene funciones.*/

cuenta.calcularBase = operaciones.calcularBase;
cuenta.calcularIva = operaciones.calcularIva;
cuenta.calcularTotal = operaciones.calcularTotal;
cuenta.calcularPorComensal = operaciones.calcularPorComensal;

cuenta2.calcularBase = operaciones.calcularBase;
cuenta2.calcularIva = operaciones.calcularIva;
cuenta2.calcularTotal = operaciones.calcularTotal;
cuenta2.calcularPorComensal = operaciones.calcularPorComensal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;
duplicado.calcularPorComensal = operaciones.calcularPorComensal;

console.log(cuenta.calcularBase());   // 70
console.log(cuenta2.calcularBase());  // 70
console.log(duplicado.calcularBase()); // 140

/*3- Muestra en las dos fichas la base, el IVA y el total.
Agrupa el código que pinta las fichas en una función pintarFacturas().*/

/*function pintarFacturas() {

  pintarFicha("#ficha-principal", `Factura ${cuenta.numero}`, {
    Fecha: cuenta.fecha,
    Cliente: cuenta.cliente.nombre,
    NIF: cuenta.cliente.nif,
    Restaurante: cuenta.restaurante.nombre,
    Concepto: cuenta.concepto,
    Comensales: cuenta.comensales,
    "Precio unitario": `${cuenta.precio_menu} ${configuracion.moneda}`,
    Base: `${cuenta.calcularBase()} ${configuracion.moneda}`,
    IVA: `${cuenta.calcularIva()} ${configuracion.moneda}`,
    Total: `${cuenta.calcularTotal()} ${configuracion.moneda}`,
    "Precio por comensal": `${cuenta.calcularPorComensal()} ${configuracion.moneda}`
  });*/

  pintarFicha("#oferta", `Factura ${cuenta2.numero}`, {
    Fecha: cuenta2.fecha,
    Cliente: cuenta2.cliente.nombre,
    NIF: cuenta2.cliente.nif,
    Restaurante: cuenta2.restaurante.nombre,
    Concepto: cuenta2.concepto,
    Comensales: cuenta2.comensales,
    "Precio unitario": `${cuenta2.precio_menu} ${configuracion.moneda}`,
    Base: `${cuenta2.calcularBase()} ${configuracion.moneda}`,
    IVA: `${cuenta2.calcularIva()} ${configuracion.moneda}`,
    Total: `${cuenta2.calcularTotal()} ${configuracion.moneda}`,
    "Precio por comensal": `${cuenta2.calcularPorComensal()} ${configuracion.moneda}`

  });



// Llamada a la función para pintar las facturas en pantalla.
pintarFacturas();

/*4- Al pulsar «Recalcular total», suma una unidad a la factura principal,
vuelve a pintar y muestra el total con mostrarEstado().
Usa una función flecha como manejador.*/

const botonRecalcular = document.querySelector("#recalcular");

/*5- Deja comentada la versión incorrecta(addEventListener("click", factura.calcularTotal)) y explica en el comentario por qué falla.*/

// botonRecalcular.addEventListener("click", cuenta.calcularTotal);

// No funciona correctamente porque al pasar el método directamente,
// this deja de apuntar a la factura y pasa a apuntar al elemento
// que dispara el evento (el botón).

botonRecalcular.addEventListener("click", () => {
  cuenta.comensales++;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${cuenta.calcularTotal()} ${configuracion.moneda}`);
});

// La función flecha permite llamar al método de la factura
// manteniendo el contexto correcto de this.

/*Punto 1.4*/

/*1- Comprueba en la consola que leer una propiedad dentro de algo que no existe provoca un TypeError. Después, deja esa línea comentada */
//console.log(factura.cliente.direccion.ciudad);

/*2- Implementa un control de errores para manejar el caso en que una propiedad no existe. */
console.log(cuenta.cliente.direccion?.ciudad);
console.log(cuenta2.cliente.direccion?.ciudad ?? "Sin indicar");

/*3- Añade una dirección de envío solo al duplicado y comprueba que cada ficha muestra lo que le corresponde. */
duplicado.cliente.direccion = { calle: "Falsa 123", ciudad: "Jaén" };
console.log(duplicado.cliente.direccion?.ciudad ?? "Sin indicar");

/*4- Llama con ?.() a un método que no exista y comprueba que no se produce ningún error. */
cuenta.enviarPorEmail?.(); //Como no se llama no hay error, aunque no exista

/*Requisito */
console.log(cuenta.reserva?.hora??"Sin reserva"); //Como no existe reserva, devuelve "Sin reserva"
cuenta.aplicarPromocion?.(); //Como no se llama no hay error, aunque no exista

/*Punto 1.5*/

/*1- Escribe calcularTotales(factura), que devuelva un objeto { base, iva, total } */
function calcularTotales(factura) {
  return {
    base: factura.calcularBase(),
    iva: factura.calcularIva(),
    total: factura.calcularTotal()
  };
}

/*2- Escribe pintarResumen(selector, factura, totales) desestructurando los dos objetos en los parámetros. Incluye el cliente anidado y un valor predeterminado para el teléfono. */
function pintarResumen(
  selector,
  {
    numero,
    fecha,
    cliente: { nombre, nif, telefono = "Sin indicar" },
    mesa: {
      numero: numeroMesa,
      zona: { nombre: zona } = { nombre: "salón" }
    },
    comensales = 1
  },
  { base, iva, total }
) {

  // Desestructuramos la fecha.
  const [año, mes, dia] = fecha.split("-");

  // Convertimos la fecha a formato dd/mm/aaaa.
  const fechaFormateada = `${dia}/${mes}/${año}`;

  pintarFicha(selector, `Resumen de la factura ${numero}`, {
    Fecha: fechaFormateada,
    Cliente: nombre,
    NIF: nif,
    Teléfono: telefono,
    Base: `${base} ${configuracion.moneda}`,
    IVA: `${iva} ${configuracion.moneda}`,
    Total: `${total} ${configuracion.moneda}`,
    Mesa: numeroMesa,
    Zona: zona,
    Comensales: comensales
  });
}


/*3- Muestra la fecha en formato dd/mm/aaaa desestructurando el array que devuelve fecha.split("-").*/
/*const [año, mes, dia] = cuenta.fecha.split("-");
const fechaFormateada = `${dia}/${mes}/${año}`;
console.log(fechaFormateada); // 02/12/2026*/

/*4- Reescribe pintarFacturas() para que llame dos veces a pintarResumen(), una por factura. */
function pintarFacturas() {
  
  const totalesCuenta = calcularTotales(cuenta);
  const totalesCuenta2 = calcularTotales(cuenta2);

  pintarResumen("#ficha-principal", cuenta, totalesCuenta);
  pintarResumen("#oferta", cuenta2, totalesCuenta2);
}

//Llamada a la función para pintar las facturas en pantalla.
pintarFacturas();
