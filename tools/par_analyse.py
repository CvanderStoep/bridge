#!/usr/bin/env python3
"""Telt de uitvoer van par.sh op: IMP-verlies per soort fout, met de duurste voorbeelden.
Gebruik: python3 tools/par_analyse.py bestand1.jsonl [bestand2.jsonl ...]"""
import json, sys, re, collections

STR = {'♠': 0, '♥': 1, '♦': 2, '♣': 3, 'SA': 4}

def parse(c):
    if c == 'pas':
        return None
    m = re.match(r'(\d)(♠|♥|♦|♣|SA)(XX|X)? ([NOZW])', c)
    lv, st, dbl, d = m.groups()
    return dict(lv=int(lv), st=STR[st], dbl=dbl or '', side='NZ' if d in 'NZ' else 'OW')

def soort(r):
    a, p = parse(r['ctr']), parse(r['parC'])
    loser = r['loser']
    game = lambda c: c and (c['lv'] >= 6 or c['lv'] >= (3 if c['st'] == 4 else 4 if c['st'] < 2 else 5))
    if a is None:
        return 'uitgepast terwijl er iets in zat'
    down = r['tr'] is not None and r['tr'] < a['lv'] + 6
    if a['side'] == loser:  # de verliezende partij speelde zelf
        if down and a['dbl']:
            return 'gedoubleerd down (te duur offer of te hoog)'
        if down:
            if p and p['side'] == loser and p['lv'] < a['lv']:
                return 'te hoog geboden (down, lager zat wel)'
            if p and p['side'] != loser:
                return 'down in eigen contract, tegenpartij had beter'
            return 'down: verkeerd contract'
        if p and p['side'] == loser and p['lv'] >= 6 and a['lv'] < 6:
            return 'slem gemist'
        if p and p['side'] == loser and game(p) and not game(a):
            return 'manche gemist'
        if p and p['side'] == loser:
            return 'verkeerde kleur of SA'
        return 'eigen deelscore, tegenpartij had meer'
    else:  # de tegenpartij speelde
        if down and not a['dbl']:
            return 'strafdoublet gemist (zij gingen down)'
        if p and p['side'] == loser and not (p['dbl']):
            return 'tegenpartij liet ons niet spelen (wij hadden een contract)'
        if p and p['side'] == loser and p['dbl']:
            return 'offer gemist'
        return 'tegenpartij maakte meer dan par (te vroeg gestopt)'

rows = []
for f in sys.argv[1:]:
    for line in open(f):
        line = line.strip()
        if line.startswith('{') and '"s":' in line:
            rows.append(json.loads(line))

tot = collections.Counter(); n = collections.Counter(); ex = collections.defaultdict(list)
cont = collections.Counter()
for r in rows:
    if r['imp'] == 0:
        continue
    k = soort(r)
    tot[k] += abs(r['imp']); n[k] += 1; ex[k].append(r)
    cont['met tussenbod' if r['contested'] else 'zonder tussenbod'] += abs(r['imp'])

alle = sum(abs(r['imp']) for r in rows)
print(f"{len(rows)} spellen, totaal {alle} IMP verloren t.o.v. par ({alle/max(1,len(rows)):.2f} per spel)")
print('verdeling:', dict(cont))
for k, v in tot.most_common():
    print(f"\n== {k}: {v} IMP in {n[k]} spellen")
    for r in sorted(ex[k], key=lambda r: -abs(r['imp']))[:4]:
        print(f"  {r['s']}: {r['ctr']} ({r['tr']} sl) i.p.v. par {r['parC']}, {abs(r['imp'])} IMP voor {r['loser']}")
        print('     ', r['auc'][:400])
