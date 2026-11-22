import { INCIDENCIES } from "./dades-exemple.js";
import { ErrorApi, validarIncidencia } from "./model.js";

const incidencies = structuredClone(INCIDENCIES);

async function llistar(filtre = {prioritat, q}) {
    if (!filtre) {
        return structuredClone(incidencies);
    } else {
        const filtrat = [];
        for (const key in filtre) {
            const incs = incidencies.filter(inc => inc[key] == filtre[key])
            incsFiltre.push(incs);
        }
        return filtrat;
    }
}

async function crear(dades) {
    const errors = validarIncidencia(dades)
    if (errors.length > 0) {
        throw ErrorApi("Dades no vàlides", 422, errors);
    }
    const idMax = Math.max(incidencies.map(inc => inc.id));
    dades.id = idMax + 1;
    dades.estat = "oberta";
    
    incidencies.push(dades);
    return dades;
}

async function actualitzar(id, canvis) {
    const incId = structuredClone(incidencies.find(inc => inc.id == id));
    if (!incId)
        throw ErrorApi("ID no existeix", 404, {id});
    const errors = validarIncidencia(canvis)
    if (errors.length > 0)
        throw ErrorApi("Canvis no vàlids", 422, errors);
    for (const key in canvis) {
        incId[key] = canvis[key];
    }
    incidencies.splice(id, 1, incId);
    return incId;
}

async function eliminar(id) {
    const incId = incidencies.find(inc => inc.id == id);
    if (!incId)
        throw ErrorApi("ID no existeix", 404, {id});
    incidencies.splice(id, 1);
    return null;
}



export { llistar, crear, actualitzar, eliminar };