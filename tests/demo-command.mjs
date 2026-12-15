import assert from 'node:assert/strict';
import {mkdtemp,mkdir,copyFile,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const exec=promisify(execFile),root=new URL('../',import.meta.url);
const temp=await mkdtemp(join(tmpdir(),'kairos-first-edit-'));
try{
 for(const folder of ['tools','examples','src/content'])await mkdir(join(temp,folder),{recursive:true});
 for(const file of ['tools/demo.mjs','examples/first-home.json','examples/original-home.json','src/content/home.json'])await copyFile(new URL(file,root),join(temp,file));
 const run=(...args)=>exec(process.execPath,[join(temp,'tools/demo.mjs'),...args]);
 await run();const expected=await readFile(join(temp,'examples/first-home.json'),'utf8');
 assert.equal(await readFile(join(temp,'src/content/home.json'),'utf8'),expected);
 await run();assert.equal(await readFile(join(temp,'src/content/home.json'),'utf8'),expected);
 await run('--reset');assert.equal(await readFile(join(temp,'src/content/home.json'),'utf8'),await readFile(join(temp,'examples/original-home.json'),'utf8'));
 const custom=JSON.stringify({title:'My own work',emphasis:'Keep this',description:'Already customised'});
 await writeFile(join(temp,'src/content/home.json'),custom);
 await assert.rejects(run());await assert.rejects(run('--reset'));
 assert.equal(await readFile(join(temp,'src/content/home.json'),'utf8'),custom);
 console.log('First edit, repeat, reset and custom-content preservation passed.');
}finally{await rm(temp,{recursive:true,force:true});}
