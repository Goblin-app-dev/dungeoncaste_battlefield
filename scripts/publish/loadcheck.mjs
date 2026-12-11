import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import fs from 'node:fs';
const W=process.cwd(), r=createRequire(W+'/package.json');
const vite=await import(pathToFileURL(r.resolve('vite').replace(/index\.cjs$/,'dist/node/index.js')));
const s=await vite.createServer({root:W,server:{middlewareMode:true,hmr:false,ws:false},appType:'custom',logLevel:'error'});
const {Realm}=await s.ssrLoadModule('/server/realm.ts'); const {loadRealm}=await s.ssrLoadModule('/server/store.ts');
const raw=JSON.parse(fs.readFileSync(process.argv[2])); const realm=new Realm(undefined,loadRealm(process.argv[2]));
for(const e of raw.players){const f=Array.isArray(e)?{name:e[0],...e[1]}:e; const b=f.character??f.state?.character??f.save?.state?.character??f.save?.character??{}; let n=0;
 const p=realm.join(f.name??b.name??e.name,()=>{n++}); if(typeof p==='string'){console.log('REFUSED',f.name,p);continue}
 const c=(p.state??p.game.state).character;
 console.log(c.name,'lvl',b?.level,'->',c.level,'hp',JSON.stringify(b?.hp),JSON.stringify(c.hp),'xp',b?.xp,c.xp,'inv',JSON.stringify(b?.inventory)===JSON.stringify(c.inventory),'bank',b?.bank,c.bank,'equip',JSON.stringify(b?.equipment)===JSON.stringify(c.equipment),JSON.stringify(c.equipment),'msgs',n, 'points',JSON.stringify(c.skillPoints??c.points??c.training));}
for(let i=0;i<30;i++) (realm.beat??realm.tick)?.call(realm);
console.log('ran', typeof realm.beat, typeof realm.tick); await s.close(); process.exit(0)
