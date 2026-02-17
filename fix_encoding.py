#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os

file_path = r'd:\MUSICA\sistemasGestionHospitalaria\src\js\app.js'

# Read the file with UTF-8 encoding
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Define all replacements
replacements = [
    ('ExÃ¡menes', 'Exámenes'),
    ('Fórmulas', 'Fórmulas'),
    ('Médicas', 'Médicas'),
    ('mÃ©dicos', 'médicos'),
    ('ExÃ¡', 'Exá'),
    ('FÃ³', 'Fó'),
    ('MÃ©', 'Mé'),
    ('DescripciÃ³n', 'Descripción'),
    ('GestiÃ³n', 'Gestión'),
    ('InformaciÃ³n', 'Información'),
    ('exÃ¡menes', 'exámenes'),
    ('FÃ"RMULA', 'FÓRMULA'),
    ('MÃ‰DICA', 'MÉDICA'),
    ('aÃºn', 'aún'),
    ('registrados aÃºn', 'registrados aún'),
]

# Apply all replacements
for old, new in replacements:
    content = content.replace(old, new)

# Write back with UTF-8 encoding
with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ Encoding issues fixed!')
