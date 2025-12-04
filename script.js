document.getElementById("calcularBtn").addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value;
    const nacimiento = document.getElementById("nacimiento").value;

    if(nombre === "" || nacimiento === ""){
        document.getElementById("resultado").innerText = "Por favor, completa todos los campos.";
        return;
    }

    const añoActual = new Date().getFullYear();
    const edad = añoActual - Number(nacimiento);

    const mensaje = `Hola, ${nombre}. Tienes ${edad} años.`;
    document.getElementById("resultado").innerText = mensaje;
});
