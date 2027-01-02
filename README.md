# 🍀 Cèltic Girona — Web Oficial

Web oficial del **Cèltic Girona — Gaèlic Futbol Club**, desenvolupada amb HTML, CSS i JavaScript sense framework. El projecte presenta la informació del club, premsa, botiga, col·laboradors, activitat esportiva i recursos interactius.

## Contingut

- [Funcionalitats](#funcionalitats)
- [Seccions de la web](#seccions-de-la-web)
- [Planificador d’entrenaments](#planificador-dentrenaments)
- [Estructura del projecte](#estructura-del-projecte)
- [Execució local](#execució-local)
- [Desplegament](#desplegament)
- [Tecnologies i integracions](#tecnologies-i-integracions)
- [Personalització](#personalització)
- [Contacte](#contacte)

## Funcionalitats

- Disseny responsiu per a mòbil, tauleta i ordinador.
- Menú principal amb navegació horitzontal i menú hamburguesa.
- Versió catalana i anglesa mitjançant un selector d’idioma.
- Navegació suau entre les seccions.
- Trivial interactiu sobre futbol gaèlic amb classificació local.
- Integració amb Google Analytics.
- Dades estructurades amb JSON-LD per a l’organització.
- Enllaços a xarxes socials i botiga oficial.
- Vídeos i imatges locals o allotjats externament.
- Planificador PWA de sessions i biblioteca d’exercicis GAA.
- Pàgina `habilitats/index.html` amb 16 habilitats del futbol gaèlic explicades en català (imatges a `habilitats/img/`).
- Compatibilitat amb Netlify i GitHub Pages.

## Seccions de la web

### Inici

Portada principal amb el logo i la imatge de fons del club.

### Qui Som

Presenta:

- La història i els objectius del Cèltic Girona.
- Els equips masculí i femení.
- El certificat de Gaelic Games Europe.
- Les regles bàsiques i les regles oficials del futbol gaèlic femení.
- Els valors, l’inclusió i la comunitat que representa el club.
- Vídeo introductori i vídeos explicatius.

### Premsa i televisió

Mostra articles i peces audiovisuals ordenats per mitjà i data. Inclou cobertura de:

- Hora Nova.
- Gaelic Games Europe.
- TV Girona.
- Girona FM.
- Diari de Girona.
- Diari Empordà.
- Garrotxa Digital.
- Olot TV.
- Esports 3.
- Altres mitjans i publicacions.

### Botiga

Enllaça amb la botiga oficial de McKeever Sports i mostra samarretes i dessuadores disponibles.

### Col·laboradors i patrocinadors

Inclou:

- El Servei d’Esports de la Universitat de Girona.
- McKiernans.
- McKeevers.
- Informació per fer-se soci.
- Opcions de col·laboració amb empreses i col·lectius.
- Imatges i formularis oficials del club.

### Prepara entrenaments

Nova opció del menú principal que obre el planificador GAA dins de la carpeta `sessions/`.

### Trivial

Inclou un joc amb:

- 10 preguntes aleatòries per partida.
- Temporitzador per pregunta.
- Barra de progrés.
- Puntuació i comentaris segons el resultat.
- Classificació de les millors puntuacions.
- Emmagatzematge de la classificació al navegador mitjançant `localStorage`.
- Traducció de preguntes i respostes en anglès.

### Enllaços d’interès

Recull recursos sobre:

- GAA.
- Ladies Gaelic Football.
- Gaelic Games Europe.
- Gaelic Games Iberia.
- GAA Learning.
- Selecció Catalana de Futbol Gaèlic.
- Associació Galega de Fútbol Gaélico.

### Contacte

Conté la ubicació, el correu electrònic i els enllaços a les xarxes socials del club: Instagram, X, YouTube, TikTok i Facebook.

## Planificador d’entrenaments

El planificador es troba a `sessions/index.html` i és una aplicació independent integrada dins del mateix repositori.

Permet preparar una sessió de futbol gaèlic a partir de:

- Edat dels jugadors o jugadores.
- Durada de l’entrenament.
- Nombre de participants.
- Habilitats a treballar.
- Nivell d’iniciació, intermedi o avançat.
- Espai disponible.
- Material disponible.
- Hora d’inici.

La sessió generada inclou:

- Escalfament.
- Habilitats tècniques.
- Exercici divertit.
- Joc condicionat.
- Tornada a la calma.
- Distribució horària.
- Organització dels grups.
- Adaptacions segons l’edat i el nivell.
- Esquemes i dibuixos dels exercicis.
- Advertiments sobre espai, material i durada.

També disposa d’una biblioteca d’exercicis amb cerca i filtres per edat, tipus i habilitat. Es poden canviar o seleccionar exercicis individualment i copiar el pla complet com a text.

### Fitxers del planificador

```text
sessions/
├── index.html           # Interfície del planificador
├── app.js               # Generació i gestió de sessions
├── exercicis.js         # Biblioteca d’exercicis
├── manifest.webmanifest # Configuració PWA
├── sw.js                # Service Worker i còpia fora de línia
└── img/
    ├── icona-192.png
    ├── icona-512.png
    └── esquemes-1.webp ... esquemes-5.webp
```

## Estructura del projecte

```text
celticgirona.github.io/
├── index.html
├── styles.css
├── script.js
├── trivial-preguntes.js
├── package.json
├── netlify.toml
├── README.md
├── INICI_RAPID.md
├── PERSONALITZACIO.html
├── EXTENSIONES.js
├── CNAME
├── sitemap.xml
├── docs/
├── images/
├── video/
└── sessions/
```

## Execució local

No cal instal·lar dependències per utilitzar la web.

### Opció 1: obrir directament

Obriu `index.html` amb el navegador. Alguns navegadors poden limitar determinades funcionalitats quan la pàgina s’obre mitjançant `file://`.

### Opció 2: servidor local amb Python

```powershell
python -m http.server 5500
```

Després obriu:

- Web principal: `http://localhost:5500/index.html`
- Planificador: `http://localhost:5500/sessions/index.html`

### Opció 3: Node.js

Com que el projecte és estàtic, qualsevol servidor HTTP és vàlid. Per exemple:

```powershell
npx serve .
```

## Desplegament

El fitxer `netlify.toml` publica el contingut des de l’arrel del projecte.

### Netlify

1. Connecteu el repositori a Netlify.
2. Seleccioneu la branca que conté la web.
3. Manteniu el directori de publicació configurat a `.`.
4. Desplegueu el projecte.

També es pot publicar arrossegant la carpeta del projecte a Netlify Drop.

### GitHub Pages

1. Puja els fitxers al repositori.
2. Obre **Settings → Pages**.
3. Selecciona la branca i el directori `/`.
4. Desa i espera el desplegament.

El domini personalitzat es configura mitjançant `CNAME` i la configuració DNS del domini.

## Tecnologies i integracions

- HTML5.
- CSS3 i variables CSS.
- JavaScript sense dependències externes per a la web principal.
- Tipografies Barlow i Barlow Condensed (Google Fonts).
- Icones SVG de xarxes socials de Font Awesome Free, incloses a l’HTML.
- YouTube (es carrega en prémer) i reproductors de vídeo HTML5.
- Google Analytics 4 amb l’identificador `G-WCNKQCHRR4`.
- JSON-LD amb dades d’organització de Schema.org.
- Service Worker i Web App Manifest per al planificador.
- `localStorage` per conservar la classificació i la darrera sessió generada.

## Personalització

### Contingut

Modifiqueu `index.html` per canviar texts, imatges, articles i enllaços.

### Estils

Modifiqueu les variables i les classes de `styles.css`. Les variables principals són:

```css
:root {
    --primary: #2f8a3c;   /* verd de l’escut */
    --secondary: #d6141c; /* vermell de l’escut */
    --dark: #1b321c;      /* verd fosc de la samarreta */
    --light: #eef2ea;     /* fons suau */
    --gold: #f6b52c;      /* groc de les barres */
}
```

### Traduccions

Les traduccions principals es gestionen des de `script.js` mitjançant els objectes `i18nData.ca` i `i18nData.en`. Afegiu nous atributs `data-i18n` a l’HTML i la seva clau als dos idiomes. Si canvieu un text que ja existeix, canvieu-lo a `index.html` i a `script.js`.

A les notícies, el text en anglès és a l’atribut `data-en` del mateix element. Les preguntes del trivial, en tots dos idiomes, són a `trivial-preguntes.js`.

### Imatges

La pàgina principal fa servir les versions lleugeres de `images/web/`. Els originals continuen a `images/`.

### Imatges i vídeos

- Les imatges principals estan a `images/`.
- Els vídeos estan a `video/`.
- Els esquemes i icones del planificador estan a `sessions/img/`.

### Xarxes socials i botiga

Actualitzeu els enllaços a la secció de contacte i a les seccions de botiga i patrocinadors des de `index.html`.

## Contacte

Per a dubtes o suggeriments sobre la web:

- Correu: `communications.celticgirona.europe@gaa.ie`
- Web: `https://www.celticgirona.cat`

© 2027 Cèltic Girona — Gaèlic Futbol Club

