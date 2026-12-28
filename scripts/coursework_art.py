"""Draws the coursework illustrations (public/images/coursework/*.svg): one per project, all in the same
few colors and line weights. Run `python3 scripts/coursework_art.py` after changing one."""
from itertools import combinations
from math import cos, dist, pi, sin
from pathlib import Path
from random import Random

OUT = Path(__file__).resolve().parent.parent / "public/images/coursework"
BG, FAINT, LINE, SOFT, GOLD = "#1b2744", "#33446f", "#7f98da", "#dfe7f7", "#ffd700"


def line(a, b, color=FAINT, w=2, extra=""):
    return f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{color}" stroke-width="{w}" {extra}/>'


def dot(p, r, fill, stroke=""):
    return f'<circle cx="{p[0]:.1f}" cy="{p[1]:.1f}" r="{r}" fill="{fill}" {stroke}/>'


def hexagon(x, y, w, fill):
    h = w * 1.1547
    pts = [(0, -h / 2), (w / 2, -h / 4), (w / 2, h / 4), (0, h / 2), (-w / 2, h / 4), (-w / 2, -h / 4)]
    return f'<polygon points="{" ".join(f"{x + a:.1f},{y + b:.1f}" for a, b in pts)}" fill="{fill}"/>'


def lora():
    """Radios passing a message on, hop by hop, inside the range of the sender."""
    hops = [(78, 128), (136, 78), (204, 118), (262, 64)]
    rings = "".join(f'<circle cx="78" cy="128" r="{r}" fill="none" stroke="{FAINT}" stroke-width="2"/>' for r in (28, 52, 76))
    others = [(150, 156), (232, 164), (196, 44)]
    links = "".join(line(a, b, FAINT, 2, 'stroke-dasharray="3 6"') for a, b in
                    [(others[0], hops[0]), (others[0], hops[2]), (others[1], hops[2]), (others[2], hops[1]), (others[2], hops[3])])
    path = "".join(line(a, b, GOLD, 3) for a, b in zip(hops, hops[1:]))
    return rings + links + path + "".join(dot(p, 6, LINE) for p in others) + "".join(dot(p, 8, SOFT) for p in hops[1:]) + dot(hops[0], 9, GOLD)


def clusters():
    """Three groups of points, each lying along its own axis."""
    rnd, out = Random(7), ""
    for (cx, cy), angle, color in [((92, 128), -.45, LINE), ((168, 74), 1.15, GOLD), ((242, 134), .2, SOFT)]:
        ux, uy = cos(angle), sin(angle)
        out += line((cx - ux * 58, cy - uy * 58), (cx + ux * 58, cy + uy * 58), FAINT)
        for _ in range(20):
            t, n = rnd.gauss(0, 22), rnd.gauss(0, 4.5)
            t = max(-50, min(50, t))
            out += dot((cx + ux * t - uy * n, cy + uy * t + ux * n), 3.4, color)
    return out


def spanning_tree():
    """A graph with its real minimum spanning tree picked out."""
    p = [(62, 62), (70, 142), (130, 104), (156, 44), (182, 156), (212, 92), (258, 48), (264, 138)]
    edges = sorted((dist(p[a], p[b]), a, b) for a, b in combinations(range(len(p)), 2) if dist(p[a], p[b]) < 104)
    group, tree = list(range(len(p))), set()
    for _, a, b in edges:
        if group[a] != group[b]:
            tree.add((a, b))
            old, new = group[b], group[a]
            group = [new if g == old else g for g in group]
    return ("".join(line(p[a], p[b]) for _, a, b in edges if (a, b) not in tree)
            + "".join(line(p[a], p[b], GOLD, 3) for a, b in tree) + "".join(dot(q, 8, SOFT) for q in p))


def streams():
    """Separate streams sharing one connection, and coming apart again."""
    rows, colors = (46, 82, 118, 154), (LINE, GOLD, SOFT, "#5670b5")
    out = "".join(f'<path d="M0 {y}H44C84 {y} 78 100 112 100H208C242 100 236 {y} 276 {y}H320" fill="none" stroke="{FAINT}" stroke-width="2"/>' for y in rows)
    out += f'<rect x="106" y="84" width="108" height="32" rx="8" fill="{BG}" stroke="{FAINT}" stroke-width="2"/>'
    for y, c in zip(rows, colors):
        out += "".join(f'<rect x="{x}" y="{y - 6}" width="12" height="12" rx="3" fill="{c}"/>' for x in (10, 30, 280, 300))
    return out + "".join(f'<rect x="{114 + i * 16}" y="94" width="12" height="12" rx="3" fill="{colors[k]}"/>' for i, k in enumerate((1, 0, 2, 1, 3, 0)))


def viking():
    """The opening position of Hnefatafl: the king in the middle, his guard, and the attackers."""
    c, x0, y0 = 15, 160 - 82.5, 100 - 82.5
    at = lambda col, row: (x0 + (col + .5) * c, y0 + (row + .5) * c)
    out = "".join(f'<rect x="{x0 + a * c}" y="{y0 + b * c}" width="{c}" height="{c}" fill="{"#24325a" if (a + b) % 2 else "#1f2b4e"}"/>' for a in range(11) for b in range(11))
    out += "".join(f'<rect x="{x0 + a * c + 3}" y="{y0 + b * c + 3}" width="9" height="9" rx="2" fill="none" stroke="{GOLD}" stroke-width="1.5"/>' for a in (0, 10) for b in (0, 10))
    side = [(k, 0) for k in range(3, 8)] + [(5, 1)]
    attackers = side + [(a, 10 - b) for a, b in side] + [(b, a) for a, b in side] + [(10 - b, a) for a, b in side]
    guard = [(a, b) for a in range(3, 8) for b in range(3, 8) if 0 < abs(a - 5) + abs(b - 5) <= 2]
    return out + "".join(dot(at(*q), 4.6, LINE) for q in attackers) + "".join(dot(at(*q), 4.6, SOFT) for q in guard) + dot(at(5, 5), 5.6, GOLD)


def shapes():
    """Shapes on a canvas, one of them selected and being turned."""
    box = f'<g transform="rotate(-14 206 98)"><rect x="160" y="66" width="92" height="64" fill="{GOLD}" fill-opacity=".16" stroke="{GOLD}" stroke-width="3"/>'
    box += "".join(f'<rect x="{x - 4.5}" y="{y - 4.5}" width="9" height="9" rx="2" fill="{SOFT}"/>' for x in (160, 252) for y in (66, 130))
    box += line((206, 66), (206, 44), GOLD) + dot((206, 42), 5, SOFT) + "</g>"
    return (f'<circle cx="98" cy="80" r="38" fill="{LINE}" fill-opacity=".18" stroke="{LINE}" stroke-width="3"/>'
            f'<polygon points="92,164 152,164 128,112" fill="{SOFT}" fill-opacity=".12" stroke="{SOFT}" stroke-width="3" stroke-linejoin="round"/>' + box)


def trees():
    """A tree, with the path an iterator has walked so far."""
    p = {"r": (160, 42), "a": (96, 98), "b": (224, 98), "c": (62, 156), "d": (126, 156), "e": (194, 156), "f": (254, 156)}
    walked = [("r", "a"), ("a", "c"), ("a", "d")]
    rest = [("r", "b"), ("b", "e"), ("b", "f")]
    lit = {n for e in walked for n in e}
    return ("".join(line(p[a], p[b], LINE) for a, b in rest) + "".join(line(p[a], p[b], GOLD, 3) for a, b in walked)
            + "".join(dot(q, 13, GOLD if n in lit else BG, "" if n in lit else f'stroke="{LINE}" stroke-width="2.5"') for n, q in p.items()))


def website():
    """The honeycomb of the home page."""
    w, row = 34, 34 * 3 ** .5 / 2
    ring = [(-1, -2), (1, -2), (2, 0), (1, 2), (-1, 2), (-2, 0)]
    outer = [(-.5, -3), (.5, -3), (2, -2), (2.5, -1), (2.5, 1), (2, 2), (.5, 3), (-.5, 3), (-2, 2), (-2.5, 1), (-2.5, -1), (-2, -2)]
    s = .82
    cell = lambda x, y, f: hexagon(160 + x * w * s, 100 + y * row * s, w * s - 3, f)
    return "".join(cell(x, y, "#2a3a66") for x, y in outer) + "".join(cell(x, y, "#4a62a3") for x, y in ring) + hexagon(160, 100, w * s * 3 - 3, GOLD)


OUT.mkdir(parents=True, exist_ok=True)
for name, draw in {"lora": lora, "clusters": clusters, "spanning-tree": spanning_tree, "streams": streams, "viking": viking,
                   "shapes": shapes, "trees": trees, "website": website}.items():
    (OUT / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">'
        f'<rect width="320" height="200" fill="{BG}"/><g stroke-linecap="round">{draw()}</g></svg>\n')
