import { promises as fs } from 'fs';
const FILE='./data.json';

export async function loadData(){
  try{
    return JSON.parse(await fs.readFile(FILE,'utf8'));
  }catch{
    return { alumnos:[], carreras:[] };
  }
}

export async function saveData(data){
  await fs.writeFile(FILE,JSON.stringify(data,null,2));
}