import { Carrera } from './carrera.js';
import { loadData, saveData } from './dataStore.js';

export async function registrarCarrera(nombre) {
  const db = await loadData();
  const maxId = db.carreras.length > 0 ? Math.max(...db.carreras.map(c => c.id)) : 0;
  const nuevoId = maxId + 1;
  db.carreras.push(new Carrera(nuevoId, nombre));
  await saveData(db);
}


export async function listarCarreras(){
  const db = await loadData();
  return db.carreras;
}

export async function modificarCarrera(id,nombre){
  const db = await loadData();
  const carrera = db.carreras.find(c=>c.id===id);
  if(carrera){ carrera.nombre=nombre; await saveData(db); }
}

export async function eliminarCarrera(id){
  const db = await loadData();
  db.carreras = db.carreras.filter(c=>c.id!==id);
  await saveData(db);
}