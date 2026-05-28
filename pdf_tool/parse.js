const fs = require('fs');
const pdf = require('pdf-parse');

async function extract(pdfPath, txtPath) {
    const dataBuffer = fs.readFileSync(pdfPath);
    const parser = new pdf.PDFParse({ data: dataBuffer });
    const result = await parser.getText();
    // result might be a string or object. Let's inspect it or just use it.
    console.log("Result type:", typeof result);
    console.log("Result keys:", Object.keys(result || {}));
    const text = typeof result === 'string' ? result : (result.text || JSON.stringify(result));
    fs.writeFileSync(txtPath, text, 'utf8');
    console.log("Successfully extracted text to", txtPath);
}

const pdfPath = process.argv[2];
const txtPath = process.argv[3];
extract(pdfPath, txtPath).catch(console.error);
