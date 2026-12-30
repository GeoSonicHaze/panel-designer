const byId = id => document.getElementById(id);
const hp = byId('hp'), mm = byId('mm'), openEditor = byId('open');
const widths = [4, 8, 10, 12, 16, 20, 84, 104];
let source = hp;
const initial = Number(new URLSearchParams(location.search).get('hp'));
if (Number.isInteger(initial) && initial >= 1 && initial <= 200) hp.value = initial;

function resetTemplates() {
  byId('mounts').replaceChildren();
  byId('mount-info').textContent = '';
  for (const id of ['svg-file', 'dxf-file']) {
    const link = byId(id);
    if (link.hasAttribute('href')) URL.revokeObjectURL(link.href);
    link.removeAttribute('href');
    link.hidden = true;
  }
}

function templates(format, n, w, h, x, y, scale) {
  // Match euroStarting in src/lib/mounting.ts, including single-column blanks.
  const cols = n < 4 ? [n === 1 ? 2.42 : 7.5] : [7.5, +(7.5 + (n-3)*5.08).toFixed(2)];
  const holes = byId('holes').checked ? cols.flatMap(cx => [[cx,3],[cx,h-3]]) : [];
  byId('mount-info').textContent = holes.length
    ? 'Centres from left: ' + cols.join(' and ') + ' mm. Rows: 3 mm from each end, ' + +(h-6).toFixed(2) + ' mm apart.'
    : 'Outline only. Add mounting holes to suit your case.';
  for (const [cx,cy] of holes) {
    const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',x+cx*scale);
    c.setAttribute('cy',y+cy*scale);
    c.setAttribute('r',1.6*scale);
    byId('mounts').append(c);
  }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+w+' '+h+'">'
    + '<g fill="none" stroke="black" stroke-width="0.1"><rect width="'+w+'" height="'+h+'"/>'
    + holes.map(([cx,cy])=>'<circle cx="'+cx+'" cy="'+cy+'" r="1.6"/>').join('') + '</g></svg>';
  // Rows are symmetric about mid-height, so the same Y pair works in DXF.
  const dxf = [0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,4,0,'ENDSEC',
    0,'SECTION',2,'ENTITIES',0,'POLYLINE',8,'OUTLINE',66,1,70,1,
    ...[[0,0],[w,0],[w,h],[0,h]].flatMap(([px,py])=>[0,'VERTEX',8,'OUTLINE',10,px,20,py,30,0]),
    0,'SEQEND',8,'OUTLINE',...holes.flatMap(([px,py])=>[0,'CIRCLE',8,'HOLES',10,px,20,py,30,0,40,1.6]),
    0,'ENDSEC',0,'EOF',''].join('\r\n');
  for (const [ext,body,type] of [['svg',svg,'image/svg+xml'],['dxf',dxf,'application/dxf']]) {
    const link = byId(ext+'-file');
    link.download = 'eurorack-'+format+'-'+n+'hp-'+(holes.length?'mounts':'blank')+'.'+ext;
    link.href = URL.createObjectURL(new Blob([body],{type}));
    link.hidden = false;
  }
}

function update() {
  resetTemplates();
  const format = document.querySelector('input[name=format]:checked').value;
  const height = format === '3U' ? 128.5 : 39.65;
  const n = source === hp ? hp.valueAsNumber : Math.max(1, Math.round(mm.valueAsNumber / 5.08));
  const valid = Number.isInteger(n) && n >= 1 && n <= 200 &&
    (source === hp || (mm.valueAsNumber > 0 && mm.valueAsNumber <= 1016));
  const width = Number((n * 5.08).toFixed(2));
  for (const button of byId('presets').children) {
    button.setAttribute('aria-pressed', String(valid && Number(button.value) === n));
  }
  if (source === hp) mm.value = valid ? width : '';
  else hp.value = valid ? n : '';
  byId('plate').style.visibility = valid ? 'visible' : 'hidden';
  if (!valid) {
    byId('hint').textContent = source === hp ? 'Enter a whole number from 1 to 200 HP.' : 'Enter a width above 0 and up to 1016 mm.';
    for (const id of ['result', 'wide', 'tall']) byId(id).textContent = '';
    byId('rules').removeAttribute('d');
    openEditor.removeAttribute('href');
    openEditor.textContent = 'Choose a valid width';
    return;
  }
  const difference = width - mm.valueAsNumber;
  byId('hint').textContent = Math.abs(difference) < 0.000001 ? '1 HP = 5.08 mm = 0.2 inches'
    : 'Nearest size: ' + n + ' HP. The editor will open at ' + width + ' mm (' + Math.abs(difference).toFixed(3) + ' mm ' + (difference > 0 ? 'wider' : 'narrower') + ').';
  openEditor.href = '../app/?format=' + format + '&hp=' + n;
  openEditor.textContent = 'Design a ' + n + ' HP panel →';
  byId('result').textContent = n + ' HP · ' + width + ' × ' + height + ' mm · ' + n/5 + ' in wide';
  const scale = Math.min(290 / width, 166 / height);
  const w = width * scale, h = height * scale, x = 200-w/2, y = 124-h/2;
  templates(format,n,width,height,x,y,scale);
  for (const [key,value] of Object.entries({x,y,width:w,height:h})) byId('plate').setAttribute(key, value);
  byId('rules').setAttribute('d', 'M'+x+' 21v10m0 -5h'+w+'m0 -5v10 M'+(x+w+8)+' '+y+'h10m-5 0v'+h+'m-5 0h10');
  byId('wide').textContent = width + ' mm';
  byId('tall').textContent = height + ' mm';
  byId('tall').setAttribute('transform','translate('+(x+w+34)+' 124) rotate(-90)');
}

for (const n of widths) {
  const button = document.createElement('button');
  button.value = n;
  button.textContent = n + ' HP';
  button.onclick = () => { source = hp; hp.value = n; update(); };
  byId('presets').append(button);
}
for (const input of [hp,mm]) input.oninput = () => { source = input; update(); };
for (const radio of document.querySelectorAll('input[name=format]')) radio.onchange = update;
byId('holes').onchange = update;
update();
