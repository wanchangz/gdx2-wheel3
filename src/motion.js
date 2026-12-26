// The teaching timeline runs from zero to one. Angles are in degrees.
export const FIRST_STATION = 1;
const clamp = x => Math.max(0, Math.min(1, x));
function ramp(t, start, end) {
  const u = clamp((t - start) / (end - start));
  return u * u * (3 - 2 * u);
}

function train(t, start, end, count) {
  const span = (end - start) / count;
  let steps = 0;
  for (let i=0; i<count; i++) {
    steps += ramp(t, start + span * (i + .16), start + span * (i + .90));
  }
  return steps;
}

function phase(steps) {
  // The next port can be named before the tracked pocket aligns with it.
  const n = FIRST_STATION + Math.ceil(steps);
  const station = Number.isInteger(steps) ? n : null;
  const label = (station === null ? '转至 ' : '工位 ') + String(n).padStart(2, '0');
  return {station, label};
}

export function pose(value, detail = false) {
  const u = clamp(value);
  const t = detail ? 0.38 + 0.24 * u : u;
  const steps = train(t, 0, .38, 2) + train(t, .62, 1, 2);
  const press = .0065 * (ramp(t, .39, .48) - ramp(t, .52, .61));
  const {station, label: position} = phase(steps);
  const label = t < .38 || t > .62 ? position : t < .52 ? '03 靠近' : '03 退回';
  return {turn: -45 * steps, press, station, label};
}

// Transforms are relative to each mesh in the closed GLB. Distances are in metres.
export function transform(part, gap, state = null) {
  if (state && gap !== 0) throw new RangeError('Close the assembly before playback');
  const {role, side, angle, station, index} = part;
  const k = gap * 0.7333;
  const rad = deg => Math.PI * deg / 180;
  const turn = state?.turn ?? 0;
  const at = (x=0, y=0, z=0, spin=turn) => ({xyz:[x,y,z], spin:rad(spin), stretch:1});
  const along = (a, r, z=0, spin=turn) => at(r*Math.cos(rad(a)),r*Math.sin(rad(a)),z,spin);
  switch (role) {
    case 'shaft': case 'end': return at(0,0,.205*k);
    case 'hub': case 'collar': return at(0,0,-.105*k);
    case 'plate': case 'studs': case 'trim': return at(0,0,side*.350*k);
    case 'divider': return at();
    case 'pocket': case 'caps': return along(angle,.103*k);
    case 'sample': return along(angle,.181*k);
    case 'stop': return along(angle,.103*k);
    case 'pad': {
      const press = station === 1 ? (state?.press ?? 0) : 0;
      return along(angle,.103*k,side*(.101*k-press));
    }
    default: throw new Error('Unknown part ' + role);
  }
}
