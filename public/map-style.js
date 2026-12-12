// Re-skins the free OpenFreeMap "liberty" style into a flat, saturated game-map look:
// lavender land, slate-blue blocks, cyan water, punchy parks, white outlined place names.
window.DUO_MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';

window.buildGameStyle = async function buildGameStyle(url = window.DUO_MAP_STYLE_URL) {
  const style = await (await fetch(url)).json();
  const C = {
    land: '#c6cbde',
    landuse: '#bcc2d8',
    park: '#67b160',
    parkDark: '#4f9a4f',
    water: '#1d9fd3',
    waterLabel: '#c4ecfb',
    building: '#8596c7',
    buildingEdge: '#6e80b5',
    road: '#eef0f7',
    roadMinor: '#dde1ec',
    motorway: '#ece2b2',
    casing: '#a7aecb',
    rail: '#9da4bf',
    path: '#d3d7e6',
    aeroway: '#d5d8e6',
    sand: '#d9d4c0',
    boundary: '#7a83a8',
    label: '#ffffff',
    labelHalo: '#1b1f36',
    roadLabel: '#4f5775',
  };

  const hidden = (l) =>
    ['poi', 'housenumber', 'aerodrome_label', 'mountain_peak'].includes(l['source-layer']) || /shield/.test(l.id);
  style.layers = style.layers.filter((l) => !hidden(l));

  for (const l of style.layers) {
    const sl = l['source-layer'] || '';
    const id = l.id;
    const p = (l.paint = l.paint || {});
    const lay = (l.layout = l.layout || {});

    if (l.type === 'background') { p['background-color'] = C.land; continue; }

    if (l.type === 'fill') {
      delete p['fill-pattern'];
      delete p['fill-outline-color'];
      let col = C.landuse;
      if (sl === 'water') col = C.water;
      else if (sl === 'building') { col = C.building; p['fill-outline-color'] = C.buildingEdge; }
      else if (sl === 'park' || /park|grass|wood|forest|scrub|wetland|cemetery|pitch|garden|meadow|farmland/.test(id)) col = /wood|forest/.test(id) ? C.parkDark : C.park;
      else if (/sand|beach/.test(id)) col = C.sand;
      else if (/ice|glacier/.test(id)) col = '#e4e8f2';
      else if (sl === 'aeroway') col = C.aeroway;
      else if (sl === 'transportation') col = C.road;
      p['fill-color'] = col;
      if (sl !== 'building') p['fill-opacity'] = sl === 'water' || col === C.park || col === C.parkDark ? 1 : 0.7;
      continue;
    }

    if (l.type === 'fill-extrusion') {
      p['fill-extrusion-color'] = C.building;
      p['fill-extrusion-opacity'] = 0.9;
      continue;
    }

    if (l.type === 'line') {
      delete p['line-pattern'];
      let col = C.road;
      if (sl === 'waterway' || sl === 'water') col = C.water;
      else if (sl === 'boundary') col = C.boundary;
      else if (sl === 'aeroway') col = C.aeroway;
      else if (/casing/.test(id)) col = C.casing;
      else if (/rail|transit|subway|tram/.test(id)) col = C.rail;
      else if (/path|footway|pedestrian|cycleway|track|steps/.test(id)) col = C.path;
      else if (/motorway|trunk/.test(id)) col = C.motorway;
      else if (/minor|service|street/.test(id)) col = C.roadMinor;
      else if (sl === 'building') col = C.buildingEdge;
      p['line-color'] = col;
      continue;
    }

    if (l.type === 'symbol') {
      delete lay['icon-image'];
      if (sl === 'water_name' || sl === 'waterway') {
        p['text-color'] = C.waterLabel;
        p['text-halo-color'] = 'rgba(0,0,0,0)';
      } else if (sl === 'transportation_name') {
        p['text-color'] = C.roadLabel;
        p['text-halo-color'] = C.road;
        p['text-halo-width'] = 1.5;
      } else {
        // neighbourhood / city names: white with a thick dark outline, game-HUD style
        p['text-color'] = C.label;
        p['text-halo-color'] = C.labelHalo;
        p['text-halo-width'] = 2.2;
        p['text-halo-blur'] = 0;
        lay['text-font'] = ['Noto Sans Bold'];
      }
    }
  }
  return style;
};
