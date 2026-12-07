# Portfolio: Moch Syaiful

Personal portfolio of Moch Syaiful Ulum Dwi Septian, Full-Stack Developer.
Live at https://muhammadsepta10.github.io/

Plain HTML, CSS and JavaScript, with no build step.

## Structure

```
index.html        Home: hero, featured projects, skills, about, experience, services, contact
projects.html     All projects with filters
css/style.css     Styles (dark-blue theme)
js/data.js        All content: projects, experience, skills  ← edit this to update the site
js/main.js        Rendering and interactions (filters, modal, nav, CV menu, contact form)
assets/img/       Profile photo, favicon, Open Graph image
assets/projects/  Project thumbnails
assets/cv/        CV in English and Bahasa Indonesia
docs/             Design decisions
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Run with Docker

```bash
docker-compose up -d --build
```

Then open http://localhost:8080.
