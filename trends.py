"""Build the regional Google Trends feed for the public site."""
import concurrent.futures, datetime, json, pathlib, urllib.request, xml.etree.ElementTree as ET

dest = pathlib.Path("public/regions.json")
cache = json.loads(dest.read_text(encoding="utf-8-sig")) if dest.exists() else {}
regions = ["US", "JP", "KR", "GB", "BR", "TW"]

def snapshot(region):
    try:
        with urllib.request.urlopen("https://trends.google.com/trending/rss?geo="+region, timeout=14) as r:
            page = ET.fromstring(r.read(2000000))
        topics = [[item.findtext("title"),item.findtext("{*}approx_traffic") or "—"] for item in page.findall("./channel/item") if item.findtext("title")]
        if not topics:
            raise ValueError("empty feed")
        print(region, len(topics))
        return {"items": topics, "time": datetime.datetime.now(datetime.timezone.utc).isoformat()}
    except Exception as e:
        print("Using saved data", region, str(e))
        return cache.get(region, {"items":[],"time":""})

with concurrent.futures.ThreadPoolExecutor(4) as pool:
    data = dict(zip(regions, pool.map(snapshot,regions)))
if not any(x["items"] for x in data.values()):
    raise RuntimeError("No trends available")
dest.write_text(json.dumps(data,ensure_ascii=False),encoding="utf-8")
