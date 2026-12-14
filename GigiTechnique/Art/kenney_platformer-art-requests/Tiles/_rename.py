import os

folder = os.path.dirname(os.path.abspath(__file__))

# Alphabetical list of .png files in this folder
files = sorted(
    (f for f in os.listdir(folder) if f.lower().endswith(".png")),
    key=str.lower,
)

# Pass 1: rename to temp names so we never overwrite an existing "0.png", "1.png", etc.
for i, name in enumerate(files):
    os.rename(os.path.join(folder, name), os.path.join(folder, f"__tmp_{i}.png"))

# Pass 2: rename temp names to the final numeric names
for i in range(len(files)):
    os.rename(os.path.join(folder, f"__tmp_{i}.png"), os.path.join(folder, f"{i}.png"))

print(f"Renamed {len(files)} files.")
