# 🎓 APTI AI Tutor - Project Documentation

## Project Overview
APTI AI Tutor is an AI-powered learning platform for aptitude preparation and academic learning.

---

## 📁 File Structure

```
apti-ai-tutor/
├── index.html                  # Main HTML entry point (all pages)
├── README.md                   # This file - project documentation
│
├── css/                        # Stylesheets
│   ├── style.css               # Main styles (layout, sections, components)
│   └── widgets.css             # Floating widgets (chatbot + WhatsApp)
│
├── js/                         # JavaScript modules
│   ├── main.js                 # Core: particles, tilt, navigation, scroll
│   ├── chat.js                 # Full-page AI tutor chat interface
│   ├── chatbot.js              # Floating chatbot widget + WhatsApp
│   └── quiz.js                 # Quiz engine with scoring
│
├── images/                     # All image assets
│   ├── logo.png                # 🆕 APTI AI Tutor logo (navbar, footer, chatbot)
│   ├── hero-illustration.png   # Hero section 3D illustration
│   ├── ai-brain.png            # AI brain visualization
│   ├── study-subjects.png      # Subject library illustration
│   ├── student-success.png     # Student success illustration
│   ├── quiz-3d.png             # Quiz interface 3D visual
│   ├── dashboard-3d.png        # Dashboard analytics 3D visual
│   ├── bg-space.png            # Background: cosmic nebula
│   ├── bg-abstract-waves.png   # Background: flowing light waves
│   ├── bg-grid-tech.png        # Background: synthwave grid
│   ├── bg-circuit.png          # Background: circuit board
│   ├── bg-gradient-orbs.png    # Background: gradient orbs/bokeh
│   └── bg-mesh-gradient.png    # Background: mesh gradient
│
└── assets/
    └── icons/
        ├── whatsapp.svg        # WhatsApp icon (SVG)
        └── chat-icon.svg       # Chat bubble icon (SVG)
```

---

## 🚀 How to Run

1. Open `index.html` in any modern web browser
2. Or use a local server:
   ```bash
   # Python
   python -m http.server 8000
   
   # Node.js
   npx serve .
   ```
3. Visit `http://localhost:8000`

---

## ✏️ How to Edit

### Change Logo
Replace `images/logo.png` with your new logo (recommended: 200x200px PNG with transparency).

### Change WhatsApp Number
Edit `js/chatbot.js`, line with:
```js
const phone = '919876543210'; // Replace with your WhatsApp number
```

### Change Colors
Edit `css/style.css`, modify the `:root` CSS variables at the top:
```css
:root {
    --primary: #6C3BF5;     /* Main purple */
    --accent: #06B6D4;      /* Cyan accent */
    --secondary: #F97316;   /* Orange accent */
}
```

### Add New Pages
1. Add a new `<div class="page" id="page-YOURPAGE">` in `index.html`
2. Add a nav link: `<a href="#" data-page="YOURPAGE">Page Name</a>`

### Add New Subjects
Edit the subjects grid in `index.html` (search for `subject-card-3d`).

### Modify Chat Responses
Edit `js/chat.js` for main page chat and `js/chatbot.js` for the floating chatbot.

---

## 🎨 Features Included

- ✅ **Logo** in navbar, footer, and chatbot header
- ✅ **Floating Chatbot** (bottom-right) with AI responses
- ✅ **WhatsApp Button** below chatbot with tooltip
- ✅ **3D Tilt Effects** on all cards (mouse-following)
- ✅ **Animated Particles** with neural network connections
- ✅ **Aurora Ribbons** flowing across background
- ✅ **Floating Geometric Shapes** (hexagons, circles, diamonds)
- ✅ **Light Trails** falling effect
- ✅ **Morphing Blobs** with organic shapes
- ✅ **SVG Wave Dividers** between sections
- ✅ **Scroll Reveal** animations (fade, slide, scale, rotate)
- ✅ **Page Transitions** with blur effects
- ✅ **Counter Animations** on hero stats
- ✅ **6 Background Images** with parallax scrolling
- ✅ **Interactive Quiz** with scoring
- ✅ **AI Chat Interface** with topic suggestions
- ✅ **Responsive Design** (mobile, tablet, desktop)

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| > 1024px | Full desktop layout |
| 768-1024px | Tablet (2-column grids) |
| < 768px | Mobile (single column, hidden nav) |

---

*Built with ❤️ for APTI AI Tutor - July 2026*
