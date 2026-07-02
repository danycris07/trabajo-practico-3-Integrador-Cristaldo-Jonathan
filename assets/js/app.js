// Variables globales
let todosLosPersonajes = [];
const urlBase = "https://cdn.thesimpsonsapi.com/500";

// Funciones de Listado y Buscador
const limpiar = () => {
    const divTarjetas = document.getElementById("tarjetas");
    divTarjetas.innerHTML = "";
    const parrafoError = document.getElementById("error");
    parrafoError.innerText = "";
};

const dibujarTarjetas = (lista) => {
    limpiar();
    const divTarjetas = document.getElementById("tarjetas");
    if (lista.length === 0) {
        divTarjetas.innerHTML = "<p>No se encontraron personajes.</p>";
    }
    for (let i = 0; i < lista.length; i++) {
        let p = lista[i];
        let foto = urlBase + p.portrait_path;
        
        divTarjetas.innerHTML = divTarjetas.innerHTML + `
            <div class="col-4 mb-3">
                <div class="card h-100">
                    <img src="${foto}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${p.name}</h5>
                        <p class="card-text"><strong>Ocupación:</strong> ${p.occupation}</p>
                        <p class="card-text"><strong>Estado:</strong> ${p.status}</p>
                        <button class="btn btn-success">Ver detalle</button>
                    </div>
                </div>
            </div>
        `;
    }
};

const filtrar = () => {
    const inputBusqueda = document.getElementById("busqueda");
    let texto = inputBusqueda.value.toLowerCase();
    const parrafoError = document.getElementById("error");
    
    if (texto === "") {
        parrafoError.innerText = "Tiene que escribir un nombre para buscar";
        return;
    }

    let encontrados = [];
    for (let i = 0; i < todosLosPersonajes.length; i++) {
        if (todosLosPersonajes[i].name.toLowerCase().includes(texto)) {
            encontrados.push(todosLosPersonajes[i]);
        }
    }
    dibujarTarjetas(encontrados);
};

const traerPersonajes = async () => {
    try {
        let respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
        let datos = await respuesta.json();
        todosLosPersonajes = datos.results;
        dibujarTarjetas(todosLosPersonajes);
    } catch (error) {
        const parrafoError = document.getElementById("error");
        parrafoError.innerText = "Error al traer los personajes.";
    }
};

traerPersonajes();