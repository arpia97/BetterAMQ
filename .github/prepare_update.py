"""Publish metadata for a changed userscript. Run from the repository root."""
from hashlib import sha256
from pathlib import Path
import re


def publish(script_path, metadata_path):
    script = script_path.read_text(encoding="utf-8")
    header, end, body = script.partition("// ==/UserScript==")
    if not end or not header.startswith("// ==UserScript==\n") or not body.strip():
        raise ValueError("Incomplete userscript")

    version_line = re.compile(r"^(// @version[ \t]+)(\d+\.\d+\.\d+)[ \t]*$", re.MULTILINE)
    match = version_line.search(header)
    if not match:
        raise ValueError("Expected a major.minor.patch userscript version")
    version = tuple(map(int, match[2].split(".")))
    # Ignore the version itself when checking whether the installable file changed.
    normalized = header[:match.start(2)] + header[match.end(2):] + end + body
    digest = sha256(normalized.encode("utf-8")).hexdigest()
    if metadata_path.exists():
        previous = metadata_path.read_text(encoding="utf-8")
        last = tuple(map(int, version_line.search(previous)[2].split(".")))
        if version <= last:
            unchanged = f"// Build SHA-256: {digest}" in previous.splitlines()
            version = last if unchanged else (last[0], last[1], last[2] + 1)

    header = header[:match.start(2)] + ".".join(map(str, version)) + header[match.end(2):]
    released = header + end + body
    if released != script:
        script_path.write_text(released, encoding="utf-8", newline="\n")
    metadata_path.write_text(header + end + f"\n// Build SHA-256: {digest}\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    publish(Path("BetterAMQ.user.js"), Path("BetterAMQ.meta.js"))
