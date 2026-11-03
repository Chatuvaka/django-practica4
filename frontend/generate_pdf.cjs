const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const HTML_PATH = 'file:///' + path.resolve(__dirname, '..', 'DOCUMENTO_ENTREGA_RA2.html').replace(/\\/g, '/');
const PDF_PATH = path.resolve(__dirname, '..', 'DOCUMENTO_ENTREGA_RA2.pdf');

async function generatePdf() {
  console.log('Generando PDF desde HTML con Puppeteer...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.goto(HTML_PATH, { waitUntil: 'networkidle0' });

  await page.pdf({
    path: PDF_PATH,
    format: 'A4',
    margin: {
      top: '15mm',
      bottom: '15mm',
      left: '15mm',
      right: '15mm',
    },
    printBackground: true,
  });

  await browser.close();
  console.log('PDF generado exitosamente en:', PDF_PATH);
}

generatePdf();

