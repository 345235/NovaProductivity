"""SQLite connection helpers (database initialization will be added next)."""

import sqlite3
from pathlib import Path


def create_connection(database_path: Path) -> sqlite3.Connection:
    """Open a connection to the SQLite database at database_path."""
    database_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path)
    connection.row_factory = sqlite3.Row
    return connection
