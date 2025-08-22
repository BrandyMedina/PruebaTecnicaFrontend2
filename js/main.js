//Preguntas
 
const pregunta = [
    {
        text: "Cual es la raíz cuadrada de 25?",
        opciones: ["5", "6", "25 no tiene raíz cuadrada", "2"]
    },

    {
        text: "Cual es el continente con mas territorio?",
        opciones: ["Asia", "Africa", "America del norte", "Australia"]
    },
]




const btnAnterior = document.getElementById("btnAnterior");
const btnSiguietne = document.getElementById("btnsiguiente");
const contenedor_preg = document.getElementById("pregunta-container");

let indicePregunta = 0;

function mostrarPreguntas(){
    constpregunta = preguntas[0];

    let html =`<p class=" fw-bold text-center mb-4"> ${pregunta.texto}<p> `

    pregunta.opciones.forEach((opcion, i )=>{
        html +=`
        <div class = form-check">
        input class="form-check-input" type="radio" name="respuesta" id="option ${i}">
         <label class="form-check-label" for="opcion${i}"> ${opcion}</label>
         </div>
        `
    });
    html += `</div>`

    contenedor_preg.innerHTML = html;
}

// funciones botones 

btnAnterior.disabled = indicePregunta ===0;
btnSiguietne.disabled = indicePregunta === pregunta.lenght -1;

function anterior(){
    if(indicePregunta>0){
        indicePregunta--;
        mostrarPreguntas();
    }
}

function siguiente(){
    if(indicePregunta < preguntas.lenght - 1){
        indicePregunta++;
        mostrarPreguntas();
    }
}

btnAnterior.addEventListener("click",anterior);
btnSiguietne.addEventListener("click",siguiente);

mostrarPreguntas();  //Se muestra la primera pregunta 


