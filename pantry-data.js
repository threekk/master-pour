// Canonical ingredient registry: conservative synonym normalization, not flavor equivalence.
(function(root,f){let api=f();if(typeof module==="object"&&module.exports)module.exports=api;else root.PantryData=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
const groups={
"基酒｜Spirits":`Gin|金酒
Dry Gin|干金酒
London Dry Gin|伦敦干金酒
Old Tom Gin|老汤姆金酒
Vodka|伏特加
Smirnoff Vodka|斯米诺伏特加
Vodka Citron|柑橘伏特加
Vanilla Vodka|香草伏特加|Vodka Vanilla
Cognac|干邑
Brandy|白兰地
Apricot Brandy|杏子白兰地
Peach Brandy|桃白兰地
Calvados|苹果白兰地
Bourbon Whiskey|波本威士忌
Rye Whiskey|黑麦威士忌
Irish Whiskey|爱尔兰威士忌
Scotch Whisky|苏格兰威士忌
Blended Scotch Whisky|调和苏格兰威士忌
Lagavulin 16y|拉加维林16年
White Rum|白朗姆
White Cuban Ron|古巴白朗姆
Cuban Rum|古巴朗姆
Cuban Aguardiente|古巴甘蔗烈酒
Rum|朗姆
Aged Rum|陈年朗姆
Blended Aged Rum|调和陈年朗姆
Goslings Rum|高斯林朗姆
Gold Jamaican Rum|牙买加金朗姆
Amber Jamaican Rum|牙买加琥珀朗姆
Jamaican Rum|牙买加朗姆
Jamaican dark rum|牙买加深色朗姆
Jamaica Overproof White Rum|牙买加高酒精度白朗姆
Blackstrap rum|黑糖蜜朗姆
Gold Puerto Rican rum|波多黎各金朗姆
Demerara Rum|德梅拉拉朗姆
Martinique Molasses Rhum*|马提尼克糖蜜朗姆
Rhum Martinique Agricole|马提尼克农业朗姆
Ron Profundo Havana Club|Havana Club Profundo 朗姆
Ron Smoky Havana Club|Havana Club 烟熏朗姆
Tequila|龙舌兰
Tequila 100% Agave|100%蓝色龙舌兰酒|100% Agave Tequila
Mezcal|梅斯卡尔
Espadin Mezcal|Espadín 梅斯卡尔
Cachaça|卡莎萨|Cachaca
Pisco|皮斯科
White Smooth Grappa|白色格拉帕`,
"利口酒与开胃酒｜Liqueurs":`Triple Sec|橙味三秒酒
Cointreau|君度
Grand Marnier|柑曼怡|Few drops of Grand Marnier (optional)
Curacao|库拉索
Orange Curacao|橙色库拉索
Bitter Campari|金巴利|Campari
Aperol|阿佩罗
Amaro Nonino|Nonino 苦味利口酒
Cynar|Cynar 洋蓟苦酒
Fernet Branca|Fernet Branca 苦酒
Fernet|Fernet 苦酒
Maraschino Luxardo|Luxardo 马拉斯奇诺
Cherry Brandy Luxardo|Luxardo 樱桃白兰地
Cherry Sangue Morlacco|Sangue Morlacco 樱桃利口酒
Crème de Cacao (Brown)|深色可可利口酒
Crème de Cacao (White)|白色可可利口酒
Crème de Violette|紫罗兰利口酒
Crème de Mûre|黑莓利口酒
Crème de Cassis|黑加仑利口酒|Creme de Cassis
Crème de Menthe (Green)|绿色薄荷利口酒
White Crème de Menthe|白色薄荷利口酒
Raspberry Liqueur|覆盆子利口酒
Passion Fruit Liqueur|百香果利口酒
Coffee Liqueur|咖啡利口酒
Kahlúa|卡鲁瓦
Amaretto|杏仁利口酒|Licor Amaretto
Licor Frangelico|榛子利口酒
Peach Schnapps|桃味利口酒
Green Chartreuse|绿色查特酒
Yellow Chartreuse|黄色查特酒
Absinthe|苦艾酒|of Absinthe
Pernod|Pernod 茴香酒
Drambuie|Drambuie 蜂蜜威士忌利口酒
Bénédictine|本笃会利口酒|DOM Bénédictine
Falernum|Falernum 风味配料
Allspice Saint Elizabeth|Saint Elizabeth 多香果利口酒`,
"葡萄酒与味美思｜Wine":`Sweet Red Vermouth|甜红味美思
Sweet Vermouth|甜味美思
Sweet Vermouth Cinzano Rosso|Cinzano 红味美思
Dry Vermouth|干味美思
Lillet Blanc|Lillet 白开胃葡萄酒
Champagne|香槟|Chilled Champagne|Champagne to serve on the side
Brut Champagne|Brut 香槟
Prosecco|普罗塞克
Sparkling Wine|起泡酒|Top up with Sparkling Wine
Dry White Wine|干白葡萄酒
Red wine (Shiraz or Malbech)|设拉子或马尔贝克红葡萄酒
Red Tawny Port Wine|茶色波特酒
Amontillado sherry|Amontillado 雪莉
Palo Cortado|Palo Cortado 雪莉`,
"果汁与无酒精配料｜Mixers":`Fresh Lemon Juice|鲜柠檬汁|Freshly Squeezed Lemon Juice|Fresh Squeezed Lemon Juice|Lemon juice
Fresh Lime Juice|鲜青柠汁|Freshly Squeezed Lime Juice|Fresh Squeezed Lime Juice|Lime Juice|30 Fresh Lime Juice
Fresh Pineapple Juice|鲜菠萝汁|Pineapple juice|90 Fresh Pineapple Juice
Fresh Orange Juice|鲜橙汁|Freshly Squeezed Orange Juice
Grapefruit Juice|葡萄柚汁
Cranberry Juice|蔓越莓汁
Tomato Juice|番茄汁
Passion Fruit Puree|百香果果泥
White Peach Puree|白桃果泥
Sugar Cane Juice|甘蔗汁
Soda Water|苏打水|A splash of Soda Water|Splash of Soda Water
Oolong Tea|乌龙茶
Pink Grapefruit Soda|粉红葡萄柚汽水
Cola|可乐|Fill up with Cola|Top with Cola
Ginger Beer|姜汁啤酒|Top up Ginger beer
Ginger Ale|姜汁汽水
Water|水|Few Dashes Plain Water
Espresso|浓缩咖啡|1 strong Espresso
Hot coffee|热咖啡
Coconut Cream|椰浆
Fresh Cream|鲜奶油|Fresh cream (Chilled)|Cream
Simple Syrup|白糖糖浆|Sugar Syrup
Lychee Syrup|荔枝糖浆
Honey Syrup|蜂蜜糖浆
Monin Honey Syrup|Monin 蜂蜜糖浆
Honey Mix|蜂蜜混合液
Honey mix (replace water with chamomile)*|洋甘菊蜂蜜混合液
Grenadine Syrup|石榴糖浆
Raspberry Syrup|覆盆子糖浆
Passion Fruit Syrup|百香果糖浆
Demerara sugar syrup|德梅拉拉糖浆
Orgeat Syrup|杏仁糖浆|Orgeat Syrup (Almond)
Agave Nectar|龙舌兰蜜
Elderflower Cordial|接骨木花果露
Chamomile cordial|洋甘菊果露
Donn’s Mix*|Donn's Mix 预调液
Orange Flower Water|橙花水
Vanilla Extract|香草精`,
"香料与其他｜Pantry":`Angostura Bitters|安格仕苦精|Dash of Angostura Bitters (optional)|Few Dashes Angostura Bitters|Angostura (Optional)|A dash of Angostura bitters
Aromatic Bitters|芳香苦精
Orange Bitters|橙味苦精
Peychaud’s Bitters|Peychaud's 苦精
Raw Honey|生蜂蜜
White Cane Sugar|白蔗糖
Superfine Sugar|细砂糖
Sugar|糖
Granulated Sugar|颗粒砂糖
Powdered Sugar|糖粉
Vanilla Sugar|香草糖
Sugar Cube|方糖|1 Sugar Cube
Egg White|蛋白|Few Drops of Egg White (Optional)|Few Drops of Egg White|1 Raw whole Egg White|Few drops Egg white (Optional)
Egg Yolk|蛋黄
Fresh Lime|鲜青柠|1 Lime cut into small wedges
Mint Leaves|薄荷叶|4 fresh Mint sprigs|Mint Sprigs|5/6 Mint leaves
Pineapple Chunks|菠萝块|3 to 4 pcs Pineapple Chunks
Fresh Ginger|鲜姜|Gengibre Slice|2-3 quarter size sliced fresh ginger
Italian Basil leaves|意大利罗勒叶
Salt|盐|A pinch of Salt
Tabasco|Tabasco 辣椒酱
Celery Salt|芹盐
Pepper|胡椒
Worcestershire Sauce|伍斯特酱
Cloves|丁香
Orange Wheel|橙片|1/2 Orange Wheel
Lemon Wheel|柠檬片|1/2 Lemon Wheel
Red Chili Pepper|红辣椒|2 thin Slices Red Chili Pepper`
};
const normal=s=>String(s).normalize("NFKC").normalize("NFD").replace(/\p{M}/gu,"").replace(/[’']/g,"'").replace(/\s+/g," ").trim().toLowerCase();
const registry={},aliases={};
for(const [category,rows] of Object.entries(groups))for(const row of rows.split("\n")){let [en,cn,...syn]=row.split("|"),id=normal(en);registry[id]={id,en,cn,category,aliases:syn};for(const v of [en,...syn])aliases[normal(v)]=id;}
const alternatives={
"Bourbon or Rye Whiskey":["Bourbon Whiskey","Rye Whiskey"],
"Rye Whiskey or Bourbon":["Rye Whiskey","Bourbon Whiskey"],
"Brut Champagne or Prosecco":["Brut Champagne","Prosecco"],
"Cognac or Brandy":["Cognac","Brandy"],
"Superfine Sugar (or granulated)":["Superfine Sugar","Granulated Sugar"]
};
const explicit=Object.fromEntries(Object.entries(alternatives).map(([k,v])=>[normal(k),v.map(normal)]));
const manual={"allspice saint elizabeth15 ml fresh lime juice":["Allspice Saint Elizabeth","Fresh Lime Juice"],"tabasco, celery salt, pepper (up to taste)":["Tabasco","Celery Salt","Pepper"]};
const compatibility=[{available:normal("Cointreau"),need:normal("Triple Sec"),note:"君度可以作为橙味三秒酒的有据备选；品牌甜度与风味可能不同，不等同原方。",source:"https://www.cointreau.com/us/en/products/cointreau"}];
function requirements(raw){let n=normal(raw.ingredient),optional=raw.optional===true||/\(optional\)/i.test(raw.ingredient),flags=[];if(/up to taste/i.test(raw.ingredient))flags.push("按口味调整");if(n==="90 fresh pineapple juice"||n==="30 fresh lime juice")flags.push("源页省略计量单位");if(n.includes("allspice saint elizabeth15"))flags.push("源页两项连写，需核查原文");if(manual[n])return manual[n].map(v=>({options:[normal(v)],optional,raw:raw.ingredient,amount_text:null,unit:null,value_ml:null,flags}));let options=explicit[n]||[aliases[n]].filter(Boolean);if(options.some(id=>registry[id]?.unreviewed))flags.push("社区配料名称需确认");let amount=raw.amount_text,unit=raw.unit;let value_ml=unit==="ml"&&/^\d+(?:\.\d+)?$/.test(amount||"")?Number(amount):null;return [{options,optional,raw:raw.ingredient,amount_text:amount,unit,value_ml,flags,unresolved:options.length===0}];}
function analyze(recipe,have){let req=recipe.ingredients.flatMap(requirements),missing=[],matched=[],suggestions=[],unresolved=[],optionalMissing=[],flags=[];for(let q of req){flags.push(...q.flags);if(q.unresolved){unresolved.push(q.raw);continue}let hit=q.options.find(id=>have.has(id));if(hit){matched.push({...q,hit});continue}if(q.optional){optionalMissing.push(q);continue}missing.push(q);for(let rule of compatibility)if(q.options.includes(rule.need)&&have.has(rule.available))suggestions.push(rule);}
let distinct=arr=>[...new Map(arr.map(x=>[x.options.join("|"),x])).values()];missing=distinct(missing);return {recipe,matched,missing,optionalMissing,suggestions,unresolved,flags:[...new Set(flags)],status:unresolved.length||flags.some(f=>f.includes("需核查")||f.includes("省略")||f.includes("社区配料名称需确认"))?"review":missing.length===0?"ready":"missing"}}
function rank(recipes,have){return recipes.map(r=>analyze(r,have)).filter(x=>x.matched.length>0||x.suggestions.length>0).sort((a,b)=>({ready:0,missing:1,review:2}[a.status]-{ready:0,missing:1,review:2}[b.status])||a.missing.length-b.missing.length||b.matched.length-a.matched.length||a.recipe.name.localeCompare(b.recipe.name))}
function registerCommunity(recipes){for(const r of recipes)for(const raw of r.ingredients){let n=normal(raw.ingredient);if(!n||aliases[n]||explicit[n]||manual[n])continue;let id="community:"+n;registry[id]={id,en:raw.ingredient,cn:raw.ingredient,category:"社区原料（待校）｜Community",aliases:[],unreviewed:true};aliases[n]=id;}}
return {registry,aliases,normal,requirements,analyze,rank,compatibility,registerCommunity};
});
