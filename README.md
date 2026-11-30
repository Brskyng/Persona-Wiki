# Persona 3 Reload - Site Internet

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Un prototype de site web inspire de l'univers de Persona 3 Reload.**

</div>

## A propos

Ce projet rassemble une page web sauvegardee avec ses ressources locales, ainsi qu'un dossier contenant les premieres pages d'un wiki dedie a Persona.

Le menu de reference presente les actions principales du jeu dans une mise en page dynamique : **Skills, Items, Equip, Persona, Stats, Quests, Social Links, Calendar** et **System**.

## Contenu du projet

| Element | Description |
| --- | --- |
| `Persona 3 Reload Pause Menu.htm` | Page principale du menu sauvegarde |
| `Persona 3 Reload Pause Menu_files/` | CSS, JavaScript, video et ressources locales |
| `False/index.html` | Point de depart du prototype **Persona Wiki** |
| `False/*.html` | Pages prévues pour la présentation, les informations, la galerie, les credits et le contact |
| `False/style.css` | Feuille de style du wiki |
| `False/images/` | Images destinees au wiki |

## Demarrer le projet

1. Telechargez ou clonez ce dossier.
2. Ouvrez `Persona 3 Reload Pause Menu.htm` dans un navigateur moderne.
3. Pour consulter le prototype wiki, ouvrez `False/index.html`.

Vous pouvez aussi lancer un serveur local avec Python :

```bash
python -m http.server 8000
```

Puis ouvrez :

- `http://localhost:8000/Persona%203%20Reload%20Pause%20Menu.htm`
- `http://localhost:8000/False/index.html`

## Technologies

- HTML5
- CSS3
- JavaScript
- Video multimedia locale
- SVG

## Structure

```text
Site Internet/
├── Persona 3 Reload Pause Menu.htm
├── Persona 3 Reload Pause Menu_files/
│   ├── 0.BOP-1Hoy_dD-U.css
│   ├── background_dD-U.mp4
│   └── script_dD-U.js
├── False/
│   ├── index.html
│   ├── presentation.html
│   ├── infos.html
│   ├── galerie.html
│   ├── credits.html
│   ├── contact.html
│   ├── style.css
│   └── images/
└── README.md
```

## Etat actuel

- La page sauvegardee du menu est complete en tant qu'apercu local.
- Le dossier `False` contient les bases du wiki.
- Certaines pages secondaires sont encore a completer.

## Credits

- **Brskyng**
- **Malefikosse**
- **the Jewblade**

---

<div align="center">

_Projet realise dans le cadre d'un travail scolaire._

</div>