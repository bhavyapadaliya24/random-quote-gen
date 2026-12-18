# SparkQuote | Random Quote Generator

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Deploy%20Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![GitHub](https://img.shields.io/badge/GitHub-bhavyapadaliya24-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bhavyapadaliya24)

**SparkQuote** is a creative, motivating random quote generator powered by **Flask** and styled with a dark emerald glassmorphic SaaS aesthetic. Every page load or click of **New Quote** delivers a fresh quote straight from the Flask home route (`/`), paired with smooth interactive controls and full mobile responsiveness.

---

## Creative & Interactive UI Highlights

* **Dark Emerald Glassmorphism & Light Mode**: Opens in a deep obsidian and emerald glow theme with architectural grid lines and crisp glass panels, plus a persistent **Light / Dark** toggle saved in `localStorage`.
* **Zero Reload Friction**: Server rendered on `GET /` with `Cache-Control: no-store`, so every browser refresh or **New Quote** click brings a fresh quote immediately.
* **Keyboard First Workflow**:
  | Shortcut | Action |
  | :--- | :--- |
  | `R` | Load a new random quote |
  | `C` | Copy the current quote and author to clipboard |
* **One Click Sharing & Clipboard**: Instantly copy formatted quotes (`Copied!` confirmation) or share directly to X/Twitter.
* **Mobile First & Accessible**: Scales cleanly from `360px` phones to wide desktops with semantic HTML, `aria-live="polite"` quote updates, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.

---

## Project Structure

```text
random-quote-gen/
├── api/
│   └── index.py          # Vercel serverless entrypoint importing Flask app
├── static/
│   ├── css/
│   │   └── style.css     # Dark emerald & light theme tokens, responsive grid
│   └── js/
│       └── main.js       # Theme toggle, clipboard copy, X share, shortcuts
├── templates/
│   └── index.html        # Jinja2 template rendered by GET /
├── app.py                # Flask application & DummyJSON integration
├── requirements.txt      # Python dependencies for local & Vercel builds
├── vercel.json           # Vercel rewrite routing all traffic to /api/index
└── .gitignore            # Excludes __pycache__, virtualenvs, and secrets
```

---

## Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/bhavyapadaliya24/random-quote-gen.git
   cd random-quote-gen
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the Flask server**
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000` in your browser.

---

## Deploy Directly to Vercel from GitHub

This project is preconfigured for zero friction **Vercel** deployment directly from GitHub:

1. Push your repository to GitHub (`main` branch).
2. Log in to [Vercel](https://vercel.com/) and click **Add New... -> Project**.
3. Import **`bhavyapadaliya24/random-quote-gen`** from your GitHub account.
4. Keep the default project settings (Vercel automatically reads `requirements.txt`, `vercel.json`, and `api/index.py`).
5. Click **Deploy**. Every future push to `main` automatically triggers a fresh Vercel production deployment.

---

## Author

**Bhavya Padaliya**
GitHub: [https://github.com/bhavyapadaliya24](https://github.com/bhavyapadaliya24)
