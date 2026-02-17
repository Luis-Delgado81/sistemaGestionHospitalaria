# Fix encoding issues and ensure download functionality works with UTF-8
$filePath = "d:\MUSICA\sistemasGestionHospitalaria\src\js\app.js"
$content = Get-Content -Path $filePath -Raw

# Replace the broken encoding in download section
$oldDownload = @'
                    const content = `EXAMEN/FÓRMULA MÉDICA\n\nTipo: ${exam.type}\nFecha: ${exam.date}\nDoctor: ${exam.doctor || 'No especificado'}\n\nDescripción:\n${exam.description}\n\n---\nDocumento generado desde Sistema de Gestión Hospitalaria\n${new Date().toLocaleString()}`;
                    
                    // Crear blob y descargar
                    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
'@

$newDownload = @'
                    const fileContent = `EXAMEN/FÓRMULA MÉDICA\n\nTipo: ${exam.type}\nFecha: ${exam.date}\nDoctor: ${exam.doctor || 'No especificado'}\n\nDescripción:\n${exam.description}\n\n---\nDocumento generado desde Sistema de Gestión Hospitalaria\n${new Date().toLocaleString()}`;
                    
                    // Crear blob con UTF-8 correcto usando TextEncoder
                    const encoder = new TextEncoder();
                    const encodedContent = encoder.encode(fileContent);
                    const blob = new Blob([encodedContent], { type: 'text/plain;charset=utf-8' });
'@

$content = $content.Replace($oldDownload, $newDownload)

# Fix the confirm dialog
$oldConfirm = "if (confirm('Â¿EstÃ¡ seguro de que desea eliminar este examen?')) {"
$newConfirm = "if (confirm('¿Está seguro de que desea eliminar este examen?')) {"
$content = $content.Replace($oldConfirm, $newConfirm)

# Fix print window encoding issues
$oldPrint = "                                    <h1>Examen/FÃ³rmula MÃ©dica</h1>"
$newPrint = "                                    <h1>Examen/Fórmula Médica</h1>"
$content = $content.Replace($oldPrint, $newPrint)

# Save the file
Set-Content -Path $filePath -Value $content -Encoding UTF8
Write-Host "✅ Encoding issues fixed!"
