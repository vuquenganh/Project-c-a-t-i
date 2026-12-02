import React, { useEffect, useState } from 'react';
import {
  X,
  Box,
  Image as ImageIcon,
  Landmark,
  Utensils,
  Compass,
  MapPin,
  ChefHat,
  Sparkles,
} from 'lucide-react';
import { CulinaryItem, DestinationItem } from '../data/hueData';
import { ThreeSceneViewer } from './ThreeSceneViewer';
import { ResilientImage } from './ResilientImage';

export type DetailModalPayload =
  | { kind: 'destination'; item: DestinationItem }
  | { kind: 'culinary'; item: CulinaryItem };

interface DetailModalProps {
  payload: DetailModalPayload | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ payload, onClose }) => {
  const [visualTab, setVisualTab] = useState<'3d' | 'photo'>('3d');
  const [contentTab, setContentTab] = useState<'info' | 'dish'>('info');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    setVisualTab('3d');
    setContentTab('info');
    setTilt({ rx: 0, ry: 0 });
  }, [payload]);

  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  const isDest = payload.kind === 'destination';
  const title = payload.item.name;
  const subtitle = isDest ? payload.item.subtitle : payload.item.categoryLabel;

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1E1B18]/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FAF7F2] border border-[#E5DDD0] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#FAF7F2] border-b border-[#E5DDD0]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5C534A] truncate">
              {isDest ? `${payload.item.regionLabel} · Di sản Huế` : `Ẩm thực Huế · ${payload.item.categoryLabel}`}
            </p>
            <h3
              id="modal-detail-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B18] leading-tight truncate"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-lg border border-[#E5DDD0] bg-white text-[#1E1B18] hover:bg-[#F1EBE1] transition-colors shrink-0 cursor-pointer"
            aria-label="Đóng cửa sổ chi tiết"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7">
          {/* Left Column: 3D 360° Viewport & Photo Tilt Switcher */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-[#F1EBE1] rounded-lg border border-[#E5DDD0]">
                <button
                  type="button"
                  onClick={() => setVisualTab('3d')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                    visualTab === '3d'
                      ? 'bg-white text-[#5B21B6] shadow-xs'
                      : 'text-[#5C534A] hover:text-[#1E1B18]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  Góc nhìn 3D 360°
                </button>
                <button
                  type="button"
                  onClick={() => setVisualTab('photo')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                    visualTab === 'photo'
                      ? 'bg-white text-[#5B21B6] shadow-xs'
                      : 'text-[#5C534A] hover:text-[#1E1B18]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Ảnh minh họa
                </button>
              </div>
              <span className="text-xs text-[#5C534A] hidden sm:inline">{subtitle}</span>
            </div>

            {visualTab === '3d' ? (
              <ThreeSceneViewer
                sceneType={payload.item.scene3DType}
                caption={payload.item.modelCaption}
              />
            ) : (
              <div
                className="relative w-full h-80 sm:h-[420px] rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#F1EBE1]"
                style={{ perspective: '1000px' }}
                onMouseMove={handlePhotoMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              >
                <div
                  className="w-full h-full transition-transform duration-150 ease-out"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`,
                  }}
                >
                  <ResilientImage
                    src={payload.item.imageUrl}
                    alt={title}
                    svgScene={payload.item.svgScene}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-3 left-3 bg-[#FAF7F2]/95 border border-[#E5DDD0] px-3 py-1.5 rounded-lg text-xs text-[#1E1B18]">
                  Di chuột trên ảnh để cảm nhận hiệu ứng chiều sâu 3D
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Cultural / Culinary Deep Dive */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {isDest ? (
              <>
                <div className="flex items-center gap-2 border-b border-[#E5DDD0] pb-3">
                  <button
                    type="button"
                    onClick={() => setContentTab('info')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                      contentTab === 'info'
                        ? 'bg-[#5B21B6] text-white'
                        : 'bg-[#F1EBE1] text-[#5C534A] hover:text-[#1E1B18]'
                    }`}
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    Lịch sử, Kiến trúc & Mẹo đi
                  </button>
                  <button
                    type="button"
                    onClick={() => setContentTab('dish')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                      contentTab === 'dish'
                        ? 'bg-[#5B21B6] text-white'
                        : 'bg-[#F1EBE1] text-[#5C534A] hover:text-[#1E1B18]'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    Đặc sản: {payload.item.mustTryDish}
                  </button>
                </div>

                {contentTab === 'info' ? (
                  <div className="space-y-5 text-sm leading-relaxed text-[#1E1B18]">
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#4C1D95] mb-1.5">
                        Lịch sử & Giá trị văn hóa
                      </h4>
                      <p className="text-[#3C3630]">{payload.item.historyCulture}</p>
                    </div>

                    <div className="pt-4 border-t border-[#E5DDD0]">
                      <h4 className="font-display text-xl font-bold text-[#4C1D95] mb-1.5">
                        Điểm nhấn kiến trúc & cảnh quan
                      </h4>
                      <p className="text-[#3C3630]">{payload.item.architectureNote}</p>
                      <p className="mt-2 text-xs text-[#5C534A]">
                        Điểm tham quan chính: {payload.item.highlightSpot}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5DDD0]">
                      <h4 className="font-display text-xl font-bold text-[#B45309] mb-2 inline-flex items-center gap-1.5">
                        <Compass className="w-4 h-4" />
                        Mẹo du lịch dành cho học sinh & du khách
                      </h4>
                      <ul className="space-y-2 text-[#3C3630]">
                        {payload.item.travelTips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#5B21B6] mt-0.5 tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 text-sm leading-relaxed text-[#1E1B18]">
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#4C1D95] mb-1">
                        {payload.item.dishGuide.dishName}
                      </h4>
                      <p className="text-[#3C3630]">{payload.item.dishGuide.flavorProfile}</p>
                      <p className="mt-2 text-xs text-[#5C534A]">
                        Nguyên liệu chính: {payload.item.dishGuide.keyIngredients.join(' · ')}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E5DDD0]">
                      <h5 className="font-semibold text-[#1E1B18] mb-2 inline-flex items-center gap-1.5">
                        <ChefHat className="w-4 h-4 text-[#B45309]" />
                        Cách làm đơn giản tại nhà
                      </h5>
                      <ol className="space-y-2 text-[#3C3630]">
                        {payload.item.dishGuide.simpleSteps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#B45309] mt-0.5 tabular-nums">
                              B{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="pt-3 border-t border-[#E5DDD0]">
                      <h5 className="font-semibold text-[#1E1B18] mb-1">Cách thưởng thức ngon nhất</h5>
                      <p className="text-[#3C3630]">{payload.item.dishGuide.howToEnjoy}</p>
                    </div>

                    <div className="pt-3 border-t border-[#E5DDD0]">
                      <h5 className="font-semibold text-[#1E1B18] mb-1 inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#5B21B6]" />
                        Gợi ý nơi thưởng thức
                      </h5>
                      <p className="text-[#3C3630]">{payload.item.dishGuide.localSpots.join(' · ')}</p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Culinary Item View */
              <div className="space-y-4 text-sm leading-relaxed text-[#1E1B18]">
                <div>
                  <h4 className="font-display text-xl font-bold text-[#4C1D95] mb-1">
                    Mô tả hương vị đặc trưng
                  </h4>
                  <p className="text-[#3C3630]">{payload.item.flavorProfile}</p>
                  <p className="mt-2 text-xs text-[#5C534A]">
                    Thành phần tiêu biểu: {payload.item.signatureIngredients.join(' · ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5DDD0]">
                  <h4 className="font-display text-xl font-bold text-[#4C1D95] mb-2 inline-flex items-center gap-1.5">
                    <ChefHat className="w-4 h-4 text-[#B45309]" />
                    Hướng dẫn cách làm đơn giản nhất
                  </h4>
                  <ol className="space-y-2 text-[#3C3630]">
                    {payload.item.simpleRecipeSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#5B21B6] mt-0.5 tabular-nums">
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-3 border-t border-[#E5DDD0]">
                  <h4 className="font-semibold text-[#1E1B18] mb-1 inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#B45309]" />
                    Cách thưởng thức & Mẹo du lịch
                  </h4>
                  <p className="text-[#3C3630]">{payload.item.howToEnjoy}</p>
                  <p className="text-xs text-[#5C534A] mt-1.5">{payload.item.travelTip}</p>
                </div>

                <div className="pt-3 border-t border-[#E5DDD0]">
                  <h4 className="font-semibold text-[#1E1B18] mb-2 inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#5B21B6]" />
                    Địa điểm thưởng thức tại Huế
                  </h4>
                  <ul className="space-y-2">
                    {payload.item.recommendedPlaces.map((place, idx) => (
                      <li key={idx} className="bg-[#F1EBE1]/70 rounded-lg p-2.5 border border-[#E5DDD0]">
                        <p className="font-semibold text-[#1E1B18]">
                          {place.name} <span className="font-normal text-[#5C534A]">· {place.address}</span>
                        </p>
                        <p className="text-xs text-[#5C534A] mt-0.5">{place.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
