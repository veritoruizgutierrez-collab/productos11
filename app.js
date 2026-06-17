let productos = [];

const codigo = document.getElementById("codigo");
const nombre = document.getElementById("nombre");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const cantidad = document.getElementById("cantidad");

const tabla = document.getElementById("tablaProductos");

document.getElementById("guardar").addEventListener("click", guardarProducto);

document.getElementById("buscar").addEventListener("click", buscarProducto);

function guardarProducto(){

    if(
        codigo.value === "" ||
        nombre.value === "" ||
        categoria.value === "" ||
        precio.value === "" ||
        cantidad.value === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    const producto = {
        codigo: codigo.value,
        nombre: nombre.value,
        categoria: categoria.value,
        precio: precio.value,
        cantidad: cantidad.value
    };

    productos.push(producto);

    mostrarProductos();

    alert("Producto registrado correctamente");

    document.getElementById("productoForm").reset();
}

function mostrarProductos(){

    tabla.innerHTML = "";

    productos.forEach(producto => {

        tabla.innerHTML += `
            <tr>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>$${producto.precio}</td>
                <td>${producto.cantidad}</td>
            </tr>
        `;
    });
}

function buscarProducto(){

    const codigoBuscar =
    document.getElementById("buscarCodigo").value;

    const producto = productos.find(
        p => p.codigo === codigoBuscar
    );

    if(producto){

        alert(
            `Producto encontrado:
            ${producto.nombre}
            (${producto.categoria})`
        );

    }else{

        alert("Producto no encontrado");
    }
}