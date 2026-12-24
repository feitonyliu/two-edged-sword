<!-- source: ask.md 3b954779c694 -->

# Sor

Sor, baktığınız her şey hakkındaki soruları yanıtlar: bir kıta, bir kelime, arama sonuçları, bir günlük maddesi veya bir kitap. Kendi yorumlarınızdan, lügatlerinizden ve sözlüklerinizden yanıt verir ve kaynaklarını belirtir. Tarihsel Hristiyan inancının Pentekostal anlayışından yanıt verir ve diğer görüşleri adil biçimde açıklar.

- Sohbetler bilgisayarınızda kalır: onları herhangi bir Sor panelinde **Son kullanılanlar** altında bulun. Birini açmak sizi başladığı yere geri götürür.
- Bir yanıtın altındaki **Günlüğe ekle**, onu yeni bir günlük maddesi olarak kaydeder.
- Her yanıttan sonra soru kutusu gri renkte bir sonraki soruyu önerir; → veya Tab onu yazar. Bunu Ayarlar › Yapay zekâ asistanı › **Sonraki soru öner**'den kapatın.
- Sor bu kılavuzu da bilir, böylece uygulamada bir şeyin nasıl yapıldığını sorabilirsiniz ("vurgularımı nasıl gizlerim?").

<!-- github -->
**İçindekiler:** [Claude Code, Codex, Antigravity veya Copilot](#claude-code-codex-antigravity-or-copilot) · [Kütüphanenizden yanıtlar](#answers-from-your-library) · [Neler gönderilir](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity veya Copilot

Sor, bu bilgisayarda zaten yüklü ve oturumu açık olan bir yapay zekâ aracını çalıştırır; böylece kendi hesabınızı kullanır:

- **Claude Code**: Claude Opus, Sonnet ve Haiku; her biri türünün en yenisi (yeni bir Sonnet, uygulama güncellemesi olmadan görünür).
- **Codex**: Codex hesabınızın sunduğu modeller.
- **Antigravity**: Google hesabınızın sunduğu, Gemini gibi modeller.
- **GitHub Copilot**: planınızın izin verdiği model.

Herhangi bir Sor panelindeki menüden bir model seçin; o, varsayılan olur. Ayarlar › Yapay zekâ asistanı hangi araçların bulunduğunu gösterir.

**Hiçbir araç yüklü değilse Sor gizlenir.** Birini yükleyip oturum açın<!-- mac --> (Codex veya Antigravity'yi Terminal'de bir kez çalıştırın)<!-- /mac -->, ardından Ayarlar'ı açın; Sor görünür.

<!-- windows -->
Windows'ta her aracı, uygulamayı kullandığınız Windows hesabına yükleyin: bir araç ve oturumu tek bir hesaba aittir.

| Araç | Yükleme komutu |
|---|---|
| Claude Code | PowerShell'de `irm https://claude.ai/install.ps1 \| iex` |
| Antigravity | PowerShell'de `irm https://antigravity.google/cli/install.ps1 \| iex` |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Ardından oturum açın: `claude`, `agy`, `codex login` veya `copilot` (`/login` yazın). Yüklemeden önce açılmış bir terminal aracı bulamayabilir: Windows'tan oturumu kapatıp yeniden açın.
<!-- /windows -->

## Kütüphanenizden yanıtlar

Bir kıta hakkındaki soru için uygulama, asistana kütüphanenizin o kıtayla ilgili malzemesini verir: yorumlar, kıtanın her Kutsal Kitaptaki metni, lügat maddeleri, sözlükler, KJV'den farklar ve ayetleri anan başvuru kitapları.

- Neye ihtiyacı olduğuna asistan karar verir. Kısa bir soru hemen yanıtlanır; "yorumcular nasıl farklı düşünüyor?" sorusu ise onları okuyup karşılaştırmasını sağlar.
- Her nokta için kaynağı belirtmesi ve kütüphanenizde hiçbir şey olmadığında bunu söylemesi istenir.
- **Günlüğümü dahil et** (Ayarlar › Yapay zekâ asistanı, başta kapalı) kıta üzerine maddelerinizi ekler.
- Ona yalnızca kıtanın metnini vermek için **Kütüphanemi ara**'yı (Ayarlar › Yapay zekâ asistanı) kapatın.

Kitaplar ve ruhsal okumalar de aynı şekilde çalışır: asistan kitabın tamamında arama yapabilir.

## Neler gönderilir

İlk soru, baktığınız şeyle, örneğin kıtayla veya açık günlük maddesiyle birlikte gider. Ondan sonra yalnızca asistanın okumayı seçtiği şeyler gönderilir.

- **Lisanslı metin**: Ayarlar › Yapay zekâ asistanı'nda bunu kapatırsanız telif hakkıyla korunan hiçbir modülün metni gönderilmez. Lisanslı bir Kutsal Kitabın yerine kamu malı bir Kutsal Kitap konur; lisanslı yorumlar, sözlükler ve kitaplar dışarıda bırakılır.
- Her yapay zekâ aracının yalnızca okumasına ve aramasına izin verilir. Hiçbiri dosyaları değiştiremez.
- Her araç, kendiniz kullandığınızda olduğu gibi sorularınızın kendi geçmişini tutar.
