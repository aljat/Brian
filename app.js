const root = document.getElementById('root');
const app = document.createElement('div');
app.style.padding = '20px';

const title = document.createElement('h1');
title.innerText = 'Brian Piques';
title.style.fontSize = '24px';

const favInput = document.createElement('input');
favInput.placeholder = 'Cuota del favorito';
favInput.type = 'number';
favInput.step = '0.01';

const dogInput = document.createElement('input');
dogInput.placeholder = 'Cuota del otro equipo';
dogInput.type = 'number';
dogInput.step = '0.01';

const typeSelect = document.createElement('select');
['Hándicap Asiático', 'Total'].forEach(text => {
  const opt = document.createElement('option');
  opt.value = text.toLowerCase();
  opt.innerText = text;
  typeSelect.appendChild(opt);
});

const resultBox = document.createElement('div');
resultBox.style.marginTop = '15px';

const calcBtn = document.createElement('button');
calcBtn.innerText = 'Calcular';
calcBtn.onclick = () => {
  const fav = parseFloat(favInput.value);
  const dog = parseFloat(dogInput.value);
  const type = typeSelect.value;
  if (!fav || !dog) return;
  const diff = Math.abs(fav - dog);
  let line = 0;
  if (diff < 0.03) line = 0;
  else if (diff < 0.08) line = 0.25;
  else if (diff < 0.13) line = 0.5;
  else if (diff < 0.18) line = 0.75;
  else if (diff < 0.23) line = 1.0;
  else if (diff < 0.28) line = 1.25;
  else if (diff < 0.33) line = 1.5;
  else if (diff < 0.38) line = 1.75;
  else line = 2.0;
  if (type === 'hándicap asiático') {
    const result = fav < dog ? `-${line} vs +${line}` : `+${line} vs -${line}`;
    resultBox.innerText = `Emparejamiento: ${result}`;
  } else {
    resultBox.innerText = `Total ajustado: ${(2.0 + line).toFixed(2)} goles/runs`;
  }
};

app.append(title, favInput, dogInput, typeSelect, calcBtn, resultBox);
root.appendChild(app);