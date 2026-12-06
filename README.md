# Wiki Persona

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Un wiki français dédié aux jeux, personnages et univers Persona.**

</div>

## A propos

Ce projet est un site wiki sur la franchise **Persona**, créé avec HTML, CSS et JavaScript. Il présente les jeux de la série, leurs personnages, les Personas et les éléments principaux de leur univers.

L’interface s’inspire du style graphique de **Persona 3 Reload**.

## Voir le site

[**Ouvrir le menu Pause Persona 3 Reload**](https://brskyng.github.io/Persona-Wiki/)

## Publication sur GitHub Pages

La page d’accueil est le menu Pause Persona 3 Reload, servi depuis `index.html` à la racine. GitHub Pages publie la branche `main` depuis la racine (`/`). La version précédente du menu reste accessible dans `pause-menu/`.

## Contenu du projet

| Element | Description |
| --- | --- |
| `index.html` | Menu Pause Persona 3 Reload |
| `_app/`, `fonts/`, `background.mp4` | Ressources visuelles du menu |
| `sfx/navigation.wav` | Son de navigation au survol et avec les flèches |
| `background-music.js`, `category-hover.js` | Relient les toggles du menu à la musique et aux effets sonores |
| `color-your-night.mp3` | Musique de fond (bouton d’activation si l’autoplay est bloqué) |
| `sections/persona.html` | Catalogue des 194 Personas |
| `sections/persona-detail.html`, `sections/persona-detail-page.js` | Fiche locale dynamique pour chaque Persona |
| `sections/personas-data.json`, `sections/persona-details-data.json` | Données du catalogue et détails des profils |
| `README.md` | Présentation du projet |

## Technologies

- HTML5
- CSS3
- JavaScript

## Structure

```text
Site Internet/
├── index.html
├── background.mp4
├── color-your-night.mp3
├── background-music.js
├── category-hover.js
├── sfx/
│   └── navigation.wav
├── _app/
├── fonts/
├── sections/
│   ├── persona.html
│   ├── persona-detail.html
│   └── persona-details-data.json
└── README.md
```

## Credits

- **Brskyng**
- **Malefikosse**

---

<div align="center">

_Projet réalisé dans le cadre d’un travail scolaire._

</div>
