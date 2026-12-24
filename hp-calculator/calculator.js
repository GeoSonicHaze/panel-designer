const byId = id => document.getElementById(id);
const hp = byId('hp'), mm = byId('mm'), openEditor = byId('open');
const widths = [4, 8, 10, 12, 16, 20, 84, 104];
let source = hp;

function update() {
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
update();
