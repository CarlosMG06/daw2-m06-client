// Autocorrecció sessió 1
import { crearTargeta, pintarTauler, afegirTargeta, eliminarTargeta } from "../js/vista.js";
import { INCIDENCIES } from "../js/dades-exemple.js";

const prova = { id: 99, titol: "Prova <b>XSS</b>", descripcio: "", aula: "A12",
                prioritat: "alta", estat: "oberta" };
const li = crearTargeta(prova);
console.assert(li.tagName === "LI", "retorna un <li>");
console.assert(li.dataset.id === "99", "data-id posat (com a string!)");
console.assert(li.classList.contains("prioritat-alta"), "classe de prioritat");
console.assert(li.querySelector(".titol").textContent === "Prova <b>XSS</b>",
  "títol amb textContent");
console.assert(li.querySelector("b") === null, "cap etiqueta injectada");
console.assert(!li.isConnected, "crearTargeta NO l'afegeix a la pàgina");

pintarTauler(INCIDENCIES);
pintarTauler(INCIDENCIES);
console.assert(document.querySelectorAll(".targeta").length === INCIDENCIES.length,
  "pintar dues vegades no duplica");
const obertes = INCIDENCIES.filter((i) => i.estat === "oberta").length;
const comptador = document.querySelector('[data-estat="oberta"] .comptador');
console.assert(comptador.textContent === String(obertes),
  "comptador de la columna");

afegirTargeta(prova);
const primera = document.querySelector('[data-estat="oberta"] .llista').firstElementChild;
console.assert(primera.dataset.id === "99",
  "afegir la posa la primera");
eliminarTargeta(99);
setTimeout(() => {
  console.assert(document.querySelector('[data-id="99"]') === null,
    "eliminada (després de l'animació)");
  console.log("Tests S1 acabats");
}, 500);
