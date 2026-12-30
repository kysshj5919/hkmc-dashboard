import fs from 'fs';
import * as topo from 'topojson-client';
import * as simp from 'topojson-simplify';
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const world = rd('node_modules/world-atlas/countries-110m.json');
let states = rd('node_modules/us-atlas/states-10m.json');
const counties = rd('node_modules/us-atlas/counties-10m.json');
states = simp.simplify(simp.presimplify(states), 0.004);
const round = g => JSON.parse(JSON.stringify(g, (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v));
const W = topo.feature(world, world.objects.countries).features.filter(f => f.id !== '840' && f.id !== '010')
  .map(f => ({ type: 'Feature', properties: { kind: 'country', id: f.id, name: f.properties.name }, geometry: f.geometry }));
const S = topo.feature(states, states.objects.states).features
  .map(f => ({ type: 'Feature', properties: { kind: 'state', id: f.id, name: f.properties.name }, geometry: f.geometry }));
const want = { '13029': 'Bryan', '13285': 'Troup', '01101': 'Montgomery', '01081': 'Lee', '13035': 'Butts', '22005': 'Ascension' };
const C = topo.feature(counties, counties.objects.counties).features.filter(f => want[f.id])
  .map(f => ({ type: 'Feature', properties: { kind: 'county', id: f.id, name: f.properties.name }, geometry: f.geometry }));
// 인도 조사 대상 5개 주 경계: Natural Earth 1:50m admin-1에서 추린 파일
const IN = rd('scripts/data/india-states.geojson').features;
const out = round({ countries: W, states: S, counties: C, inStates: IN });
fs.writeFileSync('client/src/data/geo.json', JSON.stringify(out));
console.log(W.length, S.length, C.length, fs.statSync('client/src/data/geo.json').size);
const cnt = g => JSON.stringify(g).length;
console.log('states bytes', cnt(S), 'world', cnt(W));
console.log(W.filter(f=>['410','356','792','203','076','704','360','703','484','156','702','682','398'].includes(f.properties.id)).map(f=>f.properties.id+':'+f.properties.name).join(', '));
