#!/usr/bin/env bash
# Lädt alle Original-Bilder in den Ordner img/ (einmal ausführen, dann committen)
set -e
cd "$(dirname "$0")"
mkdir -p img
# logo.png, hero-mixed-grill.jpg und bg-glut.jpg fehlen absichtlich: in img/ liegen verkleinerte Versionen
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/fd5041de-ae54-415f-331e-73fca8111a00/publicContain" -o "img/adana-kebab.jpg" && echo "OK  adana-kebab.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/81bd16b9-0988-4a36-7c78-8580a9e0f400/public" -o "img/gemischter-grillteller.jpg" && echo "OK  gemischter-grillteller.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/1bb77c63-1cf4-4abe-ff23-1f482bb04500/publicContain" -o "img/chicken-wings.jpg" && echo "OK  chicken-wings.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/55e0b8e8-c565-4cbe-6061-7d427ec99800/public" -o "img/duerum-spezial.jpg" && echo "OK  duerum-spezial.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/e6416b2d-70c4-4d98-651b-fbae26184200/public" -o "img/bg-grillhouse.jpg" && echo "OK  bg-grillhouse.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/66a7672e-82b2-4461-2a22-e431f5974300/public" -o "img/galerie-1.jpg" && echo "OK  galerie-1.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/faa6fdf8-ba60-440a-3caa-e036373c8b00/publicContain" -o "img/galerie-2.jpg" && echo "OK  galerie-2.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/7221ce88-8ecb-4064-0fad-bfcde733fa00/publicContain" -o "img/galerie-3.jpg" && echo "OK  galerie-3.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/e913b7a6-04d1-4a6f-9d25-947f8f3b6400/public" -o "img/galerie-4.jpg" && echo "OK  galerie-4.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/617f3e6a-b307-4a42-e369-4021a1667100/public" -o "img/galerie-5.jpg" && echo "OK  galerie-5.jpg"
curl -fsSL "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/bb617dd4-c23e-4d34-fc8f-55f94a586600/public" -o "img/galerie-6.jpg" && echo "OK  galerie-6.jpg"
echo "Fertig – alle Bilder liegen in img/"
