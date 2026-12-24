"""Read Simran's public Goodreads profile and save her current book to data/reading.json.
Goodreads retired the shelf RSS feed, so this reads the "Currently Reading" block on the profile page."""
import html, json, re, urllib.request

PROFILE = "https://www.goodreads.com/user/show/127292078-simran"
OUT = "data/reading.json"

HDR = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36", "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "en-US,en;q=0.9"}
req = urllib.request.Request(PROFILE, headers=HDR)
page = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")
print("profile bytes", len(page), "has 'Currently Reading':", "urrently Reading" in page)
for u in ["https://www.goodreads.com/review/list/127292078?shelf=currently-reading",
          "https://www.goodreads.com/review/list_rss/127292078?shelf=currently-reading"]:
    try:
        t = urllib.request.urlopen(urllib.request.Request(u, headers=HDR), timeout=30).read().decode("utf-8", "replace")
        print("DEBUG", u, len(t), re.findall(r'/book/show/[0-9][^"?#<]*', t)[:3], re.findall(r"<title>([^<]{0,80})", t)[:3])
    except Exception as e:
        print("DEBUG", u, "error", e)

data = {}
i = page.find("is Currently Reading")
if i != -1:
    block = page[i:i + 6000]
    book = re.search(r'<a[^>]+href="(/book/show/[^"?#]+)"[^>]*>\s*<img[^>]+(?:alt|title)="([^"]+)"[^>]+src="([^"]+)"', block) \
        or re.search(r'<a[^>]+href="(/book/show/[^"?#]+)"[^>]*>\s*<img[^>]+src="([^"]+)"[^>]+(?:alt|title)="([^"]+)"', block)
    author = re.search(r'href="/author/show/[^"]+"[^>]*>([^<]+)</a>', block)
    if book:
        href, a, b = book.groups()
        title, cover = (a, b) if b.startswith("http") else (b, a)
        data = {
            "title": html.unescape(title).strip(),
            "author": html.unescape(author.group(1)).strip() if author else "",
            "cover": cover,
            "link": "https://www.goodreads.com" + href,
        }

old = None
try:
    old = json.load(open(OUT))
except Exception:
    pass
if not data:
    print("no current book found; leaving file as is")
elif data != old:
    json.dump(data, open(OUT, "w"), indent=2, ensure_ascii=False)
    print("updated", data)
else:
    print("no change")
