# Quick Notes

A clean, one-page note app for quickly writing and saving thoughts. Notes are stored in a local SQLite database, so they remain available after the Flask server restarts.

![Quick Notes preview](screenshot.png)

> This is a UI preview. After running the app locally, replace it with a screenshot of your working app before submitting.

## Built with

- Python 3.10+
- Flask
- SQLite (`sqlite3`, included with Python)
- HTML, CSS and JavaScript (`fetch`)

## Run it on your computer

1. Install Python 3.10 or newer.
2. Download or clone this repository.
3. Open a terminal in the project folder.

### Windows (PowerShell)

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

### macOS / Linux

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

Open **http://127.0.0.1:5000** in your browser. The database file (`notes.db`) is created automatically next to `app.py` on first run.

## API

| Method | Path | Description | Success |
|---|---|---|---|
| GET | `/notes` | Returns all notes, newest first | `200 OK` |
| POST | `/notes` | Saves JSON such as `{"text":"Remember this"}` | `201 Created` |

The server trims surrounding whitespace and rejects missing, non-string, empty, whitespace-only, or over-1,000-character notes with `400 Bad Request`.

## Test the app

Keep the Flask server running in one terminal. In a second terminal, run:

```bash
python check_notes.py
```

Then stop the server with `Ctrl+C`, start it again using the run command above, and run:

```bash
python check_notes.py --after-restart
```

The second check verifies that a note saved before the restart is still in SQLite. The checker creates two notes beginning with `check-`.

## Project structure

```text
quick-notes/
├── app.py
├── requirements.txt
├── check_notes.py
├── README.md
├── screenshot.png
└── static/
    ├── index.html
    ├── app.js
    └── style.css
```

## Implementation notes

- SQLite queries use `?` placeholders for note text.
- The database is a file beside `app.py`, not an in-memory database.
- The browser updates the notes list with `fetch()` without reloading the page.
- Note content is inserted with `textContent` to avoid treating user text as HTML.
- Timestamps are stored by SQLite in UTC and displayed in the browser's local time.

## What I learned

- Building JSON API routes with Flask.
- Creating and querying a SQLite database.
- Connecting a frontend to a backend with the Fetch API.
- Validating input on the server and testing persistence.

## Credits

Built for the VirtualWorks Full Stack Development internship practice task. No external images or icon libraries are used.
