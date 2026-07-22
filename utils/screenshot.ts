import fs from 'fs';

export function crearCarpeta(){

    const fecha = new Date();

    const carpeta =
    `screenshots/${
    fecha.getFullYear()}-${
    String(fecha.getMonth()+1).padStart(2,'0')}-${
    String(fecha.getDate()).padStart(2,'0')}_${
    String(fecha.getHours()).padStart(2,'0')}-${
    String(fecha.getMinutes()).padStart(2,'0')}-${
    String(fecha.getSeconds()).padStart(2,'0')}`;

    fs.mkdirSync(carpeta,{recursive:true});

    return carpeta;

}