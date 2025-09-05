
// Este array contiene la lista de todos los amigos
// que se han agregado. Es la única fuente de datos.
let amigos = [];


// --- Funciones invocadas desde el HTML ---

function agregarAmigo() {
  
    const inputAmigo = document.getElementById('amigo');
    const nombre = inputAmigo.value.trim();


    if (nombre === '') {
        alert('Por favor, escribe un nombre válido.');
        return; // 'return' detiene la ejecución aquí.
    }

    // Validación B: Si el nombre ya existe en la lista, lo notificamos para evitar duplicados.
    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado. Por favor, intenta con uno diferente.');
        inputAmigo.value = ''; // Limpiamos el campo para facilitar la corrección.
        return;
    }
    amigos.push(nombre);
    actualizarListaVisual();
    inputAmigo.value = '';
    inputAmigo.focus();
}
function sortearAmigo() {
    // Paso 1: Validar que haya suficientes personas para realizar un sorteo justo.
    if (amigos.length < 2) {
        alert('Debes agregar al menos dos amigos para poder realizar el sorteo.');
        return;
    }

    // Paso 2: Realizar el sorteo.
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];
    // Paso 3: Mostrar el resultado en la pantalla.
    const resultadoUI = document.getElementById('resultado');
    resultadoUI.innerHTML = `<li>¡El amigo secreto es: ${amigoSecreto}!</li>`;
}
function actualizarListaVisual() {
    // Paso 1: Obtener el elemento <ul> donde se mostrarán los nombres.
    const listaAmigosUI = document.getElementById('listaAmigos');
    
    // Paso 2: Limpiar la lista actual. Esto es CRUCIAL para evitar que los nombres
    // se repitan en la pantalla cada vez que agregamos uno nuevo.
    listaAmigosUI.innerHTML = '';

    // Paso 3: Recorrer nuestro array 'amigos' y crear un elemento <li> por cada nombre.
    for (let amigo of amigos) {
        // Creamos un elemento <li> en memoria.
        const elementoLista = document.createElement('li');
        // Le asignamos el nombre del amigo como su texto.
        elementoLista.textContent = amigo;
        // Lo añadimos como hijo a nuestra <ul> en el HTML.
        listaAmigosUI.appendChild(elementoLista);
    }
}