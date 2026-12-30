#!/usr/bin/env python3
"""Fails when a git-tracked file contains something that looks like a real credential.

Prints file, line and kind only, never the value. Usage: python scripts/secret_scan.py [folder]
"""
import re
import subprocess
import sys
from pathlib import Path

PATTERNS = [
    ("Private key", re.compile(r"-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----")),
    ("AWS access key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("Google API key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("GitHub token", re.compile(r"\b(?:gh[pousr]_[0-9A-Za-z]{36}|github_pat_[0-9A-Za-z_]{40,})")),
    ("Slack token", re.compile(r"\bxox[abprs]-[0-9A-Za-z-]{10,}")),
    ("Payment live key", re.compile(r"\b(?:rzp_live_|sk_live_)[0-9A-Za-z]{14,}")),
    ("Mapbox secret token", re.compile(r"\bsk\.eyJ[0-9A-Za-z_-]{20,}")),
    ("Credentials in URL", re.compile(r"\b(?:mysql|postgres(?:ql)?|mongodb(?:\+srv)?|redis|https?)://[^\s:/@'\"`{$]+:[^\s@/'\"`{$]{4,}@")),
    ("Env-style secret", re.compile(
        r"^\s*(?:export\s+)?[A-Z0-9_]*(?:PASS|PASSWORD|SECRET|SECRET_KEY|API_KEY|ADMIN_KEY|TOKEN)=[\"']?(?!your|change|example|<|\$)[^\s\"']{6,}")),
    ("Hardcoded password", re.compile(
        r"(?:password|client_secret|api_secret|private_key)[\"']?\s*(?:=>|=|:)\s*[\"'](?=[^\"']*\d)[A-Za-z0-9!@#$%^&*_+=-]{8,}[\"']", re.IGNORECASE)),
]
SKIP_SUFFIXES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".svg", ".pdf", ".docx", ".mp4", ".woff", ".woff2", ".ttf", ".eot", ".map"}
SKIP_NAMES = {"package-lock.json", "yarn.lock", "secret_scan.py"}
# Automated tests use made-up credentials
SKIP_FOLDERS = {"tests"}


def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
    listing = subprocess.run(["git", "-C", str(root), "ls-files", "-z"], capture_output=True, check=True)
    names = [name for name in listing.stdout.decode("utf-8").split("\0") if name]
    findings = scanned = 0
    for name in names:
        path = root / name
        if path.suffix.lower() in SKIP_SUFFIXES or path.name in SKIP_NAMES or SKIP_FOLDERS & set(Path(name).parts):
            continue
        if not path.is_file():
            continue
        scanned += 1
        for number, line in enumerate(path.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
            for kind, pattern in PATTERNS:
                if pattern.search(line):
                    findings += 1
                    print(f"{name}:{number}: {kind} (value hidden)")
    print(f"Scanned {scanned} files, {findings} finding(s).")
    return 1 if findings or not scanned else 0


if __name__ == "__main__":
    sys.exit(main())
