import { useState, useEffect, useRef, useCallback } from "react";

/* ============================================================
   ELFASTSASA LIBRARY — Renaissance Dark Gold Edition
   ============================================================ */

const CATS = [
  {
    id:'learn', sym:'I', title:'BELAJAR GRATIS', sub:'Upgrade skill tanpa bayar',
    bg:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=88',
    accent:'rgba(212,175,55,0.22)',
    quote:'"The only true wisdom is knowing that you know nothing." — Socrates',
    items:[
      {n:'Khan Academy',u:'khanacademy.org',d:'Belajar matematika, sains, sejarah dari SD sampai kuliah. 100% gratis.',b:'free'},
      {n:'freeCodeCamp',u:'freecodecamp.org',d:'Belajar web dev dari nol sampai pro. Free dan bersertifikat.',b:'free'},
      {n:'MIT OpenCourseWare',u:'ocw.mit.edu',d:'Materi kuliah MIT gratis untuk siapapun di dunia.',b:'free'},
      {n:'The Odin Project',u:'theodinproject.com',d:'Roadmap web dev full stack paling terstruktur. Open source.',b:'free'},
      {n:'CS50 Harvard',u:'cs50.harvard.edu',d:'Kursus intro CS paling terkenal di dunia. Gratis dari Harvard.',b:'free'},
      {n:'TED Talks',u:'ted.com/talks',d:'Ribuan ceramah dari para ahli dunia. Tambah wawasan 15 menit.',b:'free'},
      {n:'Brilliant.org',u:'brilliant.org',d:'Belajar matematika dan sains lewat problem solving interaktif.',b:'free'},
      {n:'JavaScript.info',u:'javascript.info',d:'Tutorial JS paling lengkap dan jelas yang ada di internet.',b:'free'},
      {n:'Coursera',u:'coursera.org',d:'Kursus dari universitas top dunia. Banyak yang bisa audit gratis.',b:'free'},
      {n:'edX',u:'edx.org',d:'Platform MOOC dari Harvard dan MIT. Level akademik tinggi.',b:'free'},
      {n:'Paul Graham Essays',u:'paulgraham.com/articles.html',d:'Esai founder YCombinator. Wajib baca buat yang tertarik startup.',b:'gem'},
      {n:'LessWrong',u:'lesswrong.com',d:'Komunitas diskusi rasionalitas, AI, dan pemikiran kritis mendalam.',b:'gem'},
      {n:'Fast.ai',u:'fast.ai',d:'Belajar deep learning secara praktis. Top-down approach efektif.',b:'free'},
      {n:'3Blue1Brown',u:'3blue1brown.com',d:'Matematika dijelaskan secara visual yang menakjubkan.',b:'gem'},
      {n:'Fireship',u:'fireship.io',d:'Tutorial web dev dalam 100 detik. Padat, cepat, dan akurat.',b:'gem'},
      {n:'Full Stack Open',u:'fullstackopen.com',d:'Kursus React, Node, GraphQL dari Universitas Helsinki. Gratis.',b:'free'},
      {n:'Missing Semester',u:'missing.csail.mit.edu',d:'Hal yang tidak diajarkan di kuliah CS: shell, vim, git.',b:'gem'},
      {n:'Teach Yourself CS',u:'teachyourselfcs.com',d:'Kurikulum self-study CS setara degree dari engineer senior.',b:'gem'},
      {n:'Kaggle Learn',u:'kaggle.com/learn',d:'Kursus data science dan ML gratis dengan notebook di browser.',b:'free'},
      {n:'LeetCode',u:'leetcode.com',d:'Platform latihan coding interview. Standard industri tech company.',b:'free'},
      {n:'Hack The Box',u:'hackthebox.com',d:'Platform belajar cybersecurity dengan lab dan challenge nyata.',b:'free'},
      {n:'TryHackMe',u:'tryhackme.com',d:'Belajar hacking dan security lewat room interaktif.',b:'free'},
      {n:'DeepLearning.AI',u:'deeplearning.ai',d:'Kursus ML dan AI dari Andrew Ng. Foundation yang solid.',b:'free'},
      {n:'Andrej Karpathy',u:'karpathy.ai',d:'Tutorial neural network dari ex-Tesla AI director. Level dewa.',b:'gem'},
      {n:'CSS Tricks',u:'css-tricks.com',d:'Referensi CSS terlengkap. Wajib bookmarked untuk frontend dev.',b:'free'},
      {n:'Roadmap.sh',u:'roadmap.sh',d:'Roadmap visual untuk setiap jalur developer.',b:'free'},
      {n:'Eloquent JavaScript',u:'eloquentjavascript.net',d:'Buku JS gratis online yang dianggap salah satu terbaik.',b:'free'},
      {n:'SQL Murder Mystery',u:'mystery.knightlab.com',d:'Belajar SQL dengan memecahkan kasus pembunuhan.',b:'gem'},
      {n:'Project Gutenberg',u:'gutenberg.org',d:'60.000+ buku gratis yang sudah public domain.',b:'free'},
      {n:'Investopedia',u:'investopedia.com',d:'Belajar finansial, investasi, dan ekonomi dari nol sampai advance.',b:'free'},
    ]
  },
  {
    id:'devtools', sym:'II', title:'DEVELOPER TOOLS', sub:'Hidden gems buat developer',
    bg:'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&q=88',
    accent:'rgba(212,175,55,0.18)',
    quote:'"Any sufficiently advanced technology is indistinguishable from magic." — Arthur C. Clarke',
    items:[
      {n:'CyberChef',u:'gchq.github.io/CyberChef',d:'Swiss army knife encode/decode/encrypt. Buatan intelijen UK GCHQ.',b:'gem'},
      {n:'Regex101',u:'regex101.com',d:'Test dan debug regex dengan penjelasan real-time.',b:'tool'},
      {n:'DevDocs',u:'devdocs.io',d:'Semua dokumentasi programming dalam satu tempat. Bisa offline.',b:'tool'},
      {n:'Excalidraw',u:'excalidraw.com',d:'Whiteboard sketsa hand-drawn. Kolaborasi real-time.',b:'tool'},
      {n:'Transform.tools',u:'transform.tools',d:'Convert antara format: JSON ke TypeScript, SVG ke JSX.',b:'gem'},
      {n:'CodePen',u:'codepen.io',d:'Playground HTML/CSS/JS. Eksperimen dan showcase karya.',b:'tool'},
      {n:'Shadertoy',u:'shadertoy.com',d:'Bikin visual shader keren di browser. Komunitas grafis serius.',b:'gem'},
      {n:'Squoosh',u:'squoosh.app',d:'Kompresi gambar di browser dengan kontrol penuh.',b:'tool'},
      {n:'Bundlephobia',u:'bundlephobia.com',d:'Cek ukuran npm package sebelum install.',b:'gem'},
      {n:'Ray.so',u:'ray.so',d:'Screenshot kode yang cantik untuk dibagikan.',b:'tool'},
      {n:'Hoppscotch',u:'hoppscotch.io',d:'Alternatif Postman open source. Test API tanpa install.',b:'tool'},
      {n:'Wappalyzer',u:'wappalyzer.com',d:'Deteksi tech stack yang dipakai sebuah website.',b:'gem'},
      {n:'Coolors',u:'coolors.co',d:'Generator palet warna cepat. Tekan spasi untuk kombinasi baru.',b:'tool'},
      {n:'Photopea',u:'photopea.com',d:'Photoshop di browser, 100% gratis. Buka PSD langsung.',b:'gem'},
      {n:'Animista',u:'animista.net',d:'Library animasi CSS siap pakai. Preview dan copy kode.',b:'gem'},
      {n:'Haikei',u:'haikei.app',d:'Generate background SVG blob, wave, dan pattern keren.',b:'gem'},
      {n:'Replit',u:'replit.com',d:'IDE online yang bisa run hampir semua bahasa pemrograman.',b:'tool'},
      {n:'StackBlitz',u:'stackblitz.com',d:'VS Code di browser. Run Node.js full stack langsung online.',b:'tool'},
      {n:'Vercel',u:'vercel.com',d:'Deploy frontend secepat git push. Free tier sangat generous.',b:'tool'},
      {n:'Railway',u:'railway.app',d:'Deploy backend Node.js/Python/Go dengan mudah.',b:'tool'},
      {n:'Supabase',u:'supabase.com',d:'Alternatif Firebase open source. Database, auth, realtime.',b:'tool'},
      {n:'Ngrok',u:'ngrok.com',d:'Expose localhost ke internet instan. Wajib untuk webhook dev.',b:'tool'},
      {n:'JWT.io',u:'jwt.io',d:'Decode, verify, dan generate JSON Web Tokens di browser.',b:'tool'},
      {n:'IT Tools',u:'it-tools.tech',d:'60+ tools developer dalam satu halaman. Open source.',b:'gem'},
      {n:'Free For Dev',u:'free-for.dev',d:'List layanan gratis untuk developer. Ribuan entries.',b:'gem'},
      {n:'Caniuse',u:'caniuse.com',d:'Cek browser support untuk fitur CSS/JS/HTML apapun.',b:'tool'},
      {n:'CSS Grid Generator',u:'cssgrid-generator.netlify.app',d:'Generate CSS grid secara visual, langsung dapat kodenya.',b:'tool'},
      {n:'Carbon',u:'carbon.now.sh',d:'Buat gambar source code estetik untuk share.',b:'tool'},
      {n:'Webhook.site',u:'webhook.site',d:'Test webhook dengan URL unik. Lihat request real-time.',b:'tool'},
      {n:'Flexbox Froggy',u:'flexboxfroggy.com',d:'Belajar CSS Flexbox lewat game katak interaktif.',b:'free'},
    ]
  },
  {
    id:'ai', sym:'III', title:'AI & MASA DEPAN', sub:'Tools AI yang worth dicoba',
    bg:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1920&q=88',
    accent:'rgba(180,140,255,0.18)',
    quote:'"The question of whether a machine can think is as absurd as whether a submarine can swim." — Dijkstra',
    items:[
      {n:'Perplexity AI',u:'perplexity.ai',d:'Search engine AI dengan jawaban plus sumber. Lebih baik dari Google.',b:'tool'},
      {n:'Claude',u:'claude.ai',d:'AI assistant dari Anthropic. Terbaik untuk nulis, analisis, coding.',b:'tool'},
      {n:'Hugging Face',u:'huggingface.co',d:'Hub model AI open source terbesar. Run model di browser.',b:'gem'},
      {n:'Papers With Code',u:'paperswithcode.com',d:'Paper AI/ML terbaru lengkap dengan kodenya.',b:'gem'},
      {n:'OpenRouter',u:'openrouter.ai',d:'Akses ratusan model AI dari satu API. Banyak model gratis.',b:'gem'},
      {n:'Groq',u:'groq.com',d:'Inference AI paling cepat di planet ini. Free tier tersedia.',b:'gem'},
      {n:'Ollama',u:'ollama.com',d:'Run model AI lokal di terminal dengan satu perintah.',b:'gem'},
      {n:'LM Studio',u:'lmstudio.ai',d:'Run model AI lokal dengan GUI yang friendly.',b:'gem'},
      {n:'v0.dev',u:'v0.dev',d:'Generate UI component React dari deskripsi teks.',b:'gem'},
      {n:'Cursor',u:'cursor.com',d:'Code editor dengan AI built-in. Autocomplete dan chat.',b:'tool'},
      {n:'Windsurf',u:'codeium.com/windsurf',d:'IDE AI agentic yang eksekusi task multi-langkah otomatis.',b:'tool'},
      {n:'Bolt.new',u:'bolt.new',d:'Prompt ke app web yang langsung jalan. Full stack dari teks.',b:'gem'},
      {n:'ElevenLabs',u:'elevenlabs.io',d:'Text to speech paling realistis. Clone suara dalam detik.',b:'tool'},
      {n:'Suno',u:'suno.com',d:'Generate lagu lengkap dengan vokal dari teks prompt.',b:'tool'},
      {n:'Runway ML',u:'runwayml.com',d:'Generasi video AI. Edit video dengan perintah teks.',b:'tool'},
      {n:'Replicate',u:'replicate.com',d:'Run model AI open source via API.',b:'gem'},
      {n:'Gamma.app',u:'gamma.app',d:'Bikin presentasi dengan AI dalam hitungan menit.',b:'tool'},
      {n:'Napkin AI',u:'napkin.ai',d:'Ubah teks jadi diagram dan visualisasi dengan AI.',b:'tool'},
      {n:'NotebookLM',u:'notebooklm.google.com',d:'AI dari Google yang jadi research assistant dari dokumen lo.',b:'gem'},
      {n:'Phind',u:'phind.com',d:'AI search engine khusus developer. Jawaban teknis akurat.',b:'tool'},
      {n:'Langflow',u:'langflow.org',d:'Bangun pipeline LLM secara visual drag dan drop.',b:'gem'},
      {n:'Dify',u:'dify.ai',d:'Platform bangun AI app dengan workflow visual. Self-hostable.',b:'gem'},
      {n:'Toolify AI',u:'toolify.ai',d:'Direktori tools AI terbesar. Kategori lengkap, update harian.',b:'tool'},
      {n:"There's An AI For That",u:'theresanaiforthat.com',d:'Cari tool AI berdasarkan task yang mau dikerjakan.',b:'tool'},
      {n:'Ideogram',u:'ideogram.ai',d:'AI image generation terbaik untuk teks dalam gambar.',b:'tool'},
      {n:'Krea AI',u:'krea.ai',d:'AI image generation real-time sambil lo menggambar.',b:'gem'},
      {n:'Together AI',u:'together.ai',d:'Run model open source dengan API yang murah.',b:'gem'},
      {n:'Elicit',u:'elicit.com',d:'AI research assistant untuk analisis paper akademik.',b:'gem'},
      {n:'Consensus',u:'consensus.app',d:'Search engine paper ilmiah berbasis AI.',b:'gem'},
      {n:'Mistral AI',u:'mistral.ai',d:'Model AI dari Perancis. Beberapa model terbaik open source.',b:'gem'},
    ]
  },
  {
    id:'mindblowing', sym:'IV', title:'MIND-BLOWING', sub:'Bikin kepala mikir',
    bg:'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1920&q=88',
    accent:'rgba(212,130,40,0.18)',
    quote:'"Two things are infinite: the universe and human stupidity." — Einstein',
    items:[
      {n:'Neal.fun',u:'neal.fun',d:'Kumpulan web experiments interaktif yang bikin lupa waktu.',b:'gem'},
      {n:'The Scale of Universe',u:'htwins.net/scale2',d:'Zoom dari quantum foam sampai batas alam semesta.',b:'gem'},
      {n:'The Useless Web',u:'theuselessweb.com',d:'Satu tombol, website random yang ga berguna. Tapi lucu.',b:'gem'},
      {n:'Pointer Pointer',u:'pointerpointer.com',d:'Foto orang nunjuk persis ke posisi cursor lo.',b:'gem'},
      {n:'Windows 93',u:'windows93.net',d:'Simulasi OS alternatif di browser. Penuh Easter egg absurd.',b:'gem'},
      {n:'Asteroid Launcher',u:'neal.fun/asteroid-launcher',d:'Jatuhkan asteroid ke kota manapun di bumi.',b:'gem'},
      {n:'WebGL Fluid Sim',u:'paveldogreat.github.io/WebGL-Fluid-Simulation',d:'Cairan GPU-rendered. Klik dan geser, hasilnya hypnotic.',b:'gem'},
      {n:'This Person Does Not Exist',u:'thispersondoesnotexist.com',d:'Setiap refresh = wajah manusia baru 100% buatan AI.',b:'gem'},
      {n:'Silk',u:'weavesilk.com',d:'Buat seni generatif simetris hanya dengan gerakan mouse.',b:'gem'},
      {n:'The True Size Of',u:'thetruesize.com',d:'Bandingkan ukuran negara sebenarnya. Afrika jauh lebih besar.',b:'gem'},
      {n:'Zoom Quilt',u:'zoomquilt.org',d:'Ilustrasi yang di-zoom terus tanpa henti. Infinite.',b:'gem'},
      {n:'Patatap',u:'patatap.com',d:'Tekan keyboard, dapat bunyi dan animasi visual unik.',b:'gem'},
      {n:'Password Game',u:'neal.fun/password-game',d:'Buat password yang memenuhi aturan yang makin gila.',b:'gem'},
      {n:'The Deep Sea',u:'neal.fun/deep-sea',d:'Scroll ke bawah, lihat makhluk di kedalaman laut.',b:'gem'},
      {n:'Life Stats',u:'neal.fun/life-stats',d:'Masukkan tanggal lahir, lihat statistik hidupmu.',b:'gem'},
      {n:'Spend Elon Money',u:'neal.fun/spend',d:"Coba habiskan kekayaan Elon Musk. Susah banget.",b:'gem'},
      {n:'Hacker Typer',u:'hackertyper.net',d:'Ketik apapun, keluar kode hacker. Buat prank.',b:'free'},
      {n:'100,000 Stars',u:'stars.chromeexperiments.com',d:'Visualisasi 100.000 bintang terdekat dalam 3D.',b:'gem'},
      {n:'Wayback Machine',u:'web.archive.org',d:'Mesin waktu internet. Lihat website lama dari tahun 90an.',b:'free'},
      {n:'Every Second',u:'everysecond.io',d:'Visualisasi apa yang terjadi di dunia setiap satu detik.',b:'gem'},
      {n:'Blob Opera',u:'artsandculture.google.com/experiment/blob-opera',d:'Paduan suara opera dari blob yang bisa dikontrol.',b:'gem'},
      {n:'Piano Genie',u:'piano-genie.glitch.me',d:'Main piano dengan 8 tombol. AI isi notasi yang pas.',b:'gem'},
      {n:'Semi Conductor',u:'semiconductor.withgoogle.com',d:'Jadi konduktor orkestra dengan gerakan tangan via webcam.',b:'gem'},
      {n:'Staggering Beauty',u:'staggeringbeauty.com',d:'Gerak mouse perlahan vs cepat hasilnya beda banget.',b:'gem'},
      {n:'Oimo.io',u:'oimo.io/works/14',d:'Simulasi fisika 3D interaktif di browser.',b:'gem'},
      {n:'Radiooooo',u:'radiooooo.com',d:'Pilih negara dan dekade, denger musik lokal dari masa itu.',b:'gem'},
      {n:'What If XKCD',u:'what-if.xkcd.com',d:'Jawaban saintifik untuk pertanyaan absurd dari XKCD.',b:'gem'},
      {n:'Absurd Trolley',u:'absurdtrolley.com',d:'Dilema trolley yang makin absurd. Test moral lo.',b:'gem'},
      {n:'Cat Bounce',u:'cat-bounce.com',d:'Kucing mental-mental di layar. Stress reliever instan.',b:'free'},
      {n:'Virtual Piano',u:'virtualpiano.net',d:'Piano lengkap di browser. Dimainkan pakai keyboard.',b:'free'},
    ]
  },
  {
    id:'explore', sym:'V', title:'JELAJAH DUNIA', sub:'Virtual travel dari kamar',
    bg:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=88',
    accent:'rgba(70,160,212,0.18)',
    quote:'"The world is a book, and those who do not travel read only one page." — Augustine',
    items:[
      {n:'WindowSwap',u:'window-swap.com',d:'Lihat view dari jendela orang di negara lain. Calming.',b:'gem'},
      {n:'Earth Nullschool',u:'earth.nullschool.net',d:'Visualisasi angin, arus laut, suhu bumi real-time.',b:'gem'},
      {n:'FlightRadar24',u:'flightradar24.com',d:'Pantau semua pesawat yang sedang terbang live.',b:'free'},
      {n:'Ancient Earth Globe',u:'dinosaurpictures.org/ancient-earth',d:'Posisi daratan bumi dari 600 juta tahun lalu.',b:'gem'},
      {n:'Radio Garden',u:'radio.garden',d:'Globe interaktif berisi ribuan stasiun radio dunia.',b:'gem'},
      {n:'MarineTraffic',u:'marinetraffic.com',d:'Semua jalur pelayaran kapal laut live.',b:'free'},
      {n:'Lightningmaps',u:'lightningmaps.org',d:'Pantau petir di seluruh dunia real-time.',b:'free'},
      {n:'Submarine Cable Map',u:'submarinecablemap.com',d:'Peta kabel fiber optik bawah laut. Infrastruktur internet.',b:'gem'},
      {n:'NASA Worldview',u:'worldview.earthdata.nasa.gov',d:'Citra satelit NASA real-time. Kebakaran, badai, asap.',b:'free'},
      {n:'Zoom Earth',u:'zoom.earth',d:'Foto satelit bumi hampir real-time.',b:'free'},
      {n:'Population IO',u:'population.io',d:'Visualisasi populasi real-time. Posisi lo di 8 miliar.',b:'gem'},
      {n:'Atlas Obscura',u:'atlasobscura.com',d:'Tempat-tempat paling aneh dan tersembunyi di dunia.',b:'gem'},
      {n:'Windy.com',u:'windy.com',d:'Peta cuaca global yang paling visual dan detail.',b:'free'},
      {n:'Mapcrunch',u:'mapcrunch.com',d:'Teleport ke Street View di lokasi random seluruh dunia.',b:'free'},
      {n:'Google Earth Web',u:'earth.google.com/web',d:'Jelajah bumi dari browser. Guided tours ikonik.',b:'free'},
      {n:'Shademap',u:'shademap.app',d:'Lihat bayangan matahari di bumi berdasarkan waktu.',b:'gem'},
      {n:'Stellarium Web',u:'stellarium-web.org',d:'Planetarium di browser. Langit malam real-time.',b:'free'},
      {n:'Solar System Scope',u:'solarsystemscope.com',d:'Model tata surya 3D interaktif dengan data akurat.',b:'free'},
      {n:'NASA Eyes',u:'eyes.nasa.gov',d:'Jelajah tata surya dan misi NASA dalam 3D real-time.',b:'free'},
      {n:'Seismograph Live',u:'ds.iris.edu/seismon',d:'Pantau aktivitas gempa bumi seluruh dunia real-time.',b:'free'},
      {n:'Volcano Discovery',u:'volcanodiscovery.com',d:'Monitor gunung berapi aktif di seluruh dunia.',b:'free'},
      {n:'Pollution Map',u:'iqair.com/world-air-quality',d:'Kualitas udara real-time dari seluruh kota dunia.',b:'free'},
      {n:'Gapminder Dollar Street',u:'gapminder.org/dollar-street',d:'Kehidupan nyata keluarga dari berbagai level pendapatan.',b:'gem'},
      {n:'Google Arts Tours',u:'artsandculture.google.com/project/street-view',d:'Virtual tour museum dan situs bersejarah.',b:'free'},
      {n:'Airpano',u:'airpano.com',d:'Virtual tour 360 derajat dari tempat menakjubkan dunia.',b:'free'},
      {n:'Earthcam',u:'earthcam.com',d:'Webcam live dari landmark terkenal seluruh dunia.',b:'free'},
      {n:'Openstreetmap',u:'openstreetmap.org',d:'Alternatif Google Maps open source dari komunitas global.',b:'free'},
      {n:'Fire Map NASA',u:'firms.modaps.eosdis.nasa.gov/map',d:'Peta kebakaran aktif dari data satelit NASA.',b:'free'},
      {n:'Peakfinder',u:'peakfinder.org',d:'Identifikasi nama gunung dari arah pandang manapun.',b:'gem'},
      {n:'The True Size',u:'thetruesize.com',d:'Drag negara di peta, bandingkan ukuran sebenarnya.',b:'gem'},
    ]
  },
  {
    id:'games', sym:'VI', title:'BROWSER GAMES', sub:'Main langsung, no install',
    bg:'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=88',
    accent:'rgba(212,100,55,0.18)',
    quote:'"Play is the highest form of research." — Einstein',
    items:[
      {n:'Slither.io',u:'slither.io',d:'Ular multiplayer klasik yang addictive.',b:'free'},
      {n:'GeoGuessr',u:'geoguessr.com',d:'Dijatuhkan di Street View random. Tebak di mana.',b:'free'},
      {n:'Skribbl.io',u:'skribbl.io',d:'Tebak gambar multiplayer. Bisa bikin room private.',b:'free'},
      {n:'Gartic Phone',u:'garticphone.com',d:'Telephone rusak versi gambar. Selalu absurd dan lucu.',b:'free'},
      {n:'Infinite Craft',u:'neal.fun/infinite-craft',d:'Combine elemen tanpa batas. Bikin apa aja termasuk absurd.',b:'free'},
      {n:'Monkeytype',u:'monkeytype.com',d:'Test kecepatan ngetik dengan tampilan clean.',b:'free'},
      {n:'Chess.com',u:'chess.com/play/online',d:'Catur online melawan player real atau AI.',b:'free'},
      {n:'Lichess',u:'lichess.org',d:'Alternatif chess open source, 100% free tanpa ads.',b:'free'},
      {n:'Wordle',u:'nytimes.com/games/wordle',d:'Tebak kata 5 huruf dalam 6 percobaan.',b:'free'},
      {n:'Connections',u:'nytimes.com/games/connections',d:'Kelompokkan 16 kata ke 4 kategori tersembunyi.',b:'free'},
      {n:'Quick Draw',u:'quickdraw.withgoogle.com',d:'Gambar dalam 20 detik, AI Google tebak hasilnya.',b:'free'},
      {n:'Krunker.io',u:'krunker.io',d:'FPS multiplayer di browser tanpa install.',b:'free'},
      {n:'Sandspiel',u:'sandspiel.club',d:'Simulasi pasir pixel interaktif.',b:'free'},
      {n:'Sporcle',u:'sporcle.com',d:'Ribuan kuis trivia dari geografi sampai pop culture.',b:'free'},
      {n:'The Wiki Game',u:'thewikigame.com',d:'Navigasi dari satu Wikipedia ke artikel lain secepat mungkin.',b:'free'},
      {n:'Little Alchemy 2',u:'littlealchemy2.com',d:'Kombinasikan elemen untuk ciptain hal baru.',b:'free'},
      {n:'2048',u:'play2048.co',d:'Geser tile, gabungin angka sampai 2048.',b:'free'},
      {n:'Tetris',u:'tetris.com/play-tetris',d:'Klasik sepanjang masa. Versi official di browser.',b:'free'},
      {n:'Globle',u:'globle-game.com',d:'Tebak negara berdasarkan jarak. Makin panas makin dekat.',b:'free'},
      {n:'Worldle',u:'worldle.teuteuf.fr',d:'Tebak negara dari siluetnya. Wordle versi geografi.',b:'free'},
      {n:'Cookie Clicker',u:'orteil.dashnet.org/cookieclicker',d:'Klik kue, bangun empire kue. Idle game yang nagih.',b:'free'},
      {n:'Typeracer',u:'play.typeracer.com',d:'Balapan ngetik lawan orang dari seluruh dunia.',b:'free'},
      {n:'itch.io',u:'itch.io',d:'Platform indie game terbesar. Ribuan game gratis.',b:'free'},
      {n:'IsThereAnyDeal',u:'isthereanydeal.com',d:'Tracker harga game di semua platform. Notifikasi sale.',b:'gem'},
      {n:'SteamDB',u:'steamdb.info',d:'Database Steam extended. History harga, chart, stats.',b:'gem'},
      {n:'PCGamingWiki',u:'pcgamingwiki.com',d:'Wiki fix masalah teknis PC gaming.',b:'gem'},
      {n:'Coolmath Games',u:'coolmathgames.com',d:'Ratusan game puzzle dan logika.',b:'free'},
      {n:'Poki',u:'poki.com',d:'Platform game browser terbesar. Ribuan game semua genre.',b:'free'},
      {n:'Linerider',u:'linerider.com',d:'Gambar track, lihatin karakter meluncur. Satisfying.',b:'free'},
      {n:'Semantle',u:'semantle.com',d:'Tebak kata berdasarkan kemiripan makna semantik AI.',b:'free'},
    ]
  },
  {
    id:'creative', sym:'VII', title:'KREASI & SENI', sub:'Ekspresikan diri',
    bg:'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1920&q=88',
    accent:'rgba(212,80,55,0.15)',
    quote:'"Creativity is intelligence having fun." — Einstein',
    items:[
      {n:'Figma',u:'figma.com',d:'Design tool profesional berbasis browser. Standard industri.',b:'tool'},
      {n:'Photopea',u:'photopea.com',d:'Photoshop lengkap di browser, 100% gratis.',b:'gem'},
      {n:'Canva',u:'canva.com',d:'Design grafis online paling accessible.',b:'free'},
      {n:'Spline',u:'spline.design',d:'Design dan animasi 3D di browser. Embeddable di website.',b:'tool'},
      {n:'Kapwing',u:'kapwing.com',d:'Edit video di browser. Subtitle otomatis, meme maker.',b:'tool'},
      {n:'Haikei',u:'haikei.app',d:'Generate SVG background blob, wave, dan pattern.',b:'gem'},
      {n:'Animista',u:'animista.net',d:'Library animasi CSS siap pakai.',b:'gem'},
      {n:'Udio',u:'udio.com',d:'Generate musik original dari teks prompt dengan AI.',b:'tool'},
      {n:'Krea AI',u:'krea.ai',d:'AI image generation real-time sambil lo menggambar.',b:'gem'},
      {n:'Adobe Firefly',u:'firefly.adobe.com',d:'AI generative dari Adobe. Generate gambar dengan teks.',b:'tool'},
      {n:'Remove.bg',u:'remove.bg',d:'Hapus background foto otomatis dengan AI.',b:'tool'},
      {n:'Cleanup.pictures',u:'cleanup.pictures',d:'Hapus objek dari foto secara otomatis.',b:'tool'},
      {n:'Piskel',u:'piskelapp.com',d:'Bikin pixel art dan sprite animasi di browser.',b:'tool'},
      {n:'PhotoMosh',u:'photomosh.com',d:'Upload foto, jadiin glitch art aesthetic.',b:'tool'},
      {n:'Rive',u:'rive.app',d:'Buat animasi interaktif untuk game dan app.',b:'gem'},
      {n:'Lottiefiles',u:'lottiefiles.com',d:'Library animasi JSON Lottie gratis untuk web.',b:'gem'},
      {n:'Penpot',u:'penpot.app',d:'Alternatif Figma open source yang bisa self-host.',b:'gem'},
      {n:'Framer',u:'framer.com',d:'Design dan publish website dari tool design.',b:'tool'},
      {n:'Dora AI',u:'dora.run',d:'Bikin website 3D animasi dari teks. No code.',b:'gem'},
      {n:'Shots.so',u:'shots.so',d:'Mockup device cantik untuk screenshot app.',b:'tool'},
      {n:'Awwwards',u:'awwwards.com',d:'Penghargaan website terbaik dunia. Sumber inspirasi.',b:'gem'},
      {n:'Dribbble',u:'dribbble.com',d:'Platform showcase desain dari designer terbaik dunia.',b:'gem'},
      {n:'Behance',u:'behance.net',d:'Portfolio platform dari Adobe. Proyek kreatif profesional.',b:'gem'},
      {n:'Codrops',u:'tympanus.net/codrops',d:'Inspirasi dan tutorial web design cutting-edge.',b:'gem'},
      {n:'Godly Website',u:'godly.website',d:'Kurasi website dengan animasi dan desain luar biasa.',b:'gem'},
      {n:'Mobbin',u:'mobbin.com',d:'Library screenshot UI mobile dari app terkemuka.',b:'gem'},
      {n:'BFXR',u:'bfxr.net',d:'Bikin sound effect 8-bit untuk game di browser.',b:'gem'},
      {n:'Vectr',u:'vectr.com',d:'Editor vector gratis berbasis browser.',b:'free'},
      {n:'Muzli',u:'muz.li',d:'Aggregator inspirasi desain. Homepage browser yang berguna.',b:'gem'},
      {n:'Land Book',u:'land-book.com',d:'Koleksi landing page terbaik untuk inspirasi.',b:'gem'},
    ]
  },
  {
    id:'crypto', sym:'VIII', title:'CRYPTO & WEB3', sub:'Blockchain dan DeFi',
    bg:'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1920&q=88',
    accent:'rgba(251,191,36,0.2)',
    quote:'"Bitcoin is the beginning of something great." — Nassim Taleb',
    items:[
      {n:'CoinGecko',u:'coingecko.com',d:'Data harga crypto paling komprehensif. Gratis dan reliable.',b:'free'},
      {n:'DeFiLlama',u:'defillama.com',d:'TVL dan data DeFi paling akurat. Semua chain.',b:'gem'},
      {n:'Dune Analytics',u:'dune.com',d:'Query dan visualisasi data blockchain dengan SQL.',b:'gem'},
      {n:'Dexscreener',u:'dexscreener.com',d:'Real-time chart untuk semua token di semua DEX.',b:'gem'},
      {n:'Etherscan',u:'etherscan.io',d:'Block explorer Ethereum. Transaksi, kontrak, wallet.',b:'tool'},
      {n:'Nansen',u:'nansen.ai',d:'On-chain analytics dengan label wallet. Ikuti smart money.',b:'tool'},
      {n:'Arkham Intel',u:'intel.arkm.com',d:'Platform deanonymisasi blockchain. Lacak wallet terkenal.',b:'gem'},
      {n:'Bubble Maps',u:'bubblemaps.io',d:'Visualisasi distribusi holder token dalam bentuk bubble.',b:'gem'},
      {n:'Token Sniffer',u:'tokensniffer.com',d:'Scan smart contract untuk deteksi rug pull.',b:'gem'},
      {n:'Revoke Cash',u:'revoke.cash',d:'Cabut approval token yang tidak dibutuhkan.',b:'tool'},
      {n:'Debank',u:'debank.com',d:'Portfolio tracker DeFi semua chain dalam satu dashboard.',b:'tool'},
      {n:'Rabby Wallet',u:'rabby.io',d:'Wallet EVM yang lebih aman dari MetaMask.',b:'gem'},
      {n:'L2Beat',u:'l2beat.com',d:'Analytics dan riset untuk Layer 2 Ethereum.',b:'gem'},
      {n:'TokenTerminal',u:'tokenterminal.com',d:'Metrik finansial protokol DeFi. Revenue, PE ratio, TVL.',b:'gem'},
      {n:'Glassnode',u:'glassnode.com',d:'On-chain metrics Bitcoin dan Ethereum.',b:'gem'},
      {n:'LookIntoChain',u:'lookintochain.com',d:'On-chain analytics alternatif Nansen. Gratis.',b:'gem'},
      {n:'Chainlist',u:'chainlist.org',d:'Tambah RPC network EVM ke MetaMask satu klik.',b:'tool'},
      {n:'1inch',u:'1inch.io',d:'DEX aggregator. Harga terbaik di semua DEX sekaligus.',b:'tool'},
      {n:'Alternative.me',u:'alternative.me/crypto/fear-and-greed-index',d:'Crypto Fear & Greed Index harian.',b:'gem'},
      {n:'GeckoTerminal',u:'geckoterminal.com',d:'DEX analytics dari CoinGecko. Multi-chain, real-time.',b:'tool'},
      {n:'OpenSea',u:'opensea.io',d:'Marketplace NFT terbesar. Beli, jual, explore.',b:'tool'},
      {n:'Magic Eden',u:'magiceden.io',d:'NFT marketplace terbesar di Solana.',b:'tool'},
      {n:'NFTgo',u:'nftgo.io',d:'Analytics NFT paling lengkap. Whale tracking, rarity.',b:'gem'},
      {n:'De.fi Scanner',u:'de.fi/scanner',d:'Audit smart contract otomatis. Cek risiko.',b:'tool'},
      {n:'Messari',u:'messari.io',d:'Riset dan data crypto profesional.',b:'tool'},
      {n:'Solscan',u:'solscan.io',d:'Block explorer Solana yang clean dan informatif.',b:'tool'},
      {n:'Crypto Fees',u:'cryptofees.info',d:'Perbandingan fee yang dibayar ke protokol blockchain.',b:'gem'},
      {n:'Uniswap',u:'app.uniswap.org',d:'DEX terbesar di Ethereum. Swap token dari wallet.',b:'tool'},
      {n:'Zapper',u:'zapper.xyz',d:'Manage portfolio DeFi dan NFT lintas chain.',b:'tool'},
      {n:'Zerion',u:'zerion.io',d:'Smart wallet dengan tracking portfolio multi-chain.',b:'tool'},
    ]
  },
  {
    id:'security', sym:'IX', title:'PRIVACY & SECURITY', sub:'Jaga diri di internet',
    bg:'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1920&q=88',
    accent:'rgba(212,55,55,0.15)',
    quote:'"Privacy is not something I\'m merely entitled to, it\'s a prerequisite." — Marlon Brando',
    items:[
      {n:'Have I Been Pwned',u:'haveibeenpwned.com',d:'Cek email lo pernah kena breach atau belum.',b:'tool'},
      {n:'Bitwarden',u:'bitwarden.com',d:'Password manager open source yang aman dan free.',b:'tool'},
      {n:'Proton Mail',u:'proton.me/mail',d:'Email terenkripsi end-to-end dari Swiss.',b:'gem'},
      {n:'Mullvad VPN',u:'mullvad.net',d:'VPN paling privacy-focused. Tidak perlu akun.',b:'gem'},
      {n:'VirusTotal',u:'virustotal.com',d:'Scan file atau URL dengan 70+ antivirus sekaligus.',b:'tool'},
      {n:'Shodan',u:'shodan.io',d:'Search engine untuk device terkoneksi internet.',b:'gem'},
      {n:'URLScan.io',u:'urlscan.io',d:'Analisis website mencurigakan tanpa membukanya.',b:'tool'},
      {n:'OSINT Framework',u:'osintframework.com',d:'Peta mind-map tools OSINT per kategori.',b:'gem'},
      {n:'2FA Directory',u:'2fa.directory',d:'Cek layanan yang mendukung two-factor auth.',b:'gem'},
      {n:'Browserleaks',u:'browserleaks.com',d:'Cek seberapa banyak info yang browser lo bocorkan.',b:'tool'},
      {n:'Privacy Badger',u:'privacybadger.org',d:'Browser extension EFF yang blokir tracker otomatis.',b:'tool'},
      {n:'SimpleLogin',u:'simplelogin.io',d:'Buat alias email untuk setiap layanan.',b:'tool'},
      {n:'DNS Leak Test',u:'dnsleaktest.com',d:'Cek apakah VPN menyembunyikan DNS query.',b:'tool'},
      {n:'Exploit DB',u:'exploit-db.com',d:'Database eksploit publik dari Offensive Security.',b:'gem'},
      {n:'HackTricks',u:'book.hacktricks.xyz',d:'Panduan teknik hacking dan pentest sangat lengkap.',b:'gem'},
      {n:'Censys',u:'censys.io',d:'Search engine internet asset. Cari exposed services.',b:'gem'},
      {n:'SpiderFoot',u:'spiderfoot.net',d:'OSINT automation dari ratusan sumber sekaligus.',b:'gem'},
      {n:'DNSDumpster',u:'dnsdumpster.com',d:'DNS rekon dan subdomain enumeration gratis.',b:'tool'},
      {n:'Dehashed',u:'dehashed.com',d:'Database breach terbesar. Cari data yang bocor.',b:'tool'},
      {n:'SSL Labs',u:'ssllabs.com/ssltest',d:'Test konfigurasi SSL/TLS website. Grade A sampai F.',b:'tool'},
      {n:'Security Headers',u:'securityheaders.com',d:'Analisis HTTP security headers website.',b:'tool'},
      {n:'CVE Details',u:'cvedetails.com',d:'Database vulnerability CVE dengan statistik detail.',b:'tool'},
      {n:'GTFOBins',u:'gtfobins.github.io',d:'Binary Unix yang bisa dieksploitasi. Privilege escalation.',b:'gem'},
      {n:'PayloadsAllTheThings',u:'github.com/swisskyrepo/PayloadsAllTheThings',d:'Payload untuk berbagai jenis web vulnerability.',b:'gem'},
      {n:'SecLists',u:'github.com/danielmiessler/SecLists',d:'Wordlists untuk security testing.',b:'gem'},
      {n:'Metasploit',u:'metasploit.com',d:'Framework penetration testing paling dikenal.',b:'gem'},
      {n:'Temp Mail',u:'temp-mail.org',d:'Email sementara instan tanpa daftar.',b:'tool'},
      {n:'Keybase',u:'keybase.io',d:'Platform enkripsi end-to-end untuk chat dan file.',b:'tool'},
      {n:'IntelligenceX',u:'intelx.io',d:'Search engine yang index dark web dan breach data.',b:'gem'},
      {n:'AnonAddy',u:'addy.io',d:'Layanan alias email open source.',b:'tool'},
    ]
  },
  {
    id:'data', sym:'X', title:'DATA & RISET', sub:'Fakta bukan opini',
    bg:'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1920&q=88',
    accent:'rgba(55,175,212,0.18)',
    quote:'"In God we trust; all others must bring data." — W. Edwards Deming',
    items:[
      {n:'Our World in Data',u:'ourworldindata.org',d:'Data global tentang kesehatan, kemiskinan, iklim.',b:'free'},
      {n:'The Pudding',u:'pudding.cool',d:'Jurnalisme data visual yang bikin statistik jadi cerita.',b:'gem'},
      {n:'Worldometer',u:'worldometers.info',d:'Counter real-time populasi, kematian, kelahiran.',b:'free'},
      {n:'Wolfram Alpha',u:'wolframalpha.com',d:'Computational knowledge engine. Jawab pertanyaan faktual.',b:'tool'},
      {n:'Gapminder',u:'gapminder.org/tools',d:'Visualisasi data global interaktif.',b:'gem'},
      {n:'Google Trends',u:'trends.google.com',d:'Apa yang sedang banyak dicari di Google.',b:'free'},
      {n:'Semantic Scholar',u:'semanticscholar.org',d:'Search engine paper ilmiah berbasis AI.',b:'gem'},
      {n:'FRED',u:'fred.stlouisfed.org',d:'Database ekonomi dari Federal Reserve. 800k+ series.',b:'gem'},
      {n:'Desmos',u:'desmos.com/calculator',d:'Graphing calculator online yang powerful.',b:'tool'},
      {n:'Flourish',u:'flourish.studio',d:'Bikin visualisasi data dan animasi grafik tanpa coding.',b:'tool'},
      {n:'Datawrapper',u:'datawrapper.de',d:'Chart, map, dan tabel embeddable untuk media.',b:'tool'},
      {n:'Kaggle',u:'kaggle.com',d:'Platform data science: dataset, kompetisi, notebook.',b:'tool'},
      {n:'Google Scholar',u:'scholar.google.com',d:'Cari paper akademik dari seluruh dunia.',b:'tool'},
      {n:'Arxiv',u:'arxiv.org',d:'Preprint paper fisika, matematika, CS, AI. Gratis.',b:'free'},
      {n:'PubMed',u:'pubmed.ncbi.nlm.nih.gov',d:'Database paper biomedis dari NIH.',b:'free'},
      {n:'World Bank Data',u:'data.worldbank.org',d:'Indikator pembangunan dari 200+ negara.',b:'free'},
      {n:'UN Data',u:'data.un.org',d:'Database resmi PBB. Demografi, ekonomi, lingkungan.',b:'free'},
      {n:'Information is Beautiful',u:'informationisbeautiful.net',d:'Visualisasi data yang indah tentang berbagai topik.',b:'gem'},
      {n:'Visual Capitalist',u:'visualcapitalist.com',d:'Infografis ekonomi, investasi, dan tren global.',b:'free'},
      {n:'Observable',u:'observablehq.com',d:'Notebook interaktif untuk visualisasi data.',b:'gem'},
      {n:'Numbeo',u:'numbeo.com',d:'Biaya hidup, kejahatan, kualitas hidup dari kota dunia.',b:'free'},
      {n:'Pew Research',u:'pewresearch.org',d:'Riset non-partisan tentang tren sosial dan opini publik.',b:'free'},
      {n:'Trading Economics',u:'tradingeconomics.com',d:'Data ekonomi dari 196 negara.',b:'tool'},
      {n:'Data Is Plural',u:'data-is-plural.com',d:'Newsletter mingguan berisi dataset menarik.',b:'gem'},
      {n:'Google Dataset Search',u:'datasetsearch.research.google.com',d:'Search engine untuk menemukan dataset dari internet.',b:'tool'},
      {n:'Wikidata',u:'wikidata.org',d:'Database pengetahuan terbuka yang bisa di-query.',b:'gem'},
      {n:'Sci-Hub',u:'sci-hub.se',d:'Akses paper akademik berbayar secara gratis.',b:'gem'},
      {n:'Tableau Public',u:'public.tableau.com',d:'Galeri visualisasi data publik dari komunitas.',b:'free'},
      {n:'Flowing Data',u:'flowingdata.com',d:'Blog tentang visualisasi data dan desain informasi.',b:'free'},
      {n:'Our World in Data CO2',u:'ourworldindata.org/co2-emissions',d:'Tracking emisi karbon per negara secara visual.',b:'gem'},
    ]
  },
  {
    id:'audio', sym:'XI', title:'AUDIO & MUSIK', sub:'Untuk telinga yang bosan',
    bg:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&q=88',
    accent:'rgba(140,97,212,0.18)',
    quote:'"Without music, life would be a mistake." — Friedrich Nietzsche',
    items:[
      {n:'Rainy Mood',u:'rainymood.com',d:'Suara hujan looping. Paling efektif buat fokus.',b:'free'},
      {n:'A Soft Murmur',u:'asoftmurmur.com',d:'Mix suara ambient: hujan, petir, cafe, ombak.',b:'free'},
      {n:'myNoise',u:'mynoise.net',d:'Ratusan noise generator dengan kontrol EQ.',b:'gem'},
      {n:'SomaFM',u:'somafm.com',d:'Radio internet niche: lo-fi, ambient, indie. No ads.',b:'free'},
      {n:'Every Noise at Once',u:'everynoise.com',d:'Peta interaktif semua genre musik di Spotify.',b:'gem'},
      {n:'Bandcamp',u:'bandcamp.com',d:'Platform musik indie yang fair buat artist.',b:'free'},
      {n:'Musicmap',u:'musicmap.info',d:'Peta genealogi genre musik dari seluruh sejarah.',b:'gem'},
      {n:'Poolside FM',u:'poolsuite.net',d:'Radio retro aesthetic summer vibes 80s/90s.',b:'gem'},
      {n:'Lofi.cafe',u:'lofi.cafe',d:'Lofi hip hop stream dengan tampilan pixel art.',b:'free'},
      {n:'Freesound',u:'freesound.org',d:'Database suara dan sound effect gratis. 500k+ file.',b:'free'},
      {n:'Soundraw',u:'soundraw.io',d:'Generate musik original dengan AI untuk konten.',b:'tool'},
      {n:'Brain.fm',u:'brain.fm',d:'Musik dirancang saintifik untuk fokus dan tidur.',b:'tool'},
      {n:'Musopen',u:'musopen.org',d:'Musik klasik gratis tanpa copyright.',b:'free'},
      {n:'Jazz and Rain',u:'jazzandrain.com',d:'Jazz santai dengan suara hujan. Fokus instan.',b:'free'},
      {n:'Noisli',u:'noisli.com',d:'Kombinasi suara alam dan ambient untuk produktivitas.',b:'free'},
      {n:'NTS Radio',u:'nts.live',d:'Radio streaming global dengan konten niche.',b:'free'},
      {n:'Endel',u:'endel.io',d:'AI yang generate soundscape adaptif berdasarkan aktivitas.',b:'tool'},
      {n:'Chordify',u:'chordify.net',d:'Dapat chord gitar dari lagu apapun otomatis.',b:'tool'},
      {n:'Ultimate Guitar',u:'ultimate-guitar.com',d:'Database tab dan chord gitar terbesar.',b:'free'},
      {n:'Hooktheory',u:'hooktheory.com',d:'Analisis teori musik dari ribuan lagu populer.',b:'gem'},
      {n:'Music Theory',u:'musictheory.net',d:'Belajar teori musik dasar secara interaktif.',b:'free'},
      {n:'Soundcloud',u:'soundcloud.com',d:'Platform musik independent terbesar. Banyak hidden gem.',b:'free'},
      {n:'Last.fm',u:'last.fm',d:'Track musik yang lo denger, dapat rekomendasi.',b:'free'},
      {n:'Rate Your Music',u:'rateyourmusic.com',d:'Database musik paling lengkap dengan rating komunitas.',b:'gem'},
      {n:'Genius',u:'genius.com',d:'Lirik lagu dengan anotasi makna dari komunitas.',b:'free'},
      {n:'Splice',u:'splice.com',d:'Sample pack, preset, dan loop untuk produser musik.',b:'tool'},
      {n:'Musicbed',u:'musicbed.com',d:'Musik royalty-free berkualitas tinggi.',b:'tool'},
      {n:'Free Music Archive',u:'freemusicarchive.org',d:'Arsip musik gratis berkualitas. Legal untuk penggunaan.',b:'free'},
      {n:'Ambient Mixer',u:'ambient-mixer.com',d:'Bikin soundscape dari suara komunitas.',b:'free'},
      {n:'Musescore',u:'musescore.org',d:'Software notasi musik gratis dan open source.',b:'free'},
    ]
  },
  {
    id:'science', sym:'XII', title:'ASTRONOMI & SAINS', sub:'Alam semesta dan sekitarnya',
    bg:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=88',
    accent:'rgba(123,97,255,0.22)',
    quote:'"We are all made of star stuff." — Carl Sagan',
    items:[
      {n:'NASA APOD',u:'apod.nasa.gov',d:'Astronomy Picture of the Day. Foto luar angkasa terbaik.',b:'free'},
      {n:'James Webb Gallery',u:'webbtelescope.org',d:'Foto dari teleskop James Webb yang mengubah astronomi.',b:'free'},
      {n:'Stellarium Web',u:'stellarium-web.org',d:'Planetarium di browser. Langit malam real-time.',b:'free'},
      {n:'NASA Eyes',u:'eyes.nasa.gov',d:'Jelajah tata surya dan misi NASA dalam 3D real-time.',b:'free'},
      {n:'Solar System Scope',u:'solarsystemscope.com',d:'Model tata surya 3D interaktif dengan data akurat.',b:'free'},
      {n:'100,000 Stars',u:'stars.chromeexperiments.com',d:'Visualisasi 100.000 bintang terdekat dalam 3D.',b:'gem'},
      {n:'Space Engine',u:'spaceengine.org',d:'Jelajah alam semesta dalam simulasi skala nyata.',b:'gem'},
      {n:'Heavens Above',u:'heavens-above.com',d:'Prediksi kapan ISS terlihat dari lokasi kamu.',b:'free'},
      {n:'Spaceweather',u:'spaceweather.com',d:'Monitor aktivitas matahari dan dampaknya ke bumi.',b:'free'},
      {n:'Quanta Magazine',u:'quantamagazine.org',d:'Jurnalisme sains terbaik. Fisika, matematika mendalam.',b:'gem'},
      {n:'PBS Space Time',u:'youtube.com/@pbsspacetime',d:'Fisika dan kosmologi level tertinggi di YouTube.',b:'free'},
      {n:'Isaac Arthur',u:'youtube.com/@isaacarthur',d:'Spekulasi ilmiah tentang masa depan peradaban antariksa.',b:'gem'},
      {n:'Kurzgesagt',u:'kurzgesagt.org',d:'Sains, filosofi, masa depan dalam animasi berkualitas.',b:'free'},
      {n:'Veritasium',u:'youtube.com/@veritasium',d:'Eksperimen sains yang menantang intuisi.',b:'free'},
      {n:'Minute Physics',u:'youtube.com/@minutephysics',d:'Fisika dijelaskan dalam hitungan menit.',b:'free'},
      {n:'ExoplanetArchive',u:'exoplanetarchive.ipac.caltech.edu',d:'Database semua exoplanet yang dikonfirmasi NASA.',b:'gem'},
      {n:'Astrobin',u:'astrobin.com',d:'Galeri foto astrofotografi terbaik dari komunitas.',b:'gem'},
      {n:'CERN',u:'home.cern',d:'Laboratorium fisika partikel terbesar. Berita dan sains.',b:'free'},
      {n:'Scientific American',u:'scientificamerican.com',d:'Majalah sains populer tertua Amerika.',b:'free'},
      {n:'Nautilus',u:'nautil.us',d:'Majalah sains yang fokus pada ide besar dan filosofi.',b:'gem'},
      {n:'Aeon',u:'aeon.co',d:'Essay panjang tentang filosofi, sains, dan masyarakat.',b:'gem'},
      {n:'Sabine Hossenfelder',u:'youtube.com/@SabineHossenfelder',d:'Fisikawan yang debunk mitos sains populer.',b:'gem'},
      {n:'Cool Worlds',u:'youtube.com/@CoolWorldsLab',d:'Astronomi exoplanet dari profesor Columbia.',b:'gem'},
      {n:'Centauri Dreams',u:'centauri-dreams.org',d:'Eksplorasi antarbintang dan propulsi masa depan.',b:'gem'},
      {n:'In The Sky',u:'in-the-sky.org',d:'Panduan pengamatan astronomi per lokasi dan waktu.',b:'free'},
      {n:'Seismograph Live',u:'ds.iris.edu/seismon',d:'Pantau aktivitas gempa bumi seluruh dunia real-time.',b:'free'},
      {n:'NASA 3D Resources',u:'nasa3d.arc.nasa.gov',d:'Download model 3D roket dan planet NASA gratis.',b:'free'},
      {n:'Ancient Earth Globe',u:'dinosaurpictures.org/ancient-earth',d:'Posisi daratan bumi dari 600 juta tahun lalu.',b:'gem'},
      {n:'The Scale of Universe',u:'htwins.net/scale2',d:'Zoom dari quantum foam sampai batas alam semesta.',b:'gem'},
      {n:'Universe Today',u:'universetoday.com',d:'Berita astronomi dan eksplorasi luar angkasa terkini.',b:'free'},
    ]
  },
];

const BADGE_LABELS = { free:'gratis', tool:'tools', gem:'hidden gem', learn:'belajar' };

const ORNAMENT = () => (
  <svg width="120" height="12" viewBox="0 0 120 12" fill="none" style={{display:'block',margin:'0 auto'}}>
    <line x1="0" y1="6" x2="45" y2="6" stroke="#c9a84c" strokeWidth="0.5" strokeOpacity="0.5"/>
    <polygon points="52,6 56,2 60,6 56,10" fill="none" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.7"/>
    <circle cx="60" cy="6" r="2" fill="#c9a84c" fillOpacity="0.6"/>
    <polygon points="60,6 64,2 68,6 64,10" fill="none" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.7"/>
    <line x1="75" y1="6" x2="120" y2="6" stroke="#c9a84c" strokeWidth="0.5" strokeOpacity="0.5"/>
  </svg>
);

const ROMAN_BORDER = () => (
  <svg width="100%" height="2" viewBox="0 0 400 2" preserveAspectRatio="none" style={{display:'block'}}>
    <line x1="0" y1="1" x2="400" y2="1" stroke="url(#goldGrad)" strokeWidth="1"/>
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#c9a84c" stopOpacity="0"/>
        <stop offset="30%" stopColor="#c9a84c" stopOpacity="0.6"/>
        <stop offset="70%" stopColor="#c9a84c" stopOpacity="0.6"/>
        <stop offset="100%" stopColor="#c9a84c" stopOpacity="0"/>
      </linearGradient>
    </defs>
  </svg>
);

export default function ElfastsasaLibrary() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("all");
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState(new Set());
  const heroRef = useRef(null);
  const sectionRefs = useRef({});
  const canvasRef = useRef(null);

  const total = CATS.reduce((s, c) => s + c.items.length, 0);

  // Scroll tracking
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection observer for section reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setVisible(v => new Set([...v, e.target.dataset.id]));
        });
      },
      { threshold: 0.08 }
    );
    Object.values(sectionRefs.current).forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, pts = [], animId;
    let mx = null, my = null;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", e => { mx = e.offsetX; my = e.offsetY; });

    class Particle {
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H;
        this.r = Math.random() * 1.2 + 0.3;
        this.vx = (Math.random() - 0.5) * 0.2; this.vy = (Math.random() - 0.5) * 0.15 - 0.04;
        this.a = Math.random() * 0.4 + 0.05;
        this.life = Math.random() * 400 + 200; this.age = 0;
        const hue = Math.random() < 0.6 ? 43 : Math.random() < 0.5 ? 260 : 200;
        this.color = `hsla(${hue},80%,65%,`;
      }
      constructor() { this.reset(); this.age = Math.random() * this.life; }
      tick() {
        this.age++;
        if (this.age > this.life) { this.reset(); return; }
        if (mx != null) {
          const dx = mx - this.x, dy = my - this.y, d = Math.sqrt(dx*dx + dy*dy);
          if (d < 90) { this.vx -= dx/d*0.01; this.vy -= dy/d*0.01; }
        }
        this.vx *= 0.993; this.vy *= 0.993;
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0) this.x = W; if (this.x > W) this.x = 0;
        if (this.y < 0) this.y = H; if (this.y > H) this.y = 0;
      }
      draw() {
        const f = Math.min(this.age/30, 1) * Math.min((this.life - this.age)/30, 1);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (this.a * f) + ")";
        ctx.fill();
      }
    }

    for (let i = 0; i < 100; i++) pts.push(new Particle());

    const drawLines = () => {
      for (let i = 0; i < pts.length; i++)
        for (let j = i+1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < 80) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${0.025 * (1-d/80)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
    };

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      drawLines();
      pts.forEach(p => { p.tick(); p.draw(); });
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const filtered = useCallback((cat) => {
    const q = query.toLowerCase().trim();
    if (activeTag !== "all" && activeTag !== cat.id) return null;
    const items = q
      ? cat.items.filter(i => i.n.toLowerCase().includes(q) || i.d.toLowerCase().includes(q))
      : cat.items;
    return items.length ? items : null;
  }, [query, activeTag]);

  const totalVisible = CATS.reduce((s, c) => {
    const f = filtered(c);
    return s + (f ? f.length : 0);
  }, 0);

  const badgeStyle = (b) => {
    const map = {
      free: { bg: 'rgba(201,168,76,0.12)', color: '#c9a84c', border: 'rgba(201,168,76,0.3)' },
      tool: { bg: 'rgba(150,200,255,0.1)', color: '#90c0e0', border: 'rgba(150,200,255,0.25)' },
      gem:  { bg: 'rgba(180,140,255,0.1)', color: '#c9a0f0', border: 'rgba(180,140,255,0.25)' },
      learn:{ bg: 'rgba(100,200,120,0.1)', color: '#80d090', border: 'rgba(100,200,120,0.25)' },
    };
    return map[b] || map.free;
  };

  const heroBgStyle = {
    transform: `translateY(${scrollY * 0.3}px) scale(1.08)`,
    transition: 'transform 0.05s linear',
  };

  return (
    <div style={{
      background: '#06050a',
      color: '#e8d9b5',
      fontFamily: "'IM Fell English', 'Palatino Linotype', Georgia, serif",
      minHeight: '100vh',
      overflowX: 'hidden',
      position: 'relative',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Cinzel:wght@400;600;700&family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #06050a; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 2px; }

        body { overflow-x: hidden; }

        @keyframes goldPulse {
          0%,100% { text-shadow: 0 0 40px rgba(201,168,76,0.3), 0 0 80px rgba(201,168,76,0.1); }
          50% { text-shadow: 0 0 60px rgba(201,168,76,0.5), 0 0 120px rgba(201,168,76,0.2); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(32px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes scanline {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes blink {
          0%,100%{opacity:1} 50%{opacity:0}
        }
        @keyframes float {
          0%,100% { transform: translateY(-50%) translateX(0); }
          50% { transform: translateY(calc(-50% + 10px)) translateX(2px); }
        }
        @keyframes scrollHint {
          0%,100% { transform:translateX(-50%) translateY(0); opacity:0.4; }
          50% { transform:translateX(-50%) translateY(8px); opacity:0.8; }
        }

        .lib-hero-title {
          font-family: 'Cinzel Decorative', serif;
          font-size: clamp(2.8rem, 8vw, 7.5rem);
          font-weight: 700;
          letter-spacing: 0.02em;
          line-height: 0.9;
          color: #d4b86a;
          animation: goldPulse 4s ease-in-out infinite, fadeUp 1.2s ease forwards;
          background: linear-gradient(135deg, #c9a84c 0%, #f0d080 40%, #c9a84c 60%, #8a6520 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .lib-subtitle {
          font-family: 'Cinzel', serif;
          font-size: clamp(0.55rem, 1.2vw, 0.72rem);
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(201,168,76,0.5);
          animation: fadeUp 1.4s ease 0.2s both;
        }

        .lib-nav {
          position: sticky;
          top: 0;
          z-index: 200;
          background: rgba(6,5,10,0.92);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(201,168,76,0.12);
          padding: 0.65rem 2rem;
        }

        .lib-nav-inner {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .lib-nav-logo {
          font-family: 'Cinzel', serif;
          font-size: 0.72rem;
          color: #c9a84c;
          letter-spacing: 0.2em;
          flex-shrink: 0;
          opacity: 0.8;
        }

        .lib-search {
          flex: 1;
          min-width: 180px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(201,168,76,0.04);
          border: 1px solid rgba(201,168,76,0.15);
          border-radius: 2px;
          padding: 0.5rem 1rem;
          transition: all 0.3s;
        }
        .lib-search:focus-within {
          border-color: rgba(201,168,76,0.5);
          box-shadow: 0 0 0 1px rgba(201,168,76,0.1), 0 0 24px rgba(201,168,76,0.06);
        }
        .lib-search input {
          background: none;
          border: none;
          outline: none;
          color: #e8d9b5;
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.95rem;
          font-style: italic;
          width: 100%;
        }
        .lib-search input::placeholder { color: rgba(201,168,76,0.3); font-style: italic; }

        .lib-filters {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0.6rem 2rem;
          display: flex;
          gap: 0.3rem;
          flex-wrap: wrap;
          align-items: center;
          background: rgba(6,5,10,0.7);
          border-bottom: 1px solid rgba(201,168,76,0.06);
        }

        .lib-fbtn {
          background: none;
          border: 1px solid rgba(201,168,76,0.15);
          color: rgba(201,168,76,0.4);
          font-family: 'Cinzel', serif;
          font-size: 0.48rem;
          padding: 0.22rem 0.65rem;
          border-radius: 1px;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }
        .lib-fbtn:hover { border-color: rgba(201,168,76,0.4); color: rgba(201,168,76,0.7); }
        .lib-fbtn.active {
          border-color: rgba(201,168,76,0.6);
          color: #c9a84c;
          background: rgba(201,168,76,0.08);
          box-shadow: 0 0 12px rgba(201,168,76,0.08);
        }

        .cat-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .cat-section.revealed {
          opacity: 1;
          transform: translateY(0);
        }

        .cat-banner {
          position: relative;
          height: 52vh;
          min-height: 320px;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
        }

        .cat-bg-img {
          position: absolute;
          inset: -20%;
          background-size: cover;
          background-position: center;
          filter: brightness(0.28) saturate(0.6) sepia(0.4);
          will-change: transform;
        }

        .cat-veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(6,5,10,0.1) 0%,
            rgba(6,5,10,0.4) 50%,
            rgba(6,5,10,0.97) 88%,
            rgba(6,5,10,1) 100%
          );
        }

        .cat-gold-veil {
          position: absolute;
          inset: 0;
          mix-blend-mode: overlay;
          opacity: 0.35;
        }

        .cat-info {
          position: relative;
          z-index: 3;
          padding: 0 4rem 2.5rem;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .cat-roman-num {
          font-family: 'Cinzel', serif;
          font-size: 0.55rem;
          color: rgba(201,168,76,0.5);
          letter-spacing: 0.4em;
          text-transform: uppercase;
          margin-bottom: 0.6rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }
        .cat-roman-num::before, .cat-roman-num::after {
          content: '';
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(201,168,76,0.3));
          flex: 0 0 32px;
        }
        .cat-roman-num::after {
          background: linear-gradient(90deg, rgba(201,168,76,0.3), transparent);
        }

        .cat-title-ren {
          font-family: 'Cinzel', serif;
          font-size: clamp(1.8rem, 4.5vw, 3.8rem);
          font-weight: 700;
          color: #d4b86a;
          line-height: 0.9;
          letter-spacing: 0.04em;
          text-shadow: 0 4px 40px rgba(0,0,0,0.9);
          margin-bottom: 0.5rem;
        }

        .cat-sub-ren {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: clamp(0.9rem, 1.5vw, 1.1rem);
          color: rgba(232,217,181,0.4);
          font-weight: 300;
          margin-bottom: 1rem;
        }

        .cat-foot-ren {
          display: flex;
          gap: 1.2rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .cat-count-ren {
          font-family: 'Cinzel', serif;
          font-size: 0.52rem;
          color: rgba(201,168,76,0.45);
          background: rgba(201,168,76,0.06);
          border: 1px solid rgba(201,168,76,0.15);
          padding: 0.2rem 0.7rem;
          letter-spacing: 0.2em;
        }

        .cat-quote-ren {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: clamp(0.72rem, 1vw, 0.85rem);
          color: rgba(232,217,181,0.3);
          border-left: 1px solid rgba(201,168,76,0.3);
          padding-left: 0.75rem;
          max-width: 500px;
          line-height: 1.6;
        }

        .cards-wrap {
          background: #06050a;
          padding: 1.5rem 2rem 4rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .cards-grid-ren {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 1px;
          background: rgba(201,168,76,0.1);
          border: 1px solid rgba(201,168,76,0.12);
        }

        .card-ren {
          background: #09080f;
          padding: 1.1rem 1.25rem;
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          position: relative;
          overflow: hidden;
          transition: background 0.25s;
          border-left: 2px solid transparent;
        }
        .card-ren::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.25s;
        }
        .card-ren:hover {
          background: #0e0c18;
          border-left-color: rgba(201,168,76,0.5);
        }
        .card-ren:hover::before { opacity: 1; }

        .card-name-ren {
          font-family: 'Cinzel', serif;
          font-size: 0.75rem;
          font-weight: 600;
          color: #d4c4a0;
          letter-spacing: 0.06em;
          transition: color 0.2s;
          line-height: 1.3;
        }
        .card-ren:hover .card-name-ren { color: #c9a84c; }

        .card-desc-ren {
          font-family: 'Cormorant Garamond', serif;
          font-size: 0.85rem;
          color: rgba(232,217,181,0.45);
          line-height: 1.55;
          font-weight: 300;
          flex: 1;
        }

        .card-url-ren {
          font-family: 'Cinzel', serif;
          font-size: 0.48rem;
          color: rgba(201,168,76,0.25);
          letter-spacing: 0.08em;
          transition: color 0.2s;
        }
        .card-ren:hover .card-url-ren { color: rgba(201,168,76,0.6); }

        .card-badge-ren {
          font-family: 'Cinzel', serif;
          font-size: 0.42rem;
          padding: 0.1rem 0.45rem;
          border-radius: 1px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          flex-shrink: 0;
          border: 1px solid;
        }

        .no-results-ren {
          font-family: 'Cinzel', serif;
          color: rgba(201,168,76,0.25);
          font-size: 0.75rem;
          padding: 5rem;
          text-align: center;
          letter-spacing: 0.2em;
        }

        footer {
          border-top: 1px solid rgba(201,168,76,0.1);
          padding: 4rem 2rem;
          text-align: center;
          background: #06050a;
        }

        #toTop {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: rgba(201,168,76,0.08);
          border: 1px solid rgba(201,168,76,0.25);
          color: #c9a84c;
          font-family: 'Cinzel', serif;
          font-size: 0.52rem;
          padding: 0.5rem 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          z-index: 300;
          letter-spacing: 0.15em;
          opacity: 0;
          pointer-events: none;
        }
        #toTop.on { opacity: 1; pointer-events: all; }
        #toTop:hover {
          background: rgba(201,168,76,0.15);
          box-shadow: 0 0 20px rgba(201,168,76,0.12);
        }

        @media (max-width: 768px) {
          .cat-info { padding: 0 1.25rem 2rem; }
          .cards-wrap { padding: 1rem 1rem 3rem; }
          .cat-title-ren { font-size: 1.7rem; }
          .cat-quote-ren { display: none; }
          .lib-nav, .lib-filters { padding-left: 1rem; padding-right: 1rem; }
        }
        @media (max-width: 480px) {
          .cards-grid-ren { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* HERO */}
      <section style={{
        position:'relative', height:'100vh',
        display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        textAlign:'center', overflow:'hidden',
      }}>
        {/* Particle canvas */}
        <canvas ref={canvasRef} style={{
          position:'absolute', inset:0,
          width:'100%', height:'100%',
          zIndex:0,
        }}/>

        {/* BG image */}
        <div style={{
          position:'absolute', inset:'-15% 0',
          background:`url('https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=1920&q=90') center/cover no-repeat`,
          zIndex:1,
          filter:'brightness(0.22) saturate(0.5) sepia(0.6)',
          ...heroBgStyle,
        }}/>
        <div style={{
          position:'absolute', inset:0, zIndex:2,
          background:'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,168,76,0.05) 0%, transparent 70%), linear-gradient(180deg, rgba(6,5,10,0) 0%, rgba(6,5,10,0.55) 65%, rgba(6,5,10,1) 100%)',
        }}/>

        {/* Decorative corner flourishes */}
        <div style={{position:'absolute',top:'1.5rem',left:'1.5rem',zIndex:3,opacity:0.3}}>
          <svg width="50" height="50" viewBox="0 0 50 50"><path d="M2,2 L2,48 M2,2 L48,2 M2,20 L20,2" stroke="#c9a84c" strokeWidth="0.8" fill="none"/><circle cx="2" cy="2" r="2" fill="#c9a84c"/></svg>
        </div>
        <div style={{position:'absolute',top:'1.5rem',right:'1.5rem',zIndex:3,opacity:0.3,transform:'scaleX(-1)'}}>
          <svg width="50" height="50" viewBox="0 0 50 50"><path d="M2,2 L2,48 M2,2 L48,2 M2,20 L20,2" stroke="#c9a84c" strokeWidth="0.8" fill="none"/><circle cx="2" cy="2" r="2" fill="#c9a84c"/></svg>
        </div>
        <div style={{position:'absolute',bottom:'1.5rem',left:'1.5rem',zIndex:3,opacity:0.3,transform:'scaleY(-1)'}}>
          <svg width="50" height="50" viewBox="0 0 50 50"><path d="M2,2 L2,48 M2,2 L48,2 M2,20 L20,2" stroke="#c9a84c" strokeWidth="0.8" fill="none"/><circle cx="2" cy="2" r="2" fill="#c9a84c"/></svg>
        </div>
        <div style={{position:'absolute',bottom:'1.5rem',right:'1.5rem',zIndex:3,opacity:0.3,transform:'scale(-1,-1)'}}>
          <svg width="50" height="50" viewBox="0 0 50 50"><path d="M2,2 L2,48 M2,2 L48,2 M2,20 L20,2" stroke="#c9a84c" strokeWidth="0.8" fill="none"/><circle cx="2" cy="2" r="2" fill="#c9a84c"/></svg>
        </div>

        {/* Content */}
        <div style={{position:'relative', zIndex:4, padding:'0 1rem'}}>
          <p style={{
            fontFamily:"'Cinzel', serif",
            fontSize:'clamp(0.5rem,1vw,0.62rem)',
            letterSpacing:'0.55em',
            color:'rgba(201,168,76,0.45)',
            textTransform:'uppercase',
            marginBottom:'1.2rem',
            animation:'fadeUp 0.8s ease both',
          }}>
            ✦ &nbsp; Codex Digiti &nbsp; ✦
          </p>

          <h1 className="lib-hero-title">
            ELFASTSASA<br/>LIBRARY
          </h1>

          <div style={{margin:'1.5rem 0 0.8rem'}}>
            <ORNAMENT/>
          </div>

          <p className="lib-subtitle">
            Koleksi digital. Dikurasi dengan tangan.
          </p>

          {/* Stats */}
          <div style={{
            display:'flex', gap:'3rem', marginTop:'2.2rem',
            justifyContent:'center', flexWrap:'wrap',
            animation:'fadeUp 1.2s ease 0.4s both',
          }}>
            {[
              [total.toLocaleString(), 'Websites'],
              [CATS.length, 'Koleksi'],
              ['100%', 'Terkurasi'],
              ['0', 'Iklan'],
            ].map(([n,l]) => (
              <div key={l} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.2rem'}}>
                <span style={{
                  fontFamily:"'Cinzel', serif",
                  fontSize:'1.5rem',
                  fontWeight:'700',
                  color:'#c9a84c',
                  lineHeight:1,
                  textShadow:'0 0 20px rgba(201,168,76,0.3)',
                }}>{n}</span>
                <span style={{
                  fontFamily:"'Cinzel', serif",
                  fontSize:'0.44rem',
                  color:'rgba(201,168,76,0.35)',
                  letterSpacing:'0.35em',
                  textTransform:'uppercase',
                }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position:'absolute', bottom:'2.5rem',
          left:'50%', animation:'scrollHint 2.5s ease-in-out infinite',
          zIndex:4, display:'flex', flexDirection:'column', alignItems:'center', gap:'0.4rem',
        }}>
          <span style={{
            fontFamily:"'Cinzel', serif",
            fontSize:'0.42rem',
            color:'rgba(201,168,76,0.3)',
            letterSpacing:'0.4em',
            textTransform:'uppercase',
          }}>Telusuri</span>
          <div style={{width:'1px', height:'28px', background:'linear-gradient(180deg, rgba(201,168,76,0.4), transparent)'}}/>
        </div>
      </section>

      {/* STICKY NAV */}
      <div className="lib-nav">
        <div className="lib-nav-inner">
          <span className="lib-nav-logo">✦ ELFASTSASA LIBRARY</span>
          <div className="lib-search">
            <span style={{
              fontFamily:"'Cinzel', serif",
              fontSize:'0.6rem',
              color:'rgba(201,168,76,0.4)',
              flexShrink:0,
            }}>⚜</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cari website, tools, kategori..."
              autoComplete="off"
              spellCheck="false"
            />
          </div>
          <span style={{
            fontFamily:"'Cinzel', serif",
            fontSize:'0.5rem',
            color:'rgba(201,168,76,0.3)',
            letterSpacing:'0.1em',
            flexShrink:0,
          }}>
            {query ? `${totalVisible} hasil` : `${total} websites`}
          </span>
        </div>
      </div>

      {/* FILTERS */}
      <div className="lib-filters">
        <span style={{
          fontFamily:"'Cinzel', serif",
          fontSize:'0.44rem',
          color:'rgba(201,168,76,0.3)',
          letterSpacing:'0.25em',
          marginRight:'0.4rem',
          textTransform:'uppercase',
        }}>Koleksi:</span>
        <button className={`lib-fbtn ${activeTag==='all'?'active':''}`} onClick={()=>setActiveTag('all')}>Semua</button>
        {CATS.map(c => (
          <button
            key={c.id}
            className={`lib-fbtn ${activeTag===c.id?'active':''}`}
            onClick={()=>{ setActiveTag(c.id); setTimeout(()=>{ document.querySelector(`[data-cat="${c.id}"]`)?.scrollIntoView({behavior:'smooth'}); }, 80); }}
          >{c.title}</button>
        ))}
      </div>

      {/* MAIN */}
      <main>
        {CATS.map(cat => {
          const items = filtered(cat);
          if (!items) return null;

          return (
            <section
              key={cat.id}
              data-cat={cat.id}
              data-id={cat.id}
              ref={el => sectionRefs.current[cat.id] = el}
              className={`cat-section ${visible.has(cat.id) ? 'revealed' : ''}`}
            >
              {/* Banner */}
              <div className="cat-banner">
                <div className="cat-bg-img" style={{backgroundImage:`url('${cat.bg}')`}}/>
                <div className="cat-gold-veil" style={{background: cat.accent}}/>
                <div className="cat-veil"/>

                <div className="cat-info">
                  <div className="cat-roman-num">
                    {cat.sym} &nbsp; {cat.id.toUpperCase()}
                  </div>
                  <h2 className="cat-title-ren">{cat.title}</h2>
                  <p className="cat-sub-ren">{cat.sub}</p>
                  <div style={{margin:'0.6rem 0 0.8rem'}}>
                    <ROMAN_BORDER/>
                  </div>
                  <div className="cat-foot-ren">
                    <span className="cat-count-ren">{items.length} VOLUMEN</span>
                    <span className="cat-quote-ren">{cat.quote}</span>
                  </div>
                </div>
              </div>

              {/* Cards */}
              <div className="cards-wrap">
                <div className="cards-grid-ren">
                  {items.map(item => {
                    const bs = badgeStyle(item.b);
                    return (
                      <a
                        key={item.n}
                        href={`https://${item.u}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-ren"
                      >
                        <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'0.6rem'}}>
                          <span className="card-name-ren">{item.n}</span>
                          <span className="card-badge-ren" style={{
                            background: bs.bg,
                            color: bs.color,
                            borderColor: bs.border,
                          }}>{BADGE_LABELS[item.b]||item.b}</span>
                        </div>
                        <p className="card-desc-ren">{item.d}</p>
                        <span className="card-url-ren">{item.u}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        {totalVisible === 0 && query && (
          <div className="no-results-ren">
            — Nihil inventum est — &nbsp; coba kata kunci lain
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer>
        <div style={{marginBottom:'1.2rem'}}><ORNAMENT/></div>
        <div style={{
          fontFamily:"'Cinzel Decorative', serif",
          fontSize:'1.1rem',
          color:'rgba(201,168,76,0.3)',
          letterSpacing:'0.1em',
          marginBottom:'0.6rem',
        }}>ELFASTSASA LIBRARY</div>
        <p style={{
          fontFamily:"'Cormorant Garamond', serif",
          fontStyle:'italic',
          fontSize:'0.85rem',
          color:'rgba(232,217,181,0.25)',
          marginBottom:'1.5rem',
        }}>dikurasi dengan tangan, bukan algoritma</p>
        <div style={{display:'flex',gap:'2rem',flexWrap:'wrap',justifyContent:'center',marginBottom:'1.5rem'}}>
          {[
            ['+ @Cavendisx','https://t.me/Cavendisx'],
            ['+ elfastsasa8@gmail.com','mailto:elfastsasa8@gmail.com'],
          ].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
              color:'rgba(201,168,76,0.3)',
              textDecoration:'none',
              fontFamily:"'Cinzel', serif",
              fontSize:'0.58rem',
              letterSpacing:'0.12em',
              transition:'color 0.2s',
            }}
            onMouseOver={e => e.target.style.color='rgba(201,168,76,0.7)'}
            onMouseOut={e => e.target.style.color='rgba(201,168,76,0.3)'}
            >{label}</a>
          ))}
        </div>
        <div style={{marginTop:'1rem'}}><ROMAN_BORDER/></div>
        <p style={{
          fontFamily:"'Cinzel', serif",
          fontSize:'0.44rem',
          color:'rgba(201,168,76,0.18)',
          letterSpacing:'0.3em',
          textTransform:'uppercase',
          marginTop:'1rem',
        }}>✦ MMXXVI ✦ OMNIA BONA HĪNC ✦</p>
      </footer>

      {/* SCROLL TOP */}
      <button
        id="toTop"
        className={scrollY > 500 ? 'on' : ''}
        onClick={() => window.scrollTo({top:0, behavior:'smooth'})}
      >⬆ SURSUM</button>
    </div>
  );
}
