# 👑 King Barber's — The Best Barber's of the World

Plataforma profesional de reservas para barberías.  
Stack: React + Vite + Tailwind CSS + Firebase + EmailJS

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

## ⚙️ Configuración

### Firebase
Edita `src/firebase.js` y reemplaza los valores de `firebaseConfig`.  
Habilita **Firestore Database** y **Storage** en tu consola de Firebase.

### EmailJS
Edita `src/emailjs.js` con tu SERVICE_ID, TEMPLATE_ID y PUBLIC_KEY.

## 🛠️ Scripts

| Comando         | Acción                     |
|-----------------|----------------------------|
| `npm run dev`   | Servidor de desarrollo     |
| `npm run build` | Build de producción        |
| `npm run preview` | Preview del build        |

## 📂 Estructura

```
src/
  components/
    sections/       → Secciones de la landing
    Navbar.jsx
    Footer.jsx
    SectionWrapper.jsx
  context/
    SiteContext.jsx → Estado global + Firebase sync
  pages/
    Home.jsx
    Admin.jsx       → Panel de edición /admin
    NotFound.jsx
  firebase.js       → Configuración Firebase
  emailjs.js        → Configuración EmailJS
  styles/
    globals.css
```

## 🔐 Panel de Administración

Accede en `/admin` para editar todo el contenido del sitio en tiempo real.
