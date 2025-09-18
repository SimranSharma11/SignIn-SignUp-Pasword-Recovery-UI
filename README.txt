Universal Trading — Auth UI (Demo)
====================================

What's inside:
- index.html (entry)
- /components: signin.html, signup.html, recover.html (partials)
- /styles/main.css: component-prefixed CSS (sp-hr-)
- /scripts/main.js: dynamic loader, dummy API, form validation
- assets/: empty placeholder for images/icons if you want to add them

How to run locally (recommended):
- This project uses fetch() to load HTML partials, so open via a simple local server.
- From the project folder run one of these commands:

  Python 3:
    python -m http.server 8000
  or (if python points to v2, use python3)
    python3 -m http.server 8000

  Node (http-server):
    npx http-server -p 8000

- Then open in your browser: http://localhost:8000

Notes & features:
- All CSS classes are prefixed with "sp-hr-" to make styles component-scoped.
- JS dynamically loads partials into #auth-mount and wires up handlers.
- Form validation matches the example UI: username min 6, password min 6, email format, country required.
- Dummy API functions simulate latency and return JSON objects.
- Social buttons and links show demo alerts (e.g., Clicked on GitHub).

Enjoy! Feel free to edit components and styles to match your brand.
