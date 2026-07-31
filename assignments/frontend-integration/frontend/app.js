const API_BASE = new URL('../../fastapi-rest-api', location.href).toString();
// The backend in this repo runs at http://localhost:8000; allow override
const BACKEND = (new URL(location.href)).searchParams.get('api') || 'http://localhost:8000';

const $items = document.getElementById('items');
const $form = document.getElementById('create-form');
const $messages = document.getElementById('messages');

function showMessage(text, type = 'info'){
  $messages.textContent = text;
  $messages.className = type;
  setTimeout(()=>{ $messages.textContent = ''; $messages.className=''; }, 4000);
}

async function listItems(){
  $items.innerHTML = '<li>Loading...</li>';
  try{
    const res = await fetch(`${BACKEND}/items`);
    const data = await res.json();
    renderItems(data);
  }catch(err){
    showMessage('Failed to load items', 'error');
    $items.innerHTML = '';
  }
}

function renderItems(items){
  $items.innerHTML = '';
  if(!items.length){
    $items.innerHTML = '<li>No items yet.</li>';
    return;
  }
  items.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${escapeHtml(item.name)}</strong> — $${item.price.toFixed(2)}
      <div class="desc">${escapeHtml(item.description || '')}</div>
      <div class="controls">
        <button data-action="edit" data-id="${item.id}">Edit</button>
        <button data-action="delete" data-id="${item.id}">Delete</button>
      </div>
    `;
    $items.appendChild(li);
  });
}

function escapeHtml(s){ return String(s||'').replace(/[&<>]/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

$form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    description: form.description.value,
    price: parseFloat(form.price.value)
  };
  form.querySelector('button[type=submit]').disabled = true;
  try{
    const res = await fetch(`${BACKEND}/items`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    if(!res.ok) throw new Error('Create failed');
    const created = await res.json();
    showMessage('Item created', 'success');
    form.reset();
    listItems();
  }catch(err){
    showMessage('Failed to create item', 'error');
  }finally{
    form.querySelector('button[type=submit]').disabled = false;
  }
});

$items.addEventListener('click', async (e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  if(action === 'delete'){
    if(!confirm('Delete this item?')) return;
    try{
      const res = await fetch(`${BACKEND}/items/${id}`, { method: 'DELETE' });
      if(res.status === 204){
        showMessage('Deleted', 'success');
        listItems();
      }else{
        showMessage('Delete failed', 'error');
      }
    }catch(err){ showMessage('Network error', 'error'); }
  }else if(action === 'edit'){
    const name = prompt('New name');
    if(name === null) return;
    const description = prompt('New description');
    const price = prompt('New price');
    try{
      const res = await fetch(`${BACKEND}/items/${id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ name, description, price: parseFloat(price) })
      });
      if(!res.ok) throw new Error('Update failed');
      showMessage('Updated', 'success');
      listItems();
    }catch(err){ showMessage('Update failed', 'error'); }
  }
});

// Initial load
listItems();
