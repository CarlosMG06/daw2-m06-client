// Autocorrecció sessió 5
import { debounce } from "../js/utils.js";
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

let crides = 0;
const f = debounce(() => crides++, 100);
f(); f(); f();
await esperar(150);
console.assert(crides === 1, "debounce: tres crides seguides = una execució");

const c = new AbortController();
const p = fetch("/api/incidencies", { signal: c.signal });
c.abort();
try { await p; console.assert(false, "hauria de llançar"); }
catch (e) { console.assert(e.name === "AbortError", "abort() llança AbortError"); }

const [a, b] = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error("x"))]);
console.assert(a.status === "fulfilled" && b.status === "rejected", "allSettled no s'atura");

const inici = performance.now();
await Promise.all([esperar(200), esperar(200)]);
console.assert(performance.now() - inici < 350, "Promise.all: en paral·lel, no en sèrie");

try { await fetch("/api/incidencies", { signal: AbortSignal.timeout(1) }); }
catch (e) { console.assert(e.name === "TimeoutError", "timeout"); }
console.log("Tests S5 acabats");
