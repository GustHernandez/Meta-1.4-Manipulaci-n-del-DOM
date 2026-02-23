/*
 * Ejercicio 1
 */
// Se modifica el contenido del id "titulo" por "¡Manipulación del DOM!"
document.getElementById("titulo").innerHTML = "¡Manipulación del DOM!";

// Se cambia el color del texto de la clase párrafo a color azul
let elementosParrafo = document.getElementsByClassName("parrafo");
for (let i = 0; i < elementosParrafo.length; i++) {
    elementosParrafo[i].style.color = "blue";
}
// Se modifica el contenido del primer elemento de la lista a "Elemento Modificado"
let elementosLista = document.querySelector("#lista li");
elementosLista.textContent = "Elemento Modificado"; 

/* 
 * Ejercicio 2 
 */
// Se crea un nuevo elemento de lista con el texto "Elemento 3" y se agrega al final de la lista
let lista = document.querySelector("#lista");
let nuevoElemento = document.createElement("li")
nuevoElemento.textContent = "Elemento 3";
lista.appendChild(nuevoElemento);

// Se crea un nuevo párrafo con el texto "Este es un párrafo nuevo" y se agrega después del segundo párrafo
let parrafo = document.querySelectorAll(".parrafo");
let nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un párrafo nuevo";
parrafo[1].appendChild(nuevoParrafo);

// Se elimina el segundo elemento de la lista
let eliminarElemento = document.querySelector("#lista");
let items = lista.children;
lista.removeChild(items[1]);

/* 
 * Ejercicio 3
 */

// Se crea una función que cambia el color del fondo de la página por un color aleatorio
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }  
    return color; 
}
// Cada vez que se presiona el botón, se llama la función para cambiar el color de fondo
let boton = document.getElementById("boton");
boton.addEventListener("click", function() {
    document.body.style.backgroundColor = getRandomColor();
});

/* 
 * Ejercicio 4
 */
// Se cambia el tamaño de fuente del título a 48px
document.getElementById("titulo").style.fontSize = "48px";
let elementoParrafo = document.querySelector(".parrafo"); 
// Se agrega un borde rojo de 2px al primer párrafo
elementoParrafo.style.border = "2px solid red";
// Se cambia el estilo de la lista para que los elementos se muestren en línea y sin viñetas
lista.style.listStyle = "none";
lista.style.padding = "0px";
// Se muestra los elementos de la lista de forma horizontal
for (let i = 0; i < items.length; i++) {
    items[i].style.display = "inline-block";
}