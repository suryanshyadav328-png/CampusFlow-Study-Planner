export const categories = ['DSA', 'Coursework', 'Development', 'Personal'];
export const priorities = ['High', 'Medium', 'Low'];
export function dateKey(date = new Date()) {
  const pad = x => String(x).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
}
export function validateTask(data) {
  const title = String(data.title ?? '').trim();
  const category = data.category;
  const priority = data.priority;
  const due = data.due || '';
  if (!title || title.length > 100) throw Error('Enter a task name between 1 and 100 characters.');
  if (!categories.includes(category) || !priorities.includes(priority)) throw Error('Choose a valid category and priority.');
  if (due && (!/^\d{4}-\d{2}-\d{2}$/.test(due) || Number.isNaN(Date.parse(due)) || new Date(due).toISOString().slice(0,10) !== due)) throw Error('Enter a valid deadline.');
  return { title, category, priority, due };
}
export function filtered(tasks, search, status) {
  const query = search.trim().toLowerCase();
  return tasks.filter(t => (status === 'all' || (status === 'done' ? t.done : !t.done)) && (t.title+' '+t.category).toLowerCase().includes(query))
    .sort((a,b) => Number(a.done)-Number(b.done) || (a.due || '9999-99-99').localeCompare(b.due || '9999-99-99') || priorities.indexOf(a.priority)-priorities.indexOf(b.priority));
}
export function summarize(tasks, date = new Date()) {
  const today = dateKey(date);
  const limit = new Date(date);
  limit.setDate(limit.getDate()+7);
  const done = tasks.filter(t => t.done).length;
  return { total: tasks.length, done, soon: tasks.filter(t => !t.done && t.due && t.due >= today && t.due <= dateKey(limit)).length,
    percent: tasks.length ? Math.round(100*done/tasks.length) : 0 };
}
