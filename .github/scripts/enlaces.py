"""Revisa que no haya enlaces rotos en el sitio. Solo usa la biblioteca estándar de Python.

Uso: python3 .github/scripts/enlaces.py [--solo-internos]
Falla si un archivo o una sección del sitio no existe, o si una página externa ya no está (404 o 410).
Los sitios que rechazan robots, como LinkedIn o Instagram, quedan como aviso y no hacen fallar la revisión.
"""
import pathlib, socket, sys, time, urllib.error, urllib.request
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SITIO = 'https://mmendozamu.github.io/'
OTROS_REPOS = ('asedio-estelar/',)  # Se publican desde su propio repositorio.


class Pagina(HTMLParser):
    def __init__(self, texto):
        super().__init__()
        self.enlaces, self.ids = [], set()
        self.feed(texto)

    def handle_starttag(self, etiqueta, atributos):
        a = dict(atributos)
        if a.get('id'):
            self.ids.add(a['id'])
        if etiqueta == 'link' and a.get('rel') == 'preconnect':
            return
        for nombre in ('href', 'src'):
            if a.get(nombre):
                self.enlaces.append(a[nombre])


paginas = {}
for archivo in RAIZ.rglob('*.html'):
    ruta = archivo.relative_to(RAIZ).as_posix()
    paginas[ruta] = Pagina(archivo.read_text(encoding='utf-8'))

errores, externos = [], {}
for ruta, pagina in paginas.items():
    base = SITIO + (ruta[:-10] if ruta.endswith('index.html') else ruta)
    for enlace in pagina.enlaces:
        url = urljoin(base, enlace)
        partes = urlsplit(url)
        if partes.scheme not in ('http', 'https'):
            continue
        destino = unquote(partes.path.lstrip('/'))
        if not url.startswith(SITIO) or destino.startswith(OTROS_REPOS):
            externos.setdefault(url.split('#')[0], ruta)
            continue
        if destino == '' or destino.endswith('/'):
            destino += 'index.html'
        if not (RAIZ / destino).is_file():
            errores.append(f'{ruta}: no existe {enlace}')
        elif partes.fragment and destino in paginas and partes.fragment not in paginas[destino].ids:
            errores.append(f'{ruta}: no existe la sección {enlace}')

avisos = []
if '--solo-internos' not in sys.argv:
    for url, ruta in sorted(externos.items()):
        if urlsplit(url).hostname == 'wa.me':
            continue
        for intento in range(3):
            try:
                pedido = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (revision de enlaces)'})
                urllib.request.urlopen(pedido, timeout=20).close()
                break
            except urllib.error.HTTPError as e:
                if e.code in (404, 410):
                    errores.append(f'{ruta}: {url} responde {e.code}')
                else:
                    avisos.append(f'{url} no se pudo comprobar ({e.code})')
                break
            except (urllib.error.URLError, socket.timeout, OSError) as e:
                if intento == 2:
                    sin_dominio = isinstance(getattr(e, 'reason', None), socket.gaierror)
                    (errores if sin_dominio else avisos).append(f'{ruta}: {url} no responde ({e})')
                else:
                    time.sleep(3)

print(f'{len(paginas)} páginas, {sum(len(p.enlaces) for p in paginas.values())} enlaces, {len(externos)} direcciones externas')
for a in avisos:
    print('Aviso:', a)
for e in errores:
    print('ERROR:', e)
sys.exit(bool(errores))
