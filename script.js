// ======= PÁGINA 1 =======
function bienvenidaPagina1() {
  alert("¡Bienvenido a la página principal!");
  let nombre = prompt("¿Cuál es tu nombre?");
  document.getElementById("mensaje").textContent = "¡Qué gusto tenerte aquí!";
  document.getElementById("nombreUsuario").textContent = `Bienvenido/a, ${nombre} 💕`;
}

// ======= PÁGINA 2 =======
function bienvenidaPagina2() {
  alert("Bienvenido a la Galería Coreana 💗");
  let edad = prompt("¿Cuántos años tienes?");
  if (edad > 20) {
    alert("Eres mayor de 20, ¡qué bien!");
  } else {
    alert("Eres menor de 20, ¡disfruta tu juventud!");
  }
}

// ======= PÁGINA 3 =======
function multiplicar() {
  let n1 = prompt("Ingrese el primer número:");
  let n2 = prompt("Ingrese el segundo número:");
  alert(`El resultado de la multiplicación es: ${n1 * n2}`);
}

function elevar() {
  let n = prompt("Ingrese un número:");
  alert(`El cuadrado de ${n} es ${n ** 2}`);
}

function restar() {
  let n1 = prompt("Ingrese el primer número:");
  let n2 = prompt("Ingrese el segundo número:");
  alert(`El resultado de la resta es: ${n1 - n2}`);
}
