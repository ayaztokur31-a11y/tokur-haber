const demoStories = [
 {category:"Dünya",title:"Dünya haberleri burada yer alacak",summary:"Bu alan, izin verilen haber akışlarından alınan başlık ve kısa açıklama ile doldurulacak. Bu metin yalnızca tasarım örneğidir.",source:"Örnek içerik — gerçek haber değil"},
 {category:"Teknoloji",title:"Teknoloji gelişmeleri için ayrılmış bölüm",summary:"Yeni teknoloji haberleri, kaynak bağlantısı ve yayın tarihiyle burada listelenecek.",source:"Örnek içerik — gerçek haber değil"},
 {category:"Eğitim",title:"Eğitim gündemi tek sayfada",summary:"Eğitimle ilgili doğrulanmış duyurular ve haberler, kaynaklarına bağlantı verilerek gösterilecek.",source:"Örnek içerik — gerçek haber değil"},
 {category:"Spor",title:"Spor dünyasından gelişmeler",summary:"Spor haberlerinin başlıkları, kısa özetleri ve özgün yayıncı bağlantıları bu bölümde bulunacak.",source:"Örnek içerik — gerçek haber değil"}
];
const stories = document.querySelector("#stories");
function render(category="Tümü"){
 const items=demoStories.filter(x=>category==="Tümü"||x.category===category);
 stories.innerHTML=items.map(x=>`<article class="story"><div class="category">${x.category}</div><h3>${x.title}</h3><p>${x.summary}</p><div class="source">${x.source}</div></article>`).join("")||'<div class="empty">Bu kategoride henüz içerik yok.</div>';
}
document.querySelectorAll("nav button").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll("nav button").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");render(btn.dataset.category);
}));
document.querySelector("#today").textContent=new Intl.DateTimeFormat("tr-TR",{dateStyle:"long"}).format(new Date());
render();
