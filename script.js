var skills = [["MS Office", "Menggunakan Word, Excel, dan PowerPoint untuk dokumen, data, dan presentasi.", 70, "ms-office.svg"], ["Photoshop", "Mengedit gambar dan membuat desain visual seperti poster dan cover.", 50, "photoshop.svg"], ["Figma", "Merancang tampilan UI/UX untuk aplikasi dan website.", 50, "figma.svg"], ["HTML", "Membuat struktur halaman web yang rapi dan mudah dibaca.", 50, "html.svg"], ["CSS", "Mengatur warna, tata letak, dan gaya agar halaman tampil menarik.", 50, "css.svg"], ["Blender", "Membuat model dan animasi 3D.", 40, "blender.svg"]];
var projects=[
["Cerita Perjalanan Karier BANGTAN SONYEONDAN","Web","","Halaman web bercerita tentang perjalanan karier BTS","project-web1.png","https://desi1506.github.io/Perjalanan-Biodata-Member-BTS/"],
["MUSIKU","Web","","MUSIKU adalah kumpulan lagu favorit saya","project-we2.png","https://desi1506.github.io/musiku/"],
["Quis Sejarah","Web","","Quis sejarah indonesia","quis.png","https://desi1506.github.io/kuis-sejarah/"],
["Animasi Adobe","Desain","","Animasi yang dibuat dengan Adobe.","animasi1.gif",""],
["Poster BTS World Tour Arirang","Desain","","Desain poster bertema lightstick dan tur dunia.","desain2.png",""],
["Cover Majalah Vanity Fair","Desain","","Desain cover majalah.","desain3.png",""],
["Proyek Game","Game","🎮","-","",""]];
function $(i){return document.getElementById(i)}
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// keahlian
function pick(i){[].forEach.call($("chips").children,function(c,j){c.setAttribute("aria-pressed",j===i)});$("sn").textContent=skills[i][0];$("sd").textContent=skills[i][1];var ic=$("si");ic.onerror=function(){ic.hidden=true};if(skills[i][3]){ic.src=skills[i][3];ic.hidden=false}else ic.hidden=true;$("sb").style.width="0";setTimeout(function(){$("sb").style.width=skills[i][2]+"%"},30)}
skills.forEach(function(s,i){var b=mk("button","tile");b.title=s[0];if(s[3]){var w=mk("span","ic");var im=document.createElement("img");im.src=s[3];im.alt="";im.onerror=function(){w.textContent=s[0].slice(0,2)};w.appendChild(im);b.appendChild(w)}b.appendChild(mk("span","",s[0]));b.onclick=function(){pick(i)};$("chips").appendChild(b)});
if(skills.length)pick(0);
// proyek
var cats=["Semua"].concat(projects.map(function(p){return p[1]}).filter(function(v,i,a){return a.indexOf(v)===i}));
cats.forEach(function(c,i){var b=mk("button","chip",c);b.setAttribute("aria-pressed",i===0);b.onclick=function(){[].forEach.call($("filters").children,function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call($("grid").children,function(k){k.classList.toggle("hide",c!=="Semua"&&k.dataset.c!==c)})};$("filters").appendChild(b)});
projects.forEach(function(p){var c=mk("button","card cert");c.dataset.c=p[1];var cv=mk("div","cv");if(p[4]){var i=document.createElement("img");i.src=p[4];i.alt=p[0];i.onerror=function(){cv.textContent="Gambar tidak ditemukan: "+p[4];cv.style.fontSize="15px";cv.style.padding="12px"};cv.appendChild(i)}else cv.textContent=p[2];c.appendChild(cv);var t=mk("div","tx");t.appendChild(mk("h3","",p[0]));t.appendChild(mk("p","",p[3]));c.appendChild(t);c.onclick=function(){if(p[5])window.open(p[5],"_blank","noopener");else openItem(p[0],p[1]+" · "+p[3],p[2],p[4],"")};$("grid").appendChild(c)});
// sertifikat: [judul, lembaga, tahun, emoji, nama gambar, link]
var certs=[

["Sertifikat PKKMB","Sertifikat PKKMB","2025","🎓","sertif-pkkmb.png","https://drive.google.com/file/d/1ad5lU_sUGzfVfV7j_TSGZaQtsIKceF1J/view?usp=drive_link"],["Sertifikat UI & UX","Sertifikat UI & UX","2026","💻","sertif-uiux.jpg", "https://drive.google.com/file/d/1bHp_pxta2jlX8wDemWwgas26IamZsvJz/view?usp=drive_link"],["Sertifikat Webinar","Sertifikat AI","2026","📄","sertif-AI.jpg", "https://drive.google.com/file/d/1oQ0J5FLe8ITbLNNEHyBxzmjH5IAf6D-T/view?usp=drive_link"],["Sertifikat TKM", "Sertifikat TKM", "2026", "👌", "sertif-TKM.jpg", "https://drive.google.com/file/d/10dAVcYw7mk3mbB4NsIjSA4PRghzK_Tb_/view?usp=drive_link"],["Sertfikat Volunter", "Sertifikat Volun", "2026", "😊", "serif-volun.jpg", "https://drive.google.com/file/d/1259Y4LZGy7s7290yuBGapAyYPiEH_LG4/view?usp=drive_link"]];
function openItem(t,sub,emo,img,link,lab){var im=$("mimg");im.textContent="";if(img){var i=document.createElement("img");i.src=img;i.alt=t;im.appendChild(i)}else im.textContent=emo;$("mt").textContent=t;$("mp").textContent=sub;var l=$("ml");if(link){l.href=link;l.textContent=lab||"Buka proyek";l.hidden=false}else l.hidden=true;$("modal").hidden=false}
function openCert(x){openItem(x[0],x[1]+" · "+x[2],x[3],x[4],x[5]||"","Lihat sertifikat asli")}
certs.forEach(function(x){var b=mk("button","card cert");var cv=mk("div","cv");if(x[4]){var i=document.createElement("img");i.src=x[4];i.alt=x[0];i.onerror=function(){cv.textContent="Gambar tidak ditemukan: "+x[4];cv.style.fontSize="15px";cv.style.padding="12px"};cv.appendChild(i)}b.appendChild(cv);var t=mk("div","tx");t.appendChild(mk("h3","",x[0]));t.appendChild(mk("small","",x[1]+" · "+x[2]));b.appendChild(t);b.onclick=function(){openCert(x)};$("certs").appendChild(b)});
$("mx").onclick=function(){$("modal").hidden=true};
$("modal").onclick=function(e){if(e.target===$("modal"))$("modal").hidden=true};
document.onkeydown=function(e){if(e.key==="Escape")$("modal").hidden=true};
