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

- Start screen with a **PRESS START** button (no music).
- Fixed HOME / ABOUT / ROLES / PROJECTS / FUN / CONTACT navigation.
- Three-character home lineup: Wemmbu on the left, Joeyhqc in the middle, FlameFrags on the right, each on a beacon-style platform.
- Wemmbu and FlameFrags 3D skin previews use the NameMC skin IDs below. Drag their cards to rotate the previews. If a 3D preview is blocked, a pixel fallback avatar is shown; the NameMC link opens the original skin page.
- The Joeyhqc image you supplied is included in `assets/joey-character.png` and is displayed in the center.
- Portfolio content over a softly blurred ore-cave image.
- Server list, plugin/project cards, skills, screenshot gallery, development log, and contact placeholders.
- Interactive creative-mode block builder. Choose a hotbar block and click grid slots to place or remove blocks.
- Black ORBIT ending.
- Mobile navigation and responsive layout.

## Personalize it

Open `index.html` and replace the three `href="#contact"` links in the contact section with your GitHub, Discord and social URLs when you have them. Update the text in the project cards as your projects grow. Your server list is written as communities/projects you are connected with; only Kyron SMP is labelled as your own project.

## Image sources

- Wemmbu skin: https://namemc.com/skin/58c66a1b1ddc3eb5
- FlameFrags skin: https://namemc.com/skin/1ca170cfe0e72712
- Village screenshot: https://staticg.sportskeeda.com/editor/2024/02/36a54-17085753523284-1920.jpg
- Ore-cave screenshot: https://t.ctcdn.com.br/l8XBOrmw4RFLTa_iyTmDwq-O1PA%3D/1024x0/smart/filters%3Aformat%28webp%29/i574084.jpeg

The NameMC renders, background screenshots and Google Fonts load from their original hosts, so they require an internet connection. If a background screenshot fails, the page still displays CSS-built blocky fallback scenery and all portfolio content.
