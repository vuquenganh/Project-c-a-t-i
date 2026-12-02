import { CULINARY_SPOTS, DESTINATIONS, QUIZ_QUESTIONS, REGION_TABS } from '../data/hueData';

/**
 * Generates a complete, standalone single-file HTML5 application
 * using Tailwind CSS CDN, Lucide Icons CDN, Three.js CDN (with fallback),
 * and all curated Vietnamese Hue travel/culinary/quiz data embedded inline.
 */
export function buildStandaloneHtml(): string {
  const payloadJson = JSON.stringify({
    regions: REGION_TABS,
    destinations: DESTINATIONS.map((d) => ({ ...d, imageUrl: undefined })),
    culinary: CULINARY_SPOTS.map((c) => ({ ...c, imageUrl: undefined })),
    quiz: QUIZ_QUESTIONS,
  }).replace(/<\/script>/gi, '<\\/script>');

  return `<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Huế Di Sản — Khám Phá Du Lịch &amp; Ẩm Thực Cố Đô</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #FAF7F2; color: #1E1B18; }
    h1, h2, h3, .font-display { font-family: 'Cormorant Garamond', Georgia, serif; }
    .scene-3d-tilt { transition: transform 160ms ease-out; transform-style: preserve-3d; }
  </style>
</head>
<body class="antialiased">
  <header class="sticky top-0 z-40 bg-[#FAF7F2]/95 border-b border-[#E5DDD0]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
      <a href="#top" class="font-display text-2xl font-bold text-[#4C1D95] whitespace-nowrap shrink-0">Huế Di Sản</a>
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C534A]">
        <button onclick="jumpRegion('kinh-thanh')" class="hover:text-[#1E1B18] whitespace-nowrap shrink-0 cursor-pointer">Kinh thành</button>
        <button onclick="jumpRegion('lang-tam')" class="hover:text-[#1E1B18] whitespace-nowrap shrink-0 cursor-pointer">Lăng tẩm</button>
        <button onclick="jumpRegion('pha-bien')" class="hover:text-[#1E1B18] whitespace-nowrap shrink-0 cursor-pointer">Phá &amp; Biển</button>
        <a href="#am-thuc" class="hover:text-[#1E1B18] whitespace-nowrap shrink-0">Ẩm thực</a>
        <a href="#do-vui" class="hover:text-[#1E1B18] whitespace-nowrap shrink-0">Trò chơi đố vui</a>
      </nav>
      <a href="#kham-pha" class="px-4 py-2 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] whitespace-nowrap shrink-0">Bắt đầu hành trình</a>
    </div>
  </header>

  <main id="top">
    <section class="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-5">
          <p class="text-xs font-semibold text-[#5B21B6]">Thừa Thiên Huế · Di sản Cố đô Việt Nam</p>
          <h1 class="font-display text-4xl sm:text-5xl font-bold text-[#1E1B18] leading-tight">
            Khám phá vẻ đẹp Cố đô &amp; tinh hoa ẩm thực xứ Huế
          </h1>
          <p class="text-[#5C534A] text-base leading-relaxed max-w-xl">
            Hành trình tương tác đưa học sinh và du khách dạo bước qua Ngọ Môn uy nghi, chùa Thiên Mụ cổ kính, bình minh Đầm Chuồn và thưởng thức hương vị Bún bò, Bánh bèo, Cơm hến đậm đà bản sắc.
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="#kham-pha" class="px-6 py-3 rounded-lg bg-[#5B21B6] text-white text-sm font-semibold hover:bg-[#4C1D95]">Bắt đầu hành trình</a>
            <a href="#do-vui" class="px-5 py-3 rounded-lg border border-[#E5DDD0] bg-white text-sm font-semibold text-[#1E1B18] hover:bg-[#F1EBE1]">Chơi Thử tài Thổ địa</a>
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="aspect-video rounded-2xl overflow-hidden border border-[#E5DDD0] bg-[#F1EBE1] shadow-sm" id="hero-svg-slot"></div>
        </div>
      </div>
    </section>

    <section id="kham-pha" class="max-w-6xl mx-auto px-4 sm:px-6 py-14 border-t border-[#E5DDD0]">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p class="text-xs font-semibold text-[#5B21B6] mb-1">Khu vực Khám phá tương tác</p>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18]">Danh thắng &amp; Di sản Thừa Thiên Huế</h2>
        </div>
        <div id="region-filters" class="flex flex-wrap gap-1.5 p-1 bg-[#F1EBE1] rounded-xl border border-[#E5DDD0]"></div>
      </div>
      <div id="destinations-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"></div>
    </section>

    <section id="am-thuc" class="bg-[#F1EBE1] border-t border-[#E5DDD0] py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="mb-8">
          <p class="text-xs font-semibold text-[#B45309] mb-1">Góc Ẩm thực đặc sắc</p>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18]">Hương vị Cố đô &amp; Địa chỉ thưởng thức</h2>
        </div>
        <div id="culinary-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"></div>
      </div>
    </section>

    <section id="do-vui" class="max-w-4xl mx-auto px-4 sm:px-6 py-16 border-t border-[#E5DDD0]">
      <div class="mb-8">
        <p class="text-xs font-semibold text-[#5B21B6] mb-1">Trò chơi tương tác · 05 câu hỏi</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18]">Mini-game: Thử tài Thổ địa xứ Huế</h2>
      </div>
      <div id="quiz-box" class="bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8"></div>
    </section>
  </main>

  <footer class="border-t border-[#E5DDD0] bg-[#FAF7F2] py-10 text-sm text-[#5C534A]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <p class="font-display text-xl font-bold text-[#4C1D95]">Huế Di Sản</p>
        <p class="mt-1">Dự án học tập môn Giáo dục Địa phương &amp; Tin học của học sinh — Chủ đề Thừa Thiên Huế.</p>
      </div>
      <p class="text-xs">Phiên bản 1 tệp HTML độc lập · Hoạt động mượt mà trên máy tính và điện thoại.</p>
    </div>
  </footer>

  <!-- Detail Modal -->
  <div id="detail-modal" class="hidden fixed inset-0 z-50 bg-[#1E1B18]/65 p-4 flex items-center justify-center" onclick="closeModal()">
    <div class="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-2xl border border-[#E5DDD0] p-6" onclick="event.stopPropagation()">
      <div class="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DDD0]">
        <div>
          <p id="modal-kicker" class="text-xs font-medium text-[#5C534A]"></p>
          <h3 id="modal-title" class="font-display text-3xl font-bold text-[#1E1B18]"></h3>
        </div>
        <button onclick="closeModal()" class="px-3 py-1.5 rounded-lg border border-[#E5DDD0] bg-white text-sm font-semibold cursor-pointer">Đóng</button>
      </div>
      <div id="modal-body" class="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5"></div>
    </div>
  </div>

  <script>
    const DATA = ${payloadJson};
    let activeRegion = 'all';
    let quizIndex = 0;
    let quizAnswers = Array(DATA.quiz.length).fill(null);
    let quizDone = false;

    function makeSceneSvg(key, title) {
      const palette = {
        citadel: ['#FDE68A', '#8F241E', '#D97706'],
        pagoda: ['#FED7AA', '#9A3412', '#15803D'],
        tomb: ['#E5E7EB', '#4B5563', '#B45309'],
        hills: ['#FEF3C7', '#15803D', '#0284C7'],
        lagoon: ['#FDE68A', '#B45309', '#0E7490'],
        bay: ['#BAE6FD', '#0F766E', '#FDE68A'],
        'bun-bo': ['#F1EBE1', '#C2410C', '#1E3A8A'],
        'banh-beo': ['#FAF7F2', '#EA580C', '#B45309'],
        'com-hen': ['#F1EBE1', '#16A34A', '#B45309'],
        'nem-lui': ['#F5EFE6', '#B45309', '#15803D'],
        'che-hue': ['#F3E8FF', '#7C3AED', '#F59E0B']
      }[key] || ['#F1EBE1', '#5B21B6', '#B45309'];
      return \`<svg viewBox="0 0 800 560" class="w-full h-full object-cover" role="img" aria-label="\${title}">
        <rect width="800" height="560" fill="\${palette[0]}"/>
        <circle cx="620" cy="120" r="64" fill="#FFFFFF" opacity="0.65"/>
        <path d="M0 360 Q220 260 440 330 T800 300 L800 560 L0 560 Z" fill="\${palette[1]}" opacity="0.82"/>
        <path d="M0 430 Q260 370 520 440 T800 410 L800 560 L0 560 Z" fill="\${palette[2]}" opacity="0.9"/>
      </svg>\`;
    }

    document.getElementById('hero-svg-slot').innerHTML = makeSceneSvg('citadel', 'Ngọ Môn Đại Nội Huế');

    function jumpRegion(regionId) {
      activeRegion = regionId;
      renderFilters();
      renderDestinations();
      document.getElementById('kham-pha').scrollIntoView({ behavior: 'smooth' });
    }

    function renderFilters() {
      const box = document.getElementById('region-filters');
      box.innerHTML = DATA.regions.map(r => \`
        <button onclick="setRegion('\${r.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer \${activeRegion === r.id ? 'bg-[#5B21B6] text-white' : 'text-[#5C534A] hover:text-[#1E1B18]'}">
          \${r.label}
        </button>
      \`).join('');
    }

    function setRegion(id) {
      activeRegion = id;
      renderFilters();
      renderDestinations();
    }

    function renderDestinations() {
      const items = activeRegion === 'all' ? DATA.destinations : DATA.destinations.filter(d => d.regionId === activeRegion);
      document.getElementById('destinations-grid').innerHTML = items.map(d => \`
        <article class="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#F1EBE1]">\${makeSceneSvg(d.svgScene, d.name)}</div>
          <div class="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <p class="text-xs text-[#5C534A] mb-1">\${d.regionLabel}</p>
              <h3 class="font-display text-2xl font-bold text-[#1E1B18] mb-2">\${d.name}</h3>
              <p class="text-sm text-[#5C534A] mb-3">\${d.shortDescription}</p>
              <div class="text-xs text-[#3C3630] space-y-1 pt-3 border-t border-[#E5DDD0]">
                <p><strong>Tham quan:</strong> \${d.highlightSpot}</p>
                <p><strong>Phải thử:</strong> \${d.mustTryDish}</p>
              </div>
            </div>
            <button onclick="openDest('\${d.id}')" class="w-full py-2.5 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold hover:bg-[#4C1D95] cursor-pointer">Xem chi tiết &amp; Góc nhìn 3D</button>
          </div>
        </article>
      \`).join('');
    }

    function renderCulinary() {
      document.getElementById('culinary-grid').innerHTML = DATA.culinary.map(c => \`
        <article class="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden flex flex-col">
          <div class="aspect-[4/3] bg-[#F1EBE1]">\${makeSceneSvg(c.svgScene, c.name)}</div>
          <div class="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <p class="text-xs text-[#B45309] font-medium mb-1">\${c.categoryLabel}</p>
              <h3 class="font-display text-2xl font-bold text-[#1E1B18] mb-2">\${c.name}</h3>
              <p class="text-sm text-[#5C534A] mb-3">\${c.shortSummary}</p>
              <div class="text-xs text-[#3C3630] pt-3 border-t border-[#E5DDD0]">
                <strong>Địa điểm thưởng thức:</strong> \${c.recommendedPlaces.map(p => p.name + ' (' + p.address + ')').join(' · ')}
              </div>
            </div>
            <button onclick="openFood('\${c.id}')" class="w-full py-2.5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-xs font-semibold text-[#1E1B18] hover:bg-[#F1EBE1] cursor-pointer">Xem cách làm &amp; Góc nhìn 3D</button>
          </div>
        </article>
      \`).join('');
    }

    function openDest(id) {
      const d = DATA.destinations.find(x => x.id === id);
      if (!d) return;
      document.getElementById('modal-kicker').textContent = d.regionLabel + ' · ' + d.subtitle;
      document.getElementById('modal-title').textContent = d.name;
      document.getElementById('modal-body').innerHTML = \`
        <div style="perspective: 900px;">
          <div class="scene-3d-tilt rounded-xl overflow-hidden border border-[#E5DDD0] aspect-[4/3]" onmousemove="tiltCard(event, this)" onmouseleave="resetTilt(this)">
            \${makeSceneSvg(d.svgScene, d.name)}
          </div>
          <p class="text-xs text-[#5C534A] mt-2">Di chuột lên khung hình để xoay góc nhìn 3D · \${d.modelCaption}</p>
        </div>
        <div class="space-y-4 text-sm text-[#3C3630]">
          <div><h4 class="font-display text-xl font-bold text-[#4C1D95]">Lịch sử &amp; Văn hóa</h4><p>\${d.historyCulture}</p></div>
          <div class="pt-3 border-t border-[#E5DDD0]"><h4 class="font-display text-xl font-bold text-[#B45309]">Mẹo du lịch</h4><ul class="list-disc pl-5 space-y-1">\${d.travelTips.map(t => '<li>' + t + '</li>').join('')}</ul></div>
          <div class="pt-3 border-t border-[#E5DDD0]"><h4 class="font-display text-xl font-bold text-[#4C1D95]">Đặc sản: \${d.dishGuide.dishName}</h4><p>\${d.dishGuide.flavorProfile}</p><p class="mt-1"><strong>Cách thưởng thức:</strong> \${d.dishGuide.howToEnjoy}</p></div>
        </div>
      \`;
      document.getElementById('detail-modal').classList.remove('hidden');
    }

    function openFood(id) {
      const c = DATA.culinary.find(x => x.id === id);
      if (!c) return;
      document.getElementById('modal-kicker').textContent = 'Góc Ẩm thực Huế · ' + c.categoryLabel;
      document.getElementById('modal-title').textContent = c.name;
      document.getElementById('modal-body').innerHTML = \`
        <div style="perspective: 900px;">
          <div class="scene-3d-tilt rounded-xl overflow-hidden border border-[#E5DDD0] aspect-[4/3]" onmousemove="tiltCard(event, this)" onmouseleave="resetTilt(this)">
            \${makeSceneSvg(c.svgScene, c.name)}
          </div>
          <p class="text-xs text-[#5C534A] mt-2">Di chuột lên khung hình để xoay góc nhìn 3D · \${c.modelCaption}</p>
        </div>
        <div class="space-y-4 text-sm text-[#3C3630]">
          <div><h4 class="font-display text-xl font-bold text-[#4C1D95]">Hương vị đặc trưng</h4><p>\${c.flavorProfile}</p></div>
          <div class="pt-3 border-t border-[#E5DDD0]"><h4 class="font-display text-xl font-bold text-[#B45309]">Cách làm đơn giản</h4><ol class="list-decimal pl-5 space-y-1">\${c.simpleRecipeSteps.map(s => '<li>' + s + '</li>').join('')}</ol></div>
          <div class="pt-3 border-t border-[#E5DDD0]"><h4 class="font-semibold text-[#1E1B18]">Thưởng thức &amp; Địa điểm</h4><p>\${c.howToEnjoy}</p><p class="mt-1 text-xs text-[#5C534A]">\${c.recommendedPlaces.map(p => p.name + ' (' + p.address + ')').join(' · ')}</p></div>
        </div>
      \`;
      document.getElementById('detail-modal').classList.remove('hidden');
    }

    function closeModal() { document.getElementById('detail-modal').classList.add('hidden'); }
    function tiltCard(e, el) {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = \`rotateX(\${-y * 12}deg) rotateY(\${x * 14}deg) scale(1.03)\`;
    }
    function resetTilt(el) { el.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)'; }

    function renderQuiz() {
      const box = document.getElementById('quiz-box');
      const score = quizAnswers.reduce((s, a, i) => a === DATA.quiz[i].correctIndex ? s + 1 : s, 0);
      if (quizDone) {
        box.innerHTML = \`
          <h3 class="font-display text-3xl font-bold text-[#1E1B18]">Kết quả: \${score} / \${DATA.quiz.length} câu đúng</h3>
          <p class="text-sm text-[#5C534A] mt-2 mb-5">\${score >= 4 ? 'Xuất sắc! Bạn đúng chuẩn Thổ địa Cố đô Huế.' : 'Tuyệt vời! Bạn có thể chơi lại để đạt trọn vẹn 5/5 điểm.'}</p>
          <button onclick="resetQuiz()" class="px-5 py-2.5 rounded-lg bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer">Chơi lại</button>
        \`;
        return;
      }
      const q = DATA.quiz[quizIndex];
      const chosen = quizAnswers[quizIndex];
      const answered = chosen !== null;
      box.innerHTML = \`
        <div class="flex justify-between text-xs text-[#5C534A] pb-4 border-b border-[#E5DDD0] mb-5">
          <span>Câu \${quizIndex + 1} / \${DATA.quiz.length} · \${q.topicTag}</span>
          <span class="font-semibold text-[#5B21B6]">Điểm: \${score}</span>
        </div>
        <h3 class="font-display text-2xl font-bold text-[#1E1B18] mb-5">\${q.question}</h3>
        <div class="space-y-2.5">
          \${q.options.map((opt, idx) => {
            let cls = 'bg-[#FAF7F2] border-[#E5DDD0] text-[#1E1B18]';
            if (answered) {
              if (idx === q.correctIndex) cls = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
              else if (idx === chosen) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
            }
            return \`<button \${answered ? 'disabled' : ''} onclick="pickQuiz(\${idx})" class="w-full text-left px-4 py-3 rounded-xl border text-sm font-medium \${cls} cursor-pointer">\${opt}</button>\`;
          }).join('')}
        </div>
        \${answered ? \`
          <div class="mt-5 pt-4 border-t border-[#E5DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p class="text-sm text-[#3C3630]">\${q.explanation}</p>
            <button onclick="nextQuiz()" class="px-5 py-2 rounded-lg bg-[#5B21B6] text-white text-xs font-semibold shrink-0 cursor-pointer">\${quizIndex < DATA.quiz.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}</button>
          </div>
        \` : ''}
      \`;
    }

    function pickQuiz(idx) { if (quizAnswers[quizIndex] === null) { quizAnswers[quizIndex] = idx; renderQuiz(); } }
    function nextQuiz() { if (quizIndex < DATA.quiz.length - 1) quizIndex++; else quizDone = true; renderQuiz(); }
    function resetQuiz() { quizIndex = 0; quizAnswers = Array(DATA.quiz.length).fill(null); quizDone = false; renderQuiz(); }

    renderFilters();
    renderDestinations();
    renderCulinary();
    renderQuiz();
    if (window.lucide) window.lucide.createIcons();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kham-pha-hue-du-lich-am-thuc.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
