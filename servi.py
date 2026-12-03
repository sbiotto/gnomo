"""Server locale per guardare il mockup: python3 servi.py  (poi http://localhost:8000)

Come «python3 -m http.server», ma dice al browser di non tenere copie vecchie
delle pagine: dopo ogni modifica basta ricaricare per vedere l'ultima versione.
"""
import http.server
import os
import sys

PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class SenzaCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


os.chdir(os.path.dirname(os.path.abspath(__file__)))
print(f"El Gnomo: apri http://localhost:{PORTA}  (Ctrl+C per fermare)")
http.server.ThreadingHTTPServer(("127.0.0.1", PORTA), SenzaCache).serve_forever()
