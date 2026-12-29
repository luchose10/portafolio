# Creative Ads Studio

**Luis Cornejo Solución Digital**

Mis trabajos: páginas y plataformas web, apps, videojuegos, videos animados y cápsulas para colegios.

**Ver la página:** https://luiscornejo.pages.dev

![Portafolio de Creative Ads Studio](vista.jpg)

## Qué incluye

- **Apps:** PSIMOVA (React, TypeScript, Node.js y PostgreSQL) y Synapty (Flutter y Supabase).
- **Juegos:** Brote, que se juega dentro de la página, y el tráiler de Goofy Factory Tycoon para Roblox.
- **Videos animados:** 20 videos cortos separados por género.
- **Canales de YouTube:** Pestaña 37, Lic y oddatlas.
- **Para colegios:** 3 cápsulas animadas sobre el reglamento y la convivencia, y la propuesta en PDF.
- **Políticas:** privacidad, condiciones de trabajo y seguridad.

## Cómo está hecho

Es una página estática con HTML, CSS y JavaScript, sin frameworks ni pasos de compilación.

- **Filtro por género** con una transición animada entre listas (View Transitions).
- **Videos que solo se reproducen cuando se ven**, para no gastar datos ni batería (`IntersectionObserver`).
- **Visor de videos** con el elemento nativo `<dialog>`.
- **Diseño adaptable** a celular, tablet y computador.
- **Reglas de seguridad** en `_headers`: solo se ejecutan los programas propios de la página.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | La página principal |
| `politicas.html` | Privacidad, condiciones y seguridad |
| `estilo.css` y `app.js` | Diseño y funciones |
| `_headers` | Reglas de seguridad de Cloudflare |
| `brote/` | El juego Brote, versión web |
| `media/` | Imágenes y videos |

## Verlo en tu computador

```bash
git clone https://github.com/luchose10/portafolio.git
cd portafolio
npx serve
```

Está publicado en Cloudflare Pages y lo desarrollé con ayuda de Claude Code.
