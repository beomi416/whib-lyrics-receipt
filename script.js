const $ = (id) => document.getElementById(id);
const defaultSongs = [
  {title:"BANG!", lyric:"모두 주목해 특별한 내 모습에"},
  {title:"DIZZY", lyric:"평범한 일상은 out, 숨겨둔 소원을 shout"},
  {title:"KICK IT", lyric:"Now 모두 모이자 해보자 뭐든지!"},
  {title:"IN THE MOOD", lyric:"우연인 듯 멈춘 순간 나는 네게 빠져버렸어 YOU"},
  {title:"배로", lyric:"심장 가득 차오르는 설레임 Boom! 터트려 도파민"},
  {title:"해!", lyric:"끝없이 빛나 영원해!"},
  {title:"BANG OUT", lyric:"Don't knock us 펼쳐가 It's my life"},
  {title:"still typing..", lyric:"시간이 지나간다 해도 영원이란 말은 이곳에"},
  {title:"ROCK THE NATION", lyric:"내 목소린 저기 행성까지 닿지 I'm an alien"},
  {title:"WHO'S THE NEXT", lyric:"걸음은 빠르고 매끈!"},
  {title:"DDANG", lyric:"I just 원해 one, one and one ddang, one ddang"},
  {title:"ELEVATE", lyric:"We rise to the skyline"},
  {title:"NO SHINE", lyric:"상처는 가려도 Back all 아픈 저 소음은 Mute all"},
  {title:"청사진", lyric:"이 장면을 담아 영원히 바래지 않도록"},
  {title:"CHERRY PIE", lyric:"계속 널 원해 CHEERY PIE"},
  {title:"MOTTO", lyric:"M-O-double T-O, all the wat Motto"},
  {title:"CAN'T STOP=NOT FOUND", lyric:"Stay close 걱정마, Lost one 돌아와"},
  {title:"MAKE IT", lyric:"봄 여름 가을 겨울 다 설렘에 물들어가 늘 같은 시간 속 너와 나"},
  {title:"First Love Never Die", lyric:"You're my first love, first love never die"},
];
let songs = JSON.parse(localStorage.getItem("whibSongs") || "null") || defaultSongs;
let saved = JSON.parse(localStorage.getItem("whibReceipts") || "[]");
let current = null;
const messages = ["오늘의 행운은 너의 편! ♡","반짝이는 하루를 보내길!","너의 모든 순간을 응원해.","작은 행복을 꼭 발견하길!","오늘도 좋아하는 마음 가득!"];
function persist(){localStorage.setItem("whibSongs",JSON.stringify(songs));localStorage.setItem("whibReceipts",JSON.stringify(saved));}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100);}
function draw(){
 if(!songs.length){toast("먼저 노래와 문구를 등록해 주세요!");return;}
 const item=songs[Math.floor(Math.random()*songs.length)];
 current={...item,message:messages[Math.floor(Math.random()*messages.length)],date:new Date().toLocaleString("ko-KR"),code:"WHIB-"+Math.random().toString(36).slice(2,7).toUpperCase()};
 $("receiptDate").textContent=current.date;
 $("receiptSong").textContent=current.title;
 $("receiptLyric").textContent="“"+current.lyric+"”";
 $("receiptMessage").textContent=current.message;
 $("receiptCode").textContent=current.code;
 $("receiptWrap").hidden=false;
 $("receiptWrap").scrollIntoView({behavior:"smooth",block:"center"});
}
function renderSaved(){
 $("savedCount").textContent=saved.length;
 $("emptyState").hidden=saved.length>0;
 $("savedGrid").innerHTML="";
 saved.forEach((r,i)=>{
  const card=document.createElement("button");card.className="saved-card";
  const title=document.createElement("div");title.className="mini-title";title.textContent=r.title;
  const lyric=document.createElement("p");lyric.textContent="“"+r.lyric+"”";
  const date=document.createElement("small");date.textContent=r.date;
  card.append(title,lyric,date);card.addEventListener("click",()=>{current=r;fillReceipt(r);$("receiptWrap").hidden=false;$("receiptWrap").scrollIntoView({behavior:"smooth"});});
  $("savedGrid").append(card);
 });
}
function fillReceipt(r){$("receiptDate").textContent=r.date;$("receiptSong").textContent=r.title;$("receiptLyric").textContent="“"+r.lyric+"”";$("receiptMessage").textContent=r.message;$("receiptCode").textContent=r.code;}
$("drawButton").addEventListener("click",draw);
$("saveButton").addEventListener("click",()=>{if(!current)return;if(saved.some(x=>x.code===current.code)){toast("이미 보관한 영수증이에요!");return;}saved.unshift(current);persist();renderSaved();toast("영수증을 보관했어요 ♡");});
$("historyToggle").addEventListener("click",()=>$("collection").scrollIntoView({behavior:"smooth"}));
$("closeEditor").addEventListener("click",()=>$("songEditor").hidden=true);
$("addSong").addEventListener("click",()=>{const title=$("songTitle").value.trim(),lyric=$("songLyric").value.trim();if(!title||!lyric){toast("곡 제목과 문구를 모두 입력해 주세요.");return;}songs.push({title,lyric});persist();$("songTitle").value="";$("songLyric").value="";renderSongs();toast("목록에 추가했어요!");});
function renderSongs(){
 $("songList").innerHTML="";
 songs.forEach((s,i)=>{const row=document.createElement("div");row.className="song-row";const name=document.createElement("span");name.textContent=s.title+" · "+s.lyric.slice(0,25);const del=document.createElement("button");del.textContent="삭제";del.addEventListener("click",()=>{songs.splice(i,1);persist();renderSongs();});row.append(name,del);$("songList").append(row);});
}
$("downloadButton").addEventListener("click",()=>{
 if(!current)return;
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");canvas.width=900;canvas.height=1120;
 ctx.fillStyle="#fffdf8";ctx.fillRect(0,0,900,1120);ctx.strokeStyle="#e8d9ce";ctx.lineWidth=3;ctx.strokeRect(35,35,830,1050);
 ctx.textAlign="center";ctx.fillStyle="#625954";ctx.font="bold 74px sans-serif";ctx.fillText("WHIB ♡",450,160);
 ctx.fillStyle="#aa9990";ctx.font="24px sans-serif";ctx.fillText("YOUR DAILY LYRICS RECEIPT",450,210);
 ctx.fillStyle="#d3a2a4";ctx.font="30px sans-serif";ctx.fillText("＊ · ＊ · ＊ · ＊ · ＊",450,285);
 ctx.fillStyle="#9b8e86";ctx.font="23px sans-serif";ctx.fillText(current.date,450,345);
 ctx.fillStyle="#625954";ctx.font="bold 43px sans-serif";wrapText(ctx,current.title,450,430,700,58);
 ctx.strokeStyle="#ddcfc4";ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(100,485);ctx.lineTo(800,485);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle="#625954";ctx.font="36px sans-serif";wrapText(ctx,"“"+current.lyric+"”",450,570,680,62);
 ctx.fillStyle="#b17e84";ctx.font="28px sans-serif";wrapText(ctx,current.message,450,820,700,45);
 ctx.fillStyle="#8b7e76";ctx.font="27px sans-serif";ctx.fillText("TODAY IS YOUR DAY!  THANK YOU, ALWAYS ♡",450,970);
 ctx.fillStyle="#b7aaa1";ctx.font="22px sans-serif";ctx.fillText(current.code,450,1030);
 const a=document.createElement("a");a.download="WHIB-lyrics-receipt.png";a.href=canvas.toDataURL("image/png");a.click();toast("이미지 저장을 시작했어요!");
});
function wrapText(ctx,text,x,y,maxWidth,lineHeight){let line="";const words=[...text];for(let n=0;n<words.length;n++){const test=line+words[n];if(ctx.measureText(test).width>maxWidth&&n>0){ctx.fillText(line,x,y);line=words[n];y+=lineHeight;}else line=test;}ctx.fillText(line,x,y);}
$("shareButton").addEventListener("click",async()=>{if(!current)return;const text=`WHIB 오늘의 가사 영수증 ♡\n${current.title}\n“${current.lyric}”\n${current.message}`;if(navigator.share){try{await navigator.share({title:"WHIB LYRICS RECEIPT",text});}catch(e){}}else if(navigator.clipboard){await navigator.clipboard.writeText(text);toast("영수증 내용을 복사했어요!");}else toast("이 브라우저에서는 공유를 지원하지 않아요.");});
renderSaved();
