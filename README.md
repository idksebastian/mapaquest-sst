# MapaQuest SST 🗺️

Juego multijugador de exploración de mapas sobre Medio Ambiente y SST.
Hasta 50 jugadores simultáneos con tabla de posiciones en tiempo real.

---

## 1. Configurar Supabase

1. Ve a **supabase.com** → abre tu proyecto
2. En el menú lateral: **SQL Editor** → clic en **New Query**
3. Pega el contenido de `supabase_schema.sql` y ejecuta (▶ Run)
4. Ve a **Project Settings → API**
5. Copia:
   - **Project URL** → `https://xxxx.supabase.co`
   - **anon / public key** → la clave larga

---

## 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto (copia `.env.example`):

```
VITE_SUPABASE_URL=https://TU_PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_ANON_KEY
```

---

## 3. Probar localmente

```bash
npm install
npm run dev
```

Abre http://localhost:5173

---

## 4. Subir a GitHub

```bash
git init
git add .
git commit -m "feat: MapaQuest SST inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mapaquest-sst.git
git push -u origin main
```

---

## 5. Desplegar en Vercel

### Paso a paso:

1. Ve a **vercel.com** → Sign up / Log in con tu cuenta de GitHub
2. Clic en **"Add New Project"**
3. Busca y selecciona el repo `mapaquest-sst`
4. En la sección **"Environment Variables"** agrega:
   - `VITE_SUPABASE_URL` = tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = tu anon key
5. Clic en **Deploy**
6. En ~60 segundos tendrás una URL tipo:
   `https://mapaquest-sst.vercel.app`

### ¡Eso es todo! Comparte esa URL con tus 25 aprendices.

---

## Estructura del proyecto

```
mapaquest-sst/
├── src/
│   ├── App.jsx              # Pantallas principales
│   ├── main.jsx             # Entry point
│   ├── hooks/
│   │   └── useGame.js       # Lógica del juego + Supabase sync
│   ├── components/
│   │   ├── MinigameEngine.jsx  # Quiz, Sort, Match, Order
│   │   ├── Joystick.jsx        # Joystick táctil
│   │   └── Leaderboard.jsx     # Tabla de posiciones
│   └── lib/
│       ├── supabase.js      # Cliente Supabase
│       └── gameData.js      # Zonas, minijuegos, preguntas
├── supabase_schema.sql      # SQL para crear las tablas
├── .env.example             # Plantilla de variables
├── index.html
├── vite.config.js
└── package.json
```

---

## Cómo jugar

1. El jugador escribe su nombre y elige un avatar
2. Se mueve por el mapa con el **joystick táctil**
3. Al entrar a una zona aparece el botón **"¡Entrar a la zona!"**
4. Resuelve **3 minijuegos** (quiz, clasificación, emparejar, ordenar)
5. Si pasa ≥ 2 de 3, la zona se desbloquea y gana puntos
6. Al completar las 6 zonas, el mapa queda construido
7. La **tabla de posiciones** se actualiza en tiempo real para todos

---

## Puntos

- Zona completada: **100 pts base**
- +30 pts por cada ronda ganada (máx +90)
- Desempate por tiempo: menos tiempo = mejor posición

---

## Tecnologías

- React 18 + Vite
- Supabase (Postgres + Realtime)
- Vercel (deploy)
