import test from 'node:test';
import assert from 'node:assert/strict';
import {validateTask,filtered,summarize,dateKey} from './model.mjs';
const input={title:' Practice arrays ',category:'DSA',priority:'High',due:'2026-12-31'};
test('validates and trims a task',()=>assert.deepEqual(validateTask(input),{...input,title:'Practice arrays'}));
test('rejects blank title, invalid dates and invalid choices',()=>{for(const data of [{title:' '},{due:'2026-02-30'},{category:'bad'},{priority:'bad'}]) assert.throws(()=>validateTask({...input,...data}));});
const tasks=[{...input,title:'Arrays',done:false},{...input,title:'CSS grid',category:'Development',done:true},{...input,title:'Trees',due:'2027-01-02',done:false}];
test('search and status filtering',()=>{assert.equal(filtered(tasks,'grid','done')[0].title,'CSS grid');assert.equal(filtered(tasks,'','open').length,2);});
test('summarizes deadlines and completion',()=>{assert.deepEqual(summarize(tasks,new Date(2026,11,31)),{total:3,done:1,soon:2,percent:33});assert.equal(dateKey(new Date(2026,0,3)),'2026-01-03');});
