// Mostrar y ocultar categorías
function mostrar(id){

    let contenido = document.getElementById(id);

    if(contenido.style.display=="block"){
        contenido.style.display="none";
    }else{
        contenido.style.display="block";
    }

}

// Mostrar y ocultar información de cada plato
function plato(id){

    let detalle = document.getElementById(id);

    if(detalle.style.display=="block"){
        detalle.style.display="none";
    }else{
        detalle.style.display="block";
    }

}

// Mensaje de bienvenida
window.onload=function(){

    alert("🍽️ Bienvenido a Restaurante Todo en Uno. Esperamos que disfrutes nuestro menú.");

}

