function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito");

    if (carritoGuardado === null)
    {
        return [];
    }
    return JSON.parse(carritoGuardado);
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");

    let elementoTotal = document.getElementById("valor-final");

    let carrito = obtenerCarrito();

    while(tabla.rows.length > 1)
    {
        tabla.deleteRow(1);
    }

    let total = 0;

    carrito.forEach(producto => {
        if (producto.cantidad >= 1)
        {
            let fila = document.createElement("tr");

            let precioNumerico = Number(producto.precio.replace("$", ""));
            let subtotal = precioNumerico * producto.cantidad;

            total += subtotal;

            fila.innerHTML = `
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.precio}</td>
                `;

            tabla.appendChild(fila);
        }
    });

    if (elementoTotal)
    {
        elementoTotal.textContent = "El valor final a pagar es de: $" + total;
    }
}

cargarProductosCarrito();

function limpiarCarrito() 
{

    localStorage.removeItem("carrito");

    alert("Carrito limpiado correctamente");

    cargarProductosCarrito();
}
