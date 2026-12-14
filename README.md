# Wiki Persona

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Un wiki français dédié aux jeux, personnages et univers Persona.**

</div>

## A propos

Ce projet est un wiki sur la franchise **Persona**, créé avec HTML, CSS et JavaScript. Il présente les jeux de la série, leurs personnages, les Personas, leurs compétences et les éléments principaux de leur univers.

Pour l’ambiance, l’interface reprend le style graphique de **Persona 3 Reload** : la page d’accueil s’inspire du menu du jeu et chaque entrée mène à une rubrique du wiki.

## Voir le wiki

[**Ouvrir le Wiki Persona**](https://brskyng.github.io/Persona-Wiki/)

## Publication sur GitHub Pages

La page d’accueil du wiki est `index.html`, à la racine. GitHub Pages publie la branche `main` depuis la racine (`/`). Une ancienne version de l’accueil est conservée dans `legacy-home/`.

## Rubriques du wiki

| Rubrique | Page | Contenu |
| --- | --- | --- |
| Personas | `wiki/personas.html` | Compendium des 194 Personas avec portraits |
| Fiche Persona | `wiki/persona-detail.html` | Fiche détaillée de chaque Persona (statistiques, affinités, compétences) |
| Compétences | `wiki/skills.html` | Catalogue des 385 compétences de Persona 3 Reload |
| Objets | `wiki/items.html` | Liste complète des objets de Persona 3 Reload (consommables, cartes de compétence, matériaux, objets clés, équipement) |
| Équipement | `wiki/equipment.html` | Fiches des 9 personnages jouables de SEES (nom, résumé de la bio, image) |
| Statistiques | `wiki/stats.html` | Les 3 statistiques sociales (Academics, Charm, Courage) avec leurs rangs et les meilleurs moyens de les augmenter |
| Requêtes | `wiki/requests.html` | Les 101 requêtes d’Elizabeth, chacune avec un guide dépliable pour la réaliser |
| Social Links | `wiki/social-links.html` | Les 22 liens sociaux de Persona 3 Reload (déblocage, disponibilités, lieux, récompenses) |
| Calendrier | `wiki/calendar.html` | Calendrier d’avril 2009 à mars 2010 : événements de l’histoire, échéances des requêtes et rencontres de personnages |
| Système | `wiki/settings.html` | Crédits et sources du wiki |

## Fonctionnalités

- **Page d’accueil animée** dans le style de Persona 3 Reload, avec fond vidéo (`MakotoWallPaper.mp4`).
- **Navigation** : chaque entrée de l’accueil ouvre sa rubrique du wiki (`wiki-navigation.js`).
- **Compendium des Personas** avec une fiche dédiée pour chacune.
- **Catalogue des compétences** présenté dans le style du jeu.
- **Liste des objets** par catégorie, avec recherche et tri.
- **Fiches personnages** : les 9 membres jouables de SEES, avec image et résumé de leur histoire.
- **Social Links** : conditions de déblocage, jours et lieux de disponibilité, récompenses du rang max, filtres (romance, automatiques…) et astuces.
- **Statistiques sociales** : rangs de chaque statistique et façons de les augmenter.
- **Requêtes d’Elizabeth** : les 101 requêtes avec récompenses, échéances et guide pas à pas.
- **Calendrier** interactif de l’année scolaire avec événements, échéances et rencontres.
- **Crédits et sources** regroupés dans la rubrique Système.
- **Musique et effets sonores** activables, avec mémorisation des choix pendant la session (`entry-persistence.js`).

## Contenu du projet

| Element | Description |
| --- | --- |
| `index.html` | Page d’accueil du wiki |
| `_app/`, `fonts/`, `background.mp4` | Ressources visuelles de l’accueil |
| `MakotoWallPaper.mp4`, `wallpaper.css` | Fond vidéo de l’accueil et des rubriques |
| `sfx/navigation.wav` | Son de navigation au survol et avec les flèches |
| `background-music.js`, `category-hover.js` | Relient les toggles de l’accueil à la musique et aux effets sonores |
| `color-your-night.mp3` | Musique de fond (bouton d’activation si l’autoplay est bloqué) |
| `entry-persistence.js`, `entry-persistence.css` | Mémorisent l’entrée sur le site et les préférences son pendant la session |
| `wiki-navigation.js` | Ouvre les pages de `wiki/` dans un calque au-dessus de l’accueil, pour que la musique continue sans coupure |
| `wiki/wiki-shell.js` | Relie chaque page du wiki à l’accueil (retour, titre, lien direct `index.html?wiki=…`) |
| `branding.js` | Affiche les crédits de l’accueil (Brskyng et deltea) |
| `wiki/` | Pages des rubriques du wiki (voir le tableau ci-dessus) |
| `wiki/persona-images/` | Portraits des Personas (WebP) |
| `wiki/personas-data.json`, `wiki/persona-details-data.json` | Données du compendium et détails des fiches |
| `wiki/skills-data.json` | Données des compétences |
| `wiki/items-data.json` | Données des objets |
| `wiki/social-links-data.json` | Données des liens sociaux |
| `wiki/equipment-data.json`, `wiki/character-images/` | Fiches et images des personnages jouables |
| `wiki/stats-page.*`, `wiki/requests-page.*`, `wiki/calendar-page.*` | Contenu et style des statistiques, requêtes et calendrier |
| `wiki/settings-page.css` | Style de la page Crédits et sources |
| `wiki/wiki-page.css` | Style commun des pages du wiki |
| `legacy-home/` | Ancienne version de la page d’accueil |
| `README.md` | Présentation du projet |

## Technologies

- HTML5
- CSS3
- JavaScript

## Structure

```text
Persona Site/
├── index.html
├── background.mp4
├── MakotoWallPaper.mp4
├── color-your-night.mp3
├── background-music.js
├── category-hover.js
├── entry-persistence.js
├── wiki-navigation.js
├── branding.js
├── wallpaper.css
├── sfx/
│   └── navigation.wav
├── _app/
├── fonts/
├── legacy-home/
├── wiki/
│   ├── personas.html
│   ├── persona-detail.html
│   ├── persona-images/
│   ├── personas-data.json
│   ├── persona-details-data.json
│   ├── skills.html
│   ├── skills-data.json
│   ├── items.html
│   ├── items-data.json
│   ├── social-links.html
│   ├── social-links-data.json
│   ├── social-links-page.css
│   ├── social-links-page.js
│   ├── equipment.html
│   ├── equipment-data.json
│   ├── equipment-page.css
│   ├── equipment-page.js
│   ├── character-images/
│   ├── stats.html, stats-page.css, stats-page.js
│   ├── requests.html, requests-page.css, requests-page.js
│   ├── calendar.html, calendar-page.css, calendar-page.js
│   ├── settings.html, settings-page.css
│   ├── wiki-page.css
│   └── wiki-shell.js
└── README.md
```

## Credits

- **Brskyng**
- **Malefikosse**
- Menu d’accueil : recréation du menu de Persona 3 Reload par [deltea](https://deltea.space)
- Données des Personas : [ibunroku](https://www.ibunroku.com/p3r/personas)
- Portraits des Personas : rendus de [Persona 5 Tactica](https://www.ibunroku.com/p5t/personas) (164) et de [Persona 3 Reload](https://www.ibunroku.com/p3r/personas) (22) via ibunroku, de Persona 5: The Phantom X (5), et 3 images fournies par l’équipe (Baal Zebul, Hecate, Mishaguji)
- Données des compétences : [Megaten Fusion Tool](https://aqiu384.github.io/megaten-fusion-tool/p3r/skills)
- Données des objets : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/List_of_Persona_3_Reload_Items) (Fandom, CC BY-SA)
- Images des personnages : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/List_of_Persona_3_Characters) (Fandom, CC BY-SA)
- Statistiques sociales : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/Social_Stats) (Fandom, CC BY-SA)
- Requêtes d’Elizabeth : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/Elizabeth%27s_Requests) (Fandom, CC BY-SA)
- Données des liens sociaux : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/Social_Link) (Fandom, CC BY-SA)
- Calendrier : [Megami Tensei Wiki](https://megamitensei.fandom.com/wiki/Calendar/Persona_3) (Fandom, CC BY-SA)
- Persona, Persona 3 Reload et tout ce qui s’y rattache (personnages, illustrations, musique « Color Your Night », polices) appartiennent à ATLUS et SEGA. Projet fan non officiel et non commercial.

La liste complète est aussi visible sur le wiki, dans la rubrique **Système**.

---

<div align="center">

_Projet réalisé dans le cadre d’un travail scolaire._

</div>
