import { ErrorApi, validarIncidencia } from "./model.js";
// GET    /api/incidencies[?prioritat=___&q=___]
// POST   /api/incidencies
// PATCH  /api/incidencies/<id>
// DELETE /api/incidencies/<id>
// GET    /api/aules

async function llistar(filtre) {
    filtre = new URLSearchParams(filtre).toString();
    const strFiltre = filtre ? "?" + filtre : "";
    const url = `/api/incidencies${strFiltre}`;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new ErrorApi("Error", resposta.status, resposta);
        }

        const resultat = await resposta.json();
        for (let i = 0; i < resultat.length; i++) {
            const {creada, ...resta} = resultat[i];
            resultat[i] = resta;
        }
        return resultat;
    } catch (error) {
        throw new ErrorApi("Error desconegut", 500, error.message);
    }
}   

async function crear(dades) {
    const url = `/api/incidencies`;
    
    // const errors = validarIncidencia(dades)
    // if (errors.length > 0) {
    //     throw new ErrorApi("Dades no vàlides", 422, errors);
    // }

    try {
        const resposta = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dades)
        });
        if (!resposta.ok) {
            throw new ErrorApi(resposta.message, resposta.status, resposta);
        }

        const resultat = await resposta.json();
        return resultat;
    } catch (error) {
        throw new ErrorApi("Error desconegut", 500, error);
    }
}

async function actualitzar(id, canvis) {
    const url = `/api/incidencies/${id}`;

    // const errors = validarIncidencia(canvis)
    // if (errors.length > 0)
    //     throw new ErrorApi("Canvis no vàlids", 422, errors);

    try {
        const resposta = await fetch(url, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(canvis)
        });
        if (!resposta.ok) {
            // if (resposta.status === 404) 
            //     throw new ErrorApi("ID no existeix", 404, {id});
            throw new ErrorApi(resposta.message, resposta.status, resposta);
        }

        const resultat = await resposta.json();
        return resultat;
    } catch (error) {
        throw new ErrorApi("Error desconegut", 500, error);
    }
}

async function eliminar(id) {
    const url = `/api/incidencies/${id}`;

    try {
        const resposta = await fetch(url, { method: "DELETE" });
        if (!resposta.ok) {
            // if (resposta.status === 404) 
            //     throw new ErrorApi("ID no existeix", 404, {id});
            throw new ErrorApi(resposta.message, resposta.status, resposta);
        }

        if (resposta.status === 204) return null;

        const resultat = await resposta.json();
        return resultat;
    } catch (error) {
        throw new ErrorApi("Error desconegut", 500, error);
    }
}

export { llistar, crear, actualitzar, eliminar };