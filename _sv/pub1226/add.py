#!/usr/bin/env python3
"""Add two new posts (26 Dec 2026) to one or more site roots.
Usage: add.py SRC ROOT [ROOT...]
SRC  = folder holding blog/ with the new files.
ROOT = folder containing blog/ (web root or a schedule snapshot).
Copies the files, inserts the blog-index cards after the first (big) card,
adds sitemap URLs. Idempotent."""
import sys, os, shutil, re

POSTS = [
    ('tour-website-design', 'Website design', 'Tour Website Design: 10 Real Tour Booking Page Examples',
     'tour website design: 10 real tour booking page examples website design', '11'),
    ('best-website-builder-tour-operators', 'Website design', 'Best Website Builder for Tour Operators (2026)',
     'best website builder for tour operators (2026) website design', '21'),
]
DATE = '2026-12-26'

def card(slug, cat, title, t, mins):
    return ('<a class="pc rv" href="/blog/%s/" data-cat="%s" data-t="%s"><img src="/blog/covers/%s-800.webp" '
            'srcset="/blog/covers/%s-480.webp 480w, /blog/covers/%s-800.webp 800w, /blog/covers/%s.webp 1200w" '
            'sizes="(max-width:860px) 100vw, 380px" width="1200" height="675" alt="" loading="lazy" decoding="async">'
            '<div><span>%s</span><h3>%s</h3><small>Dec 26, 2026 · %s min read</small></div></a>'
            % (slug, cat, t, slug, slug, slug, slug, cat, title, mins))

def copy_tree(src, dst):
    for d, _, files in os.walk(src):
        rel = os.path.relpath(d, src)
        os.makedirs(os.path.join(dst, rel), exist_ok=True)
        for f in files:
            shutil.copy2(os.path.join(d, f), os.path.join(dst, rel, f))

def do_index(p):
    if not os.path.exists(p): return 'no index'
    h = open(p, encoding='utf-8').read()
    add = ''.join(card(*x) for x in POSTS if 'href="/blog/%s/"' % x[0] not in h)
    if not add: return 'index ok'
    m = re.search(r'<a class="pc big[^"]*".*?</a>', h, re.S) or re.search(r'<a class="pc[^"]*".*?</a>', h, re.S)
    if not m: return 'INDEX: no card found'
    h = h[:m.end()] + add + h[m.end():]
    open(p, 'w', encoding='utf-8').write(h)
    return 'index +%d' % add.count('<a class=')

def do_sitemap(p):
    if not os.path.exists(p): return 'no sitemap'
    s = open(p, encoding='utf-8').read()
    add = ''.join('<url><loc>https://searchvero.com/blog/%s/</loc><lastmod>%s</lastmod></url>\n' % (x[0], DATE)
                  for x in POSTS if '/blog/%s/<' % x[0] not in s)
    if not add: return 'sitemap ok'
    s = s.replace('</urlset>', add + '</urlset>', 1)
    open(p, 'w', encoding='utf-8').write(s)
    return 'sitemap +%d' % add.count('<url>')

src = sys.argv[1]
for root in sys.argv[2:]:
    if not os.path.isdir(os.path.join(root, 'blog')):
        print(root, 'SKIP (no blog/)'); continue
    copy_tree(os.path.join(src, 'blog'), os.path.join(root, 'blog'))
    print(root, '| files copied |', do_index(os.path.join(root, 'blog', 'index.html')), '|', do_sitemap(os.path.join(root, 'sitemap.xml')))
