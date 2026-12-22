"""Serve only the editable game to this computer using the Python standard library."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import webbrowser

class GameHandler(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.webp':'image/webp','.woff2':'font/woff2','.bin':'application/octet-stream'}
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()

def serve():
    game=Path(__file__).resolve().parent/'game'
    if not (game/'index.html').is_file():
        raise SystemExit('Please extract the full ZIP before running the game.')
    handler=partial(GameHandler,directory=str(game))
    try:
        server=ThreadingHTTPServer(('127.0.0.1',8765),handler)
    except OSError:
        server=ThreadingHTTPServer(('127.0.0.1',0),handler)
    with server:
        link='http://127.0.0.1:'+str(server.server_port)+'/'
        print(link,flush=True)
        print('Press Ctrl+C to stop.')
        webbrowser.open(link)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__=='__main__':
    serve()
