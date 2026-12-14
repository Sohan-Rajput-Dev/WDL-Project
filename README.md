# The Virtual Museum of India

An online, multi-page museum that introduces visitors to India's history, art, architecture, technology, and cultural heritage. The project brings together six curated galleries in a simple website that can be explored in a browser.

## About the Project

The Virtual Museum of India is designed as a digital gallery for learning about important places, objects, people, and milestones from the Indus Valley Civilisation to modern space exploration. Its homepage introduces the museum and links to six themed sections, while a dedicated sources page provides further reading and exhibit references.

## Museum Galleries

| Gallery | What you'll explore |
|---|---|
| **Ancient Civilizations of India** | The Indus Valley Civilisation, Dholavira, Lothal, Ashoka's Lion Capital, the Dancing Girl, and the Pashupati Seal. |
| **Classical Indian Art** | The Ajanta Caves, Buddhist prayer halls, and the Nataraja relief at Badami. |
| **Arms and Defence of India** | Mysorean rockets, wootz steel, Maratha coastal defences, and historic forts. |
| **Royal and Ceremonial India** | Mysore Palace, the Peacock Throne, Amber Fort, Mehrangarh, and Hawa Mahal. |
| **Maps and Exploration of India** | James Rennell's map of Hindoostan and the Great Trigonometrical Survey. |
| **Science and Inventions of India** | The Iron Pillar of Delhi, Indian scientific achievements, and Chandrayaan-3's Vikram lander. |

## Features

- **Six themed galleries** connected through a shared navigation menu.
- **Searchable gallery cards** on the homepage to help visitors find a topic.
- **Master timeline** with links to related museum sections.
- **Light and dark themes**, with the selected theme saved in the browser using `localStorage`.
- **Exhibit image viewer** that opens larger images in a dialog. Images can be opened with a mouse or keyboard.
- **Responsive layout** designed to adapt to different screen sizes.
- **Sources page** and individual image-credit links for further reading and attribution.

## Built With

- **HTML5** — page structure and content
- **CSS3** — layout, responsive styling, and light/dark themes
- **Vanilla JavaScript** — search, theme switching, image viewer, and feedback-form demonstration

No framework, package manager, or build process is required.

## Project Structure

Keep the website files together in the repository's root directory so the existing relative links continue to work.

```text
.
├── README.md
├── WDL Index.html
├── Ancient Civilizations.html
├── Classical Art Gallery.html
├── Armaments Defence Tools.html
├── Ceremonial Royal Pieces.html
├── Maps Exploration.html
├── Science Inventions.html
├── Sources.html
├── WDL Style.css
├── WDL Script.js
├── Favicon.png                 # Referenced by the pages; add this file
└── Exhibit image files         # Referenced by the HTML pages; add these files
```

## Run Locally

1. Download or clone this repository.
2. Make sure the HTML pages, `WDL Style.css`, and `WDL Script.js` are in the same folder.
3. Add the exhibit images and favicon listed in the **Required Images and Favicon** section below.
4. Open **`WDL Index.html`** in a modern web browser.

The site is static, so it can be viewed without a local server for basic use.

## Publish with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. Once GitHub Pages has deployed the site, open the page at:

   `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/WDL%20Index.html`

   Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your GitHub username and repository name.

**Optional — use the repository root as the homepage:** GitHub Pages looks for a file named `index.html` at the root. To make the site open directly at the repository URL, rename `WDL Index.html` to `index.html` and update every navigation link that currently points to `WDL Index.html`.

## Required Images and Favicon

The supplied source archive contains the HTML, CSS, and JavaScript files, but it does **not** include the image files referenced by the HTML pages. The exhibit photos and homepage gallery cards will not display until these image files are added to the repository.

Place the following files in the repository root using these exact filenames, or update the corresponding image paths in the HTML:

```text
A Palace Courtyard.jpg
A Rocketman of Mysore.jpg
A Wootz Steel Tulwar.jpg
Ajanta Caves, Maharashtra.jpg
Amber Fort.jpg
Ashoka Lion Capital.jpg
Cave 9 A Prayer Hall with a Stupa.jpg
Chittorgarh Fort.jpg
Dholavira, Gujarat.jpg
Hawa Mahal, Jaipur.jpg
Lothal, Gujarat.jpg
Measuring the Calcutta Baseline.jpg
Mehrangarh, Jodhpur.jpg
Mysore Palace by Morning.jpg
Nataraja at Badami, Karnataka.jpg
Rennell's Map of Hindoostan.jpg
Rockets in Battle.jpg
Shah Jahan on the Peacock Throne.jpg
Shivaji Maharaj at Raigad.jpg
Sindhudurg Sea Fort.jpg
The Dancing Girl.jpg
The Great Trigonometrical Survey.jpg
The Indus Civilisation at Its Height.png
The Iron Pillar of Delhi.jpg
The Pashupati Seal.jpg
The Pillar Capital.jpg
Vikram on the Moon.jpg
```

The pages also reference **`Favicon.png`**, which is not included in the supplied archive. Add that file to the root folder, or remove the favicon `<link>` element from the HTML pages if you do not plan to use one.

## Feedback Form

The homepage includes a front-end feedback-form demonstration. It checks that the entries are valid and displays a status message, but the project does not have a backend or database, so **feedback is not transmitted or saved**.

## Sources and Image Credits

The `Sources.html` page contains further-reading links. Exhibit images are linked to their respective Wikimedia Commons file pages, where author and licence information can be checked. Review the licence and attribution requirements for each image before reusing it in another project.

---

**Project:** The Virtual Museum of India  
**Format:** Static multi-page website  
**Team:** Group project by four members
