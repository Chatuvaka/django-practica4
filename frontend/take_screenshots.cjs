const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CAPTURAS_DIR = path.resolve(__dirname, '..', 'capturas');

if (!fs.existsSync(CAPTURAS_DIR)) {
  fs.mkdirSync(CAPTURAS_DIR, { recursive: true });
}

async function run() {
  console.log('Iniciando navegador Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    defaultViewport: { width: 1280, height: 800 },
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
  });

  const page = await browser.newPage();

  try {
    // -------------------------------------------------------------
    // EVIDENCIA 5: Registro Público de Usuarios (Limpiamos sesión antes)
    // -------------------------------------------------------------
    console.log('Generando Evidencia 5: Registro de Usuario...');
    await page.goto('http://127.0.0.1:5173/login', { waitUntil: 'networkidle0' });
    await page.evaluate(() => localStorage.clear());

    await page.goto('http://127.0.0.1:5173/register', { waitUntil: 'networkidle0' });
    await page.waitForSelector('input[name="first_name"]', { timeout: 5000 });

    const randomNum = Math.floor(Math.random() * 9000) + 1000;
    await page.type('input[name="first_name"]', 'Carlos');
    await page.type('input[name="last_name"]', 'Ramirez');
    await page.type('input[name="username"]', `carlos${randomNum}`);
    await page.type('input[name="telefono"]', '5559876543');
    await page.type('input[name="email"]', `carlos${randomNum}@tienda.com`);
    await page.type('input[name="password"]', 'PasswordSegura2026!');
    await page.type('input[name="password_confirm"]', 'PasswordSegura2026!');

    await Promise.all([
      page.click('button[type="submit"]'),
      page.waitForFunction(() => !!document.querySelector('.Toastify__toast--success')),
    ]);

    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: path.join(CAPTURAS_DIR, 'evidencia_05_registro_usuario.png'),
      fullPage: false,
    });
    console.log('Evidencia 5 capturada con éxito.');

    // -------------------------------------------------------------
    // EVIDENCIA 6: Repositorio en GitHub
    // -------------------------------------------------------------
    console.log('Generando Evidencia 6: Repositorio GitHub...');
    try {
      await page.goto('https://github.com/Chatuvaka/django-practica4', {
        waitUntil: 'networkidle2',
        timeout: 20000,
      });
      await new Promise((r) => setTimeout(r, 1500));
      await page.screenshot({
        path: path.join(CAPTURAS_DIR, 'evidencia_06_repositorio_github.png'),
        fullPage: false,
      });
      console.log('Evidencia 6 capturada desde GitHub con éxito.');
    } catch (ghErr) {
      console.warn('Error al abrir GitHub:', ghErr.message);
    }
  } catch (err) {
    console.error('Error durante la toma de capturas:', err);
  } finally {
    await browser.close();
    console.log('Finalizado.');
  }
}

run();
