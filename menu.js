import readline from 'readline';
import * as AlumnoService from './alumnoService.js';
import * as CarreraService from './carreraService.js';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = q => new Promise(r => rl.question(q, r));

export async function menu() {
  let opcion;
  do {
    console.log('\n=== MENÚ PRINCIPAL ===');
    console.log('1) Gestionar Alumnos');
    console.log('2) Gestionar Carreras');
    console.log('0) Salir');
    opcion = await ask('Selecciona una opción: ');

    if (opcion === '1') await menuAlumnos();
    if (opcion === '2') await menuCarreras();
  } while (opcion !== '0');
  rl.close();
}

async function menuAlumnos() {
  console.log('\n--- Gestión de Alumnos ---');
  console.log('1) Registrar');
  console.log('2) Modificar');
  console.log('3) Eliminar');
  console.log('4) Listar');
  console.log('5) Asignar Alumno a Carrera');
  const op = await ask('Opción: ');

  if (op === '1') {
    const paterno = await ask('Apellido paterno: ');
    const materno = await ask('Apellido materno: ');
    const nombre = await ask('Nombre: ');
    const fecha = await ask('Fecha de nacimiento (YYYY-MM-DD): ');
    await AlumnoService.registrarAlumno(paterno, materno, nombre, new Date(fecha));
  } else if (op === '2') {
    const id = Number(await ask('ID del alumno a modificar: '));
    const nombre = await ask('Nuevo nombre: ');
    await AlumnoService.modificarAlumno(id, { nombre });
  } else if (op === '3') {
    const id = Number(await ask('ID del alumno a eliminar: '));
    await AlumnoService.eliminarAlumno(id);
  } else if (op === '4') {
    console.log(await AlumnoService.listarAlumnos());
  } else if (op === '5') {
    const alumnoId = Number(await ask('ID del alumno: '));
    const carreraId = Number(await ask('ID de la carrera: '));
    await AlumnoService.asignarCarrera(alumnoId, carreraId);
  }
}

async function menuCarreras() {
  console.log('\n--- Gestión de Carreras ---');
  console.log('1) Registrar');
  console.log('2) Modificar');
  console.log('3) Eliminar');
  console.log('4) Listar');
  const op = await ask('Opción: ');

  if (op === '1') {
    const nombre = await ask('Nombre de la carrera: ');
    await CarreraService.registrarCarrera(nombre);
  } else if (op === '2') {
    const id = Number(await ask('ID de la carrera a modificar: '));
    const nombre = await ask('Nuevo nombre: ');
    await CarreraService.modificarCarrera(id, nombre);
  } else if (op === '3') {
    const id = Number(await ask('ID de la carrera a eliminar: '));
    await CarreraService.eliminarCarrera(id);
  } else if (op === '4') {
    console.log(await CarreraService.listarCarreras());
  }
}