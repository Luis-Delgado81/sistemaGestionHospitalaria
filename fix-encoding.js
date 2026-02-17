const fs = require('fs');
const path = require('path');

const appFile = path.join(__dirname, 'src', 'js', 'app.js');
let content = fs.readFileSync(appFile, 'utf8');

// Replace all encoding issues
const replacements = [
    ['ExÃ¡menes', 'Exámenes'],
    ['Fórmulas', 'Fórmulas'],
    ['Médicas', 'Médicas'],
    ['mÃ©dicos', 'médicos'],
    ['ExÃ¡', 'Exá'],
    ['FÃ³', 'Fó'],
    ['MÃ©', 'Mé'],
    ['DescripciÃ³n', 'Descripción'],
    ['GestiÃ³n', 'Gestión'],
    ['InformaciÃ³n', 'Información'],
    ['exÃ¡menes', 'exámenes'],
    ['fórmulas', 'fórmulas'],
    ['FÃ"RMULA', 'FÓRMULA'],
    ['MÃ‰DICA', 'MÉDICA'],
    ['registrados aÃºn', 'registrados aún']
];

replacements.forEach(([old, newVal]) => {
    content = content.replace(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newVal);
});

fs.writeFileSync(appFile, content, 'utf8');

console.log('✅ Encoding issues fixed!');
