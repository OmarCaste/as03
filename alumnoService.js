import { Alumno } from './alumno.js';
import { loadData, saveData } from './dataStore.js';


export async function registrarAlumno(paterno, materno, nombre, fechaNacimiento) {
    const db = await loadData();
    const maxId = db.alumnos.length > 0 ? Math.max(...db.alumnos.map(a => a.id)) : 0;
    const nuevoId = maxId + 1;

  

    let fechaFormateada = fechaNacimiento;

   
    if (fechaNacimiento instanceof Date) {
      
        const año = fechaNacimiento.getFullYear();
        const mes = String(fechaNacimiento.getMonth() + 1).padStart(2, '0'); // Meses son de 0-11
        const dia = String(fechaNacimiento.getDate()).padStart(2, '0');

       
        fechaFormateada = `${año}-${mes}-${dia}`;
    } else if (typeof fechaNacimiento === 'string') {
        fechaFormateada = fechaNacimiento.split('T')[0];
    }
    
    
    db.alumnos.push(new Alumno(nuevoId, paterno, materno, nombre, fechaFormateada));
    
    await saveData(db);
}


export async function listarAlumnos(){
const db = await loadData();
return db.alumnos;
}


export async function modificarAlumno(id,nuevosDatos){
const db = await loadData();
const alumno = db.alumnos.find(a=>a.id===id);
if(alumno){ Object.assign(alumno,nuevosDatos); await saveData(db); }
}


export async function eliminarAlumno(id){
const db = await loadData();
db.alumnos = db.alumnos.filter(a=>a.id!==id);
await saveData(db);
}


export async function asignarCarrera(alumnoId,carreraId){
const db = await loadData();
const alumno = db.alumnos.find(a=>a.id===alumnoId);
if(alumno){ alumno.carreraId = carreraId; await saveData(db); }
}