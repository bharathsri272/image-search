# 🔍 Image Search App

## 🚀 Live Demo  
Try the deployed app here:

👉 **https://image-search-dun-eight.vercel.app/**

[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://image-search-dun-eight.vercel.app/)

A fast and minimal React-based image search app powered by the Pixabay API, featuring infinite scroll, responsive grid layout, and smooth loading animations.

---

## ✨ Features  
- 🔎 **Search images** instantly  
- 📜 **Infinite scroll** — loads more results as you scroll  
- 🖼️ **Responsive grid layout**  
- 👤 Photographer credits on each image  
- ⚡ Built with **React hooks**, including a custom search hook  
- 🎨 Clean + minimal UI  
- 🔌 Uses **Pixabay free API** (no card required!)

---

## 🛠️ Tech Stack  
- **React** (Vite)  
- **Pixabay API**  
- **Axios**  
- **CSS Grid**  
- **IntersectionObserver** (for infinite scroll)

---

## 📦 Setup & Installation  

Clone the repo:
```bash
git clone https://github.com/YOUR_USERNAME/image-search.git
cd image-search
```

Install dependencies:
```bash
npm install
```

Start dev server:
```bash
npm run dev
```

---

## 🔑 Pixabay API Key Setup  
1. Get a free key at: https://pixabay.com/api/docs/  
2. Add it inside:
```
src/hooks/useImageSearch.js
```
Replace:
```js
const API_KEY = "YOUR_PIXABAY_API_KEY";
```

---

## 📁 Project Structure  
```
image-search/
 ├── src/
 │   ├── components/
 │   │   └── ImageCard.jsx
 │   ├── hooks/
 │   │   └── useImageSearch.js
 │   ├── App.jsx
 │   ├── App.css
 │   └── main.jsx
 ├── index.html
 ├── package.json
 └── README.md
```

---

## 🌐 Deployment  
1. Push to GitHub  
2. Go to https://vercel.com  
3. Import the repo  
4. Deploy 🚀  

---

## 🙌 Acknowledgements  
- Images provided by **Pixabay**  
- Infinite scroll using `IntersectionObserver`

---

## 📄 License  
Open-source and free to use.
