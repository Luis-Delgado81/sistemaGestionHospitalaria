#!/usr/bin/env python3
# -*- coding: utf-8 -*-

file_path = r'd:\MUSICA\sistemasGestionHospitalaria\src\js\app.js'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# All known encoding issues to fix
fixes = [
    ('FÃ"RMULA', 'FÓRMULA'),
    ('Â¿EstÃ¡', '¿Está'),
    ('Â¿Està', '¿Está'),
    ('EstÃ¡', 'Está'),
    ('deshacer', 'deshacer'),
    ('acciÃ³n', 'acción'),
    ('eliminarÃ¡n', 'eliminarán'),
    ('Â¿', '¿'),
    ('MÃ‰DICA', 'MÉDICA'),
    ('Ã¡', 'á'),
    ('Ã©', 'é'),
    ('Ã­', 'í'),
    ('Ã³', 'ó'),
    ('Ã¹', 'ú'),
    ('Ã±', 'ñ'),
    ('ÂŸ', '¿'),
]

for old, new in fixes:
    if old in content:
        content = content.replace(old, new)
        print(f'Fixed: {old} -> {new}')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ All encoding issues fixed!')
