const equation = document.getElementById("equation");
const result = document.getElementById("result");

// --- Botones de número --- //

const btnsNum = document.getElementsByClassName("btnNum");

btnsNum.forEach(btnNum => {
    btnNum.addEventListener("click", () => {
        equation.textContent += btnNum.textContent; 
    });
});

// --- Botones de operador --- //

const btnsOperator = document.getElementsByClassName("btnOperator");

btnsOperator.forEach(btnOp => {
    btnOp.addEventListener("click", () => {
        // operadores reconocidos
        const OPERATORS = ["+", "-"]; 
        // reemplazar operador si ya hay alguno
        let operatorReplaced = false;
        for (let i = 0; i < OPERATORS.length; i++) {
            if (equation.textContent.includes(OPERATORS[i])) {
                equation.textContent.replace(OPERATORS[i], btnOp.textContent);
                operatorReplaced = true;
                break;
            } 
        }
        // añadir operador si no hay ninguno
        if (!operatorReplaced) {
            equation.textContent += ` ${btnOp.textContent} `;
        }
    });
});

// --- Botón de calcular --- //

const btnCalculate = document.getElementById("btnCalculate");

btnCalculate.addEventListener("click", () => {
    // parsear ecuación
    const equationTxt = equation.textContent;
    const equationParsed = equationTxt.split(" ");

    const n0 = parseInt(equationParsed[0]);
    const op = equationParsed[1];
    const n1 = parseInt(equationParsed[2]);
    // calcular resultado
    let nResult = null;
    switch (op) {
        case "+": nResult = n0 + n1; break;            
        case "-": nResult = n0 - n1; break;
    }
    // mostrar
    equation.textContent = "";
    result.textContent = nResult.toString();
});

// --- Botón de limpiar --- //

const btnClear = document.getElementById("btnClear");

btnClear.addEventListener("click", () => {
    equation.textContent = "";
    result.textContent = "";
});