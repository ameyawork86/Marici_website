"""Read-only, bounded audit of the original public website. No form submissions."""
from concurrent.futures import ThreadPoolExecutor, as_completed
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import json, re, urllib.request, xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs' / 'research'
OUT.mkdir(parents=True, exist_ok=True)

def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': 'Marici-Frontend-Audit/1.0'})
    with urllib.request.urlopen(request, timeout=25) as response:
        return response.read().decode('utf-8', errors='replace')

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.skip = 0; self.text = []; self.links = []; self.images = []; self.css = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'noscript'): self.skip += 1
        if tag == 'a' and a.get('href'): self.links.append(a['href'])
        if tag == 'img': self.images.append({'src': a.get('src'), 'alt': a.get('alt')})
        if tag == 'link' and a.get('rel') == 'stylesheet': self.css.append(a.get('href'))
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'noscript'): self.skip = max(0, self.skip - 1)
    def handle_data(self, data):
        if not self.skip and data.strip(): self.text.append(data.strip())

def audit(url):
    try:
        source = fetch(url); p = Page(); p.feed(source)
        return {'url': url, 'title': re.findall(r'<title>(.*?)</title>', source, re.S), 'text': '\n'.join(p.text), 'links': sorted(set(p.links)), 'images': p.images, 'css': p.css, 'colors': Counter(re.findall(r'#[0-9a-fA-F]{6}\b', source)).most_common(15)}
    except Exception as e: return {'url': url, 'error': str(e)}

if __name__ == '__main__':
    ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    urls = {'https://marici.io/'}; sitemaps = {}
    for sitemap in ['page', 'casestudy', 'portfolio', 'post']:
        try:
            xml = fetch(f'https://marici.io/{sitemap}-sitemap.xml')
            found = [e.text for e in ET.fromstring(xml).findall('s:url/s:loc', ns)]
            sitemaps[sitemap] = found; urls.update(found)
        except Exception as e: sitemaps[sitemap] = {'error': str(e)}
    (OUT / 'sitemap-inventory.json').write_text(json.dumps(sitemaps, indent=2), encoding='utf-8')
    print(f'Crawling {len(urls)} public content URLs', flush=True)
    results = []
    with ThreadPoolExecutor(max_workers=5) as pool:
        futures = {pool.submit(audit, url): url for url in sorted(urls)}
        for future in as_completed(futures):
            results.append(future.result())
            if len(results) % 20 == 0: print(f'{len(results)}/{len(urls)} complete', flush=True)
    results.sort(key=lambda p: p['url'])
    (OUT / 'original-site-crawl.json').write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
    home = next(p for p in results if p['url'] == 'https://marici.io/')
    styles = []
    for url in home.get('css', []):
        if any(k in url for k in ['dynamic-styles', 'salient-child', 'custom-css']):
            try:
                css = fetch(url); styles.append({'url': url, 'colors': Counter(re.findall(r'#[0-9a-fA-F]{6}\b', css)).most_common(20), 'fonts': sorted(set(re.findall(r'font-family\s*:\s*([^;}]+)', css)))})
            except Exception as e: styles.append({'url': url, 'error': str(e)})
    (OUT / 'original-styles.json').write_text(json.dumps(styles, indent=2), encoding='utf-8')
    print(f'Saved {len(results)} pages, {sum("error" in p for p in results)} fetch errors', flush=True)
