//Boton de agradecimiento por donar

document.getElementById("boton2").onclick = function (){
    alert('¡Gracias por donar a AdoptaTuÁrbol!');
}

//Botones para adoptar un arbol

document.getElementById("adoptar1").onclick = function (){
    this.style.backgroundColor = "rgba(2, 85, 20, 1)";
    this.innerText = "Adoptado";
    this.style.color = "white";
}
 
document.getElementById("adoptar2").onclick = function (){
    this.style.backgroundColor = "rgba(2, 85, 20, 1)";
    this.innerText = "Adoptado";
    this.style.color = "white";
}
document.getElementById("adoptar3").onclick = function (){
    this.style.backgroundColor = "rgba(2, 85, 20, 1)";
    this.innerText = "Adoptado";
    this.style.color = "white";
}
document.getElementById("adoptar4").onclick = function (){
    this.style.backgroundColor = "rgba(2, 85, 20, 1)";
    this.innerText = "Adoptado";
    this.style.color = "white";
}

//Linea de codigo para que cambie el texto según lo que se seleccione en el select

document.getElementById ("select").onchange = function (){
    document.getElementById ("texto-cambio").innerText = this.value;
}