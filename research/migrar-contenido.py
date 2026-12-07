import csv, glob, json, os, re, shutil, sys, unicodedata
CRAWL, WEB = sys.argv[1], sys.argv[2]
OUT_MD = os.path.join(WEB, 'src/content/blog'); OUT_IMG = os.path.join(WEB, 'src/assets/blog')
for d in (OUT_MD, OUT_IMG):
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)

def nfc(s): return unicodedata.normalize('NFC', s)
def base_url(u):
    u = nfc(u.split('?')[0])
    return re.sub(r'-(\d{2,4}x\d{2,4}|scaled|e\d{10,})(?=\.[a-zA-Z]+$)', '', u)

local = {}
for r in csv.DictReader(open(os.path.join(CRAWL, 'images/manifest.csv'), encoding='utf-8')):
    p = os.path.join(CRAWL, r['archivo_local'])
    if r['archivo_local'] and os.path.exists(p) and 'mettavalencia.com' in r['url_origen']:
        local[nfc(r['url_origen'])] = p; local.setdefault(base_url(r['url_origen']), p)

def slugfile(p):
    n = unicodedata.normalize('NFKD', os.path.basename(p)).encode('ascii', 'ignore').decode().lower()
    n = re.sub(r'[^a-z0-9.]+', '-', n).strip('-')
    return re.sub(r'-+\.', '.', n)

from PIL import Image
MAXW = 1600
def copiar(src, dst):
    """Copia la imagen limitando el ancho: los originales llegan a 5000 px."""
    try:
        im = Image.open(src)
        if im.width <= MAXW or getattr(im, 'is_animated', False):
            shutil.copyfile(src, dst); return
        im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
        if dst.endswith('.png'): im.save(dst, optimize=True)
        else: im.convert('RGB').save(dst, quality=86, optimize=True, progressive=True)
    except Exception:
        shutil.copyfile(src, dst)

copiadas, perdidas, externas = {}, [], 0
def img_local(u):
    global externas
    if 'mettavalencia.com' not in u:
        externas += 1; return None
    p = local.get(nfc(u)) or local.get(base_url(u))
    if not p or os.path.splitext(p)[1].lower() not in ('.jpg', '.jpeg', '.png', '.webp', '.gif'):
        perdidas.append(u); return None
    if p not in copiadas:
        n = slugfile(p); copiar(p, os.path.join(OUT_IMG, n)); copiadas[p] = n
    return '../../assets/blog/' + copiadas[p]

autores = {}
for f in glob.glob(os.path.join(CRAWL, 'raw/api/*.json')):
    try: d = json.load(open(f, encoding='utf-8'))
    except Exception: continue
    if isinstance(d, list):
        for x in d:
            if isinstance(x, dict) and x.get('type') == 'post' and 'author' in x: autores[x['id']] = x['author']

IMG = re.compile(r'!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)')
TEMAS = ['Mindfulness', 'Compasión', 'Emociones', 'Amabilidad', 'Prácticas informales', 'Felicidad']
def y(s): return json.dumps(s, ensure_ascii=False)

def limpiar(body, portada_url):
    out = []
    for line in body.split('\n'):
        # enlaces que envuelven una imagen -> sólo imagen
        line = re.sub(r'\[(!\[[^\]]*\]\([^)]*\))[^\]]*\]\([^)]*\)', r'\1', line)
        imgs = IMG.findall(line)
        resto = IMG.sub('', line)
        m = re.match(r'^\[IFRAME embed: [^\]]*\]\(([^)]+)\)\s*$', resto.strip())
        if m:
            u = m.group(1)
            yt = re.search(r'youtube\.com/embed/([\w-]+)', u)
            if yt: resto = f'[Ver el vídeo en YouTube](https://www.youtube.com/watch?v={yt.group(1)})'
            elif 'soundcloud' in u:
                t = re.search(r'tracks/(\d+)', u); resto = f'[Escuchar el audio en SoundCloud](https://api.soundcloud.com/tracks/{t.group(1)})' if t else ''
            elif 'mixcloud' in u:
                from urllib.parse import unquote
                fd = re.search(r'feed=([^&]+)', u); resto = f'[Escuchar el audio en Mixcloud](https://www.mixcloud.com{unquote(fd.group(1))})' if fd else ''
            else: resto = ''
        resto = re.sub(r'\]\(https?://(?:www\.)?mettavalencia\.com(/[^)]*)\)', r'](\1)', resto)
        vacio = re.sub(r'[#>*_\s\-–—|]', '', resto) == ''
        if not vacio or not imgs: out.append(resto.rstrip() if not vacio else '')
        for alt, u in imgs:
            if base_url(u) == base_url(portada_url or ''): continue
            p = img_local(u)
            if re.search(r'(jpe?g|png)$|^[\w\-. ]{0,24}$|^DSC|^IMG', alt, re.I): alt = ''
            if p: out += ['', f'![{alt}]({p})', '']
    t = '\n'.join(out).replace('<<', '«').replace('>>', '»')
    t = re.sub(r'<(www\.[^>\s]+)>', r'<https://\1>', t)
    return re.sub(r'\n{3,}', '\n\n', t).strip() + '\n'

n = 0; tipos = {}
for f in sorted(glob.glob(os.path.join(CRAWL, 'content/post/*.md'))):
    s = open(f, encoding='utf-8').read()
    fm_raw, body = s[4:].split('\n---\n', 1)
    fm = {}
    for l in fm_raw.split('\n'):
        k, _, v = l.partition(': ')
        try: fm[k] = json.loads(v)
        except Exception: fm[k] = v
    slug = fm['url'].rstrip('/').rsplit('/', 1)[1]
    body = re.sub(r'^\s*# [^\n]*\n', '', body, count=1)
    cats = fm.get('categories') or []
    tipo = 'galeria' if 'Galería' in cats else 'noticia' if 'Noticias' in cats else 'articulo'
    tipos[tipo] = tipos.get(tipo, 0) + 1
    portada = img_local(fm['featured_image']) if fm.get('featured_image') else None
    cuerpo = limpiar(body, fm.get('featured_image'))
    texto = re.sub(r'\s+', ' ', re.sub(r'[#>*_`]|!?\[([^\]]*)\]\([^)]*\)', r'\1', cuerpo)).strip()
    desc = (fm.get('description') or '').replace('&hellip;', '…').strip()
    if not desc or 'Leer m' in desc or len(desc) < 50:
        desc = texto[:155].rsplit(' ', 1)[0].rstrip(',;:') + '…' if len(texto) > 155 else texto
    if not desc: desc = fm['title']
    lines = ['---', f'titulo: {y(fm["title"])}', f'descripcion: {y(desc)}',
             f'fecha: {fm["date_published"][:10]}', f'actualizado: {fm["date_modified"][:10]}',
             f'tipo: {tipo}', f'temas: {y([c for c in cats if c in TEMAS])}']
    if portada: lines.append(f'portada: {y(portada)}')
    if tipo == 'articulo' and autores.get(fm.get('wp_id')) == 1: lines.append('autor: amparo-perez-das')
    lines.append('---')
    open(os.path.join(OUT_MD, slug + '.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n\n' + cuerpo)
    n += 1

# Meditaciones
med = open(os.path.join(CRAWL, 'content/page/recursos__meditaciones-guiadas.md'), encoding='utf-8').read()
series, cur = [], None
for l in med.split('\n'):
    h = re.match(r'^### (.+)$', l)
    if h: cur = {'titulo': h.group(1).strip(), 'pistas': []}; series.append(cur); continue
    m = re.match(r'^\d+\. \[([^\]]+)\]\(([^)]+\.mp3)\) — (.+?) — ([\d:]+)\s*$', l)
    if m and cur: cur['pistas'].append({'titulo': m.group(1).strip(), 'url': m.group(2), 'voz': m.group(3).strip(), 'duracion': m.group(4)})
series = [s for s in series if s['pistas']]
os.makedirs(os.path.join(WEB, 'src/data'), exist_ok=True)
json.dump(series, open(os.path.join(WEB, 'src/data/meditaciones.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

print('posts', n, tipos, '| autores api', len(autores), '| imgs copiadas', len(copiadas), '| sin copia local', len(perdidas), '| externas quitadas', externas)
print('series', [(s['titulo'], len(s['pistas'])) for s in series], sum(len(s['pistas']) for s in series))
for u in perdidas[:8]: print('  falta', u)
