#!/usr/bin/env python3
# -*- coding: utf-8 -*-

file_path = r'd:\MUSICA\sistemasGestionHospitalaria\src\js\app.js'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix any remaining encoding issues
content = content.replace('FÃ"RMULA', 'FÓRMULA')
content = content.replace('Â¿', '¿')
content = content.replace('MÃ‰DICA', 'MÉDICA')
content = content.replace('Â±', 'ñ')
content = content.replace('Ã¡', 'á')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ Final encoding fixes applied!')
