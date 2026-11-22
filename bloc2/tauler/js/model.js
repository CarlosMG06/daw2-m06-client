const msgError = {
    titol: "Entre 5 i 80 caràcters",
    aula: "Tria una aula",
    prioritat: "Prioritat no vàlida",
    estat: "Estat no vàlid"
};

const minLenTitol = 5;
const maxLenTitol = 80;
const regexAula = /^[A-Z]{1,3}\d{1,2}$/;
const PRIORITATS = ["baixa", "mitjana", "alta"];
const ESTATS = ["oberta", "en-curs", "resolta"];

function validarDada(clau, valor) {
    switch (clau) {
        case "titol":
            const lenTitol = valor.trim().length;
            return lenTitol >= minLenTitol && lenTitol <= maxLenTitol;
        case "aula": 
            return regexAula.test(valor);
        case "prioritat": 
            return PRIORITATS.includes(valor);
        case "estat": 
            return ESTATS.includes(valor);
        default:
            return false;
    }
}

function validarIncidencia(dades) {
    const errors = {};

    Object.entries(dades).forEach(([clau, valor]) => {
        if (clau != "descripcio" && !validarDada(clau, valor)) {
            errors[clau] = msgError[clau];
        }
    });

    return errors;
}

class ErrorApi extends Error {
    constructor(missatge, status = 0, errors = {}) {
        super(missatge);
        this.name = "ErrorApi";
        this.status = status;
        this.errors = errors;
    }
}

export { ErrorApi, validarIncidencia };