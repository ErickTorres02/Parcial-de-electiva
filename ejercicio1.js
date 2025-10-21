const prompt = require('prompt-sync')();

const datosEstudiante = [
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
        materia: ["Psicologia", "Sociales", "Humandades"],
    }
];

function buscarEstudiante(cedula) {
    let estudianteEncontrado = null;

    for (let i = 0; i < datosEstudiante.length; i++) {
        if (datosEstudiante[i].cedula === cedula) {
            estudianteEncontrado = datosEstudiante[i];
            break;
        }
    }
        return estudianteEncontrado;
}

console.log("=== BUSQUEDA DE ESTUDIANTES ===\n");
const cedulaIngresada = prompt("Ingresa la cedula del estudiante: ");
const resultado = buscarEstudiante(cedulaIngresada);

if (resultado !== null) {
    console.log("\n--- Estudiante encontrado: ---");
    console.log(resultado);
} else {
    console.log("\n--- No existe un estudiante con esa cedula---");
}

