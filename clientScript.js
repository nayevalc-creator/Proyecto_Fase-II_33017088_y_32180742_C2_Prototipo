document.addEventListener('DOMContentLoaded', function(event) {

    console.log('DOM ready');

    console.log('URL actual:', window.location.pathname);


})

class Producto {

    constructor(nombre, precio, imagen, id) {

        this.nombre=nombre;
        this.precio=precio;
        this.imagen=imagen;
        this.id=id;

    }
};

let Carrito=[]; 



const botones=document.querySelectorAll('.btn-agregar'); 
const tarjetaProducto=document.querySelectorAll('.tarjetaProducto');
const contadorCarrito=document.getElementById('contadorCarrito');
const subtotalCarrito=document.getElementById('subtotalCarrito');
const listaCarrito=document.getElementById('listaCarrito');






botones.forEach(function(boton) {

    boton.addEventListener('click', function() {

        
        const tarjetaProducto = this.closest('.tarjetaProducto');
    

        let id=tarjetaProducto.id;
        


        nombreProducto=tarjetaProducto.querySelector('.nombreProducto').textContent;
        precioProducto=tarjetaProducto.querySelector('.precioProducto').textContent;
        imagenProducto=tarjetaProducto.querySelector('.imagenProducto');

        
        

        let nuevoProducto= new Producto(nombreProducto, precioProducto, imagenProducto.src, id);

        
        Carrito.push(nuevoProducto);

        ActualizarCarrito();
        

    })
})



function ActualizarCarrito() {

    contadorCarrito.textContent=Carrito.length;

    let subtotal=0

    Carrito.forEach(function(producto) {
        let precio = parseFloat(producto.precio.replace('$', ''));
        subtotal+=precio;
    })

    subtotalCarrito.textContent=subtotal.toFixed(2);

    if (Carrito.length==0) {
        listaCarrito.textContent='Carrito vacío';
        return;
    }
    let listaHTML= `<ul style="
        list-style: none; 
        padding: 0; 
        margin: 0; 
        margin-bottom: 30px; 
        display: grid; 
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); 
        gap: 20px;
    ">`;
    Carrito.forEach(function(producto) {

        listaHTML+=`<li id=${producto.id} class="item" style="
            list-style: none;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px 20px 0px 20px;
            text-align: center;
            background: white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            display: flex;
            flex-direction: column;
            align-items: center;
            "> 
        
            <img src="${producto.imagen}" width="150px" height="150px"> 
            <br></br>
            ${producto.nombre} 
            ${producto.precio}

            <button class="quitarProducto">-</button>

            <br></br>

        </li>`

        

        
    })

    listaHTML+="</ul>";
    listaHTML+=`<button id="botonPagar" style="
        padding: 10px 20px;
        border-radius: 20px;
        background-color: #25D366;
        font-weight: bold;
        font-size: 20px;
        color: white;
        border-color: #19b051;
        border-width: 3px;

        margin: 0;
        box-shadow: 0 4px 10px var(--texto);
    
    
    
    ">Pagar</button>`
    listaCarrito.innerHTML=listaHTML;

    
    

    


    const botonesQuitar=listaCarrito.querySelectorAll('.quitarProducto');

    

    

    

    if(botonesQuitar.length>0) {

        

        botonesQuitar.forEach(function(boton) {

            boton.style.backgroundColor='red';
            boton.style.borderRadius='100%';
            boton.style.color='white';
            boton.style.fontWeight='bold';
            boton.style.fontSize='20px';
            boton.style.width='2rem';
            boton.style.height='2rem';
            boton.style.borderSize='2px';
            boton.style.borderColor='white';

            boton.addEventListener('click', function() {

                

                let item=boton.closest('.item');
                let itemId=item.id;





                Carrito=Carrito.filter(producto => producto.id !== item.id);
                ActualizarCarrito();
                
                

            })
        })
    
    }

    const botonPagar=document.getElementById('botonPagar');
    if(botonPagar) {
        botonPagar.addEventListener('click', function() {

            

            
            let mensajeExito = document.createElement('h1');

            
            mensajeExito.textContent = 'Pago Exitoso';

            
            mensajeExito.style.cssText = `
                font-size: 20px;
                color: #19b051;
                font-weight: bold;
                margin: 10px 0px;
                text-align: center;
            `;

            
            let carrito = document.getElementById('carrito');
            carrito.appendChild(mensajeExito);

            
        })
    }
    }




    

    

















