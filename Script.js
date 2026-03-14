const loginForm= document.getElementById('loginForm');
const loginError= document.getElementById('loginError');
const loginButton= document.getElementById('loginButton');
const loginInterface= document.getElementById('loginInterface');
const clientInterface= document.getElementById('clientInterface');

const cajaInterface = document.getElementById('cajaInterface'); 
const adminInterface = document.getElementById('adminInterface');



function checkCredentials(username, password) {

    
    if (username=="ClienteUCV"&&password=="Central_123") {
       
        window.location.href = "Client.html"
       return true;

    }else if(username=="caja_01"&&password=="Cajero#123") {

        window.location.href="Caja.html";
        return true;

    }else if(username=="adminRoot"&&password=="cafetinAdmin") {

        window.location.href="admin.html";
        return true;

    }else{
        loginError.style.display="block";
        return false;
    }
}

if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const usernameValue = document.getElementById('usernameInput').value;
        const passwordValue = document.getElementById('passwordInput').value;
        checkCredentials(usernameValue, passwordValue);
    });
}

//RETORNO
document.addEventListener('click', function(event) {
    if (event.target.id == 'btnLogOut') {
        
        if (confirm("¿Estás seguro de que deseas salir?")) {
            window.location.href = "index.html"; 
        }
    }
});




// Interfaz Caja
let totalCaja = 0;
let itemsCaja = [];

document.addEventListener('click', function(event) {
    
    
    if (event.target.classList.contains('btn-producto')) {
        const nombre = event.target.getAttribute('data-nombre');
        const precio = parseFloat(event.target.getAttribute('data-precio'));

        totalCaja += precio;
        itemsCaja.push(nombre);

        const montoElemento = document.getElementById('montoCobrar');
        const listaElemento = document.getElementById('listaPedido');

        if (montoElemento) montoElemento.innerText = `$${totalCaja.toFixed(2)}`;
        if (listaElemento) listaElemento.innerText = itemsCaja.join(", ");
    }

    
    if (event.target.id == 'btnEmitirRecibo') {
        if (totalCaja == 0) {
            alert("No hay productos marcados");
            return;
        }

        const confirmacion = document.getElementById('reciboConfirmacion');
        if (confirmacion) {
            confirmacion.innerText = `¡Recibo emitido! Total: $${totalCaja.toFixed(2)} ¡Muchas Gracias por su Compra!`;
            confirmacion.style.display = 'block';
        }

        resetearCaja();
    }
});

function resetearCaja() {
    totalCaja = 0;
    itemsCaja = [];
    const monto = document.getElementById('montoCobrar');
    const lista = document.getElementById('listaPedido');
    
    if (monto) monto.innerText = "$0.00";
    if (lista) lista.innerText = "Esperando productos...";
}








//Interfaz Admin

document.addEventListener('submit', function(event) {
    if (event.target.id == 'formAgregar') {
        event.preventDefault();

        const nombre = document.getElementById('nombreNuevo').value;
        const precio = document.getElementById('precioNuevo').value;
        const url = document.getElementById('urlImagen').value;
        const tabla = document.getElementById('TablaAdmin'); 

        if (tabla) {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td><img src="${url}" class="img-tabla" onerror="this.src='https://via.placeholder.com/50'"></td>
                <td>${nombre}</td>
                <td>$${parseFloat(precio).toFixed(2)}</td>
                <td><span class="tag-activo">Activo</span></td>
                <td><button class="btn-borrar-fila">Eliminar</button></td>`;
            tabla.appendChild(fila);
            event.target.reset();
        }
    }
});

document.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-borrar-fila')) {
        const fila = event.target.closest('tr');
        if (confirm("¿Eliminar este producto?")) {
            fila.remove();
        }
    }

    if (event.target.id == 'btnEliminar') {
        const lista = document.getElementById('listaEliminar');
        const productoNombre = lista.value.toLowerCase().trim();
        const tabla = document.getElementById('TablaAdmin');
        const filas = tabla.getElementsByTagName('tr');

        let encontrado = false;

        for (let i = 0; i < filas.length; i++) {
            const nombreEnTabla = filas[i].cells[1].innerText.toLowerCase().trim();

            if (nombreEnTabla == productoNombre) {
                if (confirm(`¿Eliminar ${filas[i].cells[1].innerText} del inventario?`)) {
                    filas[i].remove();
                    encontrado = true;
                }
                break; 
            }
        }
    }
});