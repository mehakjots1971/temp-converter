const inputValue = document.getElementById('inputValue');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const outValue = document.getElementById('outValue');
const convertBtn = document.getElementById('convertBtn');
const swapBtn = document.getElementById('swapBtn');
const copyBtn = document.getElementById('copyBtn');
const readable = document.getElementById('readable');
const formulaLabel = document.getElementById('formula');

let precision = 2;

function round(num) {
  const factor = Math.pow(10, precision);
  return Math.round(num * factor) / factor;
}

function convert(val, from, to) {
  const n = Number(val);
  if (isNaN(n)) return { result: NaN, formula: 'Invalid input' };

  let c;
  switch (from) {
    case 'C': c = n; break;
    case 'F': c = (n - 32) * 5 / 9; break;
    case 'K': c = n - 273.15; break;
  }

  let out;
  switch (to) {
    case 'C': out = c; break;
    case 'F': out = (c * 9 / 5) + 32; break;
    case 'K': out = c + 273.15; break;
  }

  const formula = `${from} → ${to}`;
  return { result: out, formula };
}

function doConvert() {
  const val = inputValue.value.trim();
  const { result, formula } = convert(val, fromUnit.value, toUnit.value);

  if (!isFinite(result)) {
    outValue.value = '';
    readable.textContent = 'Invalid input';
    formulaLabel.textContent = formula;
    return;
  }

  const rounded = round(result);
  outValue.value = `${rounded}`;
  readable.textContent = `${val} ${fromUnit.value} = ${rounded} ${toUnit.value}`;
  formulaLabel.textContent = formula;
}

convertBtn.addEventListener('click', doConvert);
inputValue.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doConvert();
});
swapBtn.addEventListener('click', () => {
  [fromUnit.value, toUnit.value] = [toUnit.value, fromUnit.value];
});
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(outValue.value);
  alert('Result copied!');
});
