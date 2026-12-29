"""Loopback-only preview of the generated docs folder at the root and a Pages project path."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent / "docs"
PREFIX = "/PushUpLock-website"
PUBLIC = {".html", ".jpg", ".png", ".svg", ".css", ".js", ".mp4", ".txt", ".xml"}


class Preview(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def list_directory(self, path):
        self.send_error(404)

    def send_head(self):
        route = self.path.partition("?")[0]
        if route == PREFIX:
            self.send_response(301)
            self.send_header("Location", PREFIX + "/")
            self.end_headers()
            return
        if route.startswith(PREFIX + "/"):
            self.path = self.path[len(PREFIX):]
        path = Path(self.translate_path(self.path)).resolve()
        if ((ROOT != path and ROOT not in path.parents)
                or any(p.startswith(".") for p in path.relative_to(ROOT).parts)
                or (not path.is_dir() and path.suffix.lower() not in PUBLIC)):
            self.send_error(404)
            return
        # Safari uses byte ranges for media playback.
        match = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if not match or not path.is_file():
            return super().send_head()
        length = path.stat().st_size
        start = int(match[1])
        end = min(int(match[2] or length - 1), length - 1)
        if start > end:
            self.send_error(416)
            return
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{length}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        if self.command != "HEAD":
            with path.open("rb") as stream:
                stream.seek(start)
                self.wfile.write(stream.read(end - start + 1))

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    print("Preview at http://127.0.0.1:8744/ and http://127.0.0.1:8744" + PREFIX + "/")
    ThreadingHTTPServer(("127.0.0.1", 8744), Preview).serve_forever()
