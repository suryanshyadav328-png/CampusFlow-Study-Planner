import { dateKey, validateTask, filtered, summarize } from './model.mjs';
const $ = id => document.getElementById(id);
const key = 'campusflow.tasks.v1';
let tasks = [];
try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) tasks = saved; } catch {}
let editing = null;
const persist = () => localStorage.setItem(key, JSON.stringify(tasks));
const node = (tag, text, className) => { const el = document.createElement(tag); if (text) el.textContent = text; if (className) el.className = className; return el; };
const deadline = due => !due ? 'No deadline' : due < dateKey() ? 'Overdue · '+due : due === dateKey() ? 'Due today' : due;
function render() {
  const stats = summarize(tasks);
  $('total').textContent = stats.total; $('done').textContent = stats.done; $('soon').textContent = stats.soon; $('percent').textContent = stats.percent+'%'; $('bar').style.width = stats.percent+'%';
  $('tasks').replaceChildren();
  const visible = filtered(tasks, $('search').value, $('filter').value);
  if (!visible.length) {const empty = node('div', '', 'empty'); empty.append(node('strong', tasks.length ? 'No matching tasks' : 'Your plan starts here'), node('span', tasks.length ? 'Try another search or filter.' : 'Add your first task to get organized.')); $('tasks').append(empty); return;}
  for (const t of visible) {
    const row = node('article', '', 'task'+(t.done?' completed':''));
    const check = node('input'); check.type='checkbox'; check.checked=t.done; check.setAttribute('aria-label','Mark '+t.title+' complete');
    check.addEventListener('change',()=>{t.done=check.checked;persist();render();});
    const body = node('div','','body'); body.append(node('div', t.title,'task-title'));
    const meta = node('div','','meta'); meta.append(node('span',t.category,'tag'),node('span',t.priority+' priority','priority-'+t.priority.toLowerCase()),node('span',deadline(t.due))); body.append(meta);
    const edit=node('button','Edit'); edit.setAttribute('aria-label','Edit '+t.title); edit.onclick=()=>openEditor(t);
    const remove=node('button','Delete'); remove.setAttribute('aria-label','Delete '+t.title); remove.onclick=()=>{if(confirm('Delete this task?')){tasks=tasks.filter(x=>x.id!==t.id);persist();render();}};
    row.append(check,body,edit,remove); $('tasks').append(row);
  }
}
function openEditor(t) {
  editing=t?.id ?? null; $('form-title').textContent=t?'Edit task':'Create a task'; $('title').value=t?.title??''; $('category').value=t?.category??'DSA'; $('due').value=t?.due??''; $('priority').value=t?.priority??'Medium'; $('error').textContent=''; $('editor').showModal(); $('title').focus();
}
$('add').onclick=()=>openEditor(); $('cancel').onclick=()=>$('editor').close();
$('task-form').addEventListener('submit',e=>{e.preventDefault(); try {
  const task=validateTask({title:$('title').value,category:$('category').value,due:$('due').value,priority:$('priority').value});
  if(editing) tasks=tasks.map(t=>t.id===editing?{...t,...task}:t); else tasks.push({...task,id:globalThis.crypto.randomUUID(),done:false});
  persist(); render(); $('editor').close();
} catch(e){$('error').textContent=e.message;}});
$('search').addEventListener('input',render); $('filter').addEventListener('change',render);
$('today').textContent=new Intl.DateTimeFormat(undefined,{weekday:'long',month:'long',day:'numeric'}).format(new Date());
const setTheme=dark=>{document.documentElement.classList.toggle('dark',dark); $('theme').textContent=dark?'☀':'☾'; $('theme').setAttribute('aria-pressed',String(dark)); localStorage.setItem('campusflow.theme',dark?'dark':'light');};
setTheme(localStorage.getItem('campusflow.theme')==='dark'); $('theme').onclick=()=>setTheme(!document.documentElement.classList.contains('dark')); render();
