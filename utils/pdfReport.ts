import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export function generarPDF(carpetaCapturas: string) {

    if (!fs.existsSync('reports')) {
        fs.mkdirSync('reports');
    }

    const nombre = `reports/Reporte_${Date.now()}.pdf`;

    const doc = new PDFDocument({
        autoFirstPage: false
    });

    doc.pipe(fs.createWriteStream(nombre));

    const imagenes = fs.readdirSync(carpetaCapturas)
        .filter(f => f.endsWith('.png'))
        .sort();

    imagenes.forEach((img) => {

        doc.addPage();

        doc.fontSize(18);
        doc.text(img);

        doc.moveDown();

        doc.image(path.join(carpetaCapturas, img), {
            fit: [500, 650],
            align: 'center'
        });

    });

    doc.end();

    console.log("PDF generado:", nombre);

}