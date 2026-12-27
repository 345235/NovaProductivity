# Nova Productivity

A cross-platform desktop productivity application built with Python, PySide6 and SQLite.

## Project status

**Stage:** Project foundation  
**Current milestone:** Create a clean, runnable application skeleton.

Features will be developed gradually. The first goal is to establish a working desktop window and a maintainable project structure before adding task management, notes, calendar and focus tools.

## Technology

- Python 3.10+
- PySide6 for the desktop interface
- SQLite for local data storage
- pytest for automated tests
- PyInstaller for packaging

## Getting started

### 1. Create and activate a virtual environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**Linux / macOS:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 2. Install dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Run the application

From the repository root:

```bash
python main.py
```

### 4. Run tests

```bash
pytest
```

## Project structure

```text
NovaProductivity/
├── main.py                 # Application entry point
├── requirements.txt        # Python dependencies
├── src/
│   ├── app.py              # Main window and application setup
│   ├── database/           # Database access
│   ├── models/             # Data models
│   ├── services/           # Application logic
│   ├── views/              # Main screens
│   ├── widgets/            # Reusable UI components
│   └── utils/              # Shared utilities
├── assets/
│   ├── icons/
│   └── styles/
└── tests/                  # Automated tests
```

## Development principles

- Keep the interface, data access and business logic separate.
- Use parameterized SQL statements.
- Keep functions small and names descriptive.
- Add tests as features are introduced.
- Prefer simple solutions and introduce more advanced architecture only when it is useful.

## Planned features

1. Dashboard
2. Task manager
3. Notes with Markdown support
4. Calendar
5. Focus timer
6. Productivity statistics
7. Settings and themes

See [CONTRIBUTING.md](CONTRIBUTING.md) for the beginner-friendly development workflow.
