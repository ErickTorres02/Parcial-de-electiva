const prompt = require('prompt-sync')();
let productos = [];

function pedirNumero(texto, permiteCero = false) {
    while (true) {
        const entrada = prompt(texto).trim();
        const normalizada = entrada.replace(',', '.');
        const num = parseFloat(normalizada);

        if (!Number.isFinite(num)) {
            console.log("⚠ Entrada inválida. Por favor, ingrese un número válido.");
            continue;
        }
        if (permiteCero) {
            if (num < 0) {
                console.log("⚠ Por favor, ingrese un número mayor o igual a cero.");
                continue;
            }
        } else {
            if (num <= 0) {
                console.log("⚠ Por favor, ingrese un número mayor a cero.");
                continue;
            }
        }
        return num;
    }

}

function agregarProducto() {
    console.log("\n--- Agregar Producto ---");
    const codigo = prompt("Ingrese el código del producto: ").trim();
    if (codigo === "") {
        console.log("⚠ El código no puede estar vacío.");
        return;
    }

   let existe = false;
   for (let i = 0; i < productos.length; i++) {
       if (productos[i].codigo === codigo) {
           existe = true;
           break;
       }
    }
    if (existe) {
        console.log("⚠ El codigo ya esta registrado.");
        return;
    }
   
    let nombre = prompt("Ingrese el nombre del producto: ").trim();
    if (nombre === "") {
        console.log("⚠ El nombre no puede estar vacío.");
        return;
    }

    const precio = pedirNumero("Ingrese el precio: ");
    const stock = Math.floor(pedirNumero("Cantidad en stock: ", true));
    const estado = stock > 0 ? "Disponible" : "Agotado";
    const nuevo = { codigo, nombre, precio, stock, estado };
    productos.push(nuevo);
    console.log("✔ Producto agregado exitosamente.");
}

function actualizarStock() {
    console.log("\n--- Actualizar Stock ---");
    const codigo = prompt("Ingrese el código del producto: ").trim();
    let producto = null;
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].codigo === codigo) {
            producto = productos[i];
            break;
        }
    }
    if (!producto) {
        console.log("⚠ Producto no encontrado.");
        return;
    }

    const nuevoStock = Math.floor(pedirNumero("Nuevo stock (entero >= 0): ", true));
    producto.stock = nuevoStock;
    producto.estado = nuevoStock > 0 ? "Disponible" : "Agotado";
    console.log("✔ Stock actualizado exitosamente.");

}

function listarProductos() {
    console.log("\n--- Lista de Productos ---");
    if (productos.length === 0) {
        console.log("No hay productos registrados.");
        return;
    }
      let ordenados = [];
      for (let i = 0; i < productos.length; i++) {
            ordenados.push(productos[i]);
      }
      for (let i = 0; i < ordenados.length - 1; i++) {
        for (let j = 0; j < ordenados.length - 1 - i; j++) {
            if (ordenados[j].nombre.toLowerCase() > ordenados[j + 1].nombre.toLowerCase()) {
                let temp = ordenados[j];
                ordenados[j] = ordenados[j + 1];
                ordenados[j + 1] = temp;
            }
        }
        }

        for (let i = 0; i < ordenados.length; i++) {
            const p = ordenados[i];
            console.log(`Código: ${p.codigo} | Nombre: ${p.nombre} | Precio: $${p.precio.toFixed(2)} | Stock: ${p.stock} | Estado: ${p.estado}`);
        }
     
}

function menu() {
    let salir = false;
    while (!salir) {
        console.log("\n--- MENU DE INVENTARIO ---");
        console.log("1. Agregar Producto");
        console.log("2. Actualizar Stock");
        console.log("3. Listar Productos");
        console.log("4. Salir");
        const opcion = prompt("Seleccione una opción (1-4): ").trim();

        switch (opcion) {
            case "1":
                agregarProducto();
                break;
            case "2":
                actualizarStock();
                break;
            case "3":
                listarProductos();
                break;
            case "4":
                salir = true;
                console.log("✔ Saliendo del sistema...");
                break;
            default:
                console.log("⚠ Opción inválida, seleccione una opción del 1 al 4.");
        }
    }
}

menu();