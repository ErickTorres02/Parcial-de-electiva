const prompt = require('prompt-sync')();

const IVA = 0.19;

let Productos = [];
console.log("===  REGISTRO DE VENTAS ===\n");

function validarNumero(texto) {
    let num;
    let Valido = false;
    while (!Valido) {
        num = parseFloat(prompt(texto));

        if (isNaN(num) || num <= 0) {
            console.log("⚠️ Error: Ingrese un numero valido mayor a cero.");
        } else {
            Valido = true;
        }
    }
    return num;

}

function agregarProductos() {
    let continuar = true;
    let contador = 1;
    while (continuar) {
        console.log(`\n--- Producto ${contador} ---`);

        const nombre = prompt(" Nombre: ");
        const precio = validarNumero(" Precio: ");
        const cantidad = validarNumero(" Cantidad: ");

        const parcial = precio * cantidad;

        const prod= {
            nombre: nombre,
            precio: precio,
            cantidad: cantidad,
            total: parcial
        };

        Productos.push(prod);
        console.log(`✓  Total: $${parcial.toFixed(2)}`);

        const resp = prompt("\n¿Desea agregar otro producto? (s/n): ").toLowerCase();
        if (resp !== 's' && resp !== 'si') {
            continuar = false;
        }
        contador++;
    }
}

function mostrarProductos() {
    console.log("\n=== PRODUCTOS REGISTRADOS ===");
    for (let i = 0; i < Productos.length; i++) {
        console.log(`${(i + 1)}. ${Productos[i].nombre} - Precio: $${Productos[i].precio.toFixed(2)} - Cantidad: ${Productos[i].cantidad} - Total: $${Productos[i].total.toFixed(2)}`);
    }
}   

function calcular() {
    let sub = 0;

    for (let i = 0; i < Productos.length; i++) {
        sub = sub + Productos[i].total;
    }

    const impuesto = sub * IVA;
    const Pagar = sub + impuesto;

    console.log("\n=== RESUMEN  ===");
    console.log(`\nSubtotal: $${sub.toFixed(2)}`);
    console.log(`IVA (19%): $${impuesto.toFixed(2)}`);
    console.log(`-----------------------`);
    console.log(`TOTAL A PAGAR:  $${Pagar.toFixed(2)}`);
}

function iniciar() {
    agregarProductos();

    if (Productos.length == 0) {
        console.log("\nNo se registraron productos. Saliendo del sistema.");
        return;
    }

    mostrarProductos();
    calcular();

    console.log("\nGracias por su compra.");
}

iniciar();