# 🚀 Milin Mehta — AI-Powered Developer Portfolio

A premium, full-stack developer portfolio website built with **Python Django**, **SQLite**, and modern frontend technologies. Features a glassmorphism dark UI, smooth animations, AI chatbot, and is fully deployment-ready on **Render**.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **Design** | Dark glassmorphism, neon accents, particle background |
| 🤖 **AI Chatbot** | Floating JS-powered assistant with smart Q&A |
| 📦 **Django Backend** | MVC architecture, admin panel, CSRF protection |
| 🗄️ **SQLite Database** | Projects, Skills, Certificates, Contact messages |
| 📬 **Contact Form** | AJAX form with toast notifications |
| 🎬 **Animations** | Typing, counters, scroll reveals, skill bars |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |
| 🚀 **Render Ready** | Procfile, build.sh, whitenoise static files |

---

## 🛠️ Tech Stack

- **Backend:** Python 3.11, Django 4.2
- **Database:** SQLite (via Django ORM)
- **Frontend:** HTML5, CSS3 (Glassmorphism), Vanilla JS
- **Static Files:** WhiteNoise
- **Server:** Gunicorn
- **Fonts:** Syne, DM Sans, JetBrains Mono
- **Icons:** Font Awesome 6, Devicon

---

## 📁 Project Structure

```
portfolio_project/
├── portfolio/              # Django project config
│   ├── settings.py         # Settings (whitenoise, security)
│   ├── urls.py             # Root URL config
│   └── wsgi.py
├── core/                   # Main app
│   ├── models.py           # Skill, Project, Certificate, ContactMessage
│   ├── views.py            # Home, contact AJAX, projects API
│   ├── admin.py            # Custom admin panel
│   ├── forms.py            # ContactForm with validation
│   ├── urls.py             # App URL config
│   ├── templates/core/
│   │   ├── index.html      # Main portfolio page (all sections)
│   │   └── 404.html        # Custom 404 page
│   ├── static/
│   │   ├── css/style.css   # 1200+ lines premium CSS
│   │   └── js/main.js      # Particles, chatbot, animations
│   └── management/commands/
│       └── seed_data.py    # Populate DB with sample data
├── media/                  # Uploaded images
├── staticfiles/            # Collected static (production)
├── requirements.txt
├── Procfile                # Gunicorn for Render
├── runtime.txt             # Python 3.11.9
├── build.sh                # Render build script
└── README.md
```

---

## 🚀 Quick Start (Local)

### 1. Clone & Setup

```bash
git clone https://github.com/milinmehta/portfolio.git
cd portfolio_project

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Run Migrations & Seed Data

```bash
python manage.py migrate
python manage.py seed_data      # Adds sample projects, skills, certificates
```

### 3. Create Admin User

```bash
python manage.py createsuperuser
# Username: admin
# Email: your@email.com
# Password: yourpassword
```

### 4. Run Development Server

```bash
python manage.py runserver
```

Open: **http://127.0.0.1:8000** 🎉  
Admin: **http://127.0.0.1:8000/admin**

---

## 🌐 Deploy to Render (Free)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Step 2: Create Render Web Service

1. Go to [render.com](https://render.com) → **New Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Build Command:** `./build.sh`
   - **Start Command:** `gunicorn portfolio.wsgi:application`
   - **Environment:** Python 3

### Step 3: Set Environment Variables

In Render dashboard → Environment:

```
SECRET_KEY = your-secret-key-here
DEBUG = False
```

### Step 4: Deploy! 🚀

Render will automatically run `build.sh` which:
- Installs requirements
- Collects static files
- Runs migrations
- Seeds sample data

---

## ⚙️ Admin Panel

Access at `/admin` with your superuser credentials.

**Manage:**
- 📂 **Projects** — Add/edit with category, tech stack, GitHub/live URLs
- 🎯 **Skills** — Set proficiency percentages, categories
- 🏆 **Certificates** — Upload certificate images, add platform links
- 📬 **Contact Messages** — View/mark messages as read
- 👁️ **Visitor Count** — Track page visits

---

## 🎨 Customization

### Change Developer Info
Edit `core/templates/core/index.html`:
- Name, social links, email, description

### Add Projects via Admin
Go to `/admin` → Projects → Add Project

### Update Skills
Go to `/admin` → Skills → modify proficiency (0-100)

### Color Theme
Edit `core/static/css/style.css` — CSS variables at top:
```css
:root {
  --accent: #38bdf8;      /* Change accent color */
  --bg-primary: #0f172a;  /* Change background */
}
```

---

## 📜 License

MIT License — Free to use and modify for personal portfolios.

---

**Built with ❤️ by Milin Mehta | Python • Django • Innovation**
