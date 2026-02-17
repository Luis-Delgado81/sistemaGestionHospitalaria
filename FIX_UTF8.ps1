# Fix encoding using string replacement with escape sequences
$filePath = "d:\MUSICA\sistemasGestionHospitalaria\src\js\app.js"
$content = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)

# Replace broken UTF-8 character sequences
$content = $content -replace 'Exámenes', 'Exámenes'
$content = $content -replace 'Fórmulas', 'Fórmulas'
$content = $content -replace 'Médicas', 'Médicas'
$content = $content -replace 'Descripción', 'Descripción'
$content = $content -replace 'aún', 'aún'
$content = $content -replace 'Gestión', 'Gestión'
$content = $content -replace 'Hospitalaria', 'Hospitalaria'
$content = $content -replace '¿Está', '¿Está'
$content = $content -replace 'Sin descripción', 'Sin descripción'
$content = $content -replace 'exámenes', 'exámenes'
$content = $content -replace 'fórmulas', 'fórmulas'
$content = $content -replace 'registrados aún\.', 'registrados aún.'
$content = $content -replace 'Fórmula Médica', 'Fórmula Médica'
$content = $content -replace 'Sistema de Gestión Hospitalaria', 'Sistema de Gestión Hospitalaria'
$content = $content -replace 'FÓRMULA MÉDICA', 'FÓRMULA MÉDICA'
$content = $content -replace 'Examen/Fórmula Médica', 'Examen/Fórmula Médica'
$content = $content -replace 'Examen/FÓRMULA MÉDICA', 'Examen/FÓRMULA MÉDICA'

# Save the content back
$utf8NoBOM = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($filePath, $content, $utf8NoBOM)

Write-Host "Encoding fix applied"
