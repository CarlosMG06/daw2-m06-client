const COLUMNES = document.getElementsByClassName("columna");
/*
function crearTargetaSenseTemplate(inc) {
    const targeta = document.createElement("li");
    targeta.classList.add("targeta");

    const titol = document.createElement("h3");
    titol.classList.add("titol");
    titol.textContent = inc.titol;
    targeta.appendChild(titol);

    const descripcio = document.createElement("p");
    descripcio.classList.add("descripcio");
    descripcio.textContent = inc.descripcio;
    targeta.appendChild(descripcio);

    const meta = document.createElement("p");
    meta.classList.add("meta");

    const aula = document.createElement("span");
    aula.classList.add("aula");
    aula.textContent = inc.aula;
    meta.appendChild(aula);
    const prioritat = document.createElement("span");
    prioritat.classList.add("prioritat");
    prioritat.textContent = inc.prioritat;
    meta.appendChild(prioritat);

    targeta.appendChild(meta);

    targeta.setAttribute("data-id", inc.id);
    targeta.setAttribute("data-estat", inc.estat);

    targeta.classList.add(`prioritat-${inc.prioritat}`);

    return targeta;
}
*/

function crearTargeta(inc) {
    const template = document.getElementById("tpl-targeta");
    const targeta = template.content.firstElementChild.cloneNode(true);

    Object.keys(inc).forEach(key => {
        if (key == "id" || key == "estat") {
            targeta.setAttribute(`data-${key}`, inc[key].toString());
        } else {
            targeta.querySelector(`.${key}`).textContent =  inc[key].toString();
        } 
    });

    return targeta;
}

// auxiliar
function sumarAComptador(col, n = 1) {
    const comptador = col.querySelector(".comptador");
    const nComptador = Number(comptador.textContent);
    comptador.textContent = (nComptador + n).toString();
}

function afegirTargeta(inc) {
    const targeta = crearTargeta(inc);
    const estat = targeta.dataset.estat ?? "oberta";
    for (let i = 0; i < COLUMNES.length; i++) {
        const col = COLUMNES[i];
        if (col.dataset.estat == estat) {
            const llista = col.querySelector(".llista");
            llista.appendChild(targeta);
            sumarAComptador(col);
        }
    }
}

function pintarTauler(incidencies) {
    // Buidar abans de pintar
    for (let i = 0; i < COLUMNES.length; i++) {
        const col = COLUMNES[i];
        const llista = col.querySelector(".llista");
        llista.replaceChildren();
        const comptador = col.querySelector(".comptador");
        comptador.textContent = 0;
    }

    // Pintar cada incidència
    incidencies.forEach(inc => afegirTargeta(inc));
}

function avancarTargeta(targeta) {
    const col = targeta.closest(".columna");
    const nextCol = col.nextElementSibling;
    
    nextCol.querySelector(".llista").prepend(targeta);
    sumarAComptador(col, -1);
    sumarAComptador(nextCol);
    
    const nouEstat = nextCol.dataset.estat;
    // ocultar botó si està a "Resoltes"
    if (nouEstat == "resolta") {
        const button = targeta.querySelector("[data-accio='avancar']");
        button.hidden = true;
    }
    return nouEstat;
}

function eliminarTargeta(targeta) {    
    const col = targeta.closest(".columna");
    targeta.remove();
    sumarAComptador(col, -1);
}

function mostrarErrors(form, errors) {
    const elements = Array.from(form.querySelectorAll("[name]"));

    elements.forEach((elem) => {
        const name = elem.name;
        if (Object.keys(errors).includes(name)) {
            const label = elem.closest("label");
            
            if (!label.querySelector("span")) {
                const spanNou = document.createElement("span");
                spanNou.classList.add("missatge-error");
                label.appendChild(spanNou);
            }
            
            const span = label.querySelector("span");
            span.textContent = errors[name];

            elem.setAttribute("aria-invalid", "true");
        } else {
            elem.setAttribute("aria-invalid", "false");
        }
    });
}
/*
function buidarFormulari(form) {
    const elements = Array.from(form.querySelectorAll("[name]"));
    elements.forEach((elem) => {
        if (elem.tagName === "SELECT") {
            const options = elem.options;
            elem.selectedIndex = 0;
            for (let i = 0; i < options.length; i++) {
                if (options[i].defaultSelected) {
                    elem.selectedIndex = i;
                    break;
                }
            }
        } else {
            elem.value = elem.defaultValue;
        }
    });
}
*/
export { afegirTargeta, pintarTauler, avancarTargeta, eliminarTargeta, mostrarErrors };