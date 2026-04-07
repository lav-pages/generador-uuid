// Generador UUID v4 - app.js
const qtyEl = document.getElementById('qty');
const genBtn = document.getElementById('generate-btn');
const copyAllBtn = document.getElementById('copy-all-btn');
const downloadBtn = document.getElementById('download-btn');
const clearOutputBtn = document.getElementById('clear-btn');
const clearInputBtn = document.getElementById('clear-input-btn');
const outEl = document.getElementById('uuid-out');
const statusMsg = document.getElementById('statusMsg');
const counterEl = document.getElementById('counter');

const MAX_UUIDS = 100;

function showStatus(message, type='info', duration=1800){
  if(!statusMsg) return; 
  statusMsg.textContent = message;
  statusMsg.className = 'status-msg visible ' + type;
  setTimeout(()=>{
    if(statusMsg) statusMsg.classList.remove('visible');
  }, duration);
}

function uuidFallback(){
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function generateList(n){
  const arr = [];
  for(let i=0;i<n;i++){
    if(typeof crypto !== 'undefined' && crypto.randomUUID) arr.push(crypto.randomUUID());
    else arr.push(uuidFallback());
  }
  return arr;
}

function renderList(list){
  outEl.value = list.join('\n');
  updateCounter(list.length);
}

function updateCounter(n){ if(!counterEl) return; counterEl.textContent = n? (n + ' generados') : ''; }

function setOutputEnabled(enabled){
  document.querySelectorAll('.btn-output').forEach(b => {
    if(enabled) { b.classList.add('active'); b.setAttribute('aria-disabled','false'); } else { b.classList.remove('active'); b.setAttribute('aria-disabled','true'); }
  });
}

// Validación: asegurar que no se pase de MAX_UUIDS
function validateInput(){
  let value = parseInt(qtyEl.value, 10) || 1;
  
  // Si es mayor que MAX_UUIDS, ajustar automáticamente
  if(value > MAX_UUIDS){
    qtyEl.value = MAX_UUIDS;
    showStatus(`Máximo: ${MAX_UUIDS} UUIDs permitidos`, 'info', 2000);
    return MAX_UUIDS;
  }
  
  // Si es menor que 1, ajustar a 1
  if(value < 1){
    qtyEl.value = 1;
    return 1;
  }
  
  return value;
}

// Escuchar cambios en el input para validar en tiempo real
qtyEl.addEventListener('change', validateInput);
qtyEl.addEventListener('blur', validateInput);

// También validar cuando se escriba (aunque HTML max lo limite)
qtyEl.addEventListener('input', function(){
  if(this.value > MAX_UUIDS){
    this.value = MAX_UUIDS;
  }
});

// Initial state
setOutputEnabled(false);
updateCounter(0);

// Generate
genBtn.addEventListener('click', ()=>{
  const n = validateInput();
  const finalN = Math.max(1, Math.min(MAX_UUIDS, n));
  const list = generateList(finalN);
  renderList(list);
  setOutputEnabled(true);
  showStatus(`Generados ${list.length} UUID ✓`, 'success', 2200);
});

// Copy
copyAllBtn.addEventListener('click', async ()=>{
  const raw = outEl.value || '';
  if(!raw.trim()){ showStatus('Nada para copiar', 'info'); return; }
  try{ await navigator.clipboard.writeText(raw); showStatus('Copiado ✓', 'success'); }
  catch(e){ showStatus('Error copiando', 'error'); }
});

// Download
downloadBtn.addEventListener('click', ()=>{
  const raw = outEl.value || '';
  if(!raw.trim()){ showStatus('Nada para descargar', 'info'); return; }
  const blob = new Blob([raw], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'uuids.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  showStatus('Descarga iniciada ✓', 'success');
});

// Clear output
clearOutputBtn.addEventListener('click', ()=>{
  outEl.value = '';
  setOutputEnabled(false);
  updateCounter(0);
  showStatus('Resultado limpiado', 'info');
});

// Clear input
clearInputBtn.addEventListener('click', ()=>{
  qtyEl.value = '1';
  showStatus('Entrada limpiada', 'info');
});

// Accessibility: announce when output focused
outEl.addEventListener('focus', ()=>{ showStatus('Resultado enfocado', 'info'); });

// Quick audit: ensure theme variables exist
(function audit(){
  const rs = getComputedStyle(document.body);
  const required = ['--bg','--surface','--accent'];
  const missing = required.filter(k=>!rs.getPropertyValue(k));
  if(missing.length) console.warn('Missing theme vars for UUID tool:', missing);
})();
