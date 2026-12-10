//Bienvenido al simulador 
alert("Bienvenido a ALEXA Store")

// Solicitud de datos 
const nombre= prompt("Ingresa tu nombre")
const producto= prompt("¿Que producto deseas comprar?")
const precio = parseFloat(prompt("Ingresá el precio unitario sin puntos ni comas (ej.: 15000):"));
let cantidad= parseInt(prompt("ingresa la cantidad de unidades"))

// Precesamiento de datos 
const total= precio * cantidad;

// Concatenacion de texto 
const mensaje= "Hola " + nombre + 
",seleccionaste  " + cantidad + 
" unidades de " + producto + 
".El importe total es de $" + total 

// Visualizaciones de resultados 

console.log("Cliente:" + nombre);
console.log("Producto:" + producto); 
console.log("Precio unitario: $" + precio);
console.log("Cantidad:" + cantidad);
console.log("Total de la compra: $" + total );
alert(mensaje);








