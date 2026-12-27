"""Basic tests for the application window."""

from src.app import MainWindow


def test_main_window_has_expected_title(qtbot):
    window = MainWindow()
    qtbot.addWidget(window)

    assert window.windowTitle() == "Nova Productivity"
