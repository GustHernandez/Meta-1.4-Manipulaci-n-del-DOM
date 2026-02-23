/*
 * Ejercicio 1
 */
document.getElementById("titulo").innerHTML = "!Manipulación del DOM!";

let elementosParrafo = document.getElementsByClassName("parrafo");
for (let i = 0; i < elementosParrafo.length; i++) {
    elementosParrafo[i].style.color = "blue";
}

let elementosLista = document.querySelector("#lista li");
elementosLista.textContent = "Elemento Modificado"; 

/* 
 * Ejercicio 2 
 */
let lista = document.querySelector("#lista");
let nuevoElemento = document.createElement("li")
nuevoElemento.textContent = "Elemento 3";
lista.appendChild(nuevoElemento);

let parrafo = document.querySelectorAll(".parrafo");
let nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un párrafo nuevo";
parrafo[1].appendChild(nuevoParrafo);

let eliminarElemento = document.querySelector("#lista");
let items = lista.children;
lista.removeChild(items[1]);

/* 
 * Ejercicio 3
 */

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }  
    return color; 
}
let boton = document.getElementById("boton");
boton.addEventListener("click", function() {
    document.body.style.backgroundColor = getRandomColor();
});

/* 
 * Ejercicio 4
 */

document.getElementById("titulo").style.fontSize = "48px";
let elementoParrafo = document.querySelector(".parrafo"); 
elementoParrafo.style.border = "2px solid red";

lista.style.listStyle = "none";
lista.style.padding = "0px";

for (let i = 0; i < items.length; i++) {
    items[i].style.display = "inline-block";
}