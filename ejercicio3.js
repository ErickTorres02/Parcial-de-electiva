const prompt = require('prompt-sync')();

let registroEstudiantes = [
    {
        cedula: "1234567890",
        nombres: "Juan Andres",
        apellidos: "Perez Gomez",
        programa: "Ingenieria de Sistemas",
        promedioNotas: 4.5,
        materia: ["Matematicas", "Programacion", "Base de Datos"]
    },
    {
        cedula: "0987654321",   
        nombres: "Maria Fernanda",
        apellidos: "Lopez Martinez",
        programa: "Medicina",
        promedioNotas: 4.8,
        materia: ["Quimica", "Biologia", "Ingles"]
    },
    {
        cedula: "1122334455",
        nombres: "Carlos Eduardo",
        apellidos: "Martinez Torres",
        programa: "Derecho",
        promedioNotas: 4.2,
        materia: ["Humanidades", "Procesal", "Ingles"]
    },
    {
        cedula: "5566778899", 
        nombres: "Ana Sofia",
        apellidos: "Gonzalez Ramirez",
        programa: "Arquitectura",
        promedioNotas: 4.9,
        materia: ["Psicologia", "Sociales", "Humanidades"],
    }
];

function mostrarMenu() {
    console.log("\n=== SISTEMA DE GESTION DE ESTUDIANTES ===");
    console.log("1. Agregar un nuevo estudiante");
    console.log("2. Listar todos los estudiantes");
    console.log("3. Buscar estudiante por cedula");
    console.log("4. Actualizar datos de estudiante");
    console.log("5. Eliminar estudiante");
    console.log("6. Salir del programa");
    console.log("===============================");
}

function agregarEstudiante() {
    console.log("\n--- REGISTRO NUEVO ESTUDIANTE ---");
    const cedulaNueva = prompt("Cedula: ");

    for (let i = 0; i < registroEstudiantes.length; i++) {
        if (registroEstudiantes[i].cedula === cedulaNueva) {
            console.log("⚠️ Ya existe un estudiante con esa cedula.");
            return;
        }
    }
    const nombresNuevo = prompt("Nombres: ");
    const apellidosNuevo = prompt("Apellidos: ");
    const programaNuevo = prompt("Programa academico: ");
    const promedioNotasNuevo = parseFloat(prompt("Promedio de Notas: "));
    console.log("Ingresa las materias (separadas por comas):");

    const materiasTexto = prompt("Materias: ");
    const materiasArray = materiasTexto.split(",").map(ma => ma.trim());

    if (!cedulaNueva || !nombresNuevo || !apellidosNuevo || !programaNuevo || isNaN(promedioNotasNuevo)) {
        console.log("⚠️ Error: Todos los campos son obligatorios.");
        return;
    }

    const nuevoEstudiante = {
        cedula: cedulaNueva,
        nombres: nombresNuevo,
        apellidos: apellidosNuevo,
        programa: programaNuevo,
        promedioNotas: promedioNotasNuevo,
        materia: materiasArray
    };

    registroEstudiantes.push(nuevoEstudiante);
    console.log(`✅ Estudiante agregado correctamente.`);
}

function listarEstudiantes() {
    console.log("\n--- LISTA DE ESTUDIANTES (Ordenado por apellidos) ---");

    if (registroEstudiantes.length === 0) {
        console.log("No hay estudiantes registrados.");
        return;
    }

    let estudiantesOrdenados = [];
    for (let i = 0; i < registroEstudiantes.length; i++) {
        estudiantesOrdenados.push(registroEstudiantes[i]);
    }

    for (let i = 0; i < estudiantesOrdenados.length - 1; i++) {
        for (let j = i + 1; j < estudiantesOrdenados.length - 1 - i; j++) {
            if (estudiantesOrdenados[j].apellidos.toLowerCase() > estudiantesOrdenados[j + 1].apellidos.toLowerCase()) {
                let temp = estudiantesOrdenados[j];
                estudiantesOrdenados[j] = estudiantesOrdenados[j + 1];
                estudiantesOrdenados[j + 1] = temp;
            }
        }
    }

    for (let i = 0; i < estudiantesOrdenados.length; i++) {
        console.log(`\n${i + 1}. ${estudiantesOrdenados[i].apellidos} ${estudiantesOrdenados[i].nombres}`);
        console.log(`   Cedula: ${estudiantesOrdenados[i].cedula}`);
        console.log(`   Programa: ${estudiantesOrdenados[i].programa}`);
        console.log(`   Promedio de Notas: ${estudiantesOrdenados[i].promedioNotas}`);

    }
}

function buscarEstudiante() {
    console.log("\n--- BUSCAR ESTUDIANTE ---");

    const cedulaBuscar = prompt("Ingresa la cedula ");
    let encontrado = null;

    for (let i = 0; i < registroEstudiantes.length; i++) {
        if (registroEstudiantes[i].cedula === cedulaBuscar) {
            encontrado = registroEstudiantes[i];
            break;
        }
    }

    if (encontrado !== null) {
        console.log("\n--- Estudiante encontrado: ---");
        console.log(encontrado);
    } else {
        console.log("\n--- No existe un estudiante con esa cedula---");
    }
}

function actualizarEstudiante() {
    console.log("\n--- ACTUALIZAR DATOS DEL ESTUDIANTE ---");

    const cedulaActualizar = prompt("Ingresa la cedula del estudiante a actualizar: ");
    let indiceEncontrado = -1;

    for (let i = 0; i < registroEstudiantes.length; i++) {
        if (registroEstudiantes[i].cedula === cedulaActualizar) {
            indiceEncontrado = i;
            break;
        }

    }
    if (indiceEncontrado === -1) {
        console.log("⚠️ No existe un estudiante con esa cedula.");
        return;
    }

     console.log("\nDatos actuales:");
    console.table(registroEstudiantes[indiceEncontrado]);

    console.log("\n---Ingrese los nuevos datos (Enter para mantener) ---");

     const nuevosNombres = prompt(`Nombres [${registroEstudiantes[indiceEncontrado].nombres}]: `);
    const nuevosApellidos = prompt(`Apellidos [${registroEstudiantes[indiceEncontrado].apellidos}]: `);
    const nuevoPrograma = prompt(`Programa [${registroEstudiantes[indiceEncontrado].programa}]: `);
    const nuevoPromedioTexto = prompt(`Promedio [${registroEstudiantes[indiceEncontrado].promedio}]: `);

    if (nuevosNombres) registroEstudiantes[indiceEncontrado].nombres = nuevosNombres;
    if (nuevosApellidos) registroEstudiantes[indiceEncontrado].apellidos = nuevosApellidos;
    if (nuevoPrograma) registroEstudiantes[indiceEncontrado].programa = nuevoPrograma;
    if (nuevoPromedioTexto) registroEstudiantes[indiceEncontrado].promedioNotas = parseFloat(nuevoPromedioTexto);

    console.log("\n✅ Datos actualizados correctamente.");
}
function eliminarEstudiante() {
    console.log("\n--- ELIMINAR ESTUDIANTE ---");

    const cedulaEliminar = prompt("Ingrese la cedula del estudiante a eliminar: ");
    let indiceEliminar = -1;

    for (let i = 0; i < registroEstudiantes.length; i++) {
        if (registroEstudiantes[i].cedula === cedulaEliminar) {
            indiceEliminar = i;
            break;
        }
    }

    if (indiceEliminar === -1) {
        console.log("⚠️ No existe un estudiante con esa cedula.");
        return;
    }

    console.log("\n--- Estudiante a eliminar: ---");
    console.log(`${registroEstudiantes[indiceEliminar].nombres} ${registroEstudiantes[indiceEliminar].apellidos}`);
    const confirmacion = prompt("¿Estas seguro de eliminar este estudiante? (s/n):");
    if (confirmacion.toLowerCase() === "s") {
        let nuevoArray = [];
        for (let i = 0; i < registroEstudiantes.length; i++) {
            if (i !== indiceEliminar) {
                nuevoArray.push(registroEstudiantes[i]);
            }
        }
        registroEstudiantes = nuevoArray;
        console.log("✅ Estudiante eliminado correctamente.");
    } else {
        console.log("❌ Eliminacion cancelada.");
    }
}

function iniciarPrograma() {
    let continuar = true;

    while (continuar) {
        mostrarMenu();
        const opcion = prompt("Seleccione una opcion: ");

        if (opcion === "1") {
            agregarEstudiante();
        } else if (opcion === "2") {
            listarEstudiantes();
        } else if (opcion === "3") {
            buscarEstudiante();
        } else if (opcion === "4") {
            actualizarEstudiante();
        } else if (opcion === "5") {
            eliminarEstudiante();
        } else if (opcion === "6") {
            console.log("\n¡Gracias por usar el sistema!");
            continuar = false;
        } else {
            console.log("⚠️ Opcion invalida, por favor intente de nuevo.");
        }
        }
}

iniciarPrograma();


