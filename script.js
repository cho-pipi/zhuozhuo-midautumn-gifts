const CONTACT="https://s.luckycat.no8.io/link/channels/HEM1HghrLx";
const cats=["全部商品","海味・肉品","禮盒・甜點・零食","飲品・冰品・果凍"];
const items=[
["大眼蝦 鹹蛋黃蝦餅禮盒（原味／辣味）",380,1,28,"送禮人氣"],["良實糧食 海食系碳炙郎蜜魷魚",300,1,13],["良實糧食 海食系 HOHO魷厚（原味／辣味）",300,1,6],["好食光 海苔脆魚捲",320,1,17],["良實糧食 海食系小辛甘小卷燒",300,1,26],["好食光 台灣豬辛蒜香",320,1,24],["李排骨酥館 滷獲你心冠軍肉燥調理包 3入",399,1,18,"經典台味"],["大眼蝦 蝦肉餅三拼派對箱 15入",490,1,28,"多人分享"],
["酷覓星 香鬆起士糙米捲",320,2,19],["酷覓星 海苔起士糙米捲",499,2,14],["週二食記 海苔啵啵脆燒枕頭包",590,2,15],["手信坊 手提鮮蛋捲禮盒 原味",499,2,1,"經典伴手禮"],["大友食品 芋頭流芯酥 6入",399,2,4],["胖肉鋪 鳳荔酥禮盒 6入",320,2,9],["胖肉鋪 藏月六饌圓滿禮盒 10入",599,2,5,"中秋限定"],["大頭叔叔 栗香紫薯穀物水果麥片",350,2,16],["鴻鼎菓子 嘖嘖曲奇雙拼派對",650,2,10,"精緻禮盒"],["欣澄 花生匠心蛋捲 6入",280,2,2],["大友食品 濃芋精選 8入禮盒",420,2,7],
["Hello Kitty × 沐月 蘋果紅茶",420,3,22,"聯名款"],["達利國際 綜合莓果酵素果凍",230,3,11],["索爾金斯酒莊 黎克珍藏版創始人波特酒",1990,3,20,"18+ 酒類"],["清露 × 金馬62nd 梅子燒酒",390,3,21,"18+ 酒類"],["沐月 媽祖庇佑茶后梅酒",460,3,12,"18+ 酒類"],["達利國際 夏日冰棒組",220,3,3],["Hello Kitty 蜜桃美醋（濃縮醋）",599,3,8,"聯名款"]];
const img=n=>`products/p-${String(n).padStart(2,"0")}.jpg`;
const filters=document.querySelector("#filters"),products=document.querySelector("#products"),modal=document.querySelector("#modal");
document.querySelectorAll(".contact").forEach(a=>a.href=CONTACT);
let category=0;
function renderFilters(){filters.innerHTML=cats.map((c,i)=>`<button class="${category===i?"on":""}" data-cat="${i}">${c}<b>${i?items.filter(x=>x[2]===i).length:items.length}</b></button>`).join("")}
function renderProducts(){products.innerHTML=items.map((x,i)=>({...x,i})).filter(x=>!category||x[2]===category).map(x=>`<article><button class="pic" data-open="${x.i}" aria-label="放大查看${x[0]}"><img loading="lazy" src="${img(x[3])}" alt="${x[0]}"><i>放大看介紹 ＋</i>${x[4]?`<mark>${x[4]}</mark>`:""}</button><div class="info"><small>${cats[x[2]]}</small><h3>${x[0]}</h3><div class="price"><p>建議售價<br><b>NT$ ${x[1].toLocaleString()}</b></p><a href="${CONTACT}" target="_blank" rel="noopener">詢問 ↗</a></div></div></article>`).join("")}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;category=Number(b.dataset.cat);renderFilters();renderProducts()});
products.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;const x=items[Number(b.dataset.open)];document.querySelector("#modal-img").src=img(x[3]);document.querySelector("#modal-img").alt=x[0];document.querySelector("#modal-cat").textContent=cats[x[2]];document.querySelector("#modal-name").textContent=x[0];document.querySelector("#modal-price").textContent=`NT$ ${x[1].toLocaleString()}`;modal.hidden=false;document.body.style.overflow="hidden"});
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
modal.querySelector(".shade").addEventListener("click",closeModal);modal.querySelector(".close").addEventListener("click",closeModal);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
renderFilters();renderProducts();
