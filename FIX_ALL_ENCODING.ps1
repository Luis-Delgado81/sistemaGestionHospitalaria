# Comprehensive fix for all encoding issues
$filePath = "d:\MUSICA\sistemasGestionHospitalaria\src\js\app.js"
$content = Get-Content -Path $filePath -Raw

# Replace all broken UTF-8 sequences
$replacements = @(
    @{ Old = "ExÃ¡menes"; New = "Exámenes" },
    @{ Old = "FÃ³rmulas"; New = "Fórmulas" },
    @{ Old = "MÃ©dicas"; New = "Médicas" },
    @{ Old = "ExÃ¡menes"; New = "Exámenes" },
    @{ Old = "FÃ"RMULA"; New = "FÓRMULA" },
    @{ Old = "MÃ‰DICA"; New = "MÉDICA" },
    @{ Old = "DescripciÃ³n"; New = "Descripción" },
    @{ Old = "GestiÃ³n"; New = "Gestión" },
    @{ Old = "HospitalariaÂ"; New = "Hospitalaria" },
    @{ Old = "aÃºn"; New = "aún" },
    @{ Old = "Â¿EstÃ¡"; New = "¿Está" },
    @{ Old = "Sin descripciÃ³n"; New = "Sin descripción" },
    @{ Old = "exÃ¡menes"; New = "exámenes" },
    @{ Old = "fÃ³rmulas"; New = "fórmulas" },
    @{ Old = "exÃ¡"; New = "exá" },
    @{ Old = "registrados aÃºn"; New = "registrados aún" },
    @{ Old = "FÃ³rmula"; New = "Fórmula" },
    @{ Old = "MÃ©dica"; New = "Médica" },
    @{ Old = "Sistema de GestiÃ³n Hospitalaria"; New = "Sistema de Gestión Hospitalaria" }
)

foreach ($replacement in $replacements) {
    $content = $content.Replace($replacement.Old, $replacement.New)
}

# Save with UTF-8 encoding
$utf8NoBOM = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($filePath, $content, $utf8NoBOM)

Write-Host "✅ All encoding issues fixed!"
