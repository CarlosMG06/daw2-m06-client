import { ErrorApi, validarIncidencia } from "./model.js";


async function llistar(filtre = {prioritat, q}) {
    let strFiltre = "";
    if (filtre) {
        JSON.stringify()
        strFiltre = "?";
    }
    const dades = await fetch(`/api/incidencies${strFiltre}`)
        .then(res => res.json())
        .then(data => JSON.parse(data))
        .catch(error => {
            throw ErrorApi("Error intern", 500, error);
        });
    return dades;
}   

async function crear(dades) {
}

async function actualitzar(id, canvis) {

}

async function eliminar(id) {
    
}
