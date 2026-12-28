const BOOKS = [
 ["Genesis",50],["Exodus",40],["Leviticus",27],["Numbers",36],["Deuteronomy",34],["Joshua",24],["Judges",21],["Ruth",4],["1 Samuel",31],["2 Samuel",24],["1 Kings",22],["2 Kings",25],["1 Chronicles",29],["2 Chronicles",36],["Ezra",10],["Nehemiah",13],["Esther",10],["Job",42],["Psalms",150],["Proverbs",31],["Ecclesiastes",12],["Song of Solomon",8],["Isaiah",66],["Jeremiah",52],["Lamentations",5],["Ezekiel",48],["Daniel",12],["Hosea",14],["Joel",3],["Amos",9],["Obadiah",1],["Jonah",4],["Micah",7],["Nahum",3],["Habakkuk",3],["Zephaniah",3],["Haggai",2],["Zechariah",14],["Malachi",4],["Matthew",28],["Mark",16],["Luke",24],["John",21],["Acts",28],["Romans",16],["1 Corinthians",16],["2 Corinthians",13],["Galatians",6],["Ephesians",6],["Philippians",4],["Colossians",4],["1 Thessalonians",5],["2 Thessalonians",3],["1 Timothy",6],["2 Timothy",4],["Titus",3],["Philemon",1],["Hebrews",13],["James",5],["1 Peter",5],["2 Peter",3],["1 John",5],["2 John",1],["3 John",1],["Jude",1],["Revelation",22]
];

// Curated starter cross-references. Expand this file as your study library grows.
const CROSS_REFERENCES = {
 "Genesis 1:1":[["John 1:1","The opening of John's Gospel echoes the creation account."],["Hebrews 11:3","Creation and faith in God's word."],["Colossians 1:16","All things were created through Christ."]],
 "Genesis 1:27":[["Genesis 5:1-2","Humanity created in God's likeness."],["Matthew 19:4","Jesus refers to the creation of male and female."],["James 3:9","People are made in God's likeness."]],
 "Psalm 23:1":[["John 10:11","Jesus describes himself as the good shepherd."],["Ezekiel 34:11-16","God promises to shepherd his people."],["1 Peter 2:25","Christ is the Shepherd and Overseer of souls."]],
 "Proverbs 3:5":[["Psalm 37:5","Commit your way to the LORD and trust him."],["Jeremiah 17:7","Blessing is associated with trust in the LORD."],["Proverbs 28:26","A contrast between self-trust and wisdom."]],
 "Isaiah 53:5":[["1 Peter 2:24","Christ bears sins and brings healing."],["Romans 4:25","Christ was delivered for our offences."],["Matthew 8:17","Matthew connects Jesus' ministry with Isaiah."]],
 "Matthew 5:16":[["Ephesians 5:8-9","Walk as children of light."],["1 Peter 2:12","Good works can glorify God."],["Philippians 2:15","Shine as lights in the world."]],
 "John 1:1":[["Genesis 1:1","The Gospel opens with creation language."],["John 1:14","The Word became flesh."],["Colossians 1:16-17","Christ's role in creation and sustaining all things."],["1 John 1:1","The Word of life."]],
 "John 3:16":[["Romans 5:8","God demonstrates his love through Christ's death."],["1 John 4:9-10","God's love revealed by sending his Son."],["Romans 10:9-13","Salvation and calling upon the Lord."],["Ephesians 2:8-9","Salvation by grace through faith."]],
 "John 14:6":[["Acts 4:12","Salvation is found in no other."],["1 Timothy 2:5","One mediator between God and humanity."],["Hebrews 10:19-20","Access to God through Jesus."]],
 "Romans 3:23":[["Romans 3:10","The universal problem of sin."],["Romans 6:23","Sin's wages and God's gift."],["Ecclesiastes 7:20","No one does good without sin."],["1 John 1:8","The reality of sin."]],
 "Romans 5:8":[["John 3:16","God's love shown in giving his Son."],["1 John 4:10","Love begins with God's initiative."],["Ephesians 2:4-5","God's great love and mercy."]],
 "Romans 6:23":[["Romans 3:23","All have sinned."],["John 5:24","The believer has passed from death to life."],["Ephesians 2:8-9","Salvation is God's gift."],["James 1:15","Sin brings forth death."]],
 "Ephesians 2:8":[["Romans 3:24","Justification by grace."],["Romans 11:6","Grace is not based on works."],["Titus 3:5","Salvation is not by works of righteousness."],["John 1:12","Receiving Christ and becoming God's children."]],
 "Philippians 4:6":[["1 Peter 5:7","Cast cares upon God."],["Matthew 6:25-34","Jesus teaches against anxiety."],["Colossians 4:2","Continue in prayer with thanksgiving."]],
 "2 Timothy 3:16":[["2 Peter 1:20-21","The origin and nature of prophecy."],["Romans 15:4","Scripture teaches and gives hope."],["Psalm 119:105","God's word as a lamp and light."]]
};

const bookSelect=document.querySelector("#bookSelect"), chapterSelect=document.querySelector("#chapterSelect");
const versesEl=document.querySelector("#verses"), notice=document.querySelector("#notice");
const chapterTitle=document.querySelector("#chapterTitle"), refContent=document.querySelector("#referenceContent");
const bookmarkList=document.querySelector("#bookmarkList");
let currentBook="Genesis", currentChapter=1, currentVerses=[], selectedVerse=null;
let bookmarks=JSON.parse(localStorage.getItem("scr-bookmarks")||"[]");
let highlights=JSON.parse(localStorage.getItem("scr-highlights")||"[]");

BOOKS.forEach(([name])=>{const o=document.createElement("option");o.value=name;o.textContent=name;bookSelect.append(o)});
bookSelect.value=currentBook;
function setNotice(msg,error=false){notice.textContent=msg;notice.classList.toggle("error",error)}
function updateChapters(){const count=BOOKS.find(b=>b[0]===currentBook)[1];chapterSelect.innerHTML="";for(let i=1;i<=count;i++){let o=document.createElement("option");o.value=i;o.textContent=i;chapterSelect.append(o)}chapterSelect.value=currentChapter}
function refKey(book,chapter,verse){return `${book} ${chapter}:${verse}`}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

async function loadChapter(){
 updateChapters();chapterTitle.textContent=`${currentBook} ${currentChapter}`;selectedVerse=null;
 refContent.innerHTML='<div class="empty-state">Choose a verse to see its connections.</div>';
 versesEl.innerHTML="";setNotice("Loading King James Version…");
 try{
  const url=`https://bible-api.com/${encodeURIComponent(currentBook)}%20${currentChapter}?translation=kjv`;
  const response=await fetch(url);if(!response.ok)throw new Error("The Bible text service returned an error.");
  const data=await response.json();currentVerses=data.verses||[];
  renderVerses();setNotice(`${currentVerses.length} verses · King James Version`);
 }catch(e){setNotice("Could not load this chapter. Check your internet connection and try again.",true)}
}
function renderVerses(){
 versesEl.innerHTML="";
 currentVerses.forEach(v=>{
  const key=refKey(currentBook,currentChapter,v.verse),row=document.createElement("div");
  row.className="verse"+(selectedVerse===v.verse?" selected":"")+(highlights.includes(key)?" highlighted":"");
  row.innerHTML=`<span class="verse-number">${v.verse}</span><span class="verse-text">${esc(v.text.trim())}</span><span class="verse-tools"><button class="mini-btn" title="Highlight verse">✦</button><button class="mini-btn" title="Bookmark verse">☆</button></span>`;
  row.addEventListener("click",()=>selectVerse(v.verse));
  row.querySelectorAll("button")[0].addEventListener("click",e=>{e.stopPropagation();toggleHighlight(key)});
  row.querySelectorAll("button")[1].addEventListener("click",e=>{e.stopPropagation();toggleBookmark(key,v.text.trim())});
  versesEl.append(row);
 });
}
function selectVerse(n){
 selectedVerse=n;renderVerses();
 const key=refKey(currentBook,currentChapter,n),refs=CROSS_REFERENCES[key]||[];
 refContent.innerHTML="";
 if(!refs.length){refContent.innerHTML=`<div class="empty-state">No curated references for ${esc(key)} yet. More links can be added to <code>script.js</code>.</div>`;return}
 refs.forEach(([ref,description])=>{
  const div=document.createElement("div");div.className="ref-item";
  const btn=document.createElement("button");btn.textContent=ref;btn.onclick=()=>goToReference(ref);
  const p=document.createElement("p");p.textContent=description;div.append(btn,p);refContent.append(div);
 });
}
function toggleHighlight(key){highlights=highlights.includes(key)?highlights.filter(x=>x!==key):[...highlights,key];localStorage.setItem("scr-highlights",JSON.stringify(highlights));renderVerses()}
function toggleBookmark(key,text){
 const exists=bookmarks.some(b=>b.ref===key);
 bookmarks=exists?bookmarks.filter(b=>b.ref!==key):[...bookmarks,{ref:key,text}];
 localStorage.setItem("scr-bookmarks",JSON.stringify(bookmarks));renderBookmarks();
}
function renderBookmarks(){
 bookmarkList.innerHTML="";
 if(!bookmarks.length){bookmarkList.innerHTML='<p class="helper">No saved verses yet.</p>';return}
 bookmarks.forEach(b=>{const row=document.createElement("div");row.className="bookmark-item";const open=document.createElement("button");open.textContent=b.ref;open.onclick=()=>goToReference(b.ref);const del=document.createElement("button");del.textContent="Remove";del.onclick=()=>{bookmarks=bookmarks.filter(x=>x.ref!==b.ref);localStorage.setItem("scr-bookmarks",JSON.stringify(bookmarks));renderBookmarks()};row.append(open,del);bookmarkList.append(row)});
}
function goToReference(ref){
 const m=ref.match(/^(.+?)\s+(\d+):(\d+)(?:-\d+)?$/);if(!m){return}
 const book=m[1],chapter=+m[2],verse=+m[3];if(!BOOKS.some(b=>b[0]===book))return;
 currentBook=book;currentChapter=chapter;bookSelect.value=book;loadChapter().then(()=>{selectVerse(verse);document.querySelector(".reader-card").scrollIntoView({behavior:"smooth",block:"start"})});
}
bookSelect.addEventListener("change",()=>{currentBook=bookSelect.value;currentChapter=1;loadChapter()});
chapterSelect.addEventListener("change",()=>{currentChapter=+chapterSelect.value;loadChapter()});
document.querySelector("#prevChapter").onclick=()=>moveChapter(-1);
document.querySelector("#nextChapter").onclick=()=>moveChapter(1);
function moveChapter(delta){let idx=BOOKS.findIndex(b=>b[0]===currentBook);currentChapter+=delta;if(currentChapter<1&&idx>0){currentBook=BOOKS[--idx][0];currentChapter=BOOKS[idx][1]}else if(currentChapter>BOOKS[idx][1]&&idx<BOOKS.length-1){currentBook=BOOKS[++idx][0];currentChapter=1}else{currentChapter=Math.max(1,Math.min(currentChapter,BOOKS[idx][1]))}bookSelect.value=currentBook;loadChapter()}
document.querySelector("#searchForm").addEventListener("submit",e=>{
 e.preventDefault();const q=document.querySelector("#searchInput").value.trim();const out=document.querySelector("#searchResults");out.innerHTML="";
 if(!q)return;
 const ref=q.match(/^(.+?)\s+(\d+):(\d+)(?:-\d+)?$/);
 if(ref){goToReference(q);out.innerHTML=`<p class="helper">Opening ${esc(q)}…</p>`;return}
 const matches=currentVerses.filter(v=>v.text.toLowerCase().includes(q.toLowerCase()));
 if(!matches.length){out.innerHTML='<p class="helper">No matches in the currently open chapter. Try a reference such as John 3:16, or open another chapter.</p>';return}
 matches.forEach(v=>{const item=document.createElement("div");item.className="result-item";const btn=document.createElement("button");btn.textContent=`${currentBook} ${currentChapter}:${v.verse}`;btn.onclick=()=>selectVerse(v.verse);const p=document.createElement("p");p.textContent=v.text.trim();item.append(btn,p);out.append(item)});
});
document.querySelector("#bookmarksBtn").onclick=()=>document.querySelector("#savedPanel").scrollIntoView({behavior:"smooth"});
document.querySelector("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("scr-dark",document.body.classList.contains("dark")?"1":"0")};
if(localStorage.getItem("scr-dark")==="1")document.body.classList.add("dark");
document.querySelector("#versionSelect").addEventListener("change",e=>{if(e.target.value==="nasb"){e.target.value="kjv";alert("NASB is not included yet. Add it after obtaining the required permission from The Lockman Foundation.")}});
renderBookmarks();loadChapter();
