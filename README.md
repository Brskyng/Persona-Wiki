# Wiki Persona

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/brskyng/persona-wiki?utm_source=readme&utm_medium=badge)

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
| Personas | `personas.html` | Compendium des 194 Personas avec portraits |
| Fiche Persona | `persona-detail.html` | Fiche détaillée de chaque Persona (statistiques, affinités, compétences) |
| Compétences | `skills.html` | Catalogue des 385 compétences de Persona 3 Reload |
| Objets | `items.html` | Liste complète des objets de Persona 3 Reload (consommables, cartes de compétence, matériaux, objets clés, équipement) |
| Équipement | `equipment.html` | Fiches des 10 membres de SEES (nom, résumé de la bio, image) |
| Statistiques | `stats.html` | Les 3 statistiques sociales (Academics, Charm, Courage) avec leurs rangs et les meilleurs moyens de les augmenter |
| Requêtes | `requests.html` | Les 101 requêtes d’Elizabeth, chacune avec un guide dépliable pour la réaliser |
| Social Links | `social-links.html` | Les 22 liens sociaux de Persona 3 Reload (déblocage, disponibilités, lieux, récompenses) |
| Calendrier | `calendar.html` | Calendrier d’avril 2009 à mars 2010 : événements de l’histoire, échéances des requêtes et rencontres de personnages |
| Crédits | `credits.html` | Crédits et sources du wiki (dont le tableau des crédits images) |
| Contact | `contact.html` | Formulaire de contact (nom, email, message), sans envoi ni stockage de données |

## Fonctionnalités

- **Page d’accueil animée** dans le style de Persona 3 Reload, avec fond vidéo (`MakotoWallPaper.mp4`).
- **Navigation** : chaque entrée de l’accueil ouvre sa rubrique du wiki (`js/wiki-navigation.js`).
- **Compendium des Personas** avec une fiche dédiée pour chacune.
- **Catalogue des compétences** présenté dans le style du jeu.
- **Liste des objets** par catégorie, avec recherche et tri.
- **Fiches personnages** : les 10 membres de SEES, avec image et résumé de leur histoire.
- **Social Links** : conditions de déblocage, jours et lieux de disponibilité, récompenses du rang max, filtres (romance, automatiques…) et astuces.
- **Statistiques sociales** : rangs de chaque statistique et façons de les augmenter.
- **Requêtes d’Elizabeth** : les 101 requêtes avec récompenses, échéances et guide pas à pas.
- **Calendrier** interactif de l’année scolaire avec événements, échéances et rencontres.
- **Crédits et sources** regroupés dans la rubrique Credits.
- **Menu et pied de page communs** sur toutes les pages, avec la page active signalée.
- **Formulaire de contact** vérifié dans le navigateur, sans envoi ni stockage (RGPD).
- **Musique et effets sonores** activables, avec mémorisation des choix pendant la session (`js/entry-persistence.js`).

## Contenu du projet

| Element | Description |
| --- | --- |
| `index.html` | Page d’accueil du wiki (titre, auteurs, menu, introduction) |
| `*.html` (racine) | Pages des rubriques du wiki (voir le tableau ci-dessus) |
| `style.css` | Feuille de style unique, commune à toutes les pages |
| `js/` | Scripts : navigation, musique, sons, persistance de session et script de chaque rubrique |
| `js/wiki-navigation.js` | Ouvre les rubriques dans un calque au-dessus de l’accueil, pour que la musique continue sans coupure |
| `js/wiki-shell.js` | Relie chaque rubrique à l’accueil (retour, titre, lien direct `index.html?wiki=…`) |
| `data/` | Données JSON (Personas, fiches, compétences, objets, liens sociaux, personnages) |
| `images/persona-images/` | Portraits des Personas (WebP) |
| `images/character-images/` | Images des membres de SEES |
| `autorisations/` | Droits et sources de chaque image, note RGPD |
| `_app/`, `fonts/`, `background.mp4` | Ressources visuelles de l’accueil |
| `MakotoWallPaper.mp4` | Fond vidéo de l’accueil et des rubriques |
| `sfx/navigation.wav` | Son de navigation au survol et avec les flèches |
| `color-your-night.mp3` | Musique de fond (bouton d’activation si l’autoplay est bloqué) |
| `legacy-home/` | Ancienne version de la page d’accueil |
| `README.md` | Présentation du projet |

## Technologies

- HTML5
- CSS3
- JavaScript

## Structure

```text
Persona-Wiki/
├── index.html
├── skills.html, items.html, equipment.html
├── personas.html, persona-detail.html
├── stats.html, requests.html, social-links.html, calendar.html
├── credits.html, contact.html
├── style.css
├── images/
│   ├── persona-images/
│   └── character-images/
├── autorisations/
│   └── README.txt
├── js/
├── data/
├── fonts/
├── sfx/
├── _app/
├── legacy-home/
├── background.mp4, MakotoWallPaper.mp4, color-your-night.mp3
└── README.md
```

## Architecture

[![Architecture diagram of brskyng/persona-wiki](https://gitdiagram.com/brskyng/persona-wiki/diagram.png)](https://gitdiagram.com/brskyng/persona-wiki?utm_source=readme&utm_medium=picture)

## Credits

- **Brskyng**
- **Malefikosse**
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

La liste complète est aussi visible sur le wiki, dans la rubrique **Credits** (`credits.html`).

## Outils utilisés

- Claude Sonnet 5.5 : récupération des données et des assets des sites mentionnés dans les crédits et optimisation plus cleanup du code pour le rendu final.
- Copilot : application du CSS sur toutes les pages.

---

<div align="center">

_Projet réalisé dans le cadre d’un travail scolaire._

</div>
