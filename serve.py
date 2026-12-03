"""Local preview server for the El Gnomo mockup.

    python serve.py          -> http://localhost:8000
    python serve.py 8080     -> http://localhost:8080

Like "python -m http.server", but it serves the site/ folder and tells the
browser not to keep old copies of the pages: after every change just reload
to see the latest version.
"""
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
SITE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SITE_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


print(f"El Gnomo: open http://localhost:{PORT}  (Ctrl+C to stop)")
http.server.ThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHandler).serve_forever()
