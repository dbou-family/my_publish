"""Small loopback bridge between the recipe book and the local Piper CLI."""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HOST = "127.0.0.1"
PORT = int(os.environ.get("PIPER_PORT", "8765"))
VOICE = os.environ.get("PIPER_VOICE_ID", "fr_FR-siwis-medium")
DATA_DIR = Path(os.environ.get("PIPER_DATA_DIR", Path.home() / ".local" / "share" / "piper"))
MAX_TEXT_LENGTH = 30000


class Handler(BaseHTTPRequestHandler):
    server_version = "CarnetPiper/1.0"

    def _cors(self) -> None:
        # This service binds to loopback only and exposes synthesis, never files or commands.
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")

    def _json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self._cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._cors()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self) -> None:
        if self.path.rstrip("/") == "/health":
            self._json(200, {"status": "healthy", "voice": VOICE})
        else:
            self._json(404, {"error": "Route inconnue."})

    def do_POST(self) -> None:
        if self.path.rstrip("/") != "/synthesize":
            self._json(404, {"error": "Route inconnue."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length < 1 or length > 200000:
                raise ValueError("Requête vide ou trop volumineuse.")
            request = json.loads(self.rfile.read(length).decode("utf-8"))
            text = request.get("text", "") if isinstance(request, dict) else ""
            rate = float(request.get("rate", 0.95)) if isinstance(request, dict) else 0.95
            if not isinstance(text, str) or not text.strip() or len(text) > MAX_TEXT_LENGTH:
                raise ValueError("Le texte doit contenir entre 1 et 30 000 caractères.")
            rate = min(1.2, max(0.7, rate))
            DATA_DIR.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory(prefix="carnet-piper-") as temp_dir:
                output_path = Path(temp_dir) / "recipe.wav"
                command = [sys.executable, "-m", "piper_tts", "-m", VOICE,
                           "--data-dir", str(DATA_DIR), "--length-scale", str(1 / rate),
                           "-f", str(output_path), "--", text]
                result = subprocess.run(command, capture_output=True, text=True, timeout=180)
                if result.returncode != 0 or not output_path.is_file():
                    message = (result.stderr or result.stdout or "Piper n'a pas généré l'audio.")[-1500:]
                    raise RuntimeError(message)
                audio = output_path.read_bytes()
            self.send_response(200)
            self._cors()
            self.send_header("Content-Type", "audio/wav")
            self.send_header("Content-Length", str(len(audio)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(audio)
        except Exception as error:  # noqa: BLE001 - return a useful local status to the UI
            self._json(500, {"error": str(error)})

    def log_message(self, _format: str, *_args) -> None:
        # Do not log recipe text.
        pass


if __name__ == "__main__":
    print(f"Piper local pour le carnet : http://{HOST}:{PORT} ({VOICE})", flush=True)
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
