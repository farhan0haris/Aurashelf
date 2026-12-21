const {test,beforeEach}=require("node:test");
const assert=require("node:assert/strict");
const {parseInput}=require("../.test-build/parse.js");
const {snapshot,saveItem,removeItem,favoriteItem,filterItems,importLibrary}=require("../.test-build/browser-library.js");
const key="aurashelf.library.v1";
let data=new Map();
Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}});
globalThis.window=new EventTarget();
beforeEach(()=>{data=new Map();});
const input=(title="Arrival",extra={})=>({title,type:"movie",genre:"Sci-Fi",mood:"calm",rating:4,status:"want",coverUrl:null,notes:"A thoughtful story",favorite:false,...extra});
const form=(extra={})=>{const f=new FormData();for(const [k,v] of Object.entries({title:" Arrival ",type:"movie",status:"want",rating:"4",...extra}))f.set(k,v);return f;};
test("form validates and normalizes fields",()=>{
 assert.equal(parseInput(form()).input.title,"Arrival");
 for(const fields of [{title:" "},{type:"game"},{rating:"4.5"},{mood:"invalid"},{genre:"invalid"},{status:"invalid"},{coverUrl:"javascript:alert(1)"},{notes:"x".repeat(4001)}])assert.ok(parseInput(form(fields)).error);
 assert.equal(parseInput(form({coverUrl:"https://example.com/a.png"})).input.coverUrl,"https://example.com/a.png");
});
test("create, edit, favorite and delete persist",()=>{
 const a=saveItem(input());const b=saveItem(input("Dune"));
 assert.notEqual(a.id,b.id);assert.equal(snapshot().length,2);
 const edited=saveItem(input("Arrival revised",{status:"completed"}),a.id);
 assert.equal(edited.createdAt,a.createdAt);assert.equal(snapshot().find(i=>i.id===a.id).status,"completed");
 favoriteItem(a.id);assert.equal(snapshot().find(i=>i.id===a.id).favorite,true);
 removeItem(b.id);assert.deepEqual(snapshot().map(i=>i.title),["Arrival revised"]);
 assert.throws(()=>saveItem(input(),999),/not found/);
});
test("search, filters, sorting and minimum ratings",()=>{
 saveItem(input("Zeta",{rating:5,favorite:true}));saveItem(input("Alpha",{type:"book",rating:3,notes:"ocean"}));saveItem(input("Beta",{rating:null,mood:"dark",status:"completed"}));
 const items=snapshot();
 assert.deepEqual(filterItems(items,{rating:"4"}).map(i=>i.title),["Zeta"]);
 assert.deepEqual(filterItems(items,{q:"OCEAN",type:"book"}).map(i=>i.title),["Alpha"]);
 assert.deepEqual(filterItems(items,{sort:"title"}).map(i=>i.title),["Alpha","Beta","Zeta"]);
 assert.equal(filterItems(items,{favorite:"1",mood:"calm"}).length,1);
 assert.equal(filterItems(items,{status:"completed"}).length,1);
 assert.equal(filterItems(items,{rating:"4.5"}).length,3);
});
test("backup validation rejects duplicate IDs, unsupported versions and unsafe covers without overwriting",async()=>{
 const a=saveItem(input());
 const file=v=>new File([JSON.stringify(v)],"backup.json");
 for(const invalid of [{version:2,items:[a]},{version:1,items:[a,a]},{version:1,items:[{...a,coverUrl:"javascript:alert(1)"}]},{version:1,items:[{...a,title:""}]}])await assert.rejects(importLibrary(file(invalid)),/Invalid/);
 assert.equal(snapshot()[0].title,"Arrival");
 await importLibrary(file({version:1,items:[{...a,title:"Restored"}]}));assert.equal(snapshot()[0].title,"Restored");
});
test("invalid stored data is not overwritten by CRUD",()=>{
 data.set(key,"broken JSON");assert.throws(()=>saveItem(input()));assert.equal(data.get(key),"broken JSON");
});
