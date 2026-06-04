const API_BASE = 'http://localhost:3000';

async function apiGet(path) {
  const r = await fetch(API_BASE + path);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || r.statusText);
  return data;
}

async function apiSend(path, method, body) {
  const r = await fetch(API_BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || r.statusText);
  return data;
}

function fillSelect(sel, items, getVal, getText, placeholder) {
  sel.innerHTML = '';
  if (placeholder) {
    const o = document.createElement('option');
    o.value = ''; o.textContent = placeholder;
    sel.appendChild(o);
  }
  items.forEach(it => {
    const o = document.createElement('option');
    o.value = getVal(it);
    o.textContent = getText(it);
    sel.appendChild(o);
  });
}

function catId(row) { return row[Object.keys(row)[0]]; }
function catNombre(row) { return row.Nombre; }

function money(n) {
  return 'Q' + Number(n || 0).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function aviso(msg, tipo = 'success') {
  let div = document.getElementById('aviso');
  if (!div) {
    div = document.createElement('div');
    div.id = 'aviso';
    document.querySelector('.contenido').prepend(div);
  }
  div.className = `alert alert-${tipo}`;
  div.textContent = msg;
  div.style.display = 'block';
  setTimeout(() => { div.style.display = 'none'; }, 5000);
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
