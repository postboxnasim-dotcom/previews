#!/usr/bin/env python3
"""Apply SearchVero keyword-retarget updates (26 Dec 2026) to one or more site roots.
Usage: patch.py ROOT [ROOT...]   (each ROOT contains blog/<slug>/index.html)
Idempotent: skips any page that already carries the update marker."""
import sys, os, re, json, html
from content import C

MARK = '<!--sv-kw-2026-12-26-->'
TODAY = '2026-12-26'

def esc(s): return html.escape(s, quote=True)

def patch(path, slug, c):
    h = open(path, encoding='utf-8').read()
    if MARK in h:
        return 'skip(already)'
    orig = h
    # --- title / description ---
    if c.get('title'):
        t = c['title'] + ' | SearchVero'
        h = re.sub(r'<title>.*?</title>', '<title>' + esc(t).replace('&#x27;', "'") + '</title>', h, count=1, flags=re.S)
        h = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + esc(t) + m.group(2), h, count=1)
    if c.get('desc'):
        d = esc(c['desc'])
        h = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), h, count=1)
        h = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), h, count=1)
    # --- new sections before Nasim's take ---
    if c['sections']:
        block = ''.join('<h2 id="%s">%s</h2>%s\n' % (i, esc(t), body.strip('\n') + '\n') for i, t, body in c['sections'])
        anchor = '<blockquote class="take">'
        if h.count(anchor) != 1:
            raise SystemExit('anchor take missing in ' + path)
        h = h.replace(anchor, block + anchor, 1)
        toc = ''.join('<a href="#%s">%s</a>' % (i, esc(t)) for i, t, _ in c['sections'])
        ta = '<a href="#faq">'
        if ta in h:
            h = h.replace(ta, toc + ta, 1)
    # --- FAQ html ---
    if c['faqs']:
        i = h.find('<div class="faq">')
        if i < 0: raise SystemExit('faq div missing in ' + path)
        j = h.find('</div>', i)
        add = ''.join('<details><summary>%s</summary><p>%s</p></details>' % (esc(q).replace('&#x27;', "'"), esc(a).replace('&#x27;', "'")) for q, a in c['faqs'])
        h = h[:j] + add + h[j:]
    # --- JSON-LD ---
    m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', h, flags=re.S)
    ld = json.loads(m.group(2))
    for node in ld.get('@graph', []):
        if node.get('@type') == 'BlogPosting':
            node['dateModified'] = TODAY
            if c.get('title'): node['headline'] = c['title']
            if c.get('desc'): node['description'] = c['desc']
        if node.get('@type') == 'FAQPage':
            for q, a in c['faqs']:
                node['mainEntity'].append({"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}})
    h = h[:m.start(2)] + json.dumps(ld, ensure_ascii=False) + h[m.end(2):]
    h = h.replace('</body>', MARK + '</body>', 1)
    if h == orig: return 'nochange'
    open(path, 'w', encoding='utf-8').write(h)
    return 'patched'

if __name__ == '__main__':
    for root in sys.argv[1:]:
        for slug, c in C.items():
            p = os.path.join(root, 'blog', slug, 'index.html')
            if os.path.exists(p):
                print(root, slug, patch(p, slug, c))
            else:
                print(root, slug, 'MISSING')
