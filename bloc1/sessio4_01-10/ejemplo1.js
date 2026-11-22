const buttonEnviar = document.getElementsByTagName("button")[0];

buttonEnviar.addEventListener("click", () => {
    const inputNombre = document.getElementById("nombre");
    const nombre = inputNombre.value;

    const h2Data = document.getElementsByTagName("h2")[0];
    
    h2Data.innerText = nombre;
});
