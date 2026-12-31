(function(root,make){const api=make();if(typeof module==="object"&&module.exports)module.exports=api;else root.BarSchool=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const ingredients={
gin:{name:"金酒",en:"GIN",color:"#e4d9c7",label:"#e7e8bf"},
campari:{name:"苦味开胃酒",en:"BITTER APERITIF",color:"#c53636",label:"#ad2431"},
vermouth:{name:"甜红味美思",en:"SWEET VERMOUTH",color:"#8f3e3d",label:"#dbb68a"},
tequila:{name:"龙舌兰",en:"TEQUILA",color:"#ebd4a0",label:"#e7d3a1"},
triple:{name:"橙味利口酒",en:"TRIPLE SEC",color:"#e8d7ad",label:"#d39a55"},
lime:{name:"青柠汁",en:"LIME",color:"#b9cc85",label:"#a0b274"},
syrup:{name:"糖浆",en:"SIMPLE SYRUP",color:"#eddfbe",label:"#e1d0b0"},
soda:{name:"苏打水",en:"SODA",color:"#d8e6e4",label:"#b4c4ca"},
whiteRum:{name:"白朗姆酒",en:"WHITE RUM",color:"#e7e1d5",label:"#cfdbc3"},cola:{name:"可乐",en:"COLA",color:"#4e3429",label:"#d0715d"},
bourbon:{name:"波本威士忌",en:"BOURBON",color:"#ab7038",label:"#dab87b"},cognac:{name:"干邑白兰地",en:"COGNAC",color:"#aa5c31",label:"#edbd88"},
lemon:{name:"鲜柠檬汁",en:"LEMON",color:"#e8d980",label:"#e7d58d"},vodka:{name:"伏特加",en:"VODKA",color:"#e1e7e3",label:"#b4c9c9"},
vodkaCitron:{name:"柑橘伏特加",en:"VODKA CITRON",color:"#e4e6c7",label:"#e1d3a2"},cranberry:{name:"蔓越莓汁",en:"CRANBERRY",color:"#bd4765",label:"#d597b0"},
dryVermouth:{name:"干味美思",en:"DRY VERMOUTH",color:"#c8bea1",label:"#d5d8bd"},lychee:{name:"荔枝利口酒",en:"LICHI-LI",color:"#e7bdcd",label:"#d4a0bb"},
banana:{name:"香蕉利口酒",en:"BANANA LIQUEUR",color:"#e2cf74",label:"#d9ce8f"},apricot:{name:"杏子利口酒",en:"APRICOT",color:"#d99a5f",label:"#e8bf9d"},
southernComfort:{name:"Southern Comfort",en:"WHISKEY LIQUEUR",color:"#b68a51",label:"#d8b987"},tea:{name:"冷伯爵茶",en:"EARL GREY",color:"#a97744",label:"#c9a685"},
oolong:{name:"冷乌龙茶",en:"OOLONG TEA",color:"#c39859",label:"#d4c099"},lycheeSyrup:{name:"荔枝糖浆",en:"LYCHEE SYRUP",color:"#efcdd9",label:"#db97bb"},
coffeeLiq:{name:"咖啡利口酒",en:"COFFEE LIQUEUR",color:"#4c3228",label:"#b08a65"},raspberry:{name:"覆盆子利口酒",en:"RASPBERRY",color:"#b64963",label:"#a7657c"},pineapple:{name:"菠萝汁",en:"PINEAPPLE",color:"#eac57b",label:"#d5b471"},amaretto:{name:"杏仁利口酒",en:"AMARETTO",color:"#b7814d",label:"#dfab72"},scotch:{name:"苏格兰威士忌",en:"SCOTCH",color:"#bc8a50",label:"#ccaf82"},drambuie:{name:"Drambuie 利口酒",en:"DRAMBUIE",color:"#a78244",label:"#bf9c58"},cacao:{name:"深色可可利口酒",en:"DARK CACAO",color:"#624234",label:"#bd9975"},cream:{name:"鲜奶油",en:"CREAM",color:"#f5ead8",label:"#eee3ca"}
};
const recipes={
negroni:{name:"尼格罗尼",en:"Negroni",tag:"经典 · 苦甜 · 搅拌",source:"https://iba-world.com/iba-cocktail/negroni/",target:{gin:30,campari:30,vermouth:30},glass:"rocks",method:"stir",garnish:"orange",strain:false,iceFirst:true,desc:"三种基底的等量结构。冰块先进入冰镇古典杯，加入三种液体，轻轻搅拌，再放半片橙子。",why:"三种成分都是澄清酒液，不需要通过摇晃来充分混合果汁。轻搅可以控制稀释与温度。",garnishLabel:"半片橙子",lesson:"等份调配"},
margarita:{name:"玛格丽特",en:"Margarita",tag:"经典 · 柑橘 · 摇和",source:"https://iba-world.com/iba-cocktail/margarita/",target:{tequila:50,triple:20,lime:15},glass:"coupe",method:"shake",garnish:"none",strain:true,iceFirst:false,desc:"把三种液体加入加冰摇壶，摇匀后滤入冰镇鸡尾酒杯；半杯盐边为可选装饰。",why:"果汁与烈酒需要摇和来均匀混合、冰镇和稀释。在模拟器里，摇和和轻搅是两个不同的评分动作。",garnishLabel:"半盐边（可选）",lesson:"酸甜比例"},
fizz:{name:"青柠苏打",en:"Lime Fizz",tag:"0% · 清爽 · 直调",source:null,target:{lime:20,syrup:15,soda:120},glass:"highball",method:"stir",garnish:"mint",strain:false,iceFirst:true,desc:"原创无酒精课堂配方：冰镇高球杯加冰，青柠汁和糖浆混合，再补苏打水，轻搅并加薄荷。",why:"气泡饮品用轻搅，避免将苏打水通过密闭摇壶摇晃；教程只展示虚拟制作，不需要真的饮酒。",garnishLabel:"薄荷",lesson:"无酒精直调"},
cuba:{name:"自由古巴",en:"Cuba Libre",tag:"经典 · 朗姆 · 直调",source:"https://iba-world.com/iba-cocktail/cuba-libre/",target:{whiteRum:50,cola:120,lime:10},glass:"highball",method:"build",garnish:"lime",strain:false,iceFirst:true,desc:"高球杯先加冰，再倒入白朗姆、可乐和青柠汁；最后放青柠角。",why:"直调就是在饮用杯里完成这杯。可乐有气泡，不适合摇壶摇和。",garnishLabel:"青柠角",lesson:"朗姆入门"},
boulevardier:{name:"林荫大道",en:"Boulevardier",tag:"经典 · 威士忌 · 搅拌",source:"https://iba-world.com/iba-cocktail/boulevardier/",target:{bourbon:45,campari:30,vermouth:30},glass:"coupe",method:"stir",garnish:"orangeZest",strain:true,iceFirst:false,desc:"将三种成分与冰放入混合杯搅拌，滤入冰镇鸡尾酒杯，橙皮装饰（柠檬皮亦可）。",why:"与尼格罗尼的苦甜结构对照；基酒改为波本并提高它的份额。",garnishLabel:"橙皮或柠檬皮",lesson:"威士忌变奏"},
sidecar:{name:"边车",en:"Sidecar",tag:"经典 · 干邑 · 摇和",source:"https://iba-world.com/iba-cocktail/sidecar/",target:{cognac:50,triple:20,lemon:20},glass:"coupe",method:"shake",garnish:"none",strain:true,iceFirst:false,desc:"干邑、橙味利口酒与鲜柠檬汁加冰摇匀，滤入冰镇鸡尾酒杯。",why:"和玛格丽特比较：同样有酒、橙味利口酒和柑橘酸味，基酒和柑橘不同。",garnishLabel:"无",lesson:"干邑入门"},
cosmo:{name:"大都会",en:"Cosmopolitan",tag:"经典 · 伏特加 · 摇和",source:"https://iba-world.com/iba-cocktail/cosmopolitan/",target:{vodkaCitron:40,triple:15,lime:15,cranberry:30},glass:"coupe",method:"shake",garnish:"lemonZest",strain:true,iceFirst:false,desc:"使用柑橘伏特加、君度橙味利口酒、青柠与蔓越莓汁；加冰摇匀滤入冰镇鸡尾酒杯，柠檬皮装饰。",why:"果汁、柑橘与橙味利口酒组合；不可把普通伏特加和柑橘伏特加自动当成同一原料。",garnishLabel:"柠檬皮",lesson:"伏特加入门"},
oolongFizz:{name:"荔枝乌龙气泡",en:"Lychee Oolong Fizz",tag:"原创 · 0% 茶饮",source:null,target:{oolong:80,lycheeSyrup:15,lime:10,soda:80},glass:"highball",method:"stir",garnish:"mint",strain:false,iceFirst:true,desc:"原创教学配比，不是网红原方：杯中加冰，倒冷乌龙、荔枝糖浆、青柠汁，再加苏打水轻搅，薄荷装饰。",why:"用茶香、果香、酸味和气泡练习无酒精结构；不需要真正饮酒。",garnishLabel:"薄荷",lesson:"零度茶调"},
whiteLady:{name:"白色佳人",en:"White Lady",tag:"经典 · 金酒 · 摇和",source:"https://iba-world.com/iba-cocktail/white-lady/",target:{gin:40,triple:30,lemon:20},glass:"coupe",method:"shake",garnish:"none",strain:true,iceFirst:false,desc:"金酒、橙味利口酒、柠檬汁，加冰摇匀后滤入冰镇鸡尾酒杯。",why:"经典酸味酒的三项结构：基酒、甜香利口酒、柑橘。",garnishLabel:"无",lesson:"酸味结构"},
frenchMartini:{name:"法式马天尼",en:"French Martini",tag:"经典 · 果香 · 摇和",source:"https://iba-world.com/iba-cocktail/french-martini/",target:{vodka:45,raspberry:15,pineapple:15},glass:"coupe",method:"shake",garnish:"lemonZest",strain:true,iceFirst:false,desc:"伏特加、覆盆子利口酒、菠萝汁加冰摇和，滤入冰镇鸡尾酒杯，以柠檬皮油收尾。",why:"菠萝汁提供果香与质地，摇和让它和基酒混在一起。",garnishLabel:"柠檬皮油",lesson:"水果酸甜"},
frenchConnection:{name:"法国连线",en:"French Connection",tag:"经典 · 干邑 · 搅拌",source:"https://iba-world.com/iba-cocktail/french-connection/",target:{cognac:35,amaretto:35},glass:"rocks",method:"stir",garnish:"none",strain:false,iceFirst:true,desc:"古典杯先放冰块，等量干邑与杏仁利口酒加入后轻搅。",why:"仅两种成分，体会等量与轻搅的组合。",garnishLabel:"无",lesson:"两项等份"},
rustyNail:{name:"锈钉",en:"Rusty Nail",tag:"经典 · 威士忌 · 搅拌",source:"https://iba-world.com/iba-cocktail/rusty-nail/",target:{scotch:45,drambuie:25},glass:"rocks",method:"stir",garnish:"lemonZest",strain:false,iceFirst:true,desc:"古典杯冰块上加入苏格兰威士忌与 Drambuie，轻搅，以柠檬皮装饰。",why:"威士忌是基酒，Drambuie 是风味利口酒。",garnishLabel:"柠檬皮",lesson:"威士忌风味"},
dryMartini:{name:"干马天尼",en:"Dry Martini",tag:"经典 · 金酒 · 搅拌",source:"https://iba-world.com/iba-cocktail/dry-martini/",target:{gin:60,dryVermouth:10},glass:"coupe",method:"stir",garnish:"lemonZest",strain:true,iceFirst:false,desc:"在加冰搅拌杯混合金酒与干味美思；滤入冰镇马天尼杯，用柠檬皮或橄榄收尾。",why:"少量干味美思改变基酒风味，经典版本采用搅拌和滤出。",garnishLabel:"柠檬皮油或橄榄",lesson:"酒精基底比例"},
alexander:{name:"亚历山大",en:"Alexander",tag:"经典 · 奶油 · 摇和",source:"https://iba-world.com/iba-cocktail/alexander/",target:{cognac:30,cacao:30,cream:30},glass:"coupe",method:"shake",garnish:"nutmeg",strain:true,iceFirst:false,desc:"干邑、深可可利口酒与鲜奶油等量，加冰摇和后滤入冰镇鸡尾酒杯，撒肉豆蔻。",why:"奶油与酒液需要充分混合；此款含乳制品。",garnishLabel:"肉豆蔻",lesson:"质地与奶香"}
};
function create(key){if(!recipes[key])throw Error("Unknown recipe");return {key,amounts:{},ice:false,method:null,strained:false,garnish:"none",events:[],mixed:false,mixAmount:0,iceAt:null}}
const total=s=>Object.values(s.amounts).reduce((a,b)=>a+b,0);
function act(s,event){if(!s||!recipes[s.key]||!event)throw Error("Invalid state or action");
 const n={...s,amounts:{...s.amounts},events:[...s.events]};
 if(event.kind==="pour"){if(!ingredients[event.id]||!Number.isInteger(event.ml)||event.ml<=0||event.ml>200)throw Error("Invalid pour");if(total(n)+event.ml>250)throw Error("杯中容量已达上限");if(n.strained)throw Error("已滤出，请先撤回或重新练习");n.amounts[event.id]=(n.amounts[event.id]||0)+event.ml;n.mixed=false;n.method=null;n.mixAmount=0}
 else if(event.kind==="ice"){if(n.ice)throw Error("已加冰");if(n.strained)throw Error("已经滤出");n.ice=true;n.iceAt=n.events.length;n.mixed=false;n.method=null;n.mixAmount=0}
 else if(event.kind==="mix"){if(!["shake","stir","build"].includes(event.method))throw Error("Invalid technique");if(!n.ice||!total(n))throw Error("先加冰和液体");if(n.strained)throw Error("已经滤出");if(event.method==="shake"&&((n.amounts.soda||0)+(n.amounts.cola||0))>0)throw Error("有气泡饮料时，不使用密闭摇壶。请选择轻搅。");n.method=event.method;n.mixed=true;n.mixAmount=total(n)}
 else if(event.kind==="strain"){if(!n.mixed||!["shake","stir"].includes(n.method))throw Error("先完成摇和或搅拌，再滤出");if(n.strained)throw Error("已经滤出");n.strained=true}
 else if(event.kind==="garnish"){if(!["orange","mint","salt","none","lime","orangeZest","lemonZest","lychee","nutmeg","olive"].includes(event.id))throw Error("Invalid garnish");n.garnish=event.id}
 else throw Error("Unknown action");
 n.events.push({...event});return n
}
function undo(s){return s.events.slice(0,-1).reduce((a,e)=>act(a,e),create(s.key))}
function evaluate(s){
 const r=recipes[s.key], rows=Object.keys(r.target).map(id=>({id,expected:r.target[id],actual:s.amounts[id]||0,delta:(s.amounts[id]||0)-r.target[id]}));
 const extras=Object.entries(s.amounts).filter(([id,v])=>!Object.hasOwn(r.target,id)&&v>0).map(([id,v])=>({id,amount:v}));
 const error=rows.reduce((a,b)=>a+Math.abs(b.delta),0)+extras.reduce((a,b)=>a+b.amount,0);
 const target=Object.values(r.target).reduce((a,b)=>a+b,0);
 const ratio=Math.max(0,Math.round(65*(1-error/target)));
 const technique=s.mixed&&s.method===r.method?20:0;
 let ice=s.ice?8:0;const firstPour=s.events.findIndex(e=>e.kind==="pour");
 if(r.iceFirst&&firstPour>=0&&s.iceAt>firstPour)ice=3;
 const garnishOkay=s.garnish===r.garnish||s.key==="margarita"&&s.garnish==="salt"||s.key==="boulevardier"&&s.garnish==="lemonZest"||s.key==="dryMartini"&&s.garnish==="olive";let finish=0;if(r.strain)finish=s.strained&&garnishOkay?7:0;else finish=!s.strained&&garnishOkay?7:0;
 let orderWrong=false;if(["fizz","oolongFizz"].includes(s.key)){const sodaAt=s.events.findIndex(e=>e.kind==="pour"&&e.id==="soda"),lastBase=s.events.map((e,i)=>e.kind==="pour"&&e.id!=="soda"?i:-1).reduce((a,b)=>Math.max(a,b),-1);orderWrong=sodaAt>=0&&lastBase>sodaAt;if(orderWrong)ice=Math.max(0,ice-2)}const score=ratio+technique+ice+finish;
 const messages=[];
 for(const row of rows){if(row.delta>0)messages.push(ingredients[row.id].name+" 多倒了 "+row.delta+" ml。");if(row.delta<0)messages.push(ingredients[row.id].name+" 少了 "+(-row.delta)+" ml。")}
 if(extras.length)messages.push("额外成分："+extras.map(x=>ingredients[x.id].name+" "+x.amount+" ml").join("、")+"（不在本配方中）。");
 if(!s.ice)messages.push("没有加冰。");else if(r.iceFirst&&ice===3)messages.push("本配方需要先把冰加入杯中，再倒入液体。");
 if(!technique)messages.push("手法应为"+({shake:"摇和",stir:"轻搅",build:"直调"}[r.method])+"，而且应在所有液体和冰加入后完成。");
 if(r.strain&&!s.strained)messages.push("还需要滤出至冰镇鸡尾酒杯。");
 if(!garnishOkay)messages.push("装饰使用"+r.garnishLabel+"。");
 if(orderWrong)messages.push("建议先调和非气泡成分，最后补苏打水，减少气泡损失。");
 if(!messages.length)messages.push("用量、冰、手法和装饰均与本教程匹配。");
 return {score,ratio,technique,ice,finish,rows,extras,messages,perfect:score===100,source:r.source}
}
return {ingredients,recipes,create,act,undo,evaluate,total}
});
