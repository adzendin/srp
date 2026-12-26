/* Kangmas Sabdo Widget - v1.1.0 - SURABAYA RUMAH PAHLAWAN @adzendin Kangmas Sabdo Widget v1.1.0 - Auto Link Path, Knowledge JSON Sync, Corner Badge Blink, Header Smile Avatar & Mobile UX */
(function(){
  if (document.getElementById("kangmas-sabdo-widget")) return;

  var KNOWLEDGE_URL = "/utility/kangmas-sabdo/srp-knowledge.json?v=v1.0.5";
  var WORKER_URL = "https://kangmas-sabdo-proxy.adzendin.workers.dev/";
  var APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw1CAz5nRjhlzHm9j7ujhBs0JzAU0GwhFjZIVMtQJj-rKVrI41iDH03kvCeOL3Ys1Ex/exec";

  var st = document.createElement("style");
  st.textContent = `
    #kangmas-sabdo-widget, #kangmas-sabdo-widget *, #ks-panel, #ks-panel * { box-sizing: border-box; }
    #kangmas-sabdo-widget{position:fixed;right:20px;bottom:20px;z-index:99999;font-family:ui-sans-serif,system-ui,sans-serif;}
    #kangmas-sabdo-widget.panel-open #ks-btn,
    #kangmas-sabdo-widget.panel-open #ks-badge{display:none !important;}
    #ks-btn{width:68px;height:68px;border-radius:9999px;border:3px solid #8B5E3C;background:#FAF6F0;cursor:pointer;overflow:hidden;padding:0;box-shadow:0 10px 25px rgba(139,94,60,0.3);transition:transform 0.2s ease, box-shadow 0.2s ease;}
    #ks-btn:hover{transform:scale(1.05);box-shadow:0 14px 30px rgba(139,94,60,0.4);}
    #ks-btn img{width:100%;height:100%;object-fit:cover;display:block;}
    #ks-badge{position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;padding:0 5px;border-radius:9999px;background:#DC2626;color:#fff;border:2px solid #FAF6F0;font-size:10px;font-weight:700;line-height:14px;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,0.25);pointer-events:none;z-index:2;}
    @keyframes ksBadgeBlink{
      0%,70%,100%{opacity:1;transform:scale(1);}
      85%{opacity:0.25;transform:scale(0.86);}
    }
    #ks-badge.blink{animation:ksBadgeBlink 1.8s ease-in-out infinite;}
    #ks-badge.hidden{display:none;}
    #ks-panel{display:none;position:fixed;right:20px;bottom:20px;width:min(380px,calc(100vw - 32px));height:min(680px,88vh);background:#fff;border:1px solid #E5DCCB;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.2);z-index:99999;flex-direction:column;font-family:ui-sans-serif,system-ui,sans-serif;transform:translateY(10px);opacity:0;transition:transform 0.25s cubic-bezier(0.16,1,0.3,1), opacity 0.25s ease;}
    #ks-panel.open{display:flex;transform:translateY(0);opacity:1;}
    #ks-head{background:#8B5E3C;color:#fff;padding:12px 16px;flex-shrink:0;position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 2px 8px rgba(0,0,0,0.1);}
    #ks-head-left{display:flex;align-items:center;gap:10px;min-width:0;}
    #ks-head-avatar{width:42px;height:42px;border-radius:9999px;border:2px solid #FAF6F0;background:#FAF6F0;object-fit:cover;flex-shrink:0;display:block;}
    #ks-head-info{min-width:0;}
    #ks-head-info b{display:block;font-size:16px;font-weight:700;line-height:1.2;}
    #ks-head-info span{font-size:12px;opacity:0.9;display:flex;align-items:center;gap:6px;margin-top:2px;}
    #ks-head-info span::before{content:"";width:8px;height:8px;background:#4ADE80;border-radius:50%;display:inline-block;flex-shrink:0;}
    #ks-close{background:rgba(255,255,255,0.2);color:#fff;border:0;width:32px;height:32px;border-radius:50%;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 0.2s;}
    #ks-close:hover{background:rgba(255,255,255,0.35);}
    #ks-msgs{padding:16px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px;min-height:0;background:#FAF6F0;}
    .ks-m{max-width:85%;padding:10px 14px;border-radius:16px;font-size:14px;line-height:1.5;box-shadow:0 1px 2px rgba(0,0,0,0.05);word-wrap:break-word;}
    .ks-m.bot{background:#fff;color:#2B2118;align-self:flex-start;border-bottom-left-radius:4px;border:1px solid #EAE0D0;}
    .ks-m.me{background:#8B5E3C;color:#fff;align-self:flex-end;border-bottom-right-radius:4px;}
    .ks-m.bot a{color:#8B5E3C;font-weight:700;text-decoration:underline;word-break:break-word;}
    #ks-chips{display:flex;gap:6px;flex-wrap:wrap;padding:10px 16px;background:#FAF6F0;border-top:1px solid #EEDFCF;flex-shrink:0;}
    #ks-chips button{border:1px solid #8B5E3C;background:#fff;color:#8B5E3C;border-radius:9999px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.2s;}
    #ks-chips button:hover{background:#8B5E3C;color:#fff;}
    #ks-form{display:flex;gap:8px;padding:10px 16px 8px;border-top:1px solid #E5DCCB;background:#fff;flex-shrink:0;}
    #ks-form input{flex:1;min-width:0;border:1px solid #D9C8B4;border-radius:9999px;padding:10px 16px;font-size:14px;outline:none;color:#2B2118;background:#FAF6F0;transition:border-color 0.2s;}
    #ks-form input:focus{border-color:#8B5E3C;background:#fff;}
    #ks-form button{background:#8B5E3C !important;color:#fff !important;border:0;border-radius:9999px;padding:10px 18px;font-weight:700;cursor:pointer;flex-shrink:0;transition:opacity 0.2s;}
    #ks-form button:hover{opacity:0.9;}
    #ks-saran{display:none;padding:14px 16px;border-top:1px solid #E5DCCB;gap:10px;flex-direction:column;max-height:240px;overflow-y:auto;flex-shrink:0;background:#fff;}
    #ks-saran.open{display:flex;}
    #ks-saran input,#ks-saran textarea{width:100%;border:1px solid #D9C8B4;border-radius:12px;padding:10px 12px;font-size:14px;outline:none;color:#2B2118;background:#FAF6F0;font-family:inherit;}
    #ks-saran input:focus,#ks-saran textarea:focus{border-color:#8B5E3C;background:#fff;}
    #ks-saran button{background:#8B5E3C !important;color:#fff !important;border:0;border-radius:9999px;padding:10px;font-weight:700;cursor:pointer;flex-shrink:0;}
    #ks-saran button:disabled{background:#C8B9AA !important;cursor:not-allowed;opacity:0.7;}
    .ks-lanjutkan{display:inline-block;margin-top:8px;padding:6px 12px;border:1px solid #C9B896;background:#FAF6F0;color:#5B4A2E;border-radius:999px;font-size:12px;cursor:pointer;font-family:inherit;}
    .ks-lanjutkan:disabled{opacity:0.6;cursor:wait;}
    #ks-foot{padding:4px 16px 10px;background:#fff;text-align:center;font-size:10px;color:#8A7968;letter-spacing:0.3px;flex-shrink:0;}
  `;
  document.head.appendChild(st);

  var tmp = document.createElement("div");
  tmp.innerHTML = `
    <div id="kangmas-sabdo-widget">
      <button id="ks-btn" type="button" aria-label="Buka Kangmas Sabdo"><img id="ks-img" src="/utility/kangmas-sabdo/kangmas_sabdo_diam.png" alt="Kangmas Sabdo"></button>
      <span id="ks-badge" class="blink" aria-hidden="true">?</span>
    </div>
    <div id="ks-panel" role="dialog" aria-label="Kangmas Sabdo">
      <div id="ks-head">
        <div id="ks-head-left">
          <img id="ks-head-avatar" src="/utility/kangmas-sabdo/kangmas_sabdo_tersenyum.png" alt="Kangmas Sabdo Tersenyum">
          <div id="ks-head-info">
            <b>Kangmas Sabdo</b>
            <span>Penjaga Rumah Ini</span>
          </div>
        </div>
        <button id="ks-close" type="button" aria-label="Tutup">✕</button>
      </div>
      <div id="ks-msgs"></div>
      <div id="ks-chips">
        <button type="button" data-q="Apa itu SRP?">Apa itu SRP?</button>
        <button type="button" id="ks-chip-saran">Kotak Saran</button>
      </div>
      <div id="ks-saran">
        <input id="ks-topik" maxlength="60" placeholder="Topik (opsional)">
        <textarea id="ks-isi" rows="3" maxlength="2000" placeholder="Tulis saran Kangmas / Mbak..."></textarea>
        <input id="ks-website" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" aria-hidden="true">
        <button id="ks-kirim-saran" type="button">Kirim Saran</button>
        <small style="font-size:11px;color:#6F6153">Saran tampil di Arsip sesudah ditinjau. Tanpa nama / HP / email.</small>
      </div>
      <form id="ks-form">
        <input id="ks-input" maxlength="300" placeholder="Tulis pesan ke Kangmas...">
        <button type="submit">Kirim</button>
      </form>
      <div id="ks-foot">SURABAYA RUMAH PAHLAWAN @adzendin</div>
    </div>
  `;
  while (tmp.firstChild) document.body.appendChild(tmp.firstChild);

  var widgetWrap = document.getElementById("kangmas-sabdo-widget");
  var btn = document.getElementById("ks-btn");
  var img = document.getElementById("ks-img");
  var headAvatar = document.getElementById("ks-head-avatar");
  var badge = document.getElementById("ks-badge");
  var panel = document.getElementById("ks-panel");
  var msgs = document.getElementById("ks-msgs");
  var input = document.getElementById("ks-input");
  var form = document.getElementById("ks-form");
  var closeBtn = document.getElementById("ks-close");
  var saranBox = document.getElementById("ks-saran");
  var opened = false;

  var chatHistory = [];
  var isSending = false; // Anti-duplikasi
  var lastTopic = ""; // Konteks sesi: ingat topik terakhir, hilang kalau refresh (privasi): cegah kirim ganda saat worker masih mikir

  function pushHistory(role, content) {
    if (!content) return;
    chatHistory.push({
      role: role,
      content: String(content).slice(0, 400)
    });
    if (chatHistory.length > 6) {
      chatHistory = chatHistory.slice(chatHistory.length - 6);
    }
  }

  // Fallback Knowledge Base (Zero-Token Instant)
  var activeFaqs = [
    {
      keywords: ["apa itu srp", "surabaya rumah pahlawan", "tentang srp", "kepanjangan srp", "srp"],
      answer: "Surabaya Rumah Pahlawan (SRP) adalah rumah karya dan aplikasi bantu. Ada Sastra, Ujian Mandiri Terpadu untuk Pejuang, dan alat digital untuk memudahkan pekerjaan sehari-hari. Slogan: 'Mudah didapat, untuk meMUDAhkan bersama.'"
    },
    {
      keywords: ["ujian mandiri", "ujian", "soal", "reguler", "transisi", "transenden", "cermin nalar", "cpns", "pns", "twk", "tiu", "tkp"],
      answer: "Ujian Mandiri Terpadu SRP menyediakan soal dari Kelas 5 SD, Kelas 6 SD, SMP, SMA, hingga Kuliah dan Pejuang CPNS (TWK, TIU, TKP). Terdiri dari 3 tipe: Reguler, Transisi (naik kelas), dan Transenden (nalar murni & studi kasus) dilengkapi Cermin Nalar."
    },
    {
      keywords: ["rt terpadu", "sekretariat rt", "sekretariat rt terpadu", "panduan rt", "administrasi warga"],
      answer: "Panduan Sekretariat RT Terpadu dirancang untuk memudahkan pengurus RT mengelola administrasi warga secara digital dan terpadu. Panduan lengkap dapat dibaca di /panduan/rt-terpadu.html."
    },
    {
      keywords: ["bendahara", "keuangan rt", "panduan bendahara", "iuran kas", "kas rt"],
      answer: "Panduan Bendahara membantu pencatatan keuangan warga, iuran, dan kas RT dengan rapi dan transparan. Panduan lengkap ada di /panduan/bendahara.html."
    },
    {
      keywords: ["raka", "apk raka", "aplikasi raka"],
      answer: "RAKA adalah aplikasi bantu digital dalam ekosistem SRP untuk memudahkan pekerjaan administratif dan keseharian. File APK tersedia di /aplikasi-bantu/raka/RAKA.apk."
    },
    {
      keywords: ["raiki", "apk raiki", "aplikasi raiki"],
      answer: "RAIKI adalah aplikasi bantu digital pendamping dalam ekosistem SRP. File APK tersedia di /aplikasi-bantu/raiki/raiki.apk."
    },
    {
      keywords: ["kotak saran", "saran", "masukan", "arsip saran", "asaran"],
      answer: "Kotak Saran SRP menampung masukan dari para pejuang dan warga secara anonim tanpa perlu nama atau email. Arsip saran transparan dapat dilihat di /profil/arsip-saran.html."
    },
    {
      keywords: ["slogan", "motto", "tujuan", "visi"],
      answer: "Slogan utama Surabaya Rumah Pahlawan adalah: 'Mudah didapat, untuk meMUDAhkan bersama.'"
    }
  ];

  // Muat srp-knowledge.json jika tersedia
  if (typeof fetch === "function") {
    fetch(KNOWLEDGE_URL, { cache: "no-store" })
      .then(function(res) {
        if (!res.ok) throw new Error("json " + res.status);
        return res.json();
      })
      .then(function(data) {
        if (data && Array.isArray(data.faqs) && data.faqs.length > 0) {
          activeFaqs = data.faqs;
        }
      })
      .catch(function() {
        // Tetap gunakan activeFaqs bawaan bila JSON tidak terjangkau
      });
  }

  function getLocalAnswer(text) {
    var lower = String(text || "").toLowerCase().trim();
    if (!lower) return null;
    // Pandu = minta diantar keliling rumah, bukan minta buku petunjuk aplikasi
    if (/\b(pandu aku|pandu saya|antar keliling|keliling srp|mulai dari mana|jelajahi srp|tur srp|lihat-lihat dulu)\b/.test(lower)) {
      return "Siap, saya antar keliling Rumah SRP. Ruang Karya isinya KIMO dan Karya Bergambar buat dibaca dan diwarnai. Ruang Ujian buat latihan soal mandiri dari Kelas 5 SD sampai Kuliah dan CPNS. Ruang Aplikasi Bantu isinya aplikasi urusan harian, beres dalam genggaman. Ruang Profil buat mengenal SRP dan membaca Kebijakan Privasi. Mau mulai dari ruang yang mana?";
    }
    // Panduan tanpa nama aplikasi: tanya balik, jangan menebak RT
    if (/\bpanduan\b/.test(lower) && !/\b(rt|bendahara|raka|raiki)\b/.test(lower)) {
      return "Panduan aplikasi yang mana? Sebut namanya, misalnya panduan RT Terpadu, panduan Bendahara, atau panduan RAKA, nanti saya hantarkan.";
    }
    // Konteks sesi: 'cara download-nya', 'panduan-nya', 'apk-nya' -> pakai topik terakhir
    if (/\b(download-nya|unduh-nya|panduan-nya|apk-nya|link-nya|cara-nya)\b/.test(lower) && lastTopic) {
      lower = lastTopic + " " + lower;
    }

    // Jika pertanyaan bernuansa kemampuan, kreasi, atau diskusi, biarkan masuk ke AI Worker
    var creativeOrOpenPattern = /\b(bisa|coba|buatkan|bikinkan|puisi|pantun|cerita|kenapa|mengapa|bagaimana|gimana|menurutmu|pendapatmu)\b/;
    var explicitSrpLookup = /\b(apk|download|unduh|panduan|link|url|slogan|motto|visi|misi|kotak saran|asaran|ujian mandiri|raka|raiki|rt terpadu|bendahara|buku kas|duit kas|uang kas|survei|rab|kwitansi|invoice|kas|iuran)\b/;

    if (creativeOrOpenPattern.test(lower) && !explicitSrpLookup.test(lower)) {
      return null;
    }

    var bestAnswer = null;
    var bestScore = 0;

    for (var i = 0; i < activeFaqs.length; i++) {
      var item = activeFaqs[i];
      var keys = item.keywords || item.keys || [];
      var score = 0;

      for (var j = 0; j < keys.length; j++) {
        var kw = String(keys[j] || "").toLowerCase().trim();
        if (!kw) continue;

        if (lower === kw) {
          score += 20;
        } else if (lower.indexOf(kw) !== -1) {
          var wordCount = kw.split(/\s+/).length;
          // Kata panjang lebih berat, biar tidak ketukar: 'rt terpadu' > 'rt', 'apa itu srp' > 'apa itu'
          if (wordCount >= 3) score += 16 + wordCount * 2;
          else if (wordCount === 2) score += 10 + wordCount * 2;
          else if (kw.length >= 6) score += 5;
          else if (kw === "apa itu" || kw === "saran" || kw === "ide" || kw === "apk" || kw === "ujian") score += 1;
          else score += 3;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestAnswer = item.answer || item.reply || "";
        // Simpan topik: keyword terpanjang yang cocok jadi konteks sesi berikutnya
        var bestKw = "";
        for (var k = 0; k < keys.length; k++) {
          var kk = String(keys[k] || "").toLowerCase();
          if (lower.indexOf(kk) !== -1 && kk.length > bestKw.length) bestKw = kk;
        }
        if (bestKw) lastTopic = bestKw;
      }
    }

    return bestScore >= 6 ? bestAnswer : null;
  }

  function closeSaranBox() {
    if (saranBox) saranBox.classList.remove("open");
  }

  function togglePanel(open) {
    opened = !!open;
    panel.classList.toggle("open", opened);
    if (widgetWrap) widgetWrap.classList.toggle("panel-open", opened);
    if (badge) {
      badge.classList.toggle("hidden", opened);
      badge.classList.toggle("blink", !opened);
    }
    if (img) img.src = "/utility/kangmas-sabdo/kangmas_sabdo_diam.png";
    if (opened && headAvatar) headAvatar.src = "/utility/kangmas-sabdo/kangmas_sabdo_tersenyum.png";
    if (opened && !msgs.children.length) {
      add("Sugeng rawuh. Saya Kangmas Sabdo, penjaga Rumah ini. Hendak ke mana? Saya hantarkan.", "bot");
    }
    if (opened) {
      setTimeout(function() { input.focus(); }, 150);
    }
  }

  // Opsi B — Tombol Lanjutkan: cuma untuk jawaban Gemini yang kepotong di tengah kalimat.
  function isTruncated(text) {
    var t = String(text || "").trim();
    if (!t) return false;
    if (t.length < 80) return false; // Pendek, anggap selesai
    var last = t.slice(-1);
    if (last === "." || last === "!" || last === "?" || last === ":" || last === '"') return false;
    // Berhenti di kata sambung / koma / kata belum selesai -> kepotong
    if (/\b(di|dan|yang|ke|dari|untuk|dengan|atau|agar|supaya|karena|bahwa)\s*$/i.test(t)) return true;
    if (/[,;\u2014\u2013]$/.test(t)) return true;
    // Kalimat terakhir tidak ada titiknya sama sekali -> kepotong
    var lastDot = t.lastIndexOf(".");
    var tail = lastDot === -1 ? t : t.slice(lastDot + 1);
    if (tail.trim().split(/\s+/).length >= 8) return true;
    return false;
  }

  function cleanContinue(extra, fullText) {
    var s = String(extra || "").trim();
    s = s.replace(/^(\.{2,}|\u2026)+\s*/, "");
    return s;
  }

  function requestContinue(container, fullText, btn) {
    if (!container || !btn) return;
    if (btn.disabled) return; // Anti-duplikasi Lanjutkan
    btn.disabled = true;
    btn.textContent = "Melanjutkan...";
    var full = String(fullText || "");
    var lastPart = full.slice(-1000);
    var lastWord = (full.trim().split(/\s+/).pop() || "").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({
        message: "Lanjutkan jawaban yang kepotong berikut secara alami dan menyambung smooth. Jangan mengulang bagian yang sudah tertulis, jangan pakai titik-titik di awal. Boleh lanjut kalimat baru kalau memang perlu. Kata terakhir yang tertulis: \"" + lastWord + "\". Konteks jawaban sebelumnya: " + lastPart,
        history: chatHistory
      })
    })
      .then(function(r) {
        if (!r.ok) throw new Error("worker " + r.status);
        return r.json();
      })
      .then(function(j) {
        var extra = (j && (j.reply || j.text)) || "";
        if (!extra) {
          btn.disabled = false;
          btn.textContent = "Lanjutkan";
          return;
        }
        // Hapus tombol lama, sambung di pesan yang sama
        if (btn.parentNode) btn.parentNode.removeChild(btn);
        var cleaned = cleanContinue(extra, full);
        // Kalau jawaban lama berhenti di tengah kata (misal "meringa") dan sambungan adalah lanjutannya ("ngkan..."), tempel tanpa spasi biar jadi "meringankan"
        var endsMidWord = /[A-Za-z]$/.test(full.trim());
        var startsLower = /^[a-z]/.test(cleaned);
        var combined = (endsMidWord && startsLower && cleaned.indexOf(" ") !== -1 && cleaned.split(/\s+/)[0].length <= 8) ? full + cleaned : full + " " + cleaned;
        // Render ulang gabungan, lalu cek lagi: kalau masih kepotong, tombol muncul lagi
        renderBotMessage(container, combined, true);
        pushHistory("assistant", cleaned);
        msgs.scrollTop = msgs.scrollHeight;
      })
      .catch(function() {
        btn.disabled = false;
        btn.textContent = "Lanjutkan";
        add("Maaf, sambungan belum bisa dimuat. Coba klik Lanjutkan lagi sebentar lagi ya.", "bot");
      });
  }

  function renderBotMessage(container, text, allowContinue) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.setAttribute("data-ks-full", String(text || ""));
    var parts = String(text || "").split(/(\/[a-zA-Z0-9._/-]+)/g);
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      if (/^\/[a-zA-Z0-9._/-]+$/.test(part)) {
        var match = part.match(/^(.*?)([.,;:!?)\]]+)$/);
        var cleanPath = match ? match[1] : part;
        var trailing = match ? match[2] : "";

        if (cleanPath && cleanPath.length > 1) {
          var link = document.createElement("a");
          link.href = cleanPath;
          // ETALASE: yang tampil label manusia, bukan kode jalur bengkel.
          // Bengkel (href) tetap jalur mentah, biar bisa diklik.
          var label = "Pergi";
          if (cleanPath.toLowerCase().endsWith(".apk")) label = "Klik Download";
          else if (cleanPath === "/profil/arsip-saran.html") label = "Pergi ke Arsip Saran SRP";
          else if (cleanPath.indexOf("/panduan/") === 0) label = "Pergi ke Panduan";
          else if (cleanPath.indexOf("ujian") !== -1) label = "Pergi ke Ujian";
          link.textContent = label;
          container.appendChild(link);
        } else {
          container.appendChild(document.createTextNode(part));
        }

        if (trailing) {
          container.appendChild(document.createTextNode(trailing));
        }
      } else {
        container.appendChild(document.createTextNode(part));
      }
    }
    // Opsi B: tombol Lanjutkan cuma untuk jawaban Worker yang kepotong, bukan jawaban lokal
    if (allowContinue && isTruncated(text)) {
      var btnLanjut = document.createElement("button");
      btnLanjut.type = "button";
      btnLanjut.className = "ks-lanjutkan";
      btnLanjut.textContent = "Lanjutkan";
      btnLanjut.addEventListener("click", function() {
        var full = container.getAttribute("data-ks-full") || text;
        requestContinue(container, full, btnLanjut);
      });
      container.appendChild(document.createElement("br"));
      container.appendChild(btnLanjut);
    }
  }

  btn.addEventListener("click", function() { togglePanel(!opened); });
  if (closeBtn) closeBtn.addEventListener("click", function() { togglePanel(false); });

  function add(text, who) {
    var d = document.createElement("div");
    d.className = "ks-m " + who;
    if (who === "bot") {
      renderBotMessage(d, text);
    } else {
      d.textContent = text;
    }
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }

  function sendChat(text) {
    if (isSending) return; // Anti-duplikasi: sedang mengirim, jangan kirim lagi
    isSending = true;
    var sendBtn = form.querySelector('button[type="submit"]');
    if (sendBtn) sendBtn.disabled = true;
    closeSaranBox();
    add(text, "me");
    input.value = "";

    var localAns = getLocalAnswer(text);
    if (localAns) {
      setTimeout(function() {
        add(localAns, "bot");
        isSending = false;
        if (sendBtn) sendBtn.disabled = false;
      }, 250);
      return;
    }

    var thinking = add("Kangmas Sabdo sedang mikir...", "bot");
    fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({
        message: text,
        history: chatHistory
      })
    })
      .then(function(r) {
        if (!r.ok) throw new Error("worker " + r.status);
        return r.json();
      })
      .then(function(j) {
        var botReply = (j && (j.reply || j.text)) || "Matur nuwun, coba lagi ya.";
        renderBotMessage(thinking, botReply, true);
        pushHistory("user", text);
        pushHistory("assistant", botReply);
        msgs.scrollTop = msgs.scrollHeight;
        isSending = false;
        if (sendBtn) sendBtn.disabled = false;
      })
      .catch(function() {
        renderBotMessage(thinking, "Kangmas Sabdo sedang istirahat sejenak karena trafik padat. Coba beberapa saat lagi ya.");
        msgs.scrollTop = msgs.scrollHeight;
        isSending = false;
        if (sendBtn) sendBtn.disabled = false;
      });
  }

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    if (v.length < 2) { add("Pesan-nya minimal 2 huruf ya.", "bot"); return; }
    sendChat(v);
  });

  document.querySelectorAll("#ks-chips button[data-q]").forEach(function(b) {
    b.addEventListener("click", function() {
      sendChat(b.getAttribute("data-q"));
    });
  });

  document.getElementById("ks-chip-saran").addEventListener("click", function() {
    saranBox.classList.toggle("open");
    if (saranBox.classList.contains("open")) {
      saranBox.setAttribute("data-mulai", String(Date.now()));
      saranBox.scrollTop = 0;
      document.getElementById("ks-topik").focus();
    }
  });

  document.getElementById("ks-kirim-saran").addEventListener("click", function() {
    var topik = document.getElementById("ks-topik").value.trim();
    var isi = document.getElementById("ks-isi").value.trim();
    if (!isi) {
      add("Isi saran-nya diisi dulu ya.", "bot");
      return;
    }
    if (isi.length < 10) {
      add("Saran-nya minimal 10 huruf ya, biar jelas maksudnya.", "bot");
      return;
    }
    var jmlTautan = ((isi + " " + topik).match(/https?:\/\/|www\./gi) || []).length;
    if (jmlTautan > 1) {
      add("Saran boleh berisi paling banyak 1 link ya, biar Arsip tetap bersih.", "bot");
      return;
    }
    var btnSaran = document.getElementById("ks-kirim-saran");
    btnSaran.disabled = true;
    btnSaran.textContent = "Mengirim Saran...";

    var badan = new URLSearchParams();
    badan.append("topik", topik);
    badan.append("isi", isi);
    badan.append("website", document.getElementById("ks-website").value);
    badan.append("mulai", saranBox.getAttribute("data-mulai") || "");
    fetch(APPS_SCRIPT_URL, { method: "POST", mode: "no-cors", redirect: "follow", body: badan })
      .then(function() {
        closeSaranBox();
        document.getElementById("ks-isi").value = "";
        document.getElementById("ks-topik").value = "";
        btnSaran.disabled = false;
        btnSaran.textContent = "Kirim Saran";
        add("Matur nuwun, saran Kangmas / Mbak sudah masuk. Saran tampil di Arsip sesudah ditinjau ya.", "bot");
      })
      .catch(function() {
        closeSaranBox();
        btnSaran.disabled = false;
        btnSaran.textContent = "Kirim Saran";
        add("Maaf, saran belum bisa terkirim. Silakan coba lagi sebentar lagi ya.", "bot");
      });
  });
})();
