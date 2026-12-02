import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Download,
  MapPin,
  Menu,
  Utensils,
  X,
  Box,
  Check,
} from 'lucide-react';
import {
  CULINARY_SPOTS,
  DESTINATIONS,
  HERO_IMAGE_URL,
  REGION_TABS,
  RegionId,
} from './data/hueData';
import { ResilientImage } from './components/ResilientImage';
import { DetailModal, DetailModalPayload } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';
import { downloadStandaloneHtml } from './utils/singleFileExporter';

export default function App() {
  const [activeRegion, setActiveRegion] = useState<RegionId>('all');
  const [modalPayload, setModalPayload] = useState<DetailModalPayload | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportNotice, setExportNotice] = useState(false);

  const filteredDestinations =
    activeRegion === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.regionId === activeRegion);

  const handleJumpToRegion = (region: RegionId) => {
    setActiveRegion(region);
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExportHtml = () => {
    downloadStandaloneHtml();
    setExportNotice(true);
    window.setTimeout(() => setExportNotice(false), 3500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18]">
      {/* Top Navigation Bar — 3-Zone Single-Row Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#gioi-thieu"
            className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#4C1D95] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21B6]"
          >
            Huế Di Sản
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C534A]"
            aria-label="Điều hướng chính"
          >
            <button
              type="button"
              onClick={() => handleJumpToRegion('kinh-thanh')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Kinh thành
            </button>
            <button
              type="button"
              onClick={() => handleJumpToRegion('lang-tam')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lăng tẩm
            </button>
            <button
              type="button"
              onClick={() => handleJumpToRegion('pha-bien')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Phá &amp; Biển
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('am-thuc')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ẩm thực
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('do-vui')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trò chơi đố vui
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportHtml}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#5B21B6] hover:bg-[#4C1D95] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải 1 file HTML</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg border border-[#E5DDD0] bg-white text-[#1E1B18] hover:bg-[#F1EBE1] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5DDD0] bg-[#FAF7F2] px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => handleJumpToRegion('kinh-thanh')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1B18] hover:bg-[#F1EBE1]"
            >
              Kinh thành &amp; Sông Hương
            </button>
            <button
              type="button"
              onClick={() => handleJumpToRegion('lang-tam')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1B18] hover:bg-[#F1EBE1]"
            >
              Lăng tẩm &amp; Đồi núi
            </button>
            <button
              type="button"
              onClick={() => handleJumpToRegion('pha-bien')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1B18] hover:bg-[#F1EBE1]"
            >
              Phá Tam Giang &amp; Biển
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('am-thuc')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E1B18] hover:bg-[#F1EBE1]"
            >
              Góc Ẩm thực đặc sắc
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('do-vui')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#5B21B6] hover:bg-[#F1EBE1]"
            >
              Trò chơi đố vui
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleExportHtml();
              }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#5B21B6] text-white text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Tải 1 file HTML duy nhất</span>
            </button>
          </div>
        )}
      </header>

      {/* Download Confirmation Toast */}
      {exportNotice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#1E1B18] text-white text-sm font-medium shadow-lg"
        >
          <Check className="w-4 h-4 text-[#34D399]" />
          <span>Đã tải xuống tệp HTML hoàn chỉnh: kham-pha-hue-du-lich-am-thuc.html</span>
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section id="gioi-thieu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-semibold text-[#5B21B6] tracking-wide mb-3">
                Thừa Thiên Huế · Cẩm nang Du lịch &amp; Ẩm thực cho Học sinh và Du khách
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1E1B18] leading-[1.08] text-balance mb-5">
                Khám phá vẻ đẹp Cố đô &amp; tinh hoa ẩm thực xứ Huế
              </h1>
              <p className="text-base sm:text-[17px] text-[#5C534A] leading-relaxed max-w-xl mb-7">
                Cùng dạo bước qua Ngọ Môn uy nghi, nghe tiếng chuông chùa Thiên Mụ bên dòng Hương Giang, đón bình minh trên Đầm Chuồn và khám phá bí quyết chế biến những món đặc sản trứ danh của đất Thần Kinh.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleJumpToSection('kham-pha')}
                  className="px-6 py-3.5 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Bắt đầu hành trình</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpToSection('do-vui')}
                  className="px-5 py-3.5 rounded-lg border border-[#E5DDD0] bg-white hover:bg-[#F1EBE1] text-[#1E1B18] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Thử tài Thổ địa
                </button>
              </div>
            </div>

            {/* Right Framed Media */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#E5DDD0] bg-[#F1EBE1]">
                <ResilientImage
                  src={HERO_IMAGE_URL}
                  alt="Cổng Ngọ Môn tại Đại Nội Huế lúc hoàng hôn"
                  svgScene="citadel"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-medium text-white/85">
                    Quần thể Di tích Cố đô Huế · Di sản Văn hóa Thế giới
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-semibold">
                    Ngọ Môn &amp; Hồ Ngoại Kim Thủy lúc chiều tà
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Quick Heritage Strip */}
          <div className="mt-10 pt-8 border-t border-[#E5DDD0] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-3xl font-bold text-[#4C1D95] tabular-nums">06</p>
              <p className="text-sm font-semibold text-[#1E1B18] mt-1">Địa danh tiêu biểu</p>
              <p className="text-xs text-[#5C534A] mt-0.5">Từ Kinh thành đến biển Lăng Cô</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#B45309] tabular-nums">360°</p>
              <p className="text-sm font-semibold text-[#1E1B18] mt-1">Góc nhìn mô hình 3D</p>
              <p className="text-xs text-[#5C534A] mt-0.5">Xoay &amp; thu phóng trực tiếp</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#4C1D95] tabular-nums">05</p>
              <p className="text-sm font-semibold text-[#1E1B18] mt-1">Đặc sản trứ danh</p>
              <p className="text-xs text-[#5C534A] mt-0.5">Kèm hướng dẫn cách làm &amp; địa chỉ</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#B45309] tabular-nums">05</p>
              <p className="text-sm font-semibold text-[#1E1B18] mt-1">Câu hỏi Thổ địa</p>
              <p className="text-xs text-[#5C534A] mt-0.5">Trắc nghiệm chấm điểm tức thì</p>
            </div>
          </div>
        </section>

        {/* Main Interactive Exploration Section */}
        <section
          id="kham-pha"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-[#E5DDD0]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#5B21B6] tracking-wide mb-2">
                Khu vực Khám phá tương tác · Lọc theo vùng không tải lại trang
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18] text-balance">
                Hành trình qua các miền di sản Huế
              </h2>
            </div>

            {/* Interactive Region Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1 p-1.5 bg-[#F1EBE1] rounded-xl border border-[#E5DDD0] self-start lg:self-auto"
              role="tablist"
              aria-label="Lọc địa danh theo khu vực"
            >
              {REGION_TABS.map((tab) => {
                const isActive = activeRegion === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRegion(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#5B21B6] text-white shadow-xs'
                        : 'text-[#5C534A] hover:text-[#1E1B18] hover:bg-white/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredDestinations.map((dest) => (
              <article
                key={dest.id}
                className="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] bg-[#F1EBE1] overflow-hidden">
                  <ResilientImage
                    src={dest.imageUrl}
                    alt={dest.name}
                    svgScene={dest.svgScene}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs text-[#5C534A] font-medium mb-1.5">
                      {dest.regionLabel} <span aria-hidden="true">·</span> Di sản Huế
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#1E1B18] leading-snug mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-[#5C534A] leading-relaxed mb-4">
                      {dest.shortDescription}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-[#E5DDD0] text-xs">
                      <div className="flex items-start gap-2 text-[#3C3630]">
                        <Compass className="w-4 h-4 text-[#5B21B6] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#1E1B18]">Điểm tham quan nổi bật: </span>
                          <span>{dest.highlightSpot}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-[#3C3630]">
                        <Utensils className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#1E1B18]">Đặc sản phải thử: </span>
                          <span>{dest.mustTryDish}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalPayload({ kind: 'destination', item: dest })}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Box className="w-4 h-4" />
                    <span>Xem chi tiết &amp; Góc nhìn 3D</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Culinary Corner Section */}
        <section
          id="am-thuc"
          className="bg-[#F1EBE1] border-t border-[#E5DDD0] py-16 sm:py-22"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#B45309] tracking-wide mb-2">
                Góc Ẩm thực đặc sắc · Hương vị Cố đô &amp; Địa chỉ thưởng thức
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18] text-balance">
                Những món ngon làm nên linh hồn xứ Huế
              </h2>
              <p className="text-[#5C534A] mt-2 text-base">
                Từ tô bún bò nóng hổi buổi sớm đến gánh chè hẻm ngọt lành đêm khuya, mỗi món ăn là một câu chuyện về sự tinh tế của người Huế.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {CULINARY_SPOTS.map((dish) => (
                <article
                  key={dish.id}
                  className="bg-white border border-[#E5DDD0] rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#FAF7F2] overflow-hidden">
                    <ResilientImage
                      src={dish.imageUrl}
                      alt={dish.name}
                      svgScene={dish.svgScene}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-xs text-[#B45309] font-medium mb-1.5">
                        {dish.categoryLabel} <span aria-hidden="true">·</span> Ẩm thực Huế
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#1E1B18] leading-snug mb-2">
                        {dish.name}
                      </h3>
                      <p className="text-sm text-[#5C534A] leading-relaxed mb-4">
                        {dish.shortSummary}
                      </p>

                      <div className="pt-4 border-t border-[#E5DDD0] space-y-2">
                        <p className="text-xs font-semibold text-[#1E1B18] inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#5B21B6]" />
                          Địa điểm thưởng thức tại Huế:
                        </p>
                        <ul className="space-y-1.5 text-xs text-[#3C3630]">
                          {dish.recommendedPlaces.slice(0, 2).map((place, idx) => (
                            <li key={idx}>
                              <span className="font-semibold text-[#1E1B18]">{place.name}</span>
                              <span className="text-[#5C534A]"> — {place.address}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalPayload({ kind: 'culinary', item: dish })}
                      className="w-full py-2.5 px-4 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] hover:bg-[#5B21B6] hover:text-white hover:border-[#5B21B6] text-[#1E1B18] text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span>Xem công thức, mẹo ăn &amp; 3D</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mini-game Quiz Section */}
        <QuizSection />
      </main>

      {/* Footer — Student Learning Project Attribution */}
      <footer className="border-t border-[#E5DDD0] bg-[#FAF7F2] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-bold text-[#4C1D95]">Huế Di Sản</p>
            <p className="text-sm text-[#3C3630] mt-1">
              Dự án học tập của học sinh — Chủ đề: Khám phá Du lịch và Ẩm thực tỉnh Thừa Thiên Huế.
            </p>
            <p className="text-xs text-[#5C534A] mt-1">
              Nội dung phục vụ mục đích học tập, tìm hiểu văn hóa địa phương và trải nghiệm du lịch xanh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5C534A]">
            <button
              type="button"
              onClick={() => handleJumpToSection('kham-pha')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 cursor-pointer"
            >
              Khám phá địa danh
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleJumpToSection('am-thuc')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 cursor-pointer"
            >
              Góc Ẩm thực
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleJumpToSection('do-vui')}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 cursor-pointer"
            >
              Thử tài Thổ địa
            </button>
            <button
              type="button"
              onClick={handleExportHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5DDD0] bg-white text-[#1E1B18] hover:bg-[#F1EBE1] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#5B21B6]" />
              <span>Xuất 1 file HTML</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Detail Modal with Three.js 3D Viewer */}
      <DetailModal payload={modalPayload} onClose={() => setModalPayload(null)} />
    </div>
  );
}
