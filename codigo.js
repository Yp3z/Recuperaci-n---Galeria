const boton1 = document.getElementById("btn1");
const boton2 = document.getElementById("btn2");
const boton3 = document.getElementById("btn3");

const imagen = document.querySelector("img");
const texto = document.getElementById("descripcion");

boton1.addEventListener("click", sonic);
boton2.addEventListener("click", shadow);
boton3.addEventListener("click", silver);

function sonic() {
  imagen.setAttribute("src", "./img/sonic.png");
  texto.innerText = "Sonic El Erizo es el protagonista principal de la saga de videojuegos del mismo nombre y la mascota de Sega. Él es un erizo antropomórfico nacido con la habilidad de correr más rápido que el sonido, de allí su nombre. Desde que inició su batalla contra la injusticia, Sonic ha sido el vencedor y es reconocido a nivel mundial por haber salvado al mundo incontables veces.";
}

function shadow() {
  imagen.setAttribute("src", "./img/shadow.png");
  texto.innerText = "Shadow El Erizo es un personaje ficticio de la franquicia de videojuegos de Sonic the Hedgehog; un ser hibrido creado a base de un Erizo/Black Arm antropomórfico negro. Shadow fue creado como la Forma de Vida Definitiva por Gerald Robotnik, usando el ADN de Black Doom, y es el resultado final del Proyecto Shadow.";
}

function silver() {
  imagen.setAttribute("src", "./img/silver.png");
  texto.innerText = "Silver El Erizo es un personaje ficticio en la serie Sonic the Hedgehog. Es un erizo antropomórfico proveniente de al menos 200 años en el futuro, capaz de viajar entre el futuro y pasado para proteger su línea temporal. Para su misión, Silver hace uso de su telequinésis, una habilidad que le permite mover objetos con el poder de su mente.";
}


const img = document.querySelector(".img img");

img.addEventListener("mousemove" , function(e){
posX = e.clientX /4
posY = e.clientY /30

img.style.left = posX + "px"
img.style.top = posY + "px"

})

const conte = document.querySelector(".contenedor");

conte.addEventListener("mousemove" , function(e){
posX = e.clientX /2
posY = e.clientY /20

conte.style.left = posX + "px"
conte.style.top = posY + "px"

})



