# Portada de Marcelo Mendoza

Página principal de mis proyectos: https://mmendozamu.github.io

Es un sitio estático, sin dependencias. Las visitas se cuentan con Cloudflare Web Analytics, sin cookies. Se edita directamente y GitHub Pages lo publica.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Textos y estructura |
| `css/estilos.css` | Colores, tipografía y diseño de todas las páginas |
| `css/portada.css` | Diseño propio de la portada |
| `pro-gestion/` | Servicios de Pro Gestión |
| `talleres/` | Los dieciséis talleres |
| `digital/` | Soluciones digitales |
| `autodiagnostico/` | Las diez preguntas; las recomendaciones están en `js/autodiagnostico.js` |
| `recursos/` | Artículos, plantillas y la ficha de talleres en PDF |
| `proyectos/` | Galería de proyectos en video y fichas de Ema System, el asistente de WhatsApp, Trazia y los puntos de venta Pro Gestión Almacén y Pro Gestión Café |
| `skills/` | Skills para Claude, con sus archivos para descargar |
| `demos/` | Demos que funcionan en el navegador, con datos inventados |
| `privacidad/` | Política de privacidad y condiciones de uso. Al cambiarla, actualizar versión y fecha |
| `sitemap.xml` | Mapa para los buscadores. Al cambiar una página, actualizar su fecha en `lastmod` |
| `1f7c…640e.txt` | Clave pública de IndexNow, para avisar los cambios a Bing. No es secreta y no hay que borrarla |
| `js/efectos.js` | Panel para comparar efectos; solo aparece con `?efectos` en la dirección |
| `js/lienzo.js` | Textos del Canvas según quién lo mira |
| `img/` | Ícono, imagen para compartir y capturas: `ema-*` de Ema, `whatsapp-*` del asistente, `pos-*` de los puntos de venta. `compartir-*` son las imágenes al compartir un enlace |
| `video/` | Videos cortos de los proyectos, sin audio y con datos de ejemplo |
| `fonts/` | Mona Sans y, para las demos, Instrument Serif e Inter. Todas con licencia SIL OFL |
| `404.html` | Aviso cuando una dirección no existe |

## Agregar un proyecto

Copia uno de los bloques `<li>` de la sección "Proyectos" en `index.html` y cambia el nombre, la descripción y el estado. Si tiene video, suma también un `<article>` en `proyectos/index.html`.

## Si cambia el nombre de usuario o el dominio

Los enlaces entre proyectos son relativos y siguen funcionando. Hay que buscar `mmendozamu.github.io` en las páginas `.html`, `sitemap.xml`, `robots.txt` y este archivo, y reemplazarlo.

## Revisión de enlaces

GitHub revisa los enlaces en cada cambio y todos los lunes (`.github/workflows/enlaces.yml`). Si uno se rompe, la revisión queda en rojo en la pestaña Actions.

## Activar estadísticas o agenda

```
python3 .github/scripts/ajustes.py --estadisticas CODIGO_DE_CLOUDFLARE
python3 .github/scripts/ajustes.py --agenda ENLACE_DE_GOOGLE_CALENDAR
```
