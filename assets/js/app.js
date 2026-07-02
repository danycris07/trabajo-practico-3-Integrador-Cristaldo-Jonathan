
let todosLosPersonajes = [];
const urlBase = "https://cdn.thesimpsonsapi.com/500";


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
                       <button class="btn btn-success" onclick="traerUnPersonaje(${p.id})">Ver detalle</button>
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

const traerUnPersonaje = async (id) => {
    try {
        let respuesta = await fetch("https://thesimpsonsapi.com/api/characters/" + id);
        let datos = await respuesta.json();
        abrirModal(datos); // Acá ya llamás a la función que vamos a crear en el siguiente commit
    } catch (error) {
        alert("Error al buscar detalle.");
    }
};
const abrirModal = (p) => {
    const spanNombre = document.getElementById("mNombre");
    spanNombre.innerText = p.name;
    const imgModal = document.getElementById("mImagen");
    imgModal.src = urlBase + p.portrait_path;
    const spanEdad = document.getElementById("mEdad");
    spanEdad.innerText = p.age + " / " + p.birthdate;
    const spanGenero = document.getElementById("mGenero");
    spanGenero.innerText = p.gender;
    const spanOcupacion = document.getElementById("mOcupacion");
    spanOcupacion.innerText = p.occupation;
    const spanEstado = document.getElementById("mEstado");
    spanEstado.innerText = p.status;
    const spanFrase = document.getElementById("mFrase");
    spanFrase.innerText = (p.phrases && p.phrases.length > 0) ? p.phrases[0] : "No tiene frase.";

    const divModal = document.getElementById("modalPersonaje");
    const ventanaModal = new bootstrap.Modal(divModal);
    ventanaModal.show();
};