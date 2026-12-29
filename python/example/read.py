import asyncio
from kanti_tts import say_async, sample_rate

samples = asyncio.run(say_async("Hello, I am Kanti."))
print(f"{len(samples) / sample_rate:.2f} seconds")
