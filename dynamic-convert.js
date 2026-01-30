/*const fs = require("fs");
const puppeteer = require("puppeteer");
const handlebars = require("handlebars");

async function run() {
    let source = fs.readFileSync('./index.hbs', 'utf8');
    let template = handlebars.compile(source);
    let dynamic = { title: 'Dynamic', descripcion:'hola mundo' };
    let hbs = template(dynamic);
    let browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    let page = await browser.newPage();
    await page.setContent(hbs);
    await page.pdf({path: 'index.hbs.pdf', format: 'A4', printBackground: true});
    await browser.close();
}*/
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");
const handlebars = require("handlebars");

async function run() {
    const templateHtml = fs.readFileSync("index.hbs", "utf8");
    const template = handlebars.compile(templateHtml);
    let dynamic = { title: 'Dynamic', descripcion:'hola mundo' };

  const html = template(dynamic);

  const css = fs.readFileSync("style.css", "utf8");

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.setContent(html);
  await page.addStyleTag({ path: "./style.css" });

  await page.pdf({
    path: "reporte.pdf",
    format: "A4",
    printBackground: true
  });
  console.log(page)
  await browser.close();
}


run();