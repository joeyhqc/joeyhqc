# joeyhqc — Minecraft portfolio for GitHub Pages

This is a static GitHub Pages website inspired by the structure and interaction style of a Minecraft player/developer home page. It includes a start screen, fixed section navigation, an Overworld-style hero, a character lineup, an ore-mine portfolio area, a clickable block builder and a black ORBIT ending.

## Publish it correctly

1. Download and extract `joeyhqc-github-pages.zip` on your computer.
2. Open the extracted `joeyhqc-github-pages` folder.
3. Upload the **contents of the folder** into the root of your GitHub repository. Do not upload the ZIP as a single file.
4. Your repository root must show `index.html`, `style.css`, `script.js`, `README.md` and the `assets` folder side by side.
5. In GitHub, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
7. Open the Pages URL GitHub displays. It can take a short time for the first publish to finish.

## Included features

- A **VISIT THE WORLD** start screen that reveals the village home scene.
- Fixed HOME / ABOUT / ROLES / PROJECTS / FUN / CONTACT navigation.
- Three-character home lineup: Wemmbu on the left, Joeyhqc in the middle, FlameFrags on the right, each on a beacon-style platform.
- Wemmbu and FlameFrags 3D skin previews use the NameMC skin IDs below. Drag their cards to rotate the previews. If a 3D preview is blocked, a pixel fallback avatar is shown; the NameMC link opens the original skin page.
- The Joeyhqc image you supplied is included in `assets/joey-character.png` and is displayed in the center.
- Portfolio content over a local 2D pixel-art ore mine with only a barely visible background blur.
- Server list, plugin/project cards, skills, screenshot gallery, development log, and contact placeholders.
- Interactive creative-mode block builder. Choose a hotbar block and click grid slots to place or remove blocks.
- Black ORBIT ending.
- Mobile navigation and responsive layout.

## Personalize it

Open `index.html` and replace the three `href="#contact"` links in the contact section with your GitHub, Discord and social URLs when you have them. Update the text in the project cards as your projects grow. Your server list is written as communities/projects you are connected with; only Kyron SMP is labelled as your own project.

## Image sources

- Wemmbu skin: https://namemc.com/skin/58c66a1b1ddc3eb5
- FlameFrags skin: https://namemc.com/skin/1ca170cfe0e72712
- The village and cave artwork are hand-drawn pixel assets included in `assets/`.

The NameMC character renders and Google Fonts load from their original hosts, so those parts require an internet connection. Local village and mine scenes work without external image hosts.


## Latest world-scene update
- The first scene now uses a local hand-drawn, 2D pixel-art plains village background.
- Villagers walk in the background and an iron golem stands near the village.
- The player trio appears over the village on animated beacon platforms. Wemmbu and FlameFrags are linked to their NameMC skin renderers.
- The mine background is a local 2D pixel-art cave with stone, deepslate, granite, diorite, andesite, coal, iron, copper, gold, redstone, lapis, diamond, emerald, quartz and amethyst ore veins.
- The transition blur is intentionally subtle and affects backgrounds only.
- The music player includes volume, mute and next-song controls. It expects user-supplied audio files in `assets/music/`; commercial recordings are not bundled. See `assets/music/README.txt`.
