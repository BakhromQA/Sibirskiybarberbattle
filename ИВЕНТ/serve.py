import os
import sys
import webbrowser
import http.server
import socketserver

os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 3000
URL = f"http://127.0.0.1:{PORT}/"


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print(fmt % args)


def main():
    try:
        httpd = socketserver.TCPServer(("", PORT), Handler)
    except OSError as e:
        if getattr(e, "winerror", None) == 10048 or e.errno in (48, 98, 10048):
            print(f"Порт {PORT} уже занят. Закройте другой сервер или откройте: {URL}")
        else:
            print("Не удалось запустить сервер:", e)
        sys.exit(1)
    print(f"Сайт: {URL}")
    print("Остановка: Ctrl+C")
    webbrowser.open(URL)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")


if __name__ == "__main__":
    main()
