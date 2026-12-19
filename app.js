(() => {
  const cfg = window.TOKUR_CONFIG || {};
  const list = document.getElementById("news-list");
  const status = document.getElementById("status");
  const empty = document.getElementById("empty-message");
  let allNews = [];
  let currentCategory = "Tümü";

  function configured() {
    return cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
      !cfg.SUPABASE_URL.includes("_BURAYA") && !cfg.SUPABASE_ANON_KEY.includes("_BURAYA");
  }
  function safeDate(value) {
    if (!value) return "";
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("tr-TR");
  }
  function render() {
    list.replaceChildren();
    const shown = allNews.filter(n => currentCategory === "Tümü" || n.kategori === currentCategory);
    empty.hidden = shown.length !== 0;
    shown.forEach(n => {
      const article = document.createElement("article");
      article.className = "news-card";
      if (n.fotograf) {
        const img = document.createElement("img");
        img.src = n.fotograf;
        img.alt = "";
        img.loading = "lazy";
        img.onerror = () => img.remove();
        article.append(img);
      }
      const cat = document.createElement("p");
      cat.className = "category";
      cat.textContent = n.kategori || "Genel";
      const h = document.createElement("h2");
      h.textContent = n.baslik;
      const p = document.createElement("p");
      p.className = "news-content";
      p.textContent = n.icerik;
      const date = document.createElement("small");
      date.textContent = safeDate(n.yayin_tarihi || n.created_at);
      article.append(cat, h, p, date);
      list.append(article);
    });
  }
  async function start() {
    if (!configured()) {
      status.textContent = "Kurulum bekleniyor";
      empty.hidden = false;
      empty.textContent = "Önce config.js dosyasına Supabase proje adresi ve herkese açık anon anahtarı eklenmeli.";
      return;
    }
    const client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    try {
      const { data, error } = await client.from("haberler")
        .select("id, baslik, icerik, kategori, fotograf, yayin_tarihi, created_at")
        .eq("yayinlandi", true)
        .order("yayin_tarihi", { ascending: false });
      if (error) throw error;
      allNews = data || [];
      status.textContent = `${allNews.length} haber`;
      render();
    } catch (e) {
      status.textContent = "Haberler yüklenemedi";
      empty.hidden = false;
      empty.textContent = "Veri tabanı ayarlarını ve haberler tablosunu kontrol et.";
    }
  }
  document.getElementById("category-nav").addEventListener("click", e => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;
    currentCategory = btn.dataset.category;
    document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
    render();
  });
  start();
})();
