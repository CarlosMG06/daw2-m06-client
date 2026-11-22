// Autocorrecció sessions 2 i 3: el MATEIX test per als dos repositoris
import * as repo from "../js/repositori-local.js";   // S3: canvia-ho per "../js/api.js"

const n0 = (await repo.llistar()).length;
const nova = await repo.crear({ titol: "Ratolí sense roda", aula: "B22", prioritat: "baixa" });
console.assert(Number.isInteger(nova.id) && nova.estat === "oberta", "crear assigna id i estat");
console.assert((await repo.llistar()).length === n0 + 1, "llistar en té una més");

const llista = await repo.llistar();
llista[0].titol = "MODIFICAT DES DE FORA";
console.assert((await repo.llistar())[0].titol !== "MODIFICAT DES DE FORA", "retorna còpies");

try {
  await repo.crear({ titol: "no", aula: "", prioritat: "baixa" });
  console.assert(false, "crear amb dades dolentes hauria de fallar");
} catch (e) {
  console.assert(e.status === 422 && e.errors.titol && e.errors.aula, "422 amb errors per camp");
}

const canviada = await repo.actualitzar(nova.id, { estat: "en-curs" });
console.assert(canviada.estat === "en-curs" && canviada.titol === nova.titol, "actualitzar parcial");
console.assert((await repo.llistar({ q: "RATOLÍ" })).length === 1, "cerca sense majúscules");
console.assert((await repo.llistar({ prioritat: "alta" })).every((i) => i.prioritat === "alta"), "filtre");

await repo.eliminar(nova.id);
try {
  await repo.eliminar(nova.id);
  console.assert(false, "eliminar dues vegades hauria de fallar");
} catch (e) {
  console.assert(e.status === 404, "404 si no existeix");
}
console.log("Tests S2/S3 acabats");
