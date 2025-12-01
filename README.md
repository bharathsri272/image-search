# 🔍 Image Search App  
A clean and fast React image search tool that uses the **Pixabay API** to fetch high-quality photos.  
Built with **React + Vite**, featuring infinite scroll, smooth loading, and a modern UI.

---

## 🚀 Live Demo  
_Deployed link goes here_  
(After deployment, update this section.)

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
