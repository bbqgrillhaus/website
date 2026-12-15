# Lädt alle Original-Bilder in den Ordner img/ (Rechtsklick > Mit PowerShell ausführen)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force -Path img | Out-Null
$bilder = @{
  # logo.png, hero-mixed-grill.jpg und bg-glut.jpg fehlen absichtlich: in img/ liegen verkleinerte Versionen
  'adana-kebab.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/fd5041de-ae54-415f-331e-73fca8111a00/publicContain'
  'gemischter-grillteller.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/81bd16b9-0988-4a36-7c78-8580a9e0f400/public'
  'chicken-wings.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/1bb77c63-1cf4-4abe-ff23-1f482bb04500/publicContain'
  'duerum-spezial.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/55e0b8e8-c565-4cbe-6061-7d427ec99800/public'
  'bg-grillhouse.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/e6416b2d-70c4-4d98-651b-fbae26184200/public'
  'galerie-1.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/66a7672e-82b2-4461-2a22-e431f5974300/public'
  'galerie-2.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/faa6fdf8-ba60-440a-3caa-e036373c8b00/publicContain'
  'galerie-3.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/7221ce88-8ecb-4064-0fad-bfcde733fa00/publicContain'
  'galerie-4.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/e913b7a6-04d1-4a6f-9d25-947f8f3b6400/public'
  'galerie-5.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/617f3e6a-b307-4a42-e369-4021a1667100/public'
  'galerie-6.jpg' = 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/bb617dd4-c23e-4d34-fc8f-55f94a586600/public'
}
foreach ($b in $bilder.GetEnumerator()) {
  Invoke-WebRequest -Uri $b.Value -OutFile (Join-Path 'img' $b.Key) -UseBasicParsing
  Write-Host "OK  $($b.Key)"
}
Write-Host 'Fertig - alle Bilder liegen in img/'
