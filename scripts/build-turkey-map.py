import json
import math
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "tmp/borders-of-turkey/lvl1-TR.geojson"
OUTPUT = ROOT / "public/turkey-map.json"

MIN_LON, MAX_LON = 25.55, 45.05
MIN_LAT, MAX_LAT = 35.75, 42.25
VIEW_W, VIEW_H = 1200, 560
PAD_X, PAD_Y = 18, 20


def project(point):
    lon, lat = point
    x = PAD_X + (lon - MIN_LON) / (MAX_LON - MIN_LON) * (VIEW_W - 2 * PAD_X)
    y = PAD_Y + (MAX_LAT - lat) / (MAX_LAT - MIN_LAT) * (VIEW_H - 2 * PAD_Y)
    return x, y


def distance_to_segment(point, start, end):
    px, py = point
    x1, y1 = start
    x2, y2 = end
    dx, dy = x2 - x1, y2 - y1
    if dx == dy == 0:
        return math.hypot(px - x1, py - y1)
    t = max(0, min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))


def simplify(points, tolerance=0.7):
    if len(points) <= 3:
        return points
    start, end = points[0], points[-1]
    max_distance, index = 0, 0
    for i in range(1, len(points) - 1):
        distance = distance_to_segment(points[i], start, end)
        if distance > max_distance:
            max_distance, index = distance, i
    if max_distance > tolerance:
        left = simplify(points[: index + 1], tolerance)
        right = simplify(points[index:], tolerance)
        return left[:-1] + right
    return [start, end]


def rings(geometry):
    if geometry["type"] == "Polygon":
        yield from geometry["coordinates"]
    elif geometry["type"] == "MultiPolygon":
        for polygon in geometry["coordinates"]:
            yield from polygon


def path_for(ring):
    projected = simplify([project(point) for point in ring])
    if len(projected) < 3:
        return ""
    first, *rest = projected
    commands = [f"M{first[0]:.1f},{first[1]:.1f}"]
    commands.extend(f"L{x:.1f},{y:.1f}" for x, y in rest)
    commands.append("Z")
    return "".join(commands)


def main():
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    provinces = []
    for feature in data["features"]:
        paths = [path_for(ring) for ring in rings(feature["geometry"])]
        provinces.append({
            "name": feature["properties"]["Name"],
            "paths": [path for path in paths if path],
        })
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps({"viewBox": f"0 0 {VIEW_W} {VIEW_H}", "provinces": provinces}, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(OUTPUT)


if __name__ == "__main__":
    main()
