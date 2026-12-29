"""Run against an installed wheel, or the installation from an sdist."""
from array import array
import asyncio
from concurrent.futures import ThreadPoolExecutor
import importlib.util
import io
from pathlib import Path
import sys
import wave

import kanti_tts as k

base = Path(__file__).resolve().parent
if not (base / "sentences.txt").exists():
    base = base.parents[1] / "test"
lines = (base / "sentences.txt").read_text(encoding="utf8").splitlines()
expected = (base / "expected.txt").read_text().splitlines()
assert len(lines) == len(expected) == 50


def check(i, samples):
    checksum = 2166136261
    if sys.byteorder != "little":
        samples = samples[:]
        samples.byteswap()
    for byte in samples.tobytes():
        checksum = ((checksum ^ byte) * 16777619) & 0xffffffff
    actual = f"{i + 1} {len(samples)} {checksum}"
    assert actual == expected[i], (actual, expected[i])


for i, text in enumerate(lines):
    check(i, k.say(text))
print("50/50 reference lines", k.__file__, flush=True)


def rejects(exc, fn, *args):
    try:
        fn(*args)
    except exc:
        return
    raise AssertionError("Missing exception " + exc.__name__)


for text in [" ", "", None, "Hi\0hello"]:
    rejects(k.TextError, k.say, text)
rejects(ValueError, k.say, "Hi", -1)
rejects(k.KantiError, k.stream, "Hi", lambda x: k.say("Hi"))
rejects(ArithmeticError, k.stream, "Hi", lambda x: 1 / 0)
parts = []
k.stream(lines[0], parts.append)
assert len(parts) > 1
check(0, array("h", (s for part in parts for s in part)))
assert k.say(lines[0], 0) != k.say(lines[0])
assert len(k.say("Hello world. " * 120)) > 90 * len(k.say("Hello world."))
with ThreadPoolExecutor(max_workers=2) as pool:
    for i, result in enumerate(pool.map(k.say, lines[:3])):
        check(i, result)
check(0, asyncio.run(k.say_async(lines[0])))
data = io.BytesIO()
k.write_wav(data, lines[0])
data.seek(0)
with wave.open(data) as wav:
    assert (wav.getnchannels(), wav.getframerate(), wav.getsampwidth()) == (1, 24000, 2)
    check(0, array("h", wav.readframes(wav.getnframes())))
if importlib.util.find_spec("numpy"):
    samples = k.say(lines[0], numpy=True)
    assert str(samples.dtype) == "int16"
    check(0, samples)
    print("NumPy passed")
print("Validation, recovery, stream, seed, long text, serialization, async and WAV passed")
