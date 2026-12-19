(() => {
  const cfg = window.TOKUR_CONFIG || {};
  const loginPanel = document.getElementById("login-panel");
  const editorPanel = document.getElementById("editor-panel");
  const loginMessage = document.getElementById("login-message");
  const editorMessage = document.getElementById("editor-message");
  const form = document.getElementById("news-form");
  const newsBox = document.getElementById("my-news");
  let client = null;

  const configured = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_URL.includes("_BURAYA") && !cfg.SUPABASE_ANON_KEY.includes("_BURAYA");

  function say(el, msg, bad = false) {
    el.textContent = msg;
    el.classList.toggle("error", bad);
  }
  function showEditor(show) {
    loginPanel.hidden = show;
    editorPanel.hidden = !show;
    if (show) loadNews();
  }
  async function loadNews() {
    newsBox.textContent = "Haberler yükleniyor…";
    const { data, error } = await client.from("haberler")
      .select("id, baslik, kategori, yayinlandi, yayin_tarihi")
      .order("created_at", { ascending: false });
    if (error) {
      newsBox.textContent = "Haberler yüklenemedi. Tablo ve güvenlik ayarlarını kontrol et.";
      return;
    }
    newsBox.replaceChildren();
    if (!data || !data.length) {
      newsBox.textContent = "Henüz haber eklemedin.";
      return;
    }
    data.forEach(item => {
      const row = document.createElement("div");
      row.className = "manage-item";
      const info = document.createElement("span");
      info.textContent = `${item.baslik} · ${item.kategori} · ${item.yayinlandi ? "Yayında" : "Taslak"}`;
      const del = document.createElement("button");
      del.type = "button";
      del.className = "danger";
      del.textContent = "Sil";
      del.addEventListener("click", async () => {
        if (!confirm("Bu haberi silmek istiyor musun?")) return;
        const { error: deleteError } = await client.from("haberler").delete().eq("id", item.id);
        if (deleteError) alert("Silinemedi. Yönetici izinlerini kontrol et.");
        else loadNews();
      });
      row.append(info, del);
      newsBox.append(row);
    });
  }

  if (!configured) {
    say(loginMessage, "Önce config.js dosyasına Supabase ayarlarını eklemelisin.", true);
    document.getElementById("login-form").addEventListener("submit", e => e.preventDefault());
    return;
  }
  client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

  document.getElementById("login-form").addEventListener("submit", async e => {
    e.preventDefault();
    say(loginMessage, "Giriş kontrol ediliyor…");
    const { error } = await client.auth.signInWithPassword({
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    });
    if (error) say(loginMessage, "Giriş başarısız. E-posta veya şifreyi kontrol et.", true);
    else showEditor(true);
  });

  document.getElementById("logout").addEventListener("click", async () => {
    await client.auth.signOut();
    showEditor(false);
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    say(editorMessage, "Haber kaydediliyor…");
    const { data: auth } = await client.auth.getUser();
    if (!auth.user) {
      showEditor(false);
      say(loginMessage, "Oturumun kapanmış. Yeniden giriş yap.", true);
      return;
    }
    const { error } = await client.from("haberler").insert({
      baslik: document.getElementById("title").value.trim(),
      icerik: document.getElementById("content").value.trim(),
      kategori: document.getElementById("category").value,
      fotograf: document.getElementById("photo").value.trim() || null,
      yayinlandi: document.getElementById("published").checked,
      yayin_tarihi: new Date().toISOString(),
      yazar_id: auth.user.id
    });
    if (error) {
      say(editorMessage, "Kaydedilemedi. Tablo sütunlarını ve yönetici izinlerini kontrol et.", true);
      return;
    }
    form.reset();
    document.getElementById("published").checked = true;
    say(editorMessage, "Haber kaydedildi!");
    loadNews();
  });

  client.auth.getSession().then(({ data }) => showEditor(!!data.session));
})();
