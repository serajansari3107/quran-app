const CACHE_NAME = "quran-app-v76";

const ASSETS_TO_CACHE = [
  "./",
  "index.html",
  "style.css",
  "hadith.css",
  "polish.css",
  "salah-home.css",
  "story-mode.css",
  "app.js",
  "story-mode.js",
  "story-art.js",
  "story-detail.js",
  "data/story/001-al-fatiha.js",
  "data/story/002-al-baqarah.js",
  "data/story/003-aal-e-imran.js",
  "data/story/004-an-nisa.js",
  "data/story/005-al-maidah.js",
  "data/story/006-al-anam.js",
  "data/story/007-al-araf.js",
  "data/story/008-al-anfal.js",
  "data/story/009-at-tawbah.js",
  "data/story/010-yunus.js",
  "data/story/011-hud.js",
  "data/story/012-yusuf.js",
  "data/story/013-ar-rad.js",
  "data/story/014-ibrahim.js",
  "data/story/015-al-hijr.js",
  "data/story/016-an-nahl.js",
  "data/story/017-al-isra.js",
  "data/story/018-al-kahf.js",
  "data/story/019-maryam.js",
  "data/story/020-ta-ha.js",
  "data/story/021-al-anbiya.js",
  "data/story/022-al-hajj.js",
  "data/story/023-al-muminun.js",
  "manifest.json",
  "whats-new.txt",
  "adhan.min.js",
  "data/001-al-fatiha.js",
  "data/002-al-baqarah.js",
  "data/003-aal-e-imran.js",
  "data/004-an-nisa.js",
  "data/005-al-maidah.js",
  "data/006-al-anam.js",
  "data/007-al-araf.js",
  "data/008-al-anfal.js",
  "data/009-at-tawbah.js",
  "data/010-yunus.js",
  "data/011-hud.js",
  "data/012-yusuf.js",
  "data/013-ar-rad.js",
  "data/014-ibrahim.js",
  "data/015-al-hijr.js",
  "data/016-an-nahl.js",
  "data/017-al-isra.js",
  "data/018-al-kahf.js",
  "data/019-maryam.js",
  "data/020-ta-ha.js",
  "data/021-al-anbiya.js",
  "data/022-al-hajj.js",
  "data/023-al-muminun.js",
  "data/024-an-nur.js",
  "data/025-al-furqan.js",
  "data/026-ash-shuara.js",
  "data/027-an-naml.js",
  "data/028-al-qasas.js",
  "data/029-al-ankabut.js",
  "data/030-ar-rum.js",
  "data/031-luqman.js",
  "data/032-as-sajdah.js",
  "data/033-al-ahzab.js",
  "data/034-saba.js",
  "data/035-fatir.js",
  "data/036-ya-sin.js",
  "data/037-as-saffat.js",
  "data/038-sad.js",
  "data/039-az-zumar.js",
  "data/040-ghafir.js",
  "data/041-fussilat.js",
  "data/042-ash-shura.js",
  "data/043-az-zukhruf.js",
  "data/044-ad-dukhan.js",
  "data/045-al-jathiyah.js",
  "data/046-al-ahqaf.js",
  "data/047-muhammad.js",
  "data/048-al-fath.js",
  "data/049-al-hujurat.js",
  "data/050-qaf.js",
  "data/051-adh-dhariyat.js",
  "data/052-at-tur.js",
  "data/053-an-najm.js",
  "data/054-al-qamar.js",
  "data/055-ar-rahman.js",
  "data/056-al-waqiah.js",
  "data/057-al-hadid.js",
  "data/058-al-mujadila.js",
  "data/059-al-hashr.js",
  "data/060-al-mumtahanah.js",
  "data/061-as-saff.js",
  "data/062-al-jumuah.js",
  "data/063-al-munafiqun.js",
  "data/064-at-taghabun.js",
  "data/065-at-talaq.js",
  "data/066-at-tahrim.js",
  "data/067-al-mulk.js",
  "data/068-al-qalam.js",
  "data/069-al-haqqah.js",
  "data/070-al-maarij.js",
  "data/071-nuh.js",
  "data/072-al-jinn.js",
  "data/073-al-muzzammil.js",
  "data/074-al-muddaththir.js",
  "data/075-al-qiyamah.js",
  "data/076-al-insan.js",
  "data/077-al-mursalat.js",
  "data/078-an-naba.js",
  "data/079-an-naziat.js",
  "data/080-abasa.js",
  "data/081-at-takwir.js",
  "data/082-al-infitar.js",
  "data/083-al-mutaffifin.js",
  "data/084-al-inshiqaq.js",
  "data/085-al-buruj.js",
  "data/086-at-tariq.js",
  "data/087-al-ala.js",
  "data/088-al-ghashiyah.js",
  "data/089-al-fajr.js",
  "data/090-al-balad.js",
  "data/091-ash-shams.js",
  "data/092-al-layl.js",
  "data/093-ad-duha.js",
  "data/094-ash-sharh.js",
  "data/095-at-tin.js",
  "data/096-al-alaq.js",
  "data/097-al-qadr.js",
  "data/098-al-bayyinah.js",
  "data/099-az-zalzalah.js",
  "data/100-al-adiyat.js",
  "data/101-al-qariah.js",
  "data/102-at-takathur.js",
  "data/103-al-asr.js",
  "data/104-al-humazah.js",
  "data/105-al-fil.js",
  "data/106-quraysh.js",
  "data/107-al-maun.js",
  "data/108-al-kawthar.js",
  "data/109-al-kafirun.js",
  "data/110-an-nasr.js",
  "data/111-al-masad.js",
  "data/112-al-ikhlas.js",
  "data/113-al-falaq.js",
  "data/114-an-nas.js",
  "data/abudawud-book-list.js",
  "data/hadith-book-list.js",
  "data/ibnmajah-book-list.js",
  "data/indian-cities.js",
  "data/juz-list.js",
  "data/muslim-book-list.js",
  "data/nasai-book-list.js",
  "data/surah-list.js",
  "data/tirmidhi-book-list.js",
  "data/hadith/abudawud-001.js",
  "data/hadith/abudawud-002.js",
  "data/hadith/abudawud-003.js",
  "data/hadith/abudawud-004.js",
  "data/hadith/abudawud-005.js",
  "data/hadith/abudawud-006.js",
  "data/hadith/abudawud-007.js",
  "data/hadith/abudawud-008.js",
  "data/hadith/abudawud-009.js",
  "data/hadith/abudawud-010.js",
  "data/hadith/abudawud-011.js",
  "data/hadith/abudawud-012.js",
  "data/hadith/abudawud-013.js",
  "data/hadith/abudawud-014.js",
  "data/hadith/abudawud-015.js",
  "data/hadith/abudawud-016.js",
  "data/hadith/abudawud-017.js",
  "data/hadith/abudawud-018.js",
  "data/hadith/abudawud-019.js",
  "data/hadith/abudawud-020.js",
  "data/hadith/abudawud-021.js",
  "data/hadith/abudawud-022.js",
  "data/hadith/abudawud-023.js",
  "data/hadith/abudawud-024.js",
  "data/hadith/abudawud-025.js",
  "data/hadith/abudawud-026.js",
  "data/hadith/abudawud-027.js",
  "data/hadith/abudawud-028.js",
  "data/hadith/abudawud-029.js",
  "data/hadith/abudawud-030.js",
  "data/hadith/abudawud-031.js",
  "data/hadith/abudawud-032.js",
  "data/hadith/abudawud-033.js",
  "data/hadith/abudawud-034.js",
  "data/hadith/abudawud-035.js",
  "data/hadith/abudawud-036.js",
  "data/hadith/abudawud-037.js",
  "data/hadith/abudawud-038.js",
  "data/hadith/abudawud-039.js",
  "data/hadith/abudawud-040.js",
  "data/hadith/abudawud-041.js",
  "data/hadith/abudawud-042.js",
  "data/hadith/abudawud-043.js",
  "data/hadith/bukhari-001.js",
  "data/hadith/bukhari-002.js",
  "data/hadith/bukhari-003.js",
  "data/hadith/bukhari-004.js",
  "data/hadith/bukhari-005.js",
  "data/hadith/bukhari-006.js",
  "data/hadith/bukhari-007.js",
  "data/hadith/bukhari-008.js",
  "data/hadith/bukhari-009.js",
  "data/hadith/bukhari-010.js",
  "data/hadith/bukhari-011.js",
  "data/hadith/bukhari-012.js",
  "data/hadith/bukhari-013.js",
  "data/hadith/bukhari-014.js",
  "data/hadith/bukhari-015.js",
  "data/hadith/bukhari-016.js",
  "data/hadith/bukhari-017.js",
  "data/hadith/bukhari-018.js",
  "data/hadith/bukhari-019.js",
  "data/hadith/bukhari-020.js",
  "data/hadith/bukhari-021.js",
  "data/hadith/bukhari-022.js",
  "data/hadith/bukhari-023.js",
  "data/hadith/bukhari-024.js",
  "data/hadith/bukhari-025.js",
  "data/hadith/bukhari-026.js",
  "data/hadith/bukhari-027.js",
  "data/hadith/bukhari-028.js",
  "data/hadith/bukhari-029.js",
  "data/hadith/bukhari-030.js",
  "data/hadith/bukhari-031.js",
  "data/hadith/bukhari-032.js",
  "data/hadith/bukhari-033.js",
  "data/hadith/bukhari-034.js",
  "data/hadith/bukhari-035.js",
  "data/hadith/bukhari-036.js",
  "data/hadith/bukhari-037.js",
  "data/hadith/bukhari-038.js",
  "data/hadith/bukhari-039.js",
  "data/hadith/bukhari-040.js",
  "data/hadith/bukhari-041.js",
  "data/hadith/bukhari-042.js",
  "data/hadith/bukhari-043.js",
  "data/hadith/bukhari-044.js",
  "data/hadith/bukhari-045.js",
  "data/hadith/bukhari-046.js",
  "data/hadith/bukhari-047.js",
  "data/hadith/bukhari-048.js",
  "data/hadith/bukhari-049.js",
  "data/hadith/bukhari-050.js",
  "data/hadith/bukhari-051.js",
  "data/hadith/bukhari-052.js",
  "data/hadith/bukhari-053.js",
  "data/hadith/bukhari-054.js",
  "data/hadith/bukhari-055.js",
  "data/hadith/bukhari-056.js",
  "data/hadith/bukhari-057.js",
  "data/hadith/bukhari-058.js",
  "data/hadith/bukhari-059.js",
  "data/hadith/bukhari-060.js",
  "data/hadith/bukhari-061.js",
  "data/hadith/bukhari-062.js",
  "data/hadith/bukhari-063.js",
  "data/hadith/bukhari-064.js",
  "data/hadith/bukhari-065.js",
  "data/hadith/bukhari-066.js",
  "data/hadith/bukhari-067.js",
  "data/hadith/bukhari-068.js",
  "data/hadith/bukhari-069.js",
  "data/hadith/bukhari-070.js",
  "data/hadith/bukhari-071.js",
  "data/hadith/bukhari-072.js",
  "data/hadith/bukhari-073.js",
  "data/hadith/bukhari-074.js",
  "data/hadith/bukhari-075.js",
  "data/hadith/bukhari-076.js",
  "data/hadith/bukhari-077.js",
  "data/hadith/bukhari-078.js",
  "data/hadith/bukhari-079.js",
  "data/hadith/bukhari-080.js",
  "data/hadith/bukhari-081.js",
  "data/hadith/bukhari-082.js",
  "data/hadith/bukhari-083.js",
  "data/hadith/bukhari-084.js",
  "data/hadith/bukhari-085.js",
  "data/hadith/bukhari-086.js",
  "data/hadith/bukhari-087.js",
  "data/hadith/bukhari-088.js",
  "data/hadith/bukhari-089.js",
  "data/hadith/bukhari-090.js",
  "data/hadith/bukhari-091.js",
  "data/hadith/bukhari-092.js",
  "data/hadith/bukhari-093.js",
  "data/hadith/bukhari-094.js",
  "data/hadith/bukhari-095.js",
  "data/hadith/bukhari-096.js",
  "data/hadith/bukhari-097.js",
  "data/hadith/ibnmajah-000.js",
  "data/hadith/ibnmajah-001.js",
  "data/hadith/ibnmajah-002.js",
  "data/hadith/ibnmajah-003.js",
  "data/hadith/ibnmajah-004.js",
  "data/hadith/ibnmajah-005.js",
  "data/hadith/ibnmajah-006.js",
  "data/hadith/ibnmajah-007.js",
  "data/hadith/ibnmajah-008.js",
  "data/hadith/ibnmajah-009.js",
  "data/hadith/ibnmajah-010.js",
  "data/hadith/ibnmajah-011.js",
  "data/hadith/ibnmajah-012.js",
  "data/hadith/ibnmajah-013.js",
  "data/hadith/ibnmajah-014.js",
  "data/hadith/ibnmajah-015.js",
  "data/hadith/ibnmajah-016.js",
  "data/hadith/ibnmajah-017.js",
  "data/hadith/ibnmajah-018.js",
  "data/hadith/ibnmajah-019.js",
  "data/hadith/ibnmajah-020.js",
  "data/hadith/ibnmajah-021.js",
  "data/hadith/ibnmajah-022.js",
  "data/hadith/ibnmajah-023.js",
  "data/hadith/ibnmajah-024.js",
  "data/hadith/ibnmajah-025.js",
  "data/hadith/ibnmajah-026.js",
  "data/hadith/ibnmajah-027.js",
  "data/hadith/ibnmajah-028.js",
  "data/hadith/ibnmajah-029.js",
  "data/hadith/ibnmajah-030.js",
  "data/hadith/ibnmajah-031.js",
  "data/hadith/ibnmajah-032.js",
  "data/hadith/ibnmajah-033.js",
  "data/hadith/ibnmajah-034.js",
  "data/hadith/ibnmajah-035.js",
  "data/hadith/ibnmajah-036.js",
  "data/hadith/ibnmajah-037.js",
  "data/hadith/muslim-000.js",
  "data/hadith/muslim-001.js",
  "data/hadith/muslim-002.js",
  "data/hadith/muslim-003.js",
  "data/hadith/muslim-004.js",
  "data/hadith/muslim-005.js",
  "data/hadith/muslim-006.js",
  "data/hadith/muslim-007.js",
  "data/hadith/muslim-008.js",
  "data/hadith/muslim-009.js",
  "data/hadith/muslim-010.js",
  "data/hadith/muslim-011.js",
  "data/hadith/muslim-012.js",
  "data/hadith/muslim-013.js",
  "data/hadith/muslim-014.js",
  "data/hadith/muslim-015.js",
  "data/hadith/muslim-016.js",
  "data/hadith/muslim-017.js",
  "data/hadith/muslim-018.js",
  "data/hadith/muslim-019.js",
  "data/hadith/muslim-020.js",
  "data/hadith/muslim-021.js",
  "data/hadith/muslim-022.js",
  "data/hadith/muslim-023.js",
  "data/hadith/muslim-024.js",
  "data/hadith/muslim-025.js",
  "data/hadith/muslim-026.js",
  "data/hadith/muslim-027.js",
  "data/hadith/muslim-028.js",
  "data/hadith/muslim-029.js",
  "data/hadith/muslim-030.js",
  "data/hadith/muslim-031.js",
  "data/hadith/muslim-032.js",
  "data/hadith/muslim-033.js",
  "data/hadith/muslim-034.js",
  "data/hadith/muslim-035.js",
  "data/hadith/muslim-036.js",
  "data/hadith/muslim-037.js",
  "data/hadith/muslim-038.js",
  "data/hadith/muslim-039.js",
  "data/hadith/muslim-040.js",
  "data/hadith/muslim-041.js",
  "data/hadith/muslim-042.js",
  "data/hadith/muslim-043.js",
  "data/hadith/muslim-044.js",
  "data/hadith/muslim-045.js",
  "data/hadith/muslim-046.js",
  "data/hadith/muslim-047.js",
  "data/hadith/muslim-048.js",
  "data/hadith/muslim-049.js",
  "data/hadith/muslim-050.js",
  "data/hadith/muslim-051.js",
  "data/hadith/muslim-052.js",
  "data/hadith/muslim-053.js",
  "data/hadith/muslim-054.js",
  "data/hadith/muslim-055.js",
  "data/hadith/muslim-056.js",
  "data/hadith/nasai-001.js",
  "data/hadith/nasai-002.js",
  "data/hadith/nasai-003.js",
  "data/hadith/nasai-004.js",
  "data/hadith/nasai-005.js",
  "data/hadith/nasai-006.js",
  "data/hadith/nasai-007.js",
  "data/hadith/nasai-008.js",
  "data/hadith/nasai-009.js",
  "data/hadith/nasai-010.js",
  "data/hadith/nasai-011.js",
  "data/hadith/nasai-012.js",
  "data/hadith/nasai-013.js",
  "data/hadith/nasai-014.js",
  "data/hadith/nasai-015.js",
  "data/hadith/nasai-016.js",
  "data/hadith/nasai-017.js",
  "data/hadith/nasai-018.js",
  "data/hadith/nasai-019.js",
  "data/hadith/nasai-020.js",
  "data/hadith/nasai-021.js",
  "data/hadith/nasai-022.js",
  "data/hadith/nasai-023.js",
  "data/hadith/nasai-024.js",
  "data/hadith/nasai-025.js",
  "data/hadith/nasai-026.js",
  "data/hadith/nasai-027.js",
  "data/hadith/nasai-028.js",
  "data/hadith/nasai-029.js",
  "data/hadith/nasai-030.js",
  "data/hadith/nasai-031.js",
  "data/hadith/nasai-032.js",
  "data/hadith/nasai-033.js",
  "data/hadith/nasai-034.js",
  "data/hadith/nasai-035.js",
  "data/hadith/nasai-036.js",
  "data/hadith/nasai-037.js",
  "data/hadith/nasai-038.js",
  "data/hadith/nasai-039.js",
  "data/hadith/nasai-040.js",
  "data/hadith/nasai-041.js",
  "data/hadith/nasai-042.js",
  "data/hadith/nasai-043.js",
  "data/hadith/nasai-044.js",
  "data/hadith/nasai-045.js",
  "data/hadith/nasai-046.js",
  "data/hadith/nasai-047.js",
  "data/hadith/nasai-048.js",
  "data/hadith/nasai-049.js",
  "data/hadith/nasai-050.js",
  "data/hadith/nasai-051.js",
  "data/hadith/nasai-9999.js",
  "data/hadith/tirmidhi-001.js",
  "data/hadith/tirmidhi-002.js",
  "data/hadith/tirmidhi-003.js",
  "data/hadith/tirmidhi-004.js",
  "data/hadith/tirmidhi-005.js",
  "data/hadith/tirmidhi-006.js",
  "data/hadith/tirmidhi-007.js",
  "data/hadith/tirmidhi-008.js",
  "data/hadith/tirmidhi-009.js",
  "data/hadith/tirmidhi-010.js",
  "data/hadith/tirmidhi-011.js",
  "data/hadith/tirmidhi-012.js",
  "data/hadith/tirmidhi-013.js",
  "data/hadith/tirmidhi-014.js",
  "data/hadith/tirmidhi-015.js",
  "data/hadith/tirmidhi-016.js",
  "data/hadith/tirmidhi-017.js",
  "data/hadith/tirmidhi-018.js",
  "data/hadith/tirmidhi-019.js",
  "data/hadith/tirmidhi-020.js",
  "data/hadith/tirmidhi-021.js",
  "data/hadith/tirmidhi-022.js",
  "data/hadith/tirmidhi-023.js",
  "data/hadith/tirmidhi-024.js",
  "data/hadith/tirmidhi-025.js",
  "data/hadith/tirmidhi-026.js",
  "data/hadith/tirmidhi-027.js",
  "data/hadith/tirmidhi-028.js",
  "data/hadith/tirmidhi-029.js",
  "data/hadith/tirmidhi-030.js",
  "data/hadith/tirmidhi-031.js",
  "data/hadith/tirmidhi-032.js",
  "data/hadith/tirmidhi-033.js",
  "data/hadith/tirmidhi-034.js",
  "data/hadith/tirmidhi-035.js",
  "data/hadith/tirmidhi-036.js",
  "data/hadith/tirmidhi-037.js",
  "data/hadith/tirmidhi-038.js",
  "data/hadith/tirmidhi-039.js",
  "data/hadith/tirmidhi-040.js",
  "data/hadith/tirmidhi-041.js",
  "data/hadith/tirmidhi-042.js",
  "data/hadith/tirmidhi-043.js",
  "data/hadith/tirmidhi-044.js",
  "data/hadith/tirmidhi-045.js",
  "data/hadith/tirmidhi-046.js",
  "data/hadith/tirmidhi-047.js",
  "data/hadith/tirmidhi-048.js",
  "data/hadith/tirmidhi-049.js",
  "icons/icon-128.png",
  "icons/icon-144.png",
  "icons/icon-152.png",
  "icons/icon-192.png",
  "icons/icon-384.png",
  "icons/icon-512.png",
  "icons/icon-72.png",
  "icons/icon-96.png",
  "icons/icon-maskable-512.png",
  "fonts/ScheherazadeNew-Bold.ttf",
  "fonts/ScheherazadeNew-Regular.ttf",
  "fonts/IndopakNastaleeq.ttf"
];

// FAST UPDATE: file ki purani (cached) copy ka ETag / Last-Modified server ko bheja jata hai.
//  - File badli nahi  -> server sirf chhota "304 Not Modified" bhejta hai, purani copy hi naye cache mein rakh li jati hai.
//  - File badli hai   -> sirf wahi poori download hoti hai.
//  - Server ETag/Last-Modified na de ya purani copy na ho -> file poori download hoti hai (pehle jaisa).
// "?cb=" sirf server/CDN ki purani copy se bachne ke liye hai; file cache mein asli naam se hi save hoti hai.
// Ek file fail ho to 1 baar retry.
function cacheFresh(cache, url, stamp) {
  function attempt() {
    return caches.match(url).then(function (old) {
      const headers = new Headers();
      const etag = old && old.headers.get("ETag");
      const lastModified = old && old.headers.get("Last-Modified");
      if (etag) headers.set("If-None-Match", etag);
      else if (lastModified) headers.set("If-Modified-Since", lastModified);
      const conditional = !!(etag || lastModified);
      const fetchUrl = url + (url.indexOf("?") === -1 ? "?" : "&") + "cb=" + stamp;
      return fetch(new Request(fetchUrl, { cache: conditional ? "no-store" : "reload", headers: headers })).then(function (response) {
        if (response.status === 304 && old) return cache.put(url, old);
        if (!response.ok) throw new Error("Could not cache " + url);
        return cache.put(url, response);
      });
    });
  }
  return attempt().catch(attempt);
}

// Page ko batata hai kitni files ho chuki (Update popup mein % dikhane ke liye)
function tellProgress(done, total) {
  return self.clients.matchAll({ includeUncontrolled: true }).then(function (clients) {
    clients.forEach(function (client) { client.postMessage({ type: "UPDATE_PROGRESS", done: done, total: total }); });
  }).catch(function () {});
}

// Ek saath sirf 20 files check hoti hain (480+ files parallel bhejne se install fail ho sakta tha)
function cacheAllFresh(cache, urls) {
  const stamp = Date.now();
  const total = urls.length;
  let next = 0;
  let done = 0;
  function runner() {
    if (next >= urls.length) return Promise.resolve();
    return cacheFresh(cache, urls[next++], stamp).then(function () {
      done++;
      if (done % 5 === 0 || done === total) tellProgress(done, total);
      return runner();
    });
  }
  const runners = [];
  for (let i = 0; i < 20; i++) runners.push(runner());
  return Promise.all(runners);
}

self.addEventListener("install", function (event) {
  // NOTE: yahan skipWaiting() nahi hai -- naya version "waiting" mein rukta hai
  // jab tak user app ke popup mein "Update Now" na dabaye.
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cacheAllFresh(cache, ASSETS_TO_CACHE);
    })
  );
});

// Page "Update Now" dabane par ye messages bhejta hai
self.addEventListener("message", function (event) {
  const type = event.data && event.data.type;
  if (type === "SKIP_WAITING") {
    self.skipWaiting();
  }
  if (type === "REFRESH_CACHE") {
    event.waitUntil(
      refreshCache().then(function () {
        return tellPages("REFRESH_DONE");
      }).catch(function () {
        return tellPages("REFRESH_FAILED");
      })
    );
  }
});

function tellPages(type) {
  return self.clients.matchAll().then(function (clients) {
    clients.forEach(function (client) { client.postMessage({ type: type }); });
  });
}

// Latest files pehle alag (temp) cache mein download hoti hain. Sab sahi download ho jaye
// tabhi live cache mein copy hoti hain -- beech mein net toot jaye to purani app safe rehti hai.
function refreshCache() {
  const TEMP_CACHE = CACHE_NAME + "-refresh";
  function cleanup() { return caches.delete(TEMP_CACHE); }
  return caches.delete(TEMP_CACHE).then(function () {
    return caches.open(TEMP_CACHE);
  }).then(function (temp) {
    return cacheAllFresh(temp, ASSETS_TO_CACHE).then(function () {
      return Promise.all([caches.open(CACHE_NAME), temp.keys()]);
    }).then(function (res) {
      const live = res[0];
      return Promise.all(res[1].map(function (request) {
        return temp.match(request).then(function (response) { return live.put(request, response); });
      }));
    });
  }).then(cleanup, function (err) {
    return cleanup().then(function () { throw err; });
  });
}

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME; })
            .map(function (key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  // "whats-new.txt?latest=..." = app ye internet se latest release check karne ke liye mangta hai.
  // Ise seedha internet se lao aur cache mein kabhi mat rakho.
  // (Plain "whats-new.txt" normal cache se aati hai = jo release abhi installed hai.)
  const requestUrl = new URL(event.request.url);
  if (requestUrl.pathname.endsWith("/whats-new.txt") && requestUrl.search) {
    event.respondWith(fetch(event.request, { cache: "no-store" }));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;

      return fetch(event.request).then(function (response) {
        if (!response || response.status !== 200) return response;
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, responseClone);
        });
        return response;
      }).catch(function () {
        return cached;
      });
    })
  );
});
