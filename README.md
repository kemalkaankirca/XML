# 🎫 Rezervasyon Görüntüleyici - Web Uygulaması

XML/SOAP formatındaki rezervasyon verilerini görselleştiren modern web uygulaması.

## 📋 Özellikler

✅ XML/TXT dosya yükleme (drag & drop)  
✅ Otomatik XML parse ve veri çıkarma  
✅ Modern ve kullanıcı dostu arayüz  
✅ Excel formatında dışa aktarma  
✅ JSON formatında kaydetme  
✅ Responsive tasarım  
✅ Yazdırma desteği  

## 🛠️ Kurulum

### 1. Node.js'i İndirin

Eğer Node.js yüklü değilse:
- [https://nodejs.org](https://nodejs.org) adresine gidin
- **LTS** versiyonunu indirin (soldaki yeşil buton)
- Kurulumu tamamlayın
- Bilgisayarı yeniden başlatın

### 2. Projeyi Hazırlayın

1. Bu klasörü istediğiniz yere kopyalayın (örn: Desktop)
2. Visual Studio Code ile bu klasörü açın
3. Terminal açın (Üst menü: Terminal → New Terminal)
4. **ÖNEMLİ:** Terminal'de CMD veya Git Bash kullanın (PowerShell değil!)

### 3. Bağımlılıkları Yükleyin

Terminal'de şu komutu çalıştırın:

```bash
npm install
```

Bu işlem birkaç dakika sürebilir. Bekleyin...

### 4. Uygulamayı Başlatın

```bash
npm start
```

Başarılı olursa şunu göreceksiniz:

```
🚀 ========================================
🎉 REZERVASYON VIEWER BAŞLADI!
🌐 Tarayıcıda aç: http://localhost:3000
⏹️  Durdurmak için: CTRL + C
=========================================
```

### 5. Tarayıcıda Açın

Tarayıcınızda şu adresi açın:

```
http://localhost:3000
```

## 📖 Kullanım

1. **Dosya Yükle:** XML/TXT dosyanızı sürükleyip bırakın veya "Dosya Seç" butonuna tıklayın
2. **Verileri Görüntüle:** Otomatik olarak parse edilir ve tablolar halinde gösterilir
3. **Excel'e Aktar:** "Excel Formatında Kopyala" butonuna tıklayın, Excel'e yapıştırın
4. **JSON İndir:** İsterseniz JSON formatında da kaydedebilirsiniz

## 🔧 Sorun Giderme

### "npm komutu bulunamadı" hatası

**Çözüm:** Node.js'i yükleyin ve Visual Studio Code'u yeniden başlatın

### PowerShell script hatası

**Çözüm 1:** Terminal dropdown'dan **CMD** veya **Git Bash** seçin

**Çözüm 2:** PowerShell'i YÖNETİCİ olarak açın ve şunu çalıştırın:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### "package.json bulunamadı" hatası

**Çözüm:** Doğru klasörde olduğunuzdan emin olun:
```bash
cd Desktop/rezervasyon-web-app
```

### Port zaten kullanılıyor

**Çözüm:** server.js dosyasında PORT değerini değiştirin (örn: 3001)

## 📂 Proje Yapısı

```
rezervasyon-web-app/
├── server.js           # Backend sunucu
├── package.json        # Proje ayarları
├── public/             # Frontend dosyaları
│   ├── index.html      # Ana sayfa
│   ├── styles.css      # Stiller
│   └── app.js          # JavaScript
├── uploads/            # Yüklenen dosyalar (otomatik oluşur)
└── README.md           # Bu dosya
```

## 🚀 Dağıtım

Localhost dışında kullanmak için:

### Seçenek 1: Netlify (Ücretsiz)
1. [netlify.com](https://netlify.com) hesabı oluşturun
2. Projeyi GitHub'a yükleyin
3. Netlify'da "New site from Git" ile bağlayın

### Seçenek 2: Heroku (Ücretsiz)
1. [heroku.com](https://heroku.com) hesabı oluşturun
2. Heroku CLI'yı yükleyin
3. `heroku create` ve `git push heroku main`

### Seçenek 3: Kendi Sunucunuz
1. VPS/Cloud sunucu kiralayın
2. Node.js yükleyin
3. PM2 ile uygulamayı çalıştırın

## 📝 Lisans

Bu proje kişisel kullanım içindir.

## 🤝 Destek

Sorun yaşarsanız:
1. Terminal'deki hata mesajını okuyun
2. README'yi tekrar kontrol edin
3. Node.js ve npm versiyonlarını kontrol edin: `node -v` ve `npm -v`

## 🎉 İyi Kullanımlar!

Keyifle kullanın! 🚀
