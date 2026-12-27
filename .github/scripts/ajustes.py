"""Activa las estadísticas de visitas o el botón de agenda en todas las páginas del sitio.

  python3 .github/scripts/ajustes.py --estadisticas CODIGO_DE_CLOUDFLARE
  python3 .github/scripts/ajustes.py --agenda https://calendar.app.google/...

Siempre marca la versión de los estilos y scripts, para que nadie vea una copia antigua, y hace que
WhatsApp, la agenda y los demás enlaces a otros sitios se abran en una ventana nueva.
Se puede repetir sin duplicar nada.
"""
import argparse, hashlib, html, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parents[2]
p = argparse.ArgumentParser()
p.add_argument('--estadisticas')
p.add_argument('--agenda')
a = p.parse_args()
if a.estadisticas and not re.fullmatch(r'[0-9a-f]{32}', a.estadisticas):
    p.error('El código de Cloudflare tiene 32 caracteres, entre números y letras de la a a la f.')
if a.agenda and not re.match(r'https://(calendar\.app\.google|calendar\.google\.com)/', a.agenda):
    p.error('El enlace de la agenda debe ser de Google Calendar.')

BALIZA = 'https://static.cloudflareinsights.com/beacon.min.js'
cambios = 0


def version(m):
    ruta = (archivo.parent / m[2]).resolve() if not m[2].startswith('/') else RAIZ / m[2][1:]
    return f'{m[1]}{m[2]}?v={hashlib.sha256(ruta.read_bytes()).hexdigest()[:8]}"'


def ventana(m):
    if 'target=' in m[0] or 'mmendozamu.github.io' in m[1]:
        return m[0]
    return m[0][:-1] + ' target="_blank" rel="noopener">'


for archivo in RAIZ.rglob('*.html'):
    antes = t = archivo.read_text(encoding='utf-8')
    if a.estadisticas:
        t = re.sub(r'\n<script defer src="https://static\.cloudflareinsights\.com[^\n]*</script>', '', t)
        t = t.replace("script-src 'self';", f"script-src 'self' {BALIZA}; connect-src https://cloudflareinsights.com;")
        t = re.sub(r'\n?</body>', lambda _: f'\n<script defer src="{BALIZA}" data-cf-beacon=\'{{"token": "{a.estadisticas}"}}\'></script>\n</body>', t)
    if a.agenda:
        t = re.sub(r' <a class="boton claro" [^>]*>Reservar una hora</a>', '', t)
        t = re.sub(r'(<section class="contacto".*?Escribirme por WhatsApp</a>)',
                   lambda m: m[1] + f' <a class="boton claro" href="{html.escape(a.agenda)}">Reservar una hora</a>', t, flags=re.S)
    t = re.sub(r'((?:href|src)=")((?!https?:)[^"?]+\.(?:css|js))(?:\?v=\w+)?"', version, t)
    t = re.sub(r'<a\b[^>]*?href="(https?://[^"]+)"[^>]*>', ventana, t)
    if t != antes:
        archivo.write_text(t, encoding='utf-8')
        cambios += 1
print(cambios, 'páginas actualizadas')
