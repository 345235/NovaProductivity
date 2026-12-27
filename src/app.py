"""Application setup and main window."""

import sys
from pathlib import Path

from PySide6.QtWidgets import QApplication, QLabel, QMainWindow


PROJECT_ROOT = Path(__file__).resolve().parent.parent
STYLESHEET_PATH = PROJECT_ROOT / "assets" / "styles" / "main.qss"


class MainWindow(QMainWindow):
    """Main application window shown when Nova Productivity starts."""

    def __init__(self) -> None:
        super().__init__()
        self.setWindowTitle("Nova Productivity")
        self.resize(1100, 700)

        welcome_label = QLabel("Welcome to Nova Productivity")
        welcome_label.setObjectName("welcomeLabel")
        welcome_label.setMinimumSize(400, 200)
        welcome_label.setStyleSheet("font-size: 24px; font-weight: 600;")
        self.setCentralWidget(welcome_label)


def run_app() -> int:
    """Create the Qt application and start its event loop."""
    app = QApplication(sys.argv)
    app.setApplicationName("Nova Productivity")

    window = MainWindow()
    if STYLESHEET_PATH.exists():
        window.setStyleSheet(STYLESHEET_PATH.read_text(encoding="utf-8"))

    window.show()
    return app.exec()
