const app = document.getElementById('app'); // seleccionando el elemento de html con id app

// arreglo de nombres y selección aleatoria al cargar la página
const nombres = ['Paola', 'Marisol', 'Ana', 'Carlos', 'Luis'];
const nombre = nombres[Math.floor(Math.random() * nombres.length)];

// añadir un h1 al div del app con el nombre aleatorio
const cabecera = document.createElement('h1');
cabecera.textContent = `Hola ${nombre}, Bienvenido a mi proyecto con Vite y JavaScript`;
cabecera.style.color = 'pink';
app.appendChild(cabecera);

// agregar un párrafo al div usando el mismo nombre
const parrafo = document.createElement('p');
parrafo.textContent = `Hola ${nombre}, Bienvenido a mi proyecto con Vite y JavaScript`;
parrafo.style.color = 'blue';
app.appendChild(parrafo);

// agregar varias etiquetas al mismo tiempo usando el nombre aleatorio
const contenido = `
  <div class="mensaje">
    <h2>Bienvenido a mi proyecto ${nombre}</h2>
    <p>Este proyecto es utilizando Vite con JavaScript...</p>
  </div>
`;
const contenedor = document.createElement('div');
contenedor.innerHTML = contenido;
app.appendChild(contenedor);

//tarea implementar que cada vez que cargue un nombre de usuario del arreglo nombres solo muestre un nombre de forma aleatoria


//Eventos 
const htmlContenedorCounter = `
<div>
 <h2>Contador</h2>
  <p id="counter-value">0</p>
 <button id="Incrementar-btn">Incrementar</button>
 <button id="Decrementar-btn">Decrementar</button>
</div>
`
const counterContenedor = document.createElement('div');
counterContenedor.innerHTML = htmlContenedorCounter;
app.appendChild(counterContenedor);

let counter = 0;
const counterValue = document.getElementById('counter-value');
const incrementarBtn = document.getElementById('Incrementar-btn');
const decrementarBtn = document.getElementById('Decrementar-btn');

incrementarBtn.addEventListener('click', () => {
  counter++;
  counterValue.textContent = counter;
});

decrementarBtn.addEventListener('click', () => {
  counter--;
  counterValue.textContent = counter;
});

