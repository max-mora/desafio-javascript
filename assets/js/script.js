
const precio = 400000;


const precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;


const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");


const botones = document.querySelectorAll("button");
const botonMas = botones[0];
const botonMenos = botones[1];


let cantidad = 0;


function actualizarTotal() {
  totalSpan.innerHTML = (precio * cantidad).toLocaleString("es-CL"); // Formato con miles
  cantidadSpan.innerHTML = cantidad;
}


botonMas.addEventListener("click", () => {
  cantidad++;
  actualizarTotal();
});

botonMenos.addEventListener("click", () => {
  if (cantidad > 0) {
    cantidad--;
    actualizarTotal();
  }
});


actualizarTotal();
