function generarTabla() {
    let numero = document.getElementById("numero").value;
    let tablaContainer = document.getElementById("tabla-container");

    if (numero === "") {
        tablaContainer.innerHTML = "<p class='text-danger'>Por favor, seleccione un número válido.</p>";
        return;
    }

    numero = parseInt(numero);
    let tablaHTML = `
        <div class="table-container">
            <table class="table table-bordered table-striped mt-3">
                <thead class="table-primary">
                    <tr>
                        <th>Multiplicación</th>
                        <th>Resultado</th>
                    </tr>
                </thead>
                <tbody>`;

    for (let i = 1; i <= 12; i++) {
        tablaHTML += `<tr><td>${i} x ${numero}</td><td>${i * numero}</td></tr>`;
    }

    tablaHTML += `</tbody></table></div>`;
    tablaContainer.innerHTML = tablaHTML;
}
