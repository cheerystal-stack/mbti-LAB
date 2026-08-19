
const TYPES = {
  ISTJ:["Si","Te","Fi","Ne"], ISFJ:["Si","Fe","Ti","Ne"],
  INFJ:["Ni","Fe","Ti","Se"], INTJ:["Ni","Te","Fi","Se"],
  ISTP:["Ti","Se","Ni","Fe"], ISFP:["Fi","Se","Ni","Te"],
  INFP:["Fi","Ne","Si","Te"], INTP:["Ti","Ne","Si","Fe"],
  ESTP:["Se","Ti","Fe","Ni"], ESFP:["Se","Fi","Te","Ni"],
  ENFP:["Ne","Fi","Te","Si"], ENTP:["Ne","Ti","Fe","Si"],
  ESTJ:["Te","Si","Ne","Fi"], ESFJ:["Fe","Si","Ne","Ti"],
  ENFJ:["Fe","Ni","Se","Ti"], ENTJ:["Te","Ni","Se","Fi"]
};

const FUNCTIONS = {
  Ne:{
    name:"外向的直感", eng:"Extraverted Intuition", keyword:"POSSIBILITY",
    color:"#FFE16A", shape:"circle",
    short:"可能性を外へ広げる。連想・発想・『他にもあるかも』を楽しむ。",
    positions:[
      ["① MAIN","可能性を見つけ、次々につなげることが自然。新しい刺激から発想が広がりやすい。"],
      ["② SUPPORT","主機能の価値観や判断を、別の可能性や新しい視点で広げる。"],
      ["③ THIRD","遊びや好奇心として出やすい一方、広げすぎて散らかることも。"],
      ["④ INFERIOR","普段は既知や安定を優先しやすいが、余裕がない時に未知の可能性を過度に不安視することも。"]
    ]
  },
  Ni:{
    name:"内向的直感", eng:"Introverted Intuition", keyword:"INSIGHT",
    color:"#D9B83E", shape:"diamond",
    short:"情報を内側でまとめ、一つの意味・流れ・未来像へ収束させる。",
    positions:[
      ["① MAIN","表面の情報からパターンや意味をつかみ、一つの見通しへ深く潜る。"],
      ["② SUPPORT","主機能の判断を、長期的な見通しや本質的な意味で支える。"],
      ["③ THIRD","ふとした予測や『こうなりそう』として現れやすい。"],
      ["④ INFERIOR","普段は今の現実を重視しやすいが、ストレス時に悪い未来像へ囚われることも。"]
    ]
  },
  Se:{
    name:"外向的感覚", eng:"Extraverted Sensing", keyword:"EXPERIENCE",
    color:"#FF9A6E", shape:"triangle",
    short:"今ここにある現実を直接つかむ。体験・反応・行動の速さ。",
    positions:[
      ["① MAIN","目の前の変化をよく捉え、その場で動く。体験から理解する。"],
      ["② SUPPORT","内側の判断を、現実の行動や実体験につなげる。"],
      ["③ THIRD","刺激・遊び・行動力として楽しく使いやすい。"],
      ["④ INFERIOR","普段は内的な見通しを優先しやすいが、疲れると衝動的な刺激へ走ることも。"]
    ]
  },
  Si:{
    name:"内向的感覚", eng:"Introverted Sensing", keyword:"MEMORY",
    color:"#F2B985", shape:"arch",
    short:"過去の経験・既知の感覚・馴染みを参照し、現在を確かめる。",
    positions:[
      ["① MAIN","経験の蓄積を細かく参照し、安定したやり方を作る。"],
      ["② SUPPORT","主機能の判断を、過去の実績や具体的経験で支える。"],
      ["③ THIRD","馴染みのものへの愛着や、好きなルーティンとして出やすい。"],
      ["④ INFERIOR","普段は新しい可能性へ向かいやすいが、ストレス時に過去の失敗や身体感覚へ囚われることも。"]
    ]
  },
  Te:{
    name:"外向的思考", eng:"Extraverted Thinking", keyword:"ORGANIZE",
    color:"#8FCFFF", shape:"square",
    short:"外側の基準・効率・結果を使って、現実を整理し動かす。",
    positions:[
      ["① MAIN","目的達成のために構造化し、判断して動かすことが自然。"],
      ["② SUPPORT","内側の見通しや価値観を、計画と実行へ落とし込む。"],
      ["③ THIRD","必要な時に『よし、片付けるぞ』と実務モードが立ち上がる。"],
      ["④ INFERIOR","普段は内的価値を優先しやすいが、追い詰められると結果や効率へ極端に寄ることも。"]
    ]
  },
  Ti:{
    name:"内向的思考", eng:"Introverted Thinking", keyword:"LOGIC",
    color:"#6F9FEA", shape:"hex",
    short:"自分の中で筋が通るかを検証し、独自の論理モデルを組み立てる。",
    positions:[
      ["① MAIN","まず自分の中で構造を理解し、納得してから動く。"],
      ["② SUPPORT","外界から得た情報やアイデアを、論理的に精査して整える。"],
      ["③ THIRD","理屈遊びや分析として使いやすいが、説明が自己完結することも。"],
      ["④ INFERIOR","普段は人との調和を優先しやすいが、疲れると理屈に固執したり自己分析が過剰になることも。"]
    ]
  },
  Fe:{
    name:"外向的感情", eng:"Extraverted Feeling", keyword:"HARMONY",
    color:"#FFA4BE", shape:"flower",
    short:"人と人の間にある感情・空気・調和へ注意を向ける。",
    positions:[
      ["① MAIN","周囲の感情や関係性が自然に目に入り、場を整えようとする。"],
      ["② SUPPORT","主機能の考えを、人に届く形へ調整する。"],
      ["③ THIRD","人と楽しくつながる力として出やすいが、反応を気にしすぎることも。"],
      ["④ INFERIOR","人とのつながりが不要なのではなく、むしろ扱い方が難しい。感情表現や評価に不器用さ・敏感さが出ることも。"]
    ]
  },
  Fi:{
    name:"内向的感情", eng:"Introverted Feeling", keyword:"VALUES",
    color:"#E88CB5", shape:"blob",
    short:"自分の内側の本音・価値観・『これは大切』を基準にする。",
    positions:[
      ["① MAIN","自分の気持ちや価値観を深く参照し、それに誠実であろうとする。"],
      ["② SUPPORT","広がった可能性や現実体験を『私はどう感じる？』で選び取る。"],
      ["③ THIRD","個人的な好き嫌いやこだわりとして、素直に出やすい。"],
      ["④ INFERIOR","普段は外的成果を優先しやすいが、ストレス時に『自分は本当は何が大切？』へ急に揺れることも。"]
    ]
  }
};

const STORAGE = {
  people:"mbti_lab_people_v1",
  groups:"mbti_lab_groups_v1",
  me:"mbti_lab_me_v1"
};

const defaultPeople = [
  {id:"me", name:"ちあき", mbti:"ENFP", source:"本人診断", love:"FAPE", groups:["self"]},
  {id:"p2", name:"なおや", mbti:"ISTP", source:"本人診断", love:"LCRO", groups:[]}
];
const defaultGroups = [
  {id:"self", name:"MY WORLD", note:"自分を中心に見るグループ"}
];

function load(key, fallback){
  try{ return JSON.parse(localStorage.getItem(key)) ?? fallback; }catch{return fallback;}
}
function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }

let people = load(STORAGE.people, defaultPeople);
let groups = load(STORAGE.groups, defaultGroups);
let route = location.hash.replace("#/","") || "home";

function cookie(code, mini=false){
  const f = FUNCTIONS[code];
  return `<span class="cookie ${f.shape} ${mini?"mini":""}" style="--c:${f.color}"><span>${code}</span></span>`;
}
function stack(type){
  return `<div class="stack">${TYPES[type].map((f,i)=>`
    <div class="stack-item">${cookie(f,true)}<b>${f}</b><em>${["MAIN","SUPPORT","THIRD","INFERIOR"][i]}</em></div>
  `).join("")}</div>`;
}
function shell(content){
  return `<main class="app-shell">${content}</main>`;
}

function home(){
  return shell(`
    <section class="hero">
      <div class="shape-cloud">
        ${cookie("Ne",true)}${cookie("Ti",true)}${cookie("Fe",true)}${cookie("Se",true)}${cookie("Fi",true)}
      </div>
      <h1>MBTI LAB</h1>
      <p>Every mind has its own shape.<br><span style="font-size:12px;font-weight:650">Explore yourself, people, and groups.</span></p>
    </section>

    <div class="section-title"><h2>EXPLORE</h2><span>人間研究所へようこそ</span></div>
    <section class="grid">
      ${navCard("functions","FUNCTIONS","8つの認知機能をのぞく","Ne")}
      ${navCard("people","PEOPLE","まわりの人を集める","Fi")}
      ${navCard("groups","GROUPS","集団の色を見てみる","Fe")}
      ${navCard("compare","COMPARE","ふたりの違いを見る","Ti")}
      ${navCard("love","LOVE","恋愛傾向を別レイヤーで","Se")}
      ${navCard("mytype","MY TYPE","自分のスタックを見る","Ni")}
    </section>

    <div class="section-title"><h2>COOKIE SET</h2><span>認知機能の8つのかたち</span></div>
    <section class="card">
      <div class="shape-cloud">${Object.keys(FUNCTIONS).map(x=>cookie(x)).join("")}</div>
      <p class="note">色と形は v0.1 の仮決定版。CSSだけで描いているので、後から「もっとぷっくり」「もっとアイシングっぽく」も簡単に調整できます。</p>
    </section>
  `);
}
function navCard(r,title,desc,f){
  return `<button class="card nav-card" onclick="go('${r}')">
    ${cookie(f,true)}<h3>${title}</h3><p>${desc}</p><span class="tiny-shape">${cookie(f,true)}</span>
  </button>`;
}

function functionsPage(){
  return shell(`
    <div class="section-title"><h2>FUNCTIONS</h2><span>8 cognitive functions</span></div>
    <div class="function-list">
      ${Object.entries(FUNCTIONS).map(([code,f])=>`
        <button class="function-row" onclick="go('function-${code}')">
          ${cookie(code)}
          <span><strong>${code}｜${f.name}</strong><small>${f.short}</small></span>
        </button>
      `).join("")}
    </div>
  `);
}

function functionDetail(code){
  const f=FUNCTIONS[code];
  return shell(`
    <button class="back" onclick="go('functions')">← FUNCTIONS</button>
    <section class="card">
      <div class="detail-head">${cookie(code)}<div><h2>${code}｜${f.name}</h2><p>${f.eng} · ${f.keyword}</p></div></div>
      <p>${f.short}</p>
      <div class="position-grid">
        ${f.positions.map(([n,t])=>`<div class="position"><b>${n}</b><p>${t}</p></div>`).join("")}
      </div>
    </section>
  `);
}

function peoplePage(){
  return shell(`
    <div class="section-title"><h2>PEOPLE</h2><span>${people.length} people</span></div>
    <div class="toolbar"><button onclick="toggle('personForm')">＋ ADD PERSON</button></div>
    <form id="personForm" class="form" style="display:none" onsubmit="addPerson(event)">
      <label>名前 / ニックネーム<input name="name" required></label>
      <label>MBTI<select name="mbti">${Object.keys(TYPES).map(t=>`<option>${t}</option>`).join("")}</select></label>
      <label>情報源<select name="source"><option>本人診断</option><option>本人から聞いた</option><option>自分予想</option><option>LAB推定</option></select></label>
      <label>LoveType（任意）<input name="love" maxlength="4" placeholder="FAPE"></label>
      <button class="primary" type="submit">登録する</button>
    </form>
    <div class="person-list" style="margin-top:13px">
      ${people.map(p=>`
        <div class="person clickable" onclick="go('person-${p.id}')">
          <div class="avatar">${p.name.slice(0,2)}</div>
          <div class="person-main"><strong>${p.name}</strong><div>${p.mbti} · ${p.source}${p.love?` · ❤️ ${p.love}`:""}</div>${stack(p.mbti)}</div>
          <span class="person-chevron">›</span>
        </div>
      `).join("")}
    </div>
  `);
}


function personDetail(id){
  const p=people.find(x=>x.id===id);
  if(!p) return peoplePage();
  const labels=["MAIN","SUPPORT","THIRD","INFERIOR"];
  return shell(`
    <button class="back" onclick="go('people')">← PEOPLE</button>
    <section class="card person-file-hero">
      <div class="person-file-top">
        <div class="person-file-avatar">${p.name.slice(0,2)}</div>
        <div>
          <span class="pill">${p.source}</span>
          <h2 style="margin:7px 0 2px">${p.name}</h2>
          <div style="color:var(--muted);font-size:13px">${p.mbti}${p.love?` · ❤️ ${p.love}`:""}</div>
        </div>
      </div>

      <div class="stack-big">
        ${TYPES[p.mbti].map((f,i)=>`
          <button class="position" style="border:0" onclick="go('function-${f}')">
            ${cookie(f)}
            <strong>${f}</strong>
            <small>${labels[i]}</small>
          </button>
        `).join("")}
      </div>

      <div class="person-file-actions">
        <button class="ghost" onclick="go('functions')">認知機能を見る</button>
        <button class="ghost" onclick="go('compare')">COMPARE</button>
        ${p.id!=="me"?`<button class="danger" onclick="deletePerson('${p.id}')">削除</button>`:""}
      </div>
    </section>
  `);
}

function groupsPage(){
  return shell(`
    <div class="section-title"><h2>GROUPS</h2><span>${groups.length} groups</span></div>
    <div class="toolbar"><button onclick="toggle('groupForm')">＋ ADD GROUP</button></div>
    <form id="groupForm" class="form" style="display:none" onsubmit="addGroup(event)">
      <label>グループ名<input name="name" required placeholder="透析室"></label>
      <label>メモ<input name="note" placeholder="現在の職場"></label>
      <button class="primary" type="submit">作成する</button>
    </form>
    <div class="function-list" style="margin-top:13px">
      ${groups.map(g=>groupCard(g)).join("")}
    </div>
  `);
}

function groupCard(g){
  const members=people.filter(p=>(p.groups||[]).includes(g.id));
  const dims = ["E","I","S","N","T","F","J","P"].reduce((a,k)=>(a[k]=0,a),{});
  members.forEach(p=>[...p.mbti].forEach(c=>dims[c]++));
  const pct=(a,b)=> members.length?Math.round(100*a/(a+b||1)):0;
  return `<section class="card group-card">
    <h3>${g.name}</h3><div class="group-meta">${g.note||""} · ${members.length}人</div>
    <div class="bars">
      ${bar("E",pct(dims.E,dims.I),"I")}
      ${bar("S",pct(dims.S,dims.N),"N")}
      ${bar("T",pct(dims.T,dims.F),"F")}
      ${bar("J",pct(dims.J,dims.P),"P")}
    </div>
    <div class="toolbar">
      <button onclick="manageGroup('${g.id}')">メンバー編集</button>
      ${g.id!=="self"?`<button onclick="deleteGroup('${g.id}')">削除</button>`:""}
    </div>
  </section>`;
}
function bar(left,p,right){
  return `<div class="bar-line"><span>${left}</span><div class="track"><div class="fill" style="width:${p}%"></div></div><span>${right}</span></div>`;
}

function comparePage(){
  const a=people[0], b=people[1]||people[0];
  return shell(`
    <div class="section-title"><h2>COMPARE</h2><span>ふたりの違いをみる</span></div>
    <section class="grid">
      <div class="card"><span class="pill">${a.name}</span><h3>${a.mbti}</h3>${stack(a.mbti)}<p class="note">${a.love?`LOVE：${a.love}`:""}</p></div>
      <div class="card"><span class="pill">${b.name}</span><h3>${b.mbti}</h3>${stack(b.mbti)}<p class="note">${b.love?`LOVE：${b.love}`:""}</p></div>
    </section>
    <section class="card" style="margin-top:14px">
      <h3>SAME SITUATION</h3>
      <p>ここには今後、「ケンカした時」「会いたい時」「予定を決める時」など、同じ場面を機能スタックから左右比較するSCENEを追加します。</p>
    </section>
  `);
}

function lovePage(){
  return shell(`
    <div class="section-title"><h2>LOVE</h2><span>MBTIとは別の恋愛レイヤー</span></div>
    <section class="card">
      <h3>LOVE TYPE</h3>
      <p>人物ごとに4文字コードを保存できます。v0.1では記録・表示まで。軸解説と組み合わせ分析は次の増築予定。</p>
      <div class="person-list">
      ${people.filter(p=>p.love).map(p=>`<div class="person"><div class="avatar">♥</div><div class="person-main"><strong>${p.name}</strong><div>${p.mbti} × ${p.love}</div></div></div>`).join("")}
      </div>
    </section>
  `);
}

function myTypePage(){
  const me=people.find(p=>p.id==="me") || people[0];
  return shell(`
    <div class="section-title"><h2>MY TYPE</h2><span>わたしの認知スタック</span></div>
    <section class="card">
      <span class="pill">${me.name}</span>
      <h2 style="font-size:34px;margin-bottom:6px">${me.mbti}</h2>
      ${stack(me.mbti)}
      <p class="note">各クッキーをFUNCTIONSで開くと、その機能が①主機能〜④劣等機能に置かれた時の違いを見られます。</p>
    </section>
  `);
}

function go(r){ location.hash="#/"+r; }
function toggle(id){ const x=document.getElementById(id); if(x)x.style.display=x.style.display==="none"?"grid":"none"; }

function addPerson(e){
  e.preventDefault(); const fd=new FormData(e.target);
  people.push({id:"p"+Date.now(), name:fd.get("name"), mbti:fd.get("mbti"), source:fd.get("source"), love:(fd.get("love")||"").toUpperCase(), groups:[]});
  save(STORAGE.people,people); render();
}
function deletePerson(id){
  if(id==="me") return;
  const p=people.find(x=>x.id===id);
  if(!p) return;
  if(!confirm(`${p.name}をPEOPLEから削除しますか？`)) return;
  people=people.filter(x=>x.id!==id);
  save(STORAGE.people,people);
  go("people");
}
function addGroup(e){
  e.preventDefault(); const fd=new FormData(e.target);
  groups.push({id:"g"+Date.now(), name:fd.get("name"), note:fd.get("note")});
  save(STORAGE.groups,groups); render();
}
function deleteGroup(id){
  groups=groups.filter(g=>g.id!==id);
  people=people.map(p=>({...p,groups:(p.groups||[]).filter(x=>x!==id)}));
  save(STORAGE.groups,groups); save(STORAGE.people,people); render();
}
function manageGroup(id){
  const g=groups.find(x=>x.id===id); if(!g)return;
  const names=people.map((p,i)=>`${i+1}. ${p.name} [${(p.groups||[]).includes(id)?"参加":"不参加"}]`).join("\n");
  const input=prompt(`${g.name} に入れる人物番号をカンマ区切りで入力してください。\n\n${names}\n\n例: 1,2,4`);
  if(input===null)return;
  const chosen=new Set(input.split(",").map(s=>Number(s.trim())-1).filter(n=>n>=0));
  people=people.map((p,i)=>{
    const gs=new Set(p.groups||[]);
    chosen.has(i)?gs.add(id):gs.delete(id);
    return {...p,groups:[...gs]};
  });
  save(STORAGE.people,people); render();
}

function render(){
  route=location.hash.replace("#/","")||"home";
  let html;
  if(route==="home") html=home();
  else if(route==="functions") html=functionsPage();
  else if(route.startsWith("function-")) html=functionDetail(route.split("-")[1]);
  else if(route==="people") html=peoplePage();
  else if(route.startsWith("person-")) html=personDetail(route.slice(7));
  else if(route==="groups") html=groupsPage();
  else if(route==="compare") html=comparePage();
  else if(route==="love") html=lovePage();
  else if(route==="mytype") html=myTypePage();
  else html=home();
  document.getElementById("app").innerHTML=html;
  document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.route===route));
}
window.addEventListener("hashchange",render);
document.querySelectorAll(".bottom-nav button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.route)));
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });
      await reg.update();
    } catch (e) {
      console.warn("Service Worker update failed:", e);
    }
  });
}
