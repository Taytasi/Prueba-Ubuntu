function agregarProducto() {
    let nombre = document.getElementById("productoInput").value.trim();
    let cantidad = document.getElementById("cantidadInput").value.trim();
    let categoria = document.getElementById("categoriaInput").value;

    if (nombre === "" || cantidad === "") {
        alert("Por favor ingresa todos los datos.");
        return;
    }

    let tabla = document.getElementById("tablaProductos");
    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${nombre}</td>
        <td><input type="number" class="cantidad-input" value="${cantidad}" min="1"></td>
        <td>${categoria}</td>
        <td><button class="delete-btn" onclick="eliminarProducto(this)">❌</button></td>
    `;

    tabla.appendChild(fila);

    document.getElementById("productoInput").value = "";
    document.getElementById("cantidadInput").value = "";
    document.getElementById("categoriaInput").selectedIndex = 0;
}

function eliminarProducto(boton) {
    boton.parentElement.parentElement.remove();
}

