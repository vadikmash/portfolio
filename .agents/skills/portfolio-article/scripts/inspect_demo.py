"""Inspect a portfolio article's looping GIF or APNG. Requires Pillow."""

import argparse
from pathlib import Path

from PIL import Image, ImageDraw


def inspect(animation, poster, sheet):
    with Image.open(animation) as demo:
        if not getattr(demo, "is_animated", False) or demo.info.get("loop") != 0:
            raise ValueError("Expected an animation configured to loop indefinitely")

        # An APNG can contain a separate cover that is never played.
        first = int(bool(demo.info.get("default_image")))
        demo.seek(first)
        initial = demo.convert("RGBA")
        if poster:
            with Image.open(poster) as still:
                matches = still.size == initial.size and still.convert("RGBA").tobytes() == initial.tobytes()
                if not matches:
                    raise ValueError("Poster does not match the first playback frame")

        elapsed = 0
        ends = []
        changed = False
        for index in range(first, demo.n_frames):
            demo.seek(index)
            frame = demo.convert("RGBA")
            elapsed += demo.info.get("duration", 0)
            ends.append(elapsed)
            if not changed:
                changed = frame.tobytes() != initial.tobytes()

        if not changed or elapsed <= 0:
            raise ValueError("Expected visible frame changes and a positive playback duration")

        if sheet:
            width = min(300, demo.width)
            height = max(1, round(width * demo.height / demo.width))
            contact = Image.new("RGB", (width * 3, (height + 22) * 2), "white")
            draw = ImageDraw.Draw(contact)
            for sample in range(6):
                timestamp = (elapsed - 1) * sample / 5
                index = next(i for i, end in enumerate(ends) if end > timestamp)
                demo.seek(first + index)
                x, y = sample % 3 * width, sample // 3 * (height + 22)
                thumb = demo.convert("RGB").resize((width, height), Image.Resampling.LANCZOS)
                contact.paste(thumb, (x, y))
                draw.text((x + 4, y + height + 3), f"{timestamp / 1000:.2f} s", fill="black")
            contact.save(sheet)

        print(f"{animation.name}: {demo.width} x {demo.height}, {len(ends)} frames, "
              f"{elapsed / 1000:.2f} s, infinite loop")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("animation", type=Path)
    parser.add_argument("--first-frame-poster", type=Path, help="verify a lossless poster matches the first playback frame pixel for pixel")
    parser.add_argument("--sheet", type=Path, help="save six samples spaced across playback")
    args = parser.parse_args()
    try:
        inspect(args.animation, args.first_frame_poster, args.sheet)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")
