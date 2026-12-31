# Romil Raj - Portfolio Website

A modern, responsive portfolio website built with React and JavaScript.

The site tells Romil's story as one circuit. Press the button on the 3D board, then follow the red wire through school, BIT Mesra, the clubs and a summer at Arcesium, down to projects, achievements and contact.

## Editing the content

All text and links are in `src/data/story.js`.

- **Add photos to a chapter:** put them in `public/photos/` and set `photos: ['photos/one.jpg', 'photos/two.jpg']` on that chapter. Visitors flick through them on the card.
- **Add to the photo line:** set `src` on an entry in `shots`. The section appears on the live site once it has three photos. `npm run build:preview` also shows the ones still missing.
- **Add a certificate:** set `certificate: 'photos/your-file.jpg'` on the achievement.
- The board is in `src/components/board3d.js`, the drawn covers in `src/components/Covers.jsx`, and the styles in `src/index.css`.

Visitors who prefer reduced motion get a story row they can swipe, and browsers without WebGL get a still picture of the board.

## Built with

React 18, Vite and three.js, with plain CSS and SVG.

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/rajromil/My_Portfolio.git
cd My_Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:8080`



```bash
npm run build
```

## 👨‍💻 Author

**Romil Raj**
- Software engineer
- [Email](mailto:romilraj1104@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/romil-raj-80983728a/)
- [GitHub](https://github.com/rajromil)

---
