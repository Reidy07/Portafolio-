
//Ejercicio 1
function mostrarMes() {
    let meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    document.getElementById("resultado").textContent = "El mes en la posición seis es: " + meses[5];
}


//Ejercicio 2
function mostrarBienvenida() {
    let nombre = document.getElementById("nombre").value.trim();
    
    if (nombre !== "") {
        document.getElementById("mensaje").textContent = `Bienvenido ${nombre}, al sistema de consulta.`;
    } else {
        document.getElementById("mensaje").textContent = "Por favor, ingrese su nombre.";
        document.getElementById("mensaje").style.color = "red";
    }
}

//Ejercicio 3
function verificarEdad() {
    let edad = document.getElementById("edad").value.trim();
    let mensaje2 = document.getElementById("mensaje2");

    if (edad === "" || isNaN(edad) || edad <= 0) {
        mensaje2.textContent = "Por favor, ingrese una edad válida.";
        mensaje2.style.color = "red";
        return;
    }

    edad = parseInt(edad);

    if (edad >= 18) {
        mensaje2.textContent = "Usted tiene acceso a todos nuestros servicios.";
        mensaje2.style.color = "green";
    } else {
        mensaje2.textContent = "Usted tiene acceso a servicios limitados.";
        mensaje2.style.color = "orange";
    }

    
}


//Ejercicio 4
function generarTabla() {
    let numero = document.getElementById("numero").value.trim();
    let resultado = document.getElementById("tablaResultado");

    // Validar si el número está en el rango permitido
    if (isNaN(numero) || numero < 1 || numero > 10) {
        resultado.innerHTML = "<span style='color: red;'>Ingrese un número válido entre 1 y 10.</span>";
    } else {
        numero = parseInt(numero);
        let tabla = "";
        
        for (let i = 1; i <= 12; i++) {
            tabla += `${i} x ${numero} = ${i * numero} <br>`;
        }

        resultado.innerHTML = tabla;
    }

    // Mostrar el modal
    let modal = new bootstrap.Modal(document.getElementById('tablaModal'));
    modal.show();
}


