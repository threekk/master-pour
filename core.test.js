const test=require("node:test"),assert=require("node:assert/strict");const c=require("./core");
function run(k,events){return events.reduce((s,e)=>c.act(s,e),c.create(k))}
const p=(id,ml)=>({kind:"pour",id,ml}),ice={kind:"ice"},stir={kind:"mix",method:"stir"},shake={kind:"mix",method:"shake"},g=id=>({kind:"garnish",id});
test("exact teaching Negroni",()=>assert.equal(c.evaluate(run("negroni",[ice,p("gin",30),p("campari",30),p("vermouth",30),stir,g("orange")])).score,100));
test("exact teaching Margarita optional salt",()=>assert.equal(c.evaluate(run("margarita",[p("tequila",50),p("triple",20),p("lime",15),ice,shake,{kind:"strain"},g("salt")])).score,100))
test("house zero-proof fizz",()=>assert.equal(c.evaluate(run("fizz",[ice,p("lime",20),p("syrup",15),p("soda",120),stir,g("mint")])).score,100));
test("wrong technique and extra ingredient penalized",()=>{let r=c.evaluate(run("negroni",[ice,p("gin",50),p("lime",20),p("vermouth",30),shake]));assert.ok(r.score<70);assert.ok(r.extras.length);assert.equal(r.technique,0)});
test("no score inflation without action",()=>assert.equal(c.evaluate(c.create("negroni")).score,0))
test("late ice penalizes Negroni",()=>assert.equal(c.evaluate(run("negroni",[p("gin",30),ice,p("campari",30),p("vermouth",30),stir,g("orange")])).ice,3));
test("mixing before later pour invalidated",()=>assert.equal(c.evaluate(run("negroni",[ice,p("gin",30),stir,p("campari",30),p("vermouth",30),g("orange")])).technique,0));
test("shaking carbonated mixer blocked",()=>assert.throws(()=>run("fizz",[ice,p("soda",120),shake])));
test("undo restores previous state and never mutates state",()=>{let s=run("negroni",[ice,p("gin",30),p("campari",30)]);let n=c.undo(s);assert.equal(n.amounts.campari,undefined);assert.equal(s.amounts.campari,30)});
test("no pouring beyond capacity",()=>assert.throws(()=>run("fizz",[p("soda",200),p("syrup",80)])));
test("unrecognized ingredient blocked",()=>assert.throws(()=>run("fizz",[p("unknown",30)])));
test("no addition after strain",()=>assert.throws(()=>run("margarita",[ice,p("lime",15),shake,{kind:"strain"},p("tequila",50)])));
test("Cuba Libre exact build",()=>assert.equal(c.evaluate(run("cuba",[ice,p("whiteRum",50),p("cola",120),p("lime",10),{kind:"mix",method:"build"},g("lime")])).score,100));
test("Boulevardier stirred strain and lemon alternate",()=>assert.equal(c.evaluate(run("boulevardier",[p("bourbon",45),p("campari",30),p("vermouth",30),ice,stir,{kind:"strain"},g("lemonZest")])).score,100));
test("Sidecar exact",()=>assert.equal(c.evaluate(run("sidecar",[p("cognac",50),p("triple",20),p("lemon",20),ice,shake,{kind:"strain"}])).score,100));
test("Cosmo exact with lemon zest",()=>assert.equal(c.evaluate(run("cosmo",[p("vodkaCitron",40),p("triple",15),p("lime",15),p("cranberry",30),ice,shake,{kind:"strain"},g("lemonZest")])).score,100));
test("0% tea exact",()=>assert.equal(c.evaluate(run("oolongFizz",[ice,p("oolong",80),p("lycheeSyrup",15),p("lime",10),p("soda",80),stir,g("mint")])).score,100));
test("wrong garnish on strained drink reduces finish score",()=>assert.equal(c.evaluate(run("cosmo",[p("vodkaCitron",40),p("triple",15),p("lime",15),p("cranberry",30),ice,shake,{kind:"strain"},g("orange")])).finish,0));
test("cola cannot be shaken",()=>assert.throws(()=>run("cuba",[ice,p("cola",120),shake])));
test("0% soda earlier than base is not a perfect recipe",()=>{const s=run("fizz",[ice,p("soda",120),p("lime",20),p("syrup",15),stir,g("mint")]);assert.equal(c.evaluate(s).score,98);assert.ok(c.evaluate(s).messages.some(x=>x.includes("最后补苏打水")))});
test("White Lady training formula",()=>assert.equal(c.evaluate(run("whiteLady",[p("gin",40),p("triple",30),p("lemon",20),ice,shake,{kind:"strain"}])).score,100));
test("French Martini training formula",()=>assert.equal(c.evaluate(run("frenchMartini",[p("vodka",45),p("raspberry",15),p("pineapple",15),ice,shake,{kind:"strain"},g("lemonZest")])).score,100));
test("French Connection training formula",()=>assert.equal(c.evaluate(run("frenchConnection",[ice,p("cognac",35),p("amaretto",35),stir])).score,100));
test("Rusty Nail training formula",()=>assert.equal(c.evaluate(run("rustyNail",[ice,p("scotch",45),p("drambuie",25),stir,g("lemonZest")])).score,100));
test("Dry Martini allows olive",()=>assert.equal(c.evaluate(run("dryMartini",[ice,p("gin",60),p("dryVermouth",10),stir,{kind:"strain"},g("olive")])).score,100));
test("Alexander training formula",()=>assert.equal(c.evaluate(run("alexander",[ice,p("cognac",30),p("cacao",30),p("cream",30),shake,{kind:"strain"},g("nutmeg")])).score,100));
