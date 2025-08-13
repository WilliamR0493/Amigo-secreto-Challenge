// Lista para almacenar los nombres de los amigos
let listaAmigos = [];

// Obtener elementos del DOM
const inputAmigo = document.getElementById('amigo');
const listaAmigosElement = document.getElementById('listaAmigos');
const resultadoElement = document.getElementById('resultado');
const botonSortear = document.querySelector('.button-draw');

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const nombreAmigo = inputAmigo.value.trim(); // Eliminar espacios en blanco al inicio/final

    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }

    // Agregar el nombre al array
    listaAmigos.push(nombreAmigo);

    // Actualizar la lista visual en el HTML
    actualizarListaAmigos();

    // Limpiar el campo de entrada
    inputAmigo.value = '';
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    listaAmigosElement.innerHTML = ''; // Limpiar la lista antes de actualizar

    // Crear un elemento <li> por cada amigo ingresado
    listaAmigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${amigo}`;
        listaAmigosElement.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    // Validar que haya al menos un amigo en la lista
    if (listaAmigos.length === 0) {
        alert('Agrega al menos un amigo para sortear.');
        return;
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[indiceAleatorio];

    // Mostrar el resultado 
    resultadoElement.innerHTML = `<li>¡El amigo secreto es: <strong>${amigoSecreto}</strong>! </li>`;
}

// Evento para el botón "Sortear" 
botonSortear.addEventListener('click', sortearAmigo);

// Permitir agregar amigos con la tecla "Enter"
inputAmigo.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});
