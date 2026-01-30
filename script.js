const btnA1 = document.querySelector("#btnA1");
const divA1 = document.querySelector("#a1");

const btnA2 = document.querySelector("#btnA2");
const divA2 = document.querySelector("#a2");

const btnA3 = document.querySelector("#btnA3");
const divA3 = document.querySelector("#a3");

const btnA4 = document.querySelector("#btnA4");
const divA4 = document.querySelector("#a4");

function siONo(condicion) {
  return condicion ? "si" : "no";
}

btnA1.addEventListener("click", () => {
  let precio = 2;

  let cantidad = 4 + 1;
  let total = precio + cantidad;

  const parrafo = document.createElement("p");
  divA1.appendChild(parrafo);
  parrafo.textContent =
    "precio: " + precio + " cantidad:  " + cantidad + ", total: " + total;
});

btnA2.addEventListener("click", () => {
  let edad = 2;
  let mayorEdad = false;
  let carnet = false;
  let puedeConducir = false;

  if (edad > 17) {
    mayorEdad = true;
  }

  if (carnet) {
    puedeConducir = true;
  }

  const parrafo = document.createElement("p");
  divA2.appendChild(parrafo);
  ((parrafo.textContent =
    "edad: " +
    edad +
    ", " +
    siONo(mayorEdad) +
    " es mayor de edad, " +
    siONo(carnet) +
    " + tiene carnet, "),
    siONo(puedeConducir) + " + puede conducir");
});

btnA3.addEventListener("click", () => {
  let x = 5;
  let y = x++;

  const parrafo1 = document.createElement("p");
  divA3.appendChild(parrafo1);
  parrafo1.textContent = "X: " + x + " Y: " + y;

  x = 5;
  y = ++x;

  const parrafo2 = document.createElement("p");
  divA3.appendChild(parrafo2);
  parrafo2.textContent = "X: " + x + " Y: " + y;

  const parrafo3 = document.createElement("p");
  divA3.appendChild(parrafo3);
  parrafo3.textContent = x + " + " + y + " x 3 =";
  parrafo3.textContent += x + y * 3;

  const parrafo4 = document.createElement("p");
  divA3.appendChild(parrafo4);
  parrafo4.textContent = "(" + x + " + " + y + ")" + " x 3 =";
  parrafo4.textContent += (x + y) * 3;
});

btnA4.addEventListener("click", () => {
  let Cadena = "El numero es ";
  let Numero = 1;

  const parrafo1 = document.createElement("p");
  divA4.appendChild(parrafo1);
  parrafo1.innerHTML = Cadena+Numero;
  parrafo1.innerHTML +=  "<br>El tipo de resultado es " + typeof(Cadena+Numero);

});

