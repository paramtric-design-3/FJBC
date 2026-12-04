import sys, numpy as np, shapely, pickle
from shapely.geometry import Polygon
from shapely.ops import unary_union

SRC = sys.argv[1]; OUT = sys.argv[2]
V = []; VP = []; curves = []  # curve: (deg, rat, idx, knots)
surfs = []

def basis(knots, deg, t):
    """B-spline basis matrix (len(t) x n)."""
    knots = np.asarray(knots, float); n = len(knots) - deg - 1
    t = np.clip(np.asarray(t, float), knots[deg], knots[n] - 1e-12 * max(1, abs(knots[n])))
    N = np.zeros((len(t), len(knots) - 1))
    for i in range(len(knots) - 1):
        N[:, i] = (t >= knots[i]) & (t < knots[i + 1])
    # last point exactly at end
    for d in range(1, deg + 1):
        M = np.zeros((len(t), len(knots) - 1 - d))
        for i in range(len(knots) - 1 - d):
            a = knots[i + d] - knots[i]; b = knots[i + d + 1] - knots[i + 1]
            if a > 0: M[:, i] += (t - knots[i]) / a * N[:, i]
            if b > 0: M[:, i] += (knots[i + d + 1] - t) / b * N[:, i + 1]
        N = M
    return N[:, :n]

state = {}
with open(SRC) as f:
    for line in f:
        p = line.split()
        if not p: continue
        k = p[0]
        if k == 'v':
            x = [float(a) for a in p[1:]]
            V.append(x + [1.0] * (4 - len(x)))
        elif k == 'vp':
            x = [float(a) for a in p[1:]]
            VP.append(x[:2] + [x[2] if len(x) > 2 else 1.0])
        elif k == 'cstype':
            state = {'rat': p[1] == 'rat', 'parm': {}, 'trim': []}
        elif k == 'deg':
            state['deg'] = [int(a) for a in p[1:]]
        elif k == 'curv2':
            state['type'] = 'c'; state['idx'] = [int(a) for a in p[1:]]
        elif k == 'surf':
            state['type'] = 's'; state['dom'] = [float(a) for a in p[1:5]]; state['idx'] = [int(a.split('/')[0]) for a in p[5:]]
        elif k == 'parm':
            state['parm'][p[1]] = [float(a) for a in p[2:]]
        elif k in ('trim', 'hole'):
            a = p[1:]
            state['trim'].append((k, [(float(a[i]), float(a[i + 1]), int(a[i + 2])) for i in range(0, len(a), 3)]))
        elif k == 'end':
            if state.get('type') == 'c':
                curves.append((state['deg'][0], state['rat'], state['idx'], state['parm']['u']))
            elif state.get('type') == 's':
                surfs.append(state)
            state = {}

V = np.array(V); VP = np.array(VP)
print('verts', len(V), 'curves', len(curves), 'surfs', len(surfs), flush=True)

def eval_curve(ci, u0, u1, n=None):
    deg, rat, idx, knots = curves[ci - 1 if ci > 0 else ci]
    P = VP[np.array(idx) - 1]
    if deg == 1 and len(idx) == 2 and abs(u0 - knots[1]) < 1e-9 and abs(u1 - knots[-2]) < 1e-9:
        return P[:, :2]
    n = n or max(2, (len(idx) - deg) * (4 if deg > 1 else 1) + 1)
    t = np.linspace(u0, u1, n)
    B = basis(knots, deg, t)
    W = P[:, 2] if rat else np.ones(len(P))
    H = B @ (P[:, :2] * W[:, None]); w = B @ W
    return H / w[:, None]

verts_out = []; tris_out = []; off = 0
for si, s in enumerate(surfs):
    du, dv = s['deg']; ku, kv = s['parm']['u'], s['parm']['v']
    nu = len(ku) - du - 1; nv = len(kv) - dv - 1
    P = V[np.array(s['idx']) - 1]
    if len(P) != nu * nv: continue
    W = P[:, 3] if s['rat'] else np.ones(len(P))
    H = (P[:, :3] * W[:, None]).reshape(nv, nu, 3); Wg = W.reshape(nv, nu)
    u0, u1, v0, v1 = s['dom']
    def samples(knots, deg, a, b):
        ks = np.unique([k for k in knots if a <= k <= b])
        per = 1 if deg == 1 else 2
        pts = [np.linspace(ks[i], ks[i + 1], per + 1)[:-1] for i in range(len(ks) - 1)]
        t = np.concatenate(pts + [[b]])
        if len(t) > 16: t = np.linspace(a, b, 16)
        return t
    tu = samples(ku, du, u0, u1); tv = samples(kv, dv, v0, v1)
    # grote vlakken (vloer, buitenschil) fijner verdelen, zodat randen en trims kloppen
    C = P[:, :3].reshape(nv, nu, 3)
    lu = np.linalg.norm(np.diff(C, axis=1), axis=2).sum(1).max() if nu > 1 else 0
    lv = np.linalg.norm(np.diff(C, axis=0), axis=2).sum(1).max() if nv > 1 else 0
    nu_need = min(64, int(np.ceil(lu / 1.5)) + 1); nv_need = min(64, int(np.ceil(lv / 1.5)) + 1)
    if nu_need > len(tu): tu = np.unique(np.concatenate([tu, np.linspace(u0, u1, nu_need)]))
    if nv_need > len(tv): tv = np.unique(np.concatenate([tv, np.linspace(v0, v1, nv_need)]))
    Bu = basis(ku, du, tu); Bv = basis(kv, dv, tv)
    Hx = np.einsum('vi,ijc,uj->vuc', Bv, H, Bu)
    Wx = np.einsum('vi,ij,uj->vu', Bv, Wg, Bu)
    X = Hx / Wx[..., None]
    # trims
    keep_poly = None
    if s['trim']:
        outer, holes = [], []
        for kind, segs in s['trim']:
            pts = np.concatenate([eval_curve(c, a, b) for a, b, c in segs])
            (outer if kind == 'trim' else holes).append(pts)
        # untrimmed if outer loop equals domain rectangle
        try:
            polys = [Polygon(o).buffer(0) for o in outer]
            hp = [Polygon(h).buffer(0) for h in holes]
            poly = unary_union(polys)
            if hp: poly = poly.difference(unary_union(hp))
            rect = Polygon([(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
            if abs(poly.area - rect.area) > 1e-6 * rect.area or len(outer) > 1:
                keep_poly = poly
        except Exception:
            keep_poly = None
    ny, nx = X.shape[:2]
    I = np.arange(ny * nx).reshape(ny, nx)
    a = I[:-1, :-1].ravel(); b = I[:-1, 1:].ravel(); c = I[1:, 1:].ravel(); d = I[1:, :-1].ravel()
    T = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    if keep_poly is not None and not keep_poly.is_empty:
        UU, VV = np.meshgrid(tu, tv)
        uv = np.stack([UU.ravel(), VV.ravel()], 1)
        cen = uv[T].mean(1)
        m = shapely.contains_xy(keep_poly, cen[:, 0], cen[:, 1])
        # finer grid for trimmed faces with few cells: subdivide when nothing survives
        T = T[m]
    if len(T) == 0: continue
    verts_out.append(X.reshape(-1, 3)); tris_out.append(T + off); off += ny * nx
    if si % 5000 == 0: print(si, off, flush=True)

Vo = np.concatenate(verts_out); To = np.concatenate(tris_out)
print('mesh', Vo.shape, To.shape)
pickle.dump((Vo, To), open(OUT, 'wb'))
