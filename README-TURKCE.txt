TOKUR GAZETE + TOKUR YÖNETİM
=============================

Bu paket, mevcut GitHub Pages sitene yüklemek için hazırlanmıştır.

ÖNEMLİ GÜVENLİK
- Supabase "anon/public" anahtarı web sitesinde kullanılabilir; RLS güvenlik kuralları açık olmalıdır.
- service_role veya secret anahtarını ASLA config.js dosyasına koyma.
- Yönetici hesabını Supabase Authentication bölümünde oluştur.
- SQL dosyasındaki ADMIN_EMAIL_YERINE_KENDI_GIRIS_EPOSTANI metnini kendi yönetici e-postanla değiştir.
- Bu e-posta adresini veya şifreni sohbetlerde paylaşma.
- Haber ve fotoğrafları yayımlama iznin olduğundan emin ol; kaynak göster.

KURULUM SIRASI
1. Supabase projesinde Authentication > Users bölümünden yönetici giriş hesabını oluştur.
2. Supabase > SQL Editor bölümünü aç.
3. supabase-kurulum.sql dosyasını aç, ADMIN_EMAIL_YERINE_KENDI_GIRIS_EPOSTANI yazan iki yeri kendi giriş e-postanla değiştir ve SQL'i çalıştır.
4. Supabase > Project Settings > API bölümünden Project URL ve anon/public key değerlerini bul.
5. config.js dosyasında:
   SUPABASE_URL alanına Project URL,
   SUPABASE_ANON_KEY alanına anon/public key değerini yaz.
   service_role / secret key kullanma.
6. GitHub deponun ana sayfasına şu dosyaları yükle veya eskileriyle değiştir:
   index.html, admin.html, style.css, app.js, admin.js, config.js
7. GitHub Pages siteni aç. Haber okumak için ana adresi; yönetim için adresinin sonuna /admin.html ekle.

NOTLAR
- Fotoğraf alanı şimdilik fotoğrafın internet adresini kabul eder; dosya yükleme özelliği değildir.
- Bu örnek haber tablosunu ve güvenlik kurallarını kurmadan çalışmaz.
- Şifre sıfırlama ve kullanıcı oluşturma işlemlerini güvenli şekilde, gerektiğinde bir yetişkin yardımıyla yap.
