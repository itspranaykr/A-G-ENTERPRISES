# A|G ENTERPRISES — Solar Solutions

Full-stack React + Node.js web application for AG Solar Solutions.

## Project Structure

```
AGENTERPRISES/
├── frontend/          # React (Vite) app
│   ├── public/
│   │   ├── logo.webp  ← Place your logo here
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ChatBot.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── EShop.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Blog.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── package.json
│
└── backend/           # Express.js API
    ├── server.js
    ├── .env.example
    └── package.json
```

## Setup

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Add your OPENAI_API_KEY in .env
node server.js
```

## Logo
Place your `logo.webp` file inside `frontend/public/logo.webp`.
