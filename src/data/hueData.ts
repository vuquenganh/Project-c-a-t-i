export type RegionId = 'all' | 'kinh-thanh' | 'lang-tam' | 'pha-bien';

export type Scene3DType =
  | 'citadel'
  | 'pagoda'
  | 'tomb'
  | 'hills'
  | 'lagoon'
  | 'bay'
  | 'bun-bo'
  | 'banh-beo'
  | 'com-hen'
  | 'nem-lui'
  | 'che-hue';

export type SvgSceneKey =
  | 'citadel'
  | 'pagoda'
  | 'tomb'
  | 'hills'
  | 'lagoon'
  | 'bay'
  | 'bun-bo'
  | 'banh-beo'
  | 'com-hen'
  | 'nem-lui'
  | 'che-hue';

export interface DishGuide {
  dishName: string;
  flavorProfile: string;
  keyIngredients: string[];
  simpleSteps: string[];
  howToEnjoy: string;
  localSpots: string[];
}

export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  regionId: Exclude<RegionId, 'all'>;
  regionLabel: string;
  highlightSpot: string;
  mustTryDish: string;
  shortDescription: string;
  imageUrl?: string;
  svgScene: SvgSceneKey;
  scene3DType: Scene3DType;
  modelCaption: string;
  historyCulture: string;
  architectureNote: string;
  travelTips: string[];
  dishGuide: DishGuide;
}

export interface CulinaryItem {
  id: string;
  name: string;
  categoryLabel: string;
  shortSummary: string;
  flavorProfile: string;
  signatureIngredients: string[];
  recommendedPlaces: { name: string; address: string; note: string }[];
  simpleRecipeSteps: string[];
  howToEnjoy: string;
  travelTip: string;
  imageUrl?: string;
  svgScene: SvgSceneKey;
  scene3DType: Scene3DType;
  modelCaption: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const REGION_TABS: { id: RegionId; label: string }[] = [
  { id: 'all', label: 'Tất cả điểm đến' },
  { id: 'kinh-thanh', label: 'Kinh thành & Sông Hương' },
  { id: 'lang-tam', label: 'Lăng tẩm & Đồi núi' },
  { id: 'pha-bien', label: 'Phá Tam Giang & Biển' },
];

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_hue_imperial_citadel_1796175689226.jpg';

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dai-noi-hue',
    name: 'Đại Nội Huế & Ngọ Môn',
    subtitle: 'Trái tim Di sản Văn hóa Thế giới UNESCO',
    regionId: 'kinh-thanh',
    regionLabel: 'Kinh thành & Sông Hương',
    highlightSpot: 'Ngọ Môn, Điện Thái Hòa, Tử Cấm Thành, Hiển Lâm Các',
    mustTryDish: 'Bánh bèo - Nậm - Lọc cung đình',
    shortDescription:
      'Quần thể kiến trúc hoàng cung triều Nguyễn uy nghi bên dòng sông Hương, lưu giữ nguyên vẹn nghệ thuật cung đình và phong thủy Á Đông.',
    imageUrl: '/src/assets/images/hero_hue_imperial_citadel_1796175689226.jpg',
    svgScene: 'citadel',
    scene3DType: 'citadel',
    modelCaption: 'Mô hình 3D Lầu Ngũ Phụng — Cổng Ngọ Môn & hồ sen ngoại kim thủy',
    historyCulture:
      'Khởi công năm 1804 dưới thời vua Gia Long và hoàn thiện dưới triều Minh Mạng, Đại Nội gồm Hoàng Thành và Tử Cấm Thành là nơi sinh hoạt, thiết triều của 13 vị vua nhà Nguyễn suốt 143 năm. Ngọ Môn với 5 cửa vòm và lầu Ngũ Phụng lợp ngói lưu ly vàng là biểu tượng quyền uy và nghệ thuật ghép sành sứ, chạm khắc gỗ tinh xảo bậc nhất Việt Nam.',
    architectureNote:
      'Bố cục đăng đối theo trục Bắc – Nam hướng ra sông Hương, lấy núi Ngự Bình làm tiền án và hai cồn Dã Viên, Cồn Hến làm Tả Thanh Long – Hữu Bạch Hổ.',
    travelTips: [
      'Nên đi vào sáng sớm (7h30–9h30) để đón nắng nhẹ chụp ảnh Ngọ Môn và tránh nắng gắt buổi trưa.',
      'Học sinh và sinh viên nhớ mang thẻ học sinh/sinh viên hoặc căn cước để được áp dụng giá vé ưu đãi tham quan di tích.',
      'Kết hợp nghe Nhã nhạc cung đình Huế tại Nhà hát Duyệt Thị Đường trong khuôn viên Đại Nội.',
    ],
    dishGuide: {
      dishName: 'Bánh bèo chén - Bánh nậm - Bánh lọc',
      flavorProfile:
        'Bột gạo thanh mịn tan nhẹ hòa quyện cùng tôm chấy vàng rộm, da heo chiên giòn và nước mắm ớt ngọt dịu chuẩn vị Cố đô.',
      keyIngredients: ['Bột gạo tẻ', 'Bột năng', 'Tôm đất tươi', 'Mỡ hành', 'Nước mắm ớt tỏi'],
      simpleSteps: [
        'Hòa bột gạo với nước theo tỷ lệ 1:2, để nghỉ 30 phút rồi đổ vào từng chén sứ nhỏ hấp cách thủy 7 phút.',
        'Làm tôm chấy bằng cách giã nhuyễn tôm luộc rồi rang khô trên chảo nhỏ lửa cùng chút dầu điều.',
        'Phết mỡ hành, rắc tôm chấy, tóp mỡ giòn lên mặt bánh bèo; pha nước mắm đường loãng ấm để chan trực tiếp.',
      ],
      howToEnjoy:
        'Dùng thìa tre hoặc muỗng nhỏ xắn gọn bánh trong từng chén sứ, chan ngập nước mắm ngọt nhẹ kèm ớt xanh giã nhỏ để cảm nhận độ mềm mịn.',
      localSpots: ['Quán Bà Đỏ (08 Nguyễn Bỉnh Khiêm)', 'Khu ẩm thực quanh cửa Thượng Tứ'],
    },
  },
  {
    id: 'chua-thien-mu',
    name: 'Chùa Thiên Mụ',
    subtitle: 'Đệ nhất cổ tự bên đồi Hà Khê',
    regionId: 'kinh-thanh',
    regionLabel: 'Kinh thành & Sông Hương',
    highlightSpot: 'Tháp Phước Duyên 7 tầng, Đại Hồng Chung, Bến thuyền sông Hương',
    mustTryDish: 'Cơm hến & Đậu phụ làng Chuồn',
    shortDescription:
      'Ngôi chùa hơn 400 năm tuổi soi bóng xuống dòng Hương Giang thơ mộng, gắn liền với tiếng chuông ngân và biểu tượng văn hóa đất Thần Kinh.',
    imageUrl: '/src/assets/images/hue_thien_mu_pagoda_1796175688908.jpg',
    svgScene: 'pagoda',
    scene3DType: 'pagoda',
    modelCaption: 'Mô hình 3D Tháp Phước Duyên 7 tầng hình bát giác hướng sông Hương',
    historyCulture:
      'Chùa được chúa Nguyễn Hoàng khởi dựng năm 1601 sau truyền thuyết bà lão áo đỏ tiên tri nơi đồi Hà Khê tụ khí linh thiêng. Tháp Phước Duyên cao 21 mét gồm 7 tầng hình bát giác xây năm 1844 dưới thời vua Thiệu Trị đã trở thành hình ảnh đại diện không chính thức cho xứ Huế trong thơ ca và hội họa.',
    architectureNote:
      'Tòa tháp thu nhỏ dần từ dưới lên trên với mỗi tầng thờ một vị Phật, phía trước là hương án đá và hai bên là đình Phương Trượng, bia đá cổ.',
    travelTips: [
      'Đi thuyền rồng xuôi dòng sông Hương từ bến Tòa Khâm lên chùa Thiên Mụ vào lúc 16h30 để ngắm hoàng hôn trên sông.',
      'Trang phục lịch sự, kín đáo khi bước vào khu vực điện Đại Hùng và giữ không gian yên tĩnh.',
      'Ghé ven đường Kim Long gần chùa để thưởng thức bánh ướt thịt nướng và chè bắp Cồn Hến.',
    ],
    dishGuide: {
      dishName: 'Cơm hến trứ danh',
      flavorProfile:
        'Bùng nổ đủ vị mặn, ngọt, cay, bùi, giòn từ hến xào sả ớt, tóp mỡ, đậu phộng rang, rau sống thái sợi và nước hến nóng hổi.',
      keyIngredients: ['Cơm nguội dẻo', 'Hến sông Hương', 'Mắm ruốc Huế', 'Bạc hà, bắp chuối bào', 'Đậu phộng & tóp mỡ'],
      simpleSteps: [
        'Luộc hến sạch cát, chắt riêng phần nước luộc trong làm nước dùng nêm gừng đập dập.',
        'Phi thơm hành tỏi, xào thịt hến cùng miến, măng khô thái chỉ và chút mắm ruốc.',
        'Xếp cơm nguội vào tô, phủ rau sống bào mịn, hến xào, đậu phộng, tóp mỡ rồi chan nước hến nóng.',
      ],
      howToEnjoy:
        'Trộn đều tất cả nguyên liệu để cơm nguội thấm nước hến ấm và vị cay nồng đặc trưng của tương ớt Huế.',
      localSpots: ['Quán Hoa Đông (Cồn Hến)', 'Các quán dọc đường Trương Định & Kim Long'],
    },
  },
  {
    id: 'lang-khai-dinh',
    name: 'Lăng Khải Định',
    subtitle: 'Tuyệt tác giao thoa kiến trúc Đông – Tây',
    regionId: 'lang-tam',
    regionLabel: 'Lăng tẩm & Đồi núi',
    highlightSpot: 'Cung Thiên Định, Bức tranh Cửu Long Ẩn Vân, Tượng chầu đá xanh',
    mustTryDish: 'Bún bò Huế chuẩn vị sả ruốc',
    shortDescription:
      'Công trình lăng tẩm độc đáo nhất triều Nguyễn tọa lạc trên triền núi Châu Chữ, nổi bật với nghệ thuật khảm sành sứ thủy tinh rực rỡ.',
    imageUrl: '/src/assets/images/hue_khai_dinh_tomb_1796175687876.jpg',
    svgScene: 'tomb',
    scene3DType: 'tomb',
    modelCaption: 'Mô hình 3D bậc thang rồng chầu & Cung Thiên Định trên sườn núi Châu Chữ',
    historyCulture:
      'Xây dựng trong 11 năm (1920–1931), Ứng Lăng (Lăng Khải Định) kết hợp táo bạo giữa bê tông cốt thép phương Tây, nét Gothic, Ấn Độ giáo với họa tiết rồng phượng truyền thống Việt Nam. Bên trong Cung Thiên Định là kỹ thuật ghép mảnh sành sứ, thủy tinh màu tạo nên những bức phù điêu sống động trường tồn qua hàng thế kỷ.',
    architectureNote:
      'Gồm 127 bậc cấp đá uốn lượn lên 5 tầng sân, nổi bật với hàng tượng quan văn võ bằng đá xanh tạc theo tỷ lệ người thật.',
    travelTips: [
      'Mang giày thể thao thoải mái vì đường tham quan có nhiều bậc thang dốc nối tiếp nhau.',
      'Hãy ngẩng nhìn trần Cung Thiên Định để chiêm ngưỡng bức bích họa “Cửu Long Ẩn Vân” được vẽ bằng chân của nghệ nhân Phan Văn Tánh.',
      'Có thể mua vé tuyến gộp Đại Nội – Lăng Minh Mạng – Lăng Khải Định để tiết kiệm chi phí.',
    ],
    dishGuide: {
      dishName: 'Bún bò Huế truyền thống',
      flavorProfile:
        'Nước dùng ngọt thanh từ xương bò hầm kết hợp hương thơm dậy mùi của sả cây, mắm ruốc Huế và sắc cam óng ả từ dầu điều.',
      keyIngredients: ['Bắp bò & giò heo', 'Sả tươi đập dập', 'Mắm ruốc Huế', 'Chả cua', 'Bún sợi to & rau ghém'],
      simpleSteps: [
        'Hầm xương ống bò và giò heo cùng sả cây đập dập, hành tây nướng trong 2–3 giờ, vớt bọt kỹ.',
        'Hòa tan 2 thìa mắm ruốc Huế với nước lạnh, gạn lấy phần nước trong cho vào nồi cùng dầu màu điều.',
        'Trụng bún sợi to, xếp thịt bắp bò thái mỏng, chả cua, hành ngò rồi chan nước dùng sôi sục.',
      ],
      howToEnjoy:
        'Vắt thêm lát chanh tươi, thêm bắp chuối bào và rau thơm; ai ăn cay có thể cho thêm một ít sa tế ớt Huế.',
      localSpots: ['Bún bò Bà Tuyết (47 Nguyễn Công Trứ)', 'Bún bò O Phượng (24 Nguyễn Khuyến)'],
    },
  },
  {
    id: 'doi-vong-canh',
    name: 'Đồi Vọng Cảnh & Rừng Thông Thiên An',
    subtitle: 'Ban công xanh ngắm khúc uốn sông Hương',
    regionId: 'lang-tam',
    regionLabel: 'Lăng tẩm & Đồi núi',
    highlightSpot: 'Mũi đồi ngắm hoàng hôn, Rừng thông xanh mát, Làng hương Thủy Xuân',
    mustTryDish: 'Nem lụi nướng than hoa & Chè Huế',
    shortDescription:
      'Ngọn đồi cao 43 mét nơi sông Hương uốn lượn mềm mại như dải lụa giữa rừng thông vi vu, điểm dừng chân lý tưởng cho học sinh dã ngoại.',
    svgScene: 'hills',
    scene3DType: 'hills',
    modelCaption: 'Mô hình 3D Đồi Vọng Cảnh xanh mát ôm trọn khúc uốn sông Hương',
    historyCulture:
      'Xưa kia, các vị vua triều Nguyễn thường chọn Đồi Vọng Cảnh làm nơi dừng chân ngắm cảnh sơn thủy hữu tình. Từ đỉnh đồi, du khách thu trọn vào tầm mắt ngã ba Tuần – nơi hai nhánh Tả Trạch và Hữu Trạch hợp lưu thành dòng Hương Giang xanh biếc chảy về thành phố.',
    architectureNote:
      'Cảnh quan thiên nhiên mở với thảm thông cổ thụ, không khí trong lành và góc nhìn 270 độ hướng về dãy Trường Sơn và khu lăng tẩm phía Tây Nam.',
    travelTips: [
      'Thời điểm đẹp nhất là buổi sáng sớm có sương nhẹ hoặc chiều muộn từ 16h30–17h45 ngắm hoàng hôn.',
      'Ngay dưới chân đường lên đồi là Làng hương Thủy Xuân rực rỡ sắc màu, rất phù hợp chụp ảnh lưu niệm.',
      'Giữ gìn vệ sinh chung, không xả rác hoặc đốt lửa trong khu vực rừng thông.',
    ],
    dishGuide: {
      dishName: 'Nem lụi Huế & Nước lèo đậu phộng',
      flavorProfile:
        'Thịt heo nướng xém cạnh thơm lừng hương sả, cuốn cùng rau sống, khế chua và chấm thứ nước lèo sệt béo bùi vị gan – đậu phộng.',
      keyIngredients: ['Thịt heo xay lẫn mỡ', 'Sả cây làm xiên', 'Bánh tráng mỏng', 'Đậu phộng, mè rang', 'Chuối chát & khế chua'],
      simpleSteps: [
        'Quết nhuyễn thịt heo với hành tỏi băm, tiêu, nước mắm rồi bọc chặt quanh thân cây sả tươi.',
        'Nướng nem trên bếp than hồng (hoặc nồi chiên không dầu 180°C trong 15 phút) đến khi vàng thơm.',
        'Nấu nước lèo từ đậu phộng xay, tương đậu, thịt băm và gia vị đến khi sánh mịn.',
      ],
      howToEnjoy:
        'Rút cây sả, đặt nem vào bánh tráng cùng xà lách, khế chua, chuối chát, cuộn tròn rồi chấm ngập chén nước lèo nóng.',
      localSpots: ['Nem lụi Tài Phú (02 Điện Biên Phủ)', 'Nem lụi Bà Tý (81 Đào Duy Từ)'],
    },
  },
  {
    id: 'dam-chuon-tam-giang',
    name: 'Đầm Chuồn — Phá Tam Giang',
    subtitle: 'Hệ đầm phá nước lợ lớn nhất Đông Nam Á',
    regionId: 'pha-bien',
    regionLabel: 'Phá Tam Giang & Biển',
    highlightSpot: 'Nhà chồ trên mặt nước, Chợ sớm Đầm Chuồn, Hoàng hôn phá Tam Giang',
    mustTryDish: 'Bánh khoái cá kình & Hải sản đầm phá',
    shortDescription:
      'Không gian sông nước bao la nơi trời và nước giao hòa sắc vàng rực rỡ mỗi bình minh, lưu giữ nhịp sống chài lưới mộc mạc của ngư dân Huế.',
    imageUrl: '/src/assets/images/hue_tam_giang_lagoon_1796175688852.jpg',
    svgScene: 'lagoon',
    scene3DType: 'lagoon',
    modelCaption: 'Mô hình 3D Nhà chồ tre nứa, thuyền nan & nò sáo trên Đầm Chuồn',
    historyCulture:
      'Trải dài gần 70 km dọc theo 4 huyện và thành phố của Thừa Thiên Huế, hệ đầm phá Tam Giang – Cầu Hai là vùng sinh thái nước lợ đặc biệt giàu đa dạng sinh học. Đầm Chuồn (thuộc xã Phú An) nổi tiếng với những căn nhà chồ bằng tre dựng giữa mặt phá, những hàng nò sáo đánh cá và phiên chợ thủy sản tấp nập lúc 5 giờ sáng.',
    architectureNote:
      'Cầu tre uốn lượn nối các nhà chồ giữa làn nước lợ phản chiếu ánh mặt trời, tạo nên khung cảnh yên bình hiếm có.',
    travelTips: [
      'Đi từ trung tâm Huế khoảng 12 km về hướng Đông; nên xuất phát lúc 5h00 sáng để ngắm bình minh hoặc 16h30 ngắm hoàng hôn.',
      'Có thể thuê thuyền gỗ cùng ngư dân trải nghiệm đổ nò sáo và chèo thuyền SUP trên mặt đầm êm.',
      'Nên hỏi giá thuyền và hải sản trước khi đặt món tại các nhà chồ để có trải nghiệm trọn vẹn.',
    ],
    dishGuide: {
      dishName: 'Bánh khoái cá kình Đầm Chuồn',
      flavorProfile:
        'Vỏ bánh bột gạo nghệ giòn rụm ôm trọn chú cá kình tươi ngọt thịt vừa đánh bắt từ đầm, ăn kèm rau sống và nước mắm ớt tỏi.',
      keyIngredients: ['Cá kình tươi nguyên con', 'Bột gạo pha bột nghệ', 'Giá đỗ & hành lá', 'Rau thơm', 'Nước mắm chua ngọt'],
      simpleSteps: [
        'Làm sạch cá kình tươi, để nguyên con giữ độ ngọt tự nhiên; pha bột gạo với nước, chút bột nghệ và hành lá.',
        'Đổ dầu nóng vào chảo nhỏ, đặt cá kình chiên sơ rồi rưới bột phủ đều cùng giá đỗ.',
        'Đậy vung 2 phút cho cá chín tới và vỏ bánh vàng giòn hai mặt rồi gắp ra đĩa.',
      ],
      howToEnjoy:
        'Gắp từng miếng bánh nóng hổi cuốn với rau sống, chấm nước mắm ớt tỏi hoặc thưởng thức ngay tại nhà chồ giữa đầm lộng gió.',
      localSpots: ['Nhà chồ Đầm Chuồn (Xã Phú An, Phú Vang)', 'Khu ẩm thực Cầu Hai'],
    },
  },
  {
    id: 'vinh-lang-co',
    name: 'Vịnh Lăng Cô & Đèo Hải Vân',
    subtitle: 'Vịnh biển đẹp hàng đầu thế giới dưới chân đèo mây',
    regionId: 'pha-bien',
    regionLabel: 'Phá Tam Giang & Biển',
    highlightSpot: 'Bãi biển Lăng Cô, Đầm Lập An, Đỉnh Hải Vân Quan',
    mustTryDish: 'Chè Huế thập cẩm & Hàu đầm Lập An',
    shortDescription:
      'Dải cát trắng hình lưỡi liềm ôm lấy làn nước xanh ngọc bích nằm giữa núi rừng Bạch Mã hùng vĩ và biển Đông bao la.',
    svgScene: 'bay',
    scene3DType: 'bay',
    modelCaption: 'Mô hình 3D Vịnh Lăng Cô xanh ngọc, bãi cát cong & cung đèo Hải Vân',
    historyCulture:
      'Nằm ở cực Nam tỉnh Thừa Thiên Huế, Lăng Cô từng được vua Khải Định ca ngợi là chốn bồng lai tiên cảnh và được Câu lạc bộ các vịnh biển đẹp nhất thế giới (Worldbays) vinh danh năm 2009. Ngay cạnh vịnh là Đầm Lập An phẳng lặng như gương và di tích Hải Vân Quan – “Thiên hạ đệ nhất hùng quan” trên đỉnh đèo.',
    architectureNote:
      'Địa hình giao thoa độc đáo giữa núi cao, đầm nước lợ, đường sắt Bắc – Nam uốn lượn ven sườn núi và bãi biển thoải dài hơn 10 km.',
    travelTips: [
      'Thời gian lý tưởng nhất để tham quan Lăng Cô là từ tháng 4 đến tháng 8 khi biển xanh trong và ít mưa.',
      'Trên đường đi, đừng quên dừng tại Hải Vân Quan để ngắm toàn cảnh vịnh Lăng Cô từ trên cao.',
      'Buổi chiều dạo bộ trên con đường cát rẽ nước giữa Đầm Lập An khi thủy triều rút.',
    ],
    dishGuide: {
      dishName: 'Chè Huế ngũ sắc & Hàu nướng Lập An',
      flavorProfile:
        'Chè Huế thanh mát với vị ngọt dịu của đường phèn, bùi béo hạt sen Bạch Liên, đậu ngự hòa cùng nước cốt dừa thơm ngậy.',
      keyIngredients: ['Hạt sen tươi Tịnh Tâm', 'Đậu ngự & đậu ván', 'Bột lọc bọc nhân', 'Đường phèn', 'Nước cốt dừa'],
      simpleSteps: [
        'Ninh mềm hạt sen hoặc đậu ngự trên lửa nhỏ cho bở tơi mà không nát hạt.',
        'Nấu nước đường phèn thanh nhẹ cùng lá dứa tạo hương thơm tự nhiên.',
        'Xếp từng lớp chè vào ly thủy tinh, thêm đá bào mịn và rưới nước cốt dừa béo ngậy lên trên.',
      ],
      howToEnjoy:
        'Trộn đều ly chè cùng đá bào để cảm nhận sự mát lạnh xua tan cái nắng miền Trung, hoặc gọi khay 6–10 ly chè nhỏ để nếm đủ hương vị.',
      localSpots: ['Chè Hẻm (01 Kiệt 29 Hùng Vương)', 'Các quán hải sản ven Đầm Lập An, Lăng Cô'],
    },
  },
];

export const CULINARY_SPOTS: CulinaryItem[] = [
  {
    id: 'mon-bun-bo-hue',
    name: 'Bún bò Huế',
    categoryLabel: 'Món chính trứ danh',
    shortSummary:
      'Linh hồn ẩm thực Cố đô với nước dùng hầm xương bò quyện sả cây, mắm ruốc Huế và dầu màu điều óng ả.',
    flavorProfile:
      'Đậm đà, cay nồng dịu nhẹ, thơm lừng mùi sả và mắm ruốc đặc trưng mà không nơi nào trộn lẫn được.',
    signatureIngredients: [
      'Bún sợi to dai mềm',
      'Thịt bắp bò, giò heo, tiết luộc',
      'Chả cua Huế vàng ươm',
      'Mắm ruốc Huế & sả tươi',
      'Rau muống chẻ, bắp chuối bào',
    ],
    recommendedPlaces: [
      {
        name: 'Bún bò Bà Tuyết',
        address: '47 Nguyễn Công Trứ, TP. Huế',
        note: 'Nước dùng thanh đậm chuẩn vị Huế, chả cua thơm béo.',
      },
      {
        name: 'Bún bò O Phượng',
        address: '24 Nguyễn Khuyến, TP. Huế',
        note: 'Phục vụ cả sáng và tối, được học sinh và du khách yêu thích.',
      },
      {
        name: 'Bún bò Mệ Kéo',
        address: '20 Bạch Đằng, TP. Huế',
        note: 'Quán gia truyền hơn 70 năm tuổi ngay gần bờ sông Đông Ba.',
      },
    ],
    simpleRecipeSteps: [
      'Rửa sạch xương bò và giò heo với muối gừng, chần qua nước sôi rồi ninh cùng 5 cây sả đập dập trong 2 tiếng.',
      'Pha 2 muỗng canh mắm ruốc Huế với nửa chén nước lạnh, để lắng cặn rồi chắt nước trong đổ vào nồi nước dùng.',
      'Phi thơm hành tím, tỏi, sả băm với dầu điều để tạo màu và cho vào nồi; nêm muối, đường phèn vừa miệng.',
      'Trụng bún vào tô, xếp thịt bò, chả cua, rau thơm và chan nước dùng nóng hổi.',
    ],
    howToEnjoy:
      'Ăn nóng vào buổi sáng, thêm một ít rau ghém tươi, vắt chanh và gia giảm ớt chưng sa tế tùy khẩu vị.',
    travelTip: 'Tại Huế, một tô bún bò truyền thống có sợi bún vừa phải và giá rất thân thiện cho học sinh (25.000đ – 45.000đ).',
    imageUrl: '/src/assets/images/hue_bun_bo_cuisine_1796175690210.jpg',
    svgScene: 'bun-bo',
    scene3DType: 'bun-bo',
    modelCaption: 'Mô hình 3D Tô Bún bò Huế bằng gốm men lam kèm đũa tre',
  },
  {
    id: 'mon-banh-beo-nam-loc',
    name: 'Bánh bèo - Nậm - Lọc',
    categoryLabel: 'Tinh hoa bánh Huế',
    shortSummary:
      'Bộ ba món bánh dân dã nhưng cầu kỳ, thể hiện sự khéo léo và tinh tế của người phụ nữ đất Kinh kỳ.',
    flavorProfile:
      'Mềm mượt từ bột gạo, dai trong của bột lọc, bùi ngậy tôm thịt rim và vị nước mắm ớt ngọt thanh.',
    signatureIngredients: [
      'Bột gạo và bột lọc tinh',
      'Tôm đất sông Hương rim đỏ',
      'Thịt ba chỉ cắt hạt lựu',
      'Lá chuối xanh gói bánh',
      'Tóp mỡ & hành phi',
    ],
    recommendedPlaces: [
      {
        name: 'Quán Bánh bèo Bà Đỏ',
        address: '08 Nguyễn Bỉnh Khiêm, TP. Huế',
        note: 'Nổi tiếng lâu đời ngay khu vực Thành Nội, đủ các loại bánh Huế.',
      },
      {
        name: 'Quán Hàng Me',
        address: '12 Võ Thị Sáu, TP. Huế',
        note: 'Không gian sạch đẹp, bánh nóng hổi phục vụ theo mẹt hoặc đĩa.',
      },
      {
        name: 'Bánh lọc Mụ Cai',
        address: '475 Chi Lăng, TP. Huế',
        note: 'Bánh lọc gói lá chuối dẻo trong, nhân tôm thịt đậm đà.',
      },
    ],
    simpleRecipeSteps: [
      'Bánh bèo: Khuấy bột gạo với nước và chút muối, múc từng muôi nhỏ vào chén sứ hấp 7 phút, rắc tôm chấy và da heo chiên.',
      'Bánh bột lọc: Nhồi bột năng với nước sôi cho dẻo mịn, gói nhân tôm thịt rim mặn ngọt rồi hấp chín đến khi vỏ trong veo.',
      'Pha nước chấm bằng nước mắm ngon, đường, nước lọc ấm tỉ lệ 1:1:3 cùng tỏi ớt giã nhuyễn.',
    ],
    howToEnjoy:
      'Gọi một khay thập cẩm gồm 10 chén bánh bèo cùng vài chiếc bánh nậm, bánh lọc nóng để thưởng thức trọn bộ hương vị.',
    travelTip: 'Khu vực đường Nguyễn Bỉnh Khiêm gần Đại Nội tập trung nhiều quán bánh ngon và dễ đi bộ.',
    imageUrl: '/src/assets/images/hue_banh_beo_nam_loc_1796175688379.jpg',
    svgScene: 'banh-beo',
    scene3DType: 'banh-beo',
    modelCaption: 'Mô hình 3D Mẹt Bánh bèo chén sứ & chén nước mắm ớt Huế',
  },
  {
    id: 'mon-com-hen',
    name: 'Cơm hến Cồn Hến',
    categoryLabel: 'Đặc sản dân dã',
    shortSummary:
      'Món ăn bình dị làm nên thương hiệu ẩm thực Huế với sự hòa quyện độc đáo giữa cơm nguội, hến xào và hơn 10 loại gia vị.',
    flavorProfile:
      'Giòn rụm, thơm nồng, cay xé nhẹ đầu lưỡi nhưng lại thanh mát nhờ rau sống và nước hến luộc ngọt tự nhiên.',
    signatureIngredients: [
      'Cơm trắng để nguội hạt tơi',
      'Hến sông Hương xào sả miến',
      'Mắm ruốc sống pha gia vị',
      'Khế chua, bạc hà, bắp chuối',
      'Da heo chiên phồng & đậu phộng',
    ],
    recommendedPlaces: [
      {
        name: 'Cơm hến Hoa Đông',
        address: '64 Kiệt 7 Ưng Bình, Cồn Hến, TP. Huế',
        note: 'Gốc Cồn Hến đúng điệu, giá bình dân và nước hến thơm gừng.',
      },
      {
        name: 'Cơm hến Quán Nhỏ',
        address: '28 Phạm Hồng Thái, TP. Huế',
        note: 'Ngay trung tâm thành phố, dễ tìm cho du khách lần đầu đến Huế.',
      },
    ],
    simpleRecipeSteps: [
      'Ngâm hến với nước vo gạo cho nhả sạch cát, luộc chín rồi đãi lấy ruột hến và giữ lại nước luộc.',
      'Xào ruột hến nhanh tay với hành phi, chút mắm ruốc, gừng sợi và miến cắt ngắn.',
      'Xếp cơm nguội ra tô, bày các loại rau thái sợi, tóp mỡ, đậu phộng rang, hến xào và rưới ít mắm ruốc.',
    ],
    howToEnjoy:
      'Ăn kèm một chén nước luộc hến nóng rắc gừng thái chỉ ở bên cạnh; nếu chưa quen ăn cay, hãy dặn quán giảm ớt.',
    travelTip: 'Đi qua cầu Phú Lưu sang Cồn Hến vào buổi sáng vừa thưởng thức cơm hến vừa ngắm cuộc sống bình yên giữa sông Hương.',
    svgScene: 'com-hen',
    scene3DType: 'com-hen',
    modelCaption: 'Mô hình 3D Tô Cơm hến đầy màu sắc cùng chén nước hến nóng',
  },
  {
    id: 'mon-nem-lui',
    name: 'Nem lụi Huế',
    categoryLabel: 'Món cuốn & nướng',
    shortSummary:
      'Những xiên thịt nướng trên thân sả tỏa khói thơm lừng, cuốn cùng rau vườn và chấm nước lèo béo ngậy.',
    flavorProfile:
      'Thơm mùi khói than và sả cây, vị béo bùi của nước chấm gan đậu phộng cân bằng hoàn hảo với vị chua chát của khế và chuối xanh.',
    signatureIngredients: [
      'Thịt heo giã nhuyễn ướp gia vị',
      'Thân cây sả tươi',
      'Bánh tráng cuốn & xà lách',
      'Chuối chát, khế chua, vả thái mỏng',
      'Nước lèo đậu phộng & mè',
    ],
    recommendedPlaces: [
      {
        name: 'Nem lụi Tài Phú',
        address: '02 Điện Biên Phủ, TP. Huế',
        note: 'Nước lèo thơm béo, có bán kèm bánh khoái giòn rụm.',
      },
      {
        name: 'Nem lụi Bà Tý',
        address: '81 Đào Duy Từ, TP. Huế',
        note: 'Quán nhỏ ấm cúng trong khu phố cổ Gia Hội, phục vụ rất nhiệt tình.',
      },
    ],
    simpleRecipeSteps: [
      'Trộn thịt nạc vai xay với chút mỡ hạt lựu, hành tỏi băm, nước mắm, đường và hạt tiêu, quết đều cho dai.',
      'Nắm từng viên thịt thon dài ôm lấy đầu cây sả, nướng đều trên than hoa đến khi vàng sậm.',
      'Đun nhỏ lửa hỗn hợp gan băm, thịt băm, đậu phộng rang giã nhuyễn và tương đậu để tạo thành nước lèo sánh.',
    ],
    howToEnjoy:
      'Trải bánh tráng, xếp rau thơm, lát vả, khế chua, đặt que nem đã rút sả rồi cuộn chặt tay, chấm ngập nước lèo ấm.',
    travelTip: 'Trái vả lát mỏng là “bí mật” đặc trưng chỉ có ở các món cuốn Huế, giúp vị giác thanh mát lạ miệng.',
    svgScene: 'nem-lui',
    scene3DType: 'nem-lui',
    modelCaption: 'Mô hình 3D Bếp than hồng nướng Nem lụi & chén nước lèo đậu phộng',
  },
  {
    id: 'mon-che-hue',
    name: 'Chè Huế hẻm (Ngũ sắc)',
    categoryLabel: 'Tráng miệng truyền thống',
    shortSummary:
      'Thế giới chè phong phú từ cung đình thanh tao đến dân dã ngọt lành với hàng chục hương vị độc đáo.',
    flavorProfile:
      'Ngọt thanh không gắt, béo thơm nước cốt dừa và đa dạng kết cấu từ dẻo dai, giòn sật đến bùi bở.',
    signatureIngredients: [
      'Hạt sen hồ Tịnh Tâm',
      'Bột lọc bọc dừa & heo quay',
      'Đậu ngự, đậu ván, khoai môn',
      'Long nhãn bọc hạt sen',
      'Đường phèn & nước cốt dừa',
    ],
    recommendedPlaces: [
      {
        name: 'Chè Hẻm',
        address: '01 Kiệt 29 Hùng Vương, TP. Huế',
        note: 'Hơn 15 loại chè bày trong từng nồi nhỏ, nổi tiếng nhất là chè bột lọc heo quay.',
      },
      {
        name: 'Chè Cầm',
        address: '10 Nguyễn Sinh Cung, TP. Huế',
        note: 'Chè hạt sen và chè đậu ngự nấu theo vị truyền thống rất thanh.',
      },
      {
        name: 'Chè Mợ Tôn Đích',
        address: 'Khu vực Công viên Thương Bạc',
        note: 'Gánh chè đêm bên cầu Trường Tiền lộng gió.',
      },
    ],
    simpleRecipeSteps: [
      'Nấu chè hạt sen: Hầm hạt sen tươi với nước lọc cho mềm bở nhưng còn nguyên hạt, thêm đường phèn vừa ngọt.',
      'Làm bột lọc bọc dừa: Nhồi bột năng với nước sôi, bọc viên dừa non hoặc nhãn lồng rồi luộc nổi lên mặt nước.',
      'Múc chè ra ly, thêm đá bào và chan nước cốt dừa nấu cùng chút bột năng cho sánh.',
    ],
    howToEnjoy:
      'Nên thử một ly chè bột lọc heo quay (vị mặn ngọt lạ miệng) hoặc chè hạt sen long nhãn để cảm nhận nét ẩm thực tinh hoa xứ Huế.',
    travelTip: 'Buổi tối dạo cầu Trường Tiền ngắm đèn đổi màu rồi ghé thưởng thức chè Huế là trải nghiệm không thể thiếu.',
    svgScene: 'che-hue',
    scene3DType: 'che-hue',
    modelCaption: 'Mô hình 3D Mâm 3 ly Chè Huế ngũ sắc với hạt sen & cốt dừa',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topicTag: 'Di tích lịch sử',
    question:
      'Cổng chính phía Nam dẫn vào Hoàng thành Huế, nơi có lầu Ngũ Phụng lợp ngói lưu ly vàng nổi tiếng, mang tên là gì?',
    options: ['Cửa Thượng Tứ', 'Ngọ Môn', 'Hiển Nhơn Môn', 'Chương Đức Môn'],
    correctIndex: 1,
    explanation:
      'Ngọ Môn là cổng lớn nhất trong bốn cổng của Hoàng thành Huế, được xây dựng năm 1833 dưới thời vua Minh Mạng với 5 lối đi và lầu Ngũ Phụng bên trên.',
  },
  {
    id: 2,
    topicTag: 'Danh lam thắng cảnh',
    question:
      'Ngôi cổ tự nằm trên đồi Hà Khê soi bóng xuống sông Hương với tòa tháp Phước Duyên 7 tầng hình bát giác là chùa nào?',
    options: ['Chùa Từ Đàm', 'Chùa Bảo Quốc', 'Chùa Thiên Mụ', 'Chùa Huyền Không'],
    correctIndex: 2,
    explanation:
      'Chùa Thiên Mụ (còn gọi là chùa Linh Mụ) được chúa Nguyễn Hoàng xây dựng từ năm 1601 và là biểu tượng văn hóa gắn liền với dòng sông Hương.',
  },
  {
    id: 3,
    topicTag: 'Ẩm thực Huế',
    question:
      'Gia vị truyền thống nào đóng vai trò tạo nên hương thơm nồng đặc trưng cho nồi nước dùng Bún bò Huế chuẩn vị?',
    options: [
      'Tương bần và gừng',
      'Mắm ruốc Huế và sả cây',
      'Mắm tôm chua và riềng',
      'Nước cốt dừa và nghệ',
    ],
    correctIndex: 1,
    explanation:
      'Mắm ruốc Huế gạn lấy nước trong kết hợp cùng sả cây đập dập là bí quyết tạo nên mùi thơm nồng ấm không thể nhầm lẫn của Bún bò Huế.',
  },
  {
    id: 4,
    topicTag: 'Văn hóa địa phương',
    question:
      'Món Cơm hến dân dã xứ Huế thường gắn liền với vùng đất cù lao nào nằm giữa dòng sông Hương?',
    options: ['Cồn Hến', 'Đồi Vọng Cảnh', 'Bãi biển Thuận An', 'Vịnh Lăng Cô'],
    correctIndex: 0,
    explanation:
      'Cồn Hến (thuộc phường Vỹ Dạ, TP. Huế) là nơi nghề cào hến và chế biến cơm hến phát triển lâu đời nhất bên dòng sông Hương.',
  },
  {
    id: 5,
    topicTag: 'Địa lý tự nhiên',
    question:
      'Hệ đầm phá nước lợ lớn nhất Đông Nam Á nằm tại tỉnh Thừa Thiên Huế có tên gọi là gì?',
    options: [
      'Đầm Thị Nại',
      'Đầm Ô Loan',
      'Hệ đầm phá Tam Giang - Cầu Hai',
      'Phá Hạc Hải',
    ],
    correctIndex: 2,
    explanation:
      'Hệ đầm phá Tam Giang – Cầu Hai rộng hơn 21.600 ha, trải dài gần 70 km dọc bờ biển Thừa Thiên Huế và nổi tiếng với cảnh bình minh ở Đầm Chuồn.',
  },
];
