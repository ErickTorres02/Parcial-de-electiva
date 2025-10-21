const prompt = require('prompt-sync')();
let misLibros = [];

function mostrarMenu() {
    console.log("\n=== MI BIBLIOTECA ===");
    console.log("1. Agregar Libro");
    console.log("2. Ver todos los Libros:");
    console.log("3. Buscar:");
    console.log("4. Salir");
}

function agregarLibro() {
    console.log("\n--- Agregar Nuevo Libro ---");

    let nombreLibro = prompt("Escribe el titulo: ");
    let nombreAutor = prompt("Escribe el autor: ");
    let añoPublicacion = prompt("En que año se publico: ");
    let codigoISBN = prompt("Escribe el ISBN: ");

    if (nombreLibro || nombreAutor || añoPublicacion || codigoISBN) {
        console.log("⚠️ Por favor, completa todos los campos.");
        return;
    }

    let añoNumero = Number(añoPublicacion);
    if (isNaN(añoNumero) || añoNumero <= 0) {
        console.log("⚠️ El año debe ser un número válido.");
        return;
    }

    for (let i = 0; i < misLibros.length; i++) {
        if (misLibros[i].ISBN === codigoISBN) {
            console.log("⚠️ Ya existe un libro con ese ISBN.");
            return;
        }

    }

    let LibroNuevo = {
        titulo: nombreLibro,
        autor: nombreAutor,
        año: añoNumero,
        ISBN: codigoISBN
    };

    misLibros.push(LibroNuevo);
    console.log(`✅ Libro "${nombreLibro}" agregado exitosamente.`);
}

function verTodosLosLibros() {
    console.log("\n--- Lista de Libros ---");
    if (misLibros.length === 0) {
        console.log("Aun no has agregado ningun libro.");
        return;
    }

    let librosOrdenaodos = [...mislibros];
    for (let i = 0; i < librosOrdenaodos.length - 1; i++) {
        for (let j = i + 1; j < librosOrdenaodos.length; j++) {
            if (librosOrdenaodos[i].titulo.toLowerCase() > librosOrdenaodos[j].titulo.toLowerCase()) {
                let temp = librosOrdenaodos[i];
                librosOrdenaodos[i] = librosOrdenaodos[j];
                librosOrdenaodos[j] = temp;
            }
        }
    }

    for (let i = 0; i < librosOrdenaodos.length; i++) {
        let libro = librosOrdenaodos[i];
       console.log(`\n${i + 1}. "${libro.titulo}"`);
        console.log(`   Autor: ${libro.autor}`);
        console.log(`   Año: ${libro.año}`);
        console.log(`   ISBN: ${libro.ISBN}`);
    }
}

function buscarEnBiblioteca() {
    console.log("\n--- Buscar Libro ---");
    let palabraBuscar = prompt("Escribe titulo o autor a buscar: ");
    if (!palabraBuscar || palabraBuscar.trim() === "") {
        console.log("⚠️ Debes escribir algo valido para buscar.");
        return;
    }

    palabraBuscar = palabraBuscar.toLowerCase().trim();
    let resultados = [];

    for (let i = 0; i < misLibros.length; i++) {
        let libro = misLibros[i];
        let tituloMin = libro.titulo.toLowerCase();
        let autorMin = libro.autor.toLowerCase();

        if (tituloMin.includes(palabraBuscar) || autorMin.includes(palabraBuscar)) {
            resultados.push(libro);
        }
    }

    if (resultados.length > 0) {
        console.log(`\n Encontrado ${resultados.length} libro(s):`);
        for (let i = 0; i < resultados.length; i++) {
            console.log(`\n- "${resultados[i].titulo}"`);
            console.log(`   Autor: ${resultados[i].autor}`);
            console.log(`   Año: ${resultados[i].año}`);
            console.log(`   ISBN: ${resultados[i].ISBN}`);
        }
    } else {
    
        console.log("Por favor, intenta con otro termino.");
    }
}

function iniciar() {
    let continuar = true;

    while (continuar) {
        mostrarMenu();
        let eleccion = prompt("Que quieres hacer? (1-4): ");

        if (eleccion === "1") {
            agregarLibro();
        } else if (eleccion === "2") {
            verTodosLosLibros();
        } else if (eleccion === "3") {
            buscarEnBiblioteca();
        } else if (eleccion === "4") {
            console.log("Hasta luego!");
            continuar = false;
        } else {
            console.log("⚠️ Esa opcion no existe, intenta de nuevo.");

        }
    }
}

iniciar();