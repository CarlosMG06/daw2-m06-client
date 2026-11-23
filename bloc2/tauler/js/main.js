import * as vista from "./vista.js";
import * as model from "./model.js";
import * as api from "./api.js";

const incidencies = await api.llistar();

vista.pintarTauler(incidencies);

// comprovar que no es duplica res en cridar més d'una vegada
// pintarTauler(INCIDENCIES);

const tauler = document.getElementById("tauler");
tauler.addEventListener("click", async (e) => {
    const button = e.target;
    
    const targeta = button.closest(".targeta");
    const id = Number(targeta.dataset.id);

    const accio = button.dataset.accio;
    if (accio == "avancar") {
        const nouEstat = vista.avancarTargeta(targeta);
        const canvis = {estat: nouEstat};
        await api.actualitzar(id, canvis);
    } else if (accio == "eliminar") {    
        vista.eliminarTargeta(targeta);
        await api.eliminar(id);
    }
});

const formNova = document.getElementById("form-nova");
formNova.addEventListener("submit", async (e) => {
    e.preventDefault();

    const elements = Array.from(formNova.querySelectorAll("[name]"));
    const dades = Object.fromEntries(elements.map((elem) => [elem.name, elem.value]));

    const errors = model.validarIncidencia(dades);
    if(Object.keys(errors).length === 0) {
        await api.crear(dades);
        vista.afegirTargeta(dades);
        formNova.reset();
        //vista.buidarFormulari(formNova);
    } else {
        vista.mostrarErrors(formNova, errors);
    }
});