/* =========================================================
   DỮ LIỆU CỐ ĐỊNH - lấy nguyên theo ảnh chụp hệ thống gốc
   Các dòng không nhìn thấy trong ảnh được điền thêm theo
   đúng mẫu để đủ 25 dòng/trang.
   ========================================================= */

/* ---------- 1. QUẢN LÝ THIẾT BỊ ----------
   Các trường loai / hang / sdtKh / diaChi / gsbh / sdtGsbh / maCh
   lấy nguyên từ 3 thiết bị nhìn rõ trong ảnh drawer "Xem chi tiết Thiết bị"
   (348012818, 348015688, 348015575). 22 dòng còn lại điền thêm theo đúng mẫu.
   --------------------------------------------------------------- */
/* dungTich: đọc từ tên khi tên có dung tích (Tủ Kem 500L -> 500L);
   Tủ Mát 1 Cánh -> 350L theo 3 ảnh chụp thật 348015698 / 348015688 / 348015640.
   npp (nhà phân phối): --- điền thêm theo mẫu --- */
const ITEMS = [
  { ten:'Tủ Kem 500L',   ma:'348012818', ngay:'23/07/2026', kh:'pavel mart',           maKh:'C001557632', maCh:'738953',
    sdtKh:'0987807218', diaChi:'297,hoàng mai,Phường Giáp Bát,Quận Hoàng Mai,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn',  sdtGsbh:'0976254954',
    dungTich:'500L', npp:'Lương Hằng' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015698', ngay:'28/07/2026', kh:'Mini Mart',            maKh:'C001563927', maCh:'742118',
    sdtKh:'0904220223', diaChi:'15,Đồng Dương,Phường Biên Giang,Quận Hà Đông,Thành phố Hà Nội',
    gsbh:'Trần Trọng Tiến', sdtGsbh:'0985458640',
    dungTich:'350L', npp:'Minh Phát' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015688', ngay:'28/07/2026', kh:'Tạp Hóa Của Mẹ',       maKh:'C000000053', maCh:'615204',
    sdtKh:'0702020669', diaChi:'Số 2,Ngô Gia Tự,Phường Quang Trung,Phường Quang Trung,Quận Hà Đông,Thành phố Hà Nội',
    gsbh:'Trần Trọng Tiến', sdtGsbh:'0985458640',
    dungTich:'350L', npp:'Tuấn Anh' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015640', ngay:'14/07/2026', kh:'Mart 24H',             maKh:'C001545914', maCh:'730642',
    sdtKh:'0913745288', diaChi:'Số 88,Trần Nguyên Hãn,Phường Lê Chân,Phường Lê Chân,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    dungTich:'350L', npp:'Hoàng Gia' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015624', ngay:'15/07/2026', kh:'victor mart',          maKh:'C001479200', maCh:'726015',
    sdtKh:'0978152640', diaChi:'Số 24,Nguyễn Văn Cừ,Phường Ngọc Lâm,Phường Ngọc Lâm,Quận Long Biên,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn',  sdtGsbh:'0976254954',
    dungTich:'350L', npp:'Đức Thịnh' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015618', ngay:'14/07/2026', kh:'Baby Mart',            maKh:'C000072544', maCh:'604837',
    sdtKh:'0942310765', diaChi:'Số 12,Lê Lợi,Phường Vị Xuyên,Phường Vị Xuyên,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường',    sdtGsbh:'0983471226',
    dungTich:'350L', npp:'Bảo Ngọc' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015609', ngay:'14/07/2026', kh:'Tata Mart Trưng Trắc', maKh:'C001534056', maCh:'719283',
    sdtKh:'0966418302', diaChi:'Thôn 5,Trưng Trắc,Xã Văn Lâm,Xã Văn Lâm,Tỉnh Hưng Yên',
    gsbh:'Đỗ Thị Hằng',     sdtGsbh:'0975330184',
    dungTich:'350L', npp:'Thành Đạt' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015593', ngay:'14/07/2026', kh:'Hoàn Yến',             maKh:'C001106608', maCh:'688471',
    sdtKh:'0989270415', diaChi:'Số 34,Chợ Trung Tâm,Xã Kim Động,Xã Kim Động,Tỉnh Hưng Yên',
    gsbh:'Đỗ Thị Hằng',     sdtGsbh:'0975330184',
    dungTich:'350L', npp:'Phú Cường' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015583', ngay:'14/07/2026', kh:'Nhung Mười',           maKh:'C000053478', maCh:'601925',
    sdtKh:'0977613284', diaChi:'Xóm 3,Nghĩa Hưng,Xã Nghĩa Hưng,Xã Nghĩa Hưng,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường',    sdtGsbh:'0983471226',
    dungTich:'350L', npp:'An Khang' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015582', ngay:'14/07/2026', kh:'Thái Thìm',            maKh:'C001514828', maCh:'715330',
    sdtKh:'0936502148', diaChi:'Thôn Đoài,Tiên Du,Xã Tiên Du,Xã Tiên Du,Tỉnh Bắc Ninh',
    gsbh:'Vũ Hải Nam',      sdtGsbh:'0968204517',
    dungTich:'350L', npp:'Quốc Việt' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015575', ngay:'14/07/2026', kh:'Ta Ta Mart Bá Hiến',   maKh:'C001546553', maCh:'731086',
    sdtKh:'0965403308', diaChi:'Bá Hiến,TT Bá Hiến,Huyện Bình Xuyên,Thị trấn Bá Hiến,Xã Bình Tuyên,Xã Bình Tuyên,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển',    sdtGsbh:'0972057292',
    dungTich:'350L', npp:'Hải Đăng' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015573', ngay:'14/07/2026', kh:'Thành Vinh',           maKh:'C000686978', maCh:'652740',
    sdtKh:'0918346720', diaChi:'Số 47,Quang Trung,Phường Hồng Bàng,Phường Hồng Bàng,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    dungTich:'350L', npp:'Ngọc Lan' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015569', ngay:'14/07/2026', kh:'Sữa Bỉm Hưng Yên',     maKh:'C000090444', maCh:'607113',
    sdtKh:'0985127360', diaChi:'Số 210,Nguyễn Văn Linh,Phường Hiến Nam,Phường Hiến Nam,Tỉnh Hưng Yên',
    gsbh:'Đỗ Thị Hằng',     sdtGsbh:'0975330184',
    dungTich:'350L', npp:'Trung Hiếu' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015562', ngay:'14/07/2026', kh:'Toàn Huế',             maKh:'C000053671', maCh:'601988',
    sdtKh:'0973845210', diaChi:'Số 5,Lý Thường Kiệt,Phường Vĩnh Ninh,Phường Vĩnh Ninh,Thành phố Huế',
    gsbh:'Hoàng Văn Sơn',   sdtGsbh:'0906318742',
    dungTich:'350L', npp:'Đại Lộc' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015545', ngay:'15/07/2026', kh:'Thảo vy',              maKh:'C001439537', maCh:'708452',
    sdtKh:'0327614085', diaChi:'Khu 6,Phú Lộc,Xã Phù Ninh,Xã Phù Ninh,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển',    sdtGsbh:'0972057292',
    dungTich:'350L', npp:'Kim Sơn' },
  /* --- các dòng dưới điền thêm theo mẫu --- */
  { ten:'Tủ Mát 1 Cánh', ma:'348015540', ngay:'15/07/2026', kh:'Minh Châu Mart',       maKh:'C001438210', maCh:'708119',
    sdtKh:'0947352618', diaChi:'Số 19,Hùng Vương,Phường Nông Trang,Phường Nông Trang,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển',    sdtGsbh:'0972057292',
    dungTich:'350L', npp:'Thu Hà' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015536', ngay:'15/07/2026', kh:'Tạp hóa Bích Ngọc',    maKh:'C000714503', maCh:'655302',
    sdtKh:'0961274830', diaChi:'Thôn Trung,Đông Anh,Xã Đông Anh,Xã Đông Anh,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn',  sdtGsbh:'0976254954',
    dungTich:'350L', npp:'Vạn Xuân' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015531', ngay:'14/07/2026', kh:'Hương Giang',          maKh:'C001227841', maCh:'692470',
    sdtKh:'0908431276', diaChi:'Số 73,Lạch Tray,Phường Ngô Quyền,Phường Ngô Quyền,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    dungTich:'350L', npp:'Hồng Phúc' },
  { ten:'Tủ Kem 340L',   ma:'348015527', ngay:'14/07/2026', kh:'Sữa Bỉm Anh Thư',      maKh:'C000381176', maCh:'630518',
    sdtKh:'0982164507', diaChi:'Số 41,Trần Phú,Phường Ba Đình,Phường Ba Đình,Tỉnh Thanh Hóa',
    gsbh:'Bùi Quang Huy',   sdtGsbh:'0964718203',
    dungTich:'340L', npp:'Tiến Dũng' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015522', ngay:'14/07/2026', kh:'Quỳnh Anh Mart',       maKh:'C001350629', maCh:'701264',
    sdtKh:'0973508412', diaChi:'Số 8,Nguyễn Trãi,Phường Đông Vệ,Phường Đông Vệ,Tỉnh Thanh Hóa',
    gsbh:'Bùi Quang Huy',   sdtGsbh:'0964718203',
    dungTich:'350L', npp:'Mai Anh' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015518', ngay:'14/07/2026', kh:'Tạp hóa Ngọc Hà',      maKh:'C000905314', maCh:'671840',
    sdtKh:'0916274035', diaChi:'Số 156,Đội Cấn,Phường Ngọc Hà,Phường Ngọc Hà,Quận Ba Đình,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn',  sdtGsbh:'0976254954',
    dungTich:'350L', npp:'Sông Lam' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015513', ngay:'14/07/2026', kh:'Liên An',              maKh:'C000212925', maCh:'618073',
    sdtKh:'0987043125', diaChi:'Thôn 4,An Lão,Xã An Lão,Xã An Lão,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    dungTich:'350L', npp:'Bình Minh' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015505', ngay:'14/07/2026', kh:'Huynh Yến',            maKh:'C000052967', maCh:'601744',
    sdtKh:'0975316248', diaChi:'Số 27,Trần Hưng Đạo,Phường Trần Hưng Đạo,Phường Trần Hưng Đạo,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường',    sdtGsbh:'0983471226',
    dungTich:'350L', npp:'Thanh Tùng' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015504', ngay:'16/07/2026', kh:'PHONG THÍA',           maKh:'C000293412', maCh:'625139',
    sdtKh:'0372651217', diaChi:'Thôn 2,Tiên Thanh,Xã Tiên Lãng,Xã Tiên Lãng,Xã Tiên Lãng,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    dungTich:'350L', npp:'Nam Sơn' },
  { ten:'Tủ Mát 1 Cánh', ma:'348015503', ngay:'16/07/2026', kh:'Hiệu Nương',           maKh:'C001403088', maCh:'705631',
    sdtKh:'0904186372', diaChi:'Số 63,Cầu Gỗ,Xã Ngọc Thiện,Xã Ngọc Thiện,Tỉnh Bắc Ninh',
    gsbh:'Vũ Hải Nam',      sdtGsbh:'0968204517',
    dungTich:'350L', npp:'Hữu Nghị' }
];
const ITEMS_TOTAL = 4572;
const ITEMS_PAGES = 183;

/* Giá trị mặc định chung cho mọi thiết bị trong drawer chi tiết
   (đọc từ ảnh: Loại thiết bị "Tủ", Hãng "Sanaky", chi phí đều 0 đ). */
const ITEM_DEFAULTS = {
  loai:'Tủ', hang:'Sanaky', baoHanh:'Còn bảo hành', thanhLy:'Null',
  luyKe:'0 đ', cpSuaChua:'0 đ', cpDiChuyen:'0 đ', tt:'Đang hoạt động'
};

/* Gộp thiết bị với các giá trị mặc định -> đối tượng đầy đủ cho drawer */
function itemFull(it){
  return Object.assign({}, ITEM_DEFAULTS, it);
}

/* ---------- 1b. TAB DANH SÁCH KHÁCH HÀNG ----------
   13 khách hàng đọc nguyên văn từ ảnh (Mini Mart -> CÔ LOAN và
   A_T Mart -> Tùng Dương). 12 dòng khuất giữa trang điền thêm theo mẫu.
   Mỗi khách hàng kèm 1 thiết bị con; 3 thiết bị con nhìn rõ trong ảnh
   (348015698, 348015032, 348015485) giữ nguyên.
   --------------------------------------------------------------- */
const CUSTOMERS = [
  { ten:'Mini Mart', maKh:'C001563927', maCh:'742118', sdt:'0904220223',
    diaChi:'15,Đồng Dương,Phường Biên Giang,Quận Hà Đông,Thành phố Hà Nội',
    gsbh:'Trần Trọng Tiến', sdtGsbh:'0985458640',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015698', ngay:'28/07/2026' }] },

  { ten:'Bôn Như', maKh:'C000214967', maCh:'618452', sdt:'0985688076',
    diaChi:'Cầu Gỗ,Cầu Gỗ,Xã Ngọc Thiện,Xã Ngọc Thiện,Xã Ngọc Thiện,Tỉnh Bắc Ninh',
    gsbh:'Vũ Hải Nam', sdtGsbh:'0968204517',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015032', ngay:'31/05/2026' }] },

  { ten:'CH Kiệt Băng Ngọc', maKh:'C000618432', maCh:'647130', sdt:'0962163456',
    diaChi:'9,Thư Trung,Phường Hải An,Phường Hải An,Phường Hải An,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015214', ngay:'12/06/2026' }] },

  { ten:'Hải Yến', maKh:'C000095884', maCh:'607452', sdt:'0989411468',
    diaChi:'Số 156 - Tân Hòa,Cổng Bệnh Viện,Xã Vĩnh Bảo,Xã Vĩnh Bảo,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015485', ngay:'16/07/2026' }] },

  { ten:'PHONG THÍA', maKh:'C000293412', maCh:'625139', sdt:'0372651217',
    diaChi:'Thôn 2,Tiên Thanh,Xã Tiên Lãng,Xã Tiên Lãng,Xã Tiên Lãng,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015504', ngay:'16/07/2026' }] },

  { ten:'LOTUS CAFE DAO DUY ANH', maKh:'C001402765', maCh:'705418', sdt:'0385010173',
    diaChi:'Số 9,Đào Duy Anh,,Phường Kim Liên,Phường Kim Liên,Phường Kim Liên,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn', sdtGsbh:'0976254954',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015327', ngay:'09/07/2026' }] },

  { ten:'Quỳnh Thu', maKh:'C001416802', maCh:'706275', sdt:'0982559576',
    diaChi:'khu 3,phú lộc,Xã Phù Ninh,Xã Phù Ninh,Xã Phù Ninh,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển', sdtGsbh:'0972057292',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015118', ngay:'02/07/2026' }] },

  { ten:'CÔ LOAN', maKh:'C000730915', maCh:'656204', sdt:'0945774228',
    diaChi:'Chân Cầu Phao,Quốc Lộ 37B,xã Nghĩa Hưng,Tỉnh Ninh Bình,Xã Nghĩa Hưng,Xã Nghĩa Hưng,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường', sdtGsbh:'0983471226',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014963', ngay:'24/06/2026' }] },

  /* --- 12 dòng dưới đây khuất trong ảnh, điền thêm theo mẫu --- */
  { ten:'Tạp Hóa Chị Hằng', maKh:'C000418205', maCh:'632177', sdt:'0973620148',
    diaChi:'Số 27,Ngô Quyền,Phường Việt Hòa,Phường Việt Hòa,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014871', ngay:'20/06/2026' }] },

  { ten:'HỒNG MART', maKh:'C001208447', maCh:'691350', sdt:'0916847205',
    diaChi:'Số 118,Lê Hồng Phong,Phường Đông Khê,Phường Đông Khê,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015061', ngay:'27/06/2026' }] },

  { ten:'Cửa hàng Bảo An', maKh:'C000856103', maCh:'668931', sdt:'0987403162',
    diaChi:'Thôn Đông,Yên Phong,Xã Yên Phong,Xã Yên Phong,Tỉnh Bắc Ninh',
    gsbh:'Vũ Hải Nam', sdtGsbh:'0968204517',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014735', ngay:'11/06/2026' }] },

  { ten:'Thu Trang Mart', maKh:'C001317690', maCh:'699742', sdt:'0904517238',
    diaChi:'Số 45,Nguyễn Đức Cảnh,Phường Cát Dài,Phường Cát Dài,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015276', ngay:'07/07/2026' }] },

  { ten:'CÔ TÁM', maKh:'C000267841', maCh:'622058', sdt:'0942178305',
    diaChi:'Xóm 7,Hải Hậu,Xã Hải Hậu,Xã Hải Hậu,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường', sdtGsbh:'0983471226',
    tb:[{ ten:'Tủ Kem 340L', ma:'348014608', ngay:'03/06/2026' }] },

  { ten:'Tạp hóa Nga Sơn', maKh:'C000942318', maCh:'674516', sdt:'0968215473',
    diaChi:'Thôn 4,Nga Sơn,Xã Nga Sơn,Xã Nga Sơn,Tỉnh Thanh Hóa',
    gsbh:'Bùi Quang Huy', sdtGsbh:'0964718203',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015153', ngay:'04/07/2026' }] },

  { ten:'LAN ANH MART', maKh:'C001485032', maCh:'726840', sdt:'0983726104',
    diaChi:'Số 82,Trần Phú,Phường Hạ Long,Phường Hạ Long,Tỉnh Quảng Ninh',
    gsbh:'Hoàng Văn Sơn', sdtGsbh:'0906318742',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015398', ngay:'12/07/2026' }] },

  { ten:'Chị Hoa', maKh:'C000531274', maCh:'638420', sdt:'0327580416',
    diaChi:'Khu 2,Thanh Ba,Xã Thanh Ba,Xã Thanh Ba,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển', sdtGsbh:'0972057292',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014820', ngay:'18/06/2026' }] },

  { ten:'Siêu thị mini Đức Anh', maKh:'C001360518', maCh:'702593', sdt:'0975184263',
    diaChi:'Số 301,Giải Phóng,Phường Phương Liệt,Phường Phương Liệt,Quận Thanh Xuân,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn', sdtGsbh:'0976254954',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015302', ngay:'08/07/2026' }] },

  { ten:'Tạp hóa Bảy Yến', maKh:'C000689412', maCh:'653071', sdt:'0918260473',
    diaChi:'Thôn Trung,Kim Bảng,Xã Kim Bảng,Xã Kim Bảng,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường', sdtGsbh:'0983471226',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014692', ngay:'06/06/2026' }] },

  { ten:'HOÀNG GIA MART', maKh:'C001523874', maCh:'729184', sdt:'0966037518',
    diaChi:'Số 66,Nguyễn Văn Cừ,Phường Gia Thụy,Phường Gia Thụy,Quận Long Biên,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn', sdtGsbh:'0976254954',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015442', ngay:'15/07/2026' }] },

  { ten:'Cô Thoa', maKh:'C000374196', maCh:'629815', sdt:'0987614250',
    diaChi:'Xóm Chợ,Văn Giang,Xã Văn Giang,Xã Văn Giang,Tỉnh Hưng Yên',
    gsbh:'Đỗ Thị Hằng', sdtGsbh:'0975330184',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014756', ngay:'09/06/2026' }] },

  /* --- từ đây trở xuống lấy nguyên theo ảnh (cuối trang 1) --- */
  { ten:'A_T Mart', maKh:'C001571043', maCh:'743620', sdt:'0911320792',
    diaChi:'Thôn,15,Xã Xuân Trường,Xã Xuân Trường,Tỉnh Ninh Bình',
    gsbh:'Lê Văn Cường', sdtGsbh:'0983471226',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015712', ngay:'30/07/2026' }] },

  { ten:'Chị Phương', maKh:'C000801356', maCh:'665247', sdt:'0335633458',
    diaChi:'gần trường cấp 2 minh tân,Kiến Minh,1,Thị trấn Núi Đối,Thị trấn Núi Đối,Huyện Kiến Thuy,Thành phố Hải Phòng',
    gsbh:'Nguyễn Đức Long', sdtGsbh:'0987125430',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348014904', ngay:'21/06/2026' }] },

  { ten:'48 MART', maKh:'C001449278', maCh:'709536', sdt:'0335486666',
    diaChi:'48,Khương Thượng,Phường Kim Liên,Phường Kim Liên,Thành phố Hà Nội',
    gsbh:'Phan Minh Tuấn', sdtGsbh:'0976254954',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015369', ngay:'10/07/2026' }] },

  { ten:'Căng tin Trường THPT Minh Hà', maKh:'C001496730', maCh:'727401', sdt:'0936932588',
    diaChi:'01,Nguyễn Công Bao,Phường Phong Cốc,Phường Phong Cốc,Tỉnh Quảng Ninh',
    gsbh:'Hoàng Văn Sơn', sdtGsbh:'0906318742',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015421', ngay:'13/07/2026' }] },

  { ten:'Tùng Dương', maKh:'C001558269', maCh:'741025', sdt:'0975944503',
    diaChi:'Thiện kế,Thiện kế,Bình Nguyên,Phú Thọ,Xã Bình Xuyên,Xã Bình Xuyên,Tỉnh Phú Thọ',
    gsbh:'Chu Thế Hiển', sdtGsbh:'0972057292',
    tb:[{ ten:'Tủ Mát 1 Cánh', ma:'348015667', ngay:'26/07/2026' }] }
];
const CUSTOMERS_TOTAL = 12372;
const CUSTOMERS_PAGES = 495;

/* Thiết bị con của 1 khách hàng -> đối tượng đầy đủ dùng cho drawer chi tiết */
function customerItem(c, tb){
  return itemFull({
    ten:tb.ten, ma:tb.ma, ngay:tb.ngay,
    kh:c.ten, maKh:c.maKh, maCh:c.maCh, sdtKh:c.sdt,
    diaChi:c.diaChi, gsbh:c.gsbh, sdtGsbh:c.sdtGsbh
  });
}

/* ---------- Loại dịch vụ trong drawer Tạo yêu cầu bảo trì ---------- */
const SERVICE_TYPES = ['Bảo hành', 'Sửa chữa', 'Thanh lý', 'P&C sửa chữa'];

/* ---------- 2. QUẢN LÝ YÊU CẦU ---------- */
const TICKETS = [
  { ma:'T002028', ngay:'05/08/2026 13:33:49', ch:'ka mart',            tb:'Tủ mát 1 cánh', maTb:'328018091', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T002042', ngay:'08/08/2026 08:35:53', ch:'Coco Mart',          tb:'Tủ mát 1 cánh', maTb:'328020351', tt:'Chờ xác nhận',  ttp:'Chờ P&C tiếp nhận',     gc:'' },
  { ma:'T002041', ngay:'07/08/2026 19:07:33', ch:'Vi Hiến',            tb:'Tủ mát 1 cánh', maTb:'328013960', tt:'Chờ xác nhận',  ttp:'Chờ P&C tiếp nhận',     gc:'' },
  { ma:'T001854', ngay:'13/07/2026 12:25:28', ch:'POSM-10004364',      tb:'Tủ mát 1 cánh', maTb:'328012355', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T001856', ngay:'13/07/2026 12:29:54', ch:'POSM-10004364',      tb:'Tủ mát 1 cánh', maTb:'328018334', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T001857', ngay:'13/07/2026 12:33:14', ch:'POSM-10004364',      tb:'Tủ mát 1 cánh', maTb:'328014166', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T001986', ngay:'29/07/2026 10:04:37', ch:'POSM-10006410',      tb:'Tủ mát 1 cánh', maTb:'328018379', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T001985', ngay:'29/07/2026 10:01:50', ch:'POSM-10006410',      tb:'Tủ mát 1 cánh', maTb:'328012492', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T002036', ngay:'07/08/2026 09:56:49', ch:'Siêu thị tiện ích',  tb:'Tủ mát 2 cánh', maTb:'328012337', tt:'Chờ xác nhận',  ttp:'Chờ P&C tiếp nhận',     gc:'' },
  { ma:'T002030', ngay:'06/08/2026 07:54:21', ch:'Hoa Hòa',            tb:'Tủ mát 1 cánh', maTb:'328020562', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T002031', ngay:'06/08/2026 08:23:07', ch:'Siêu thị tiện ích',  tb:'Tủ mát 2 cánh', maTb:'328012337', tt:'Đã hoàn thành', ttp:'Yêu cầu đã đóng',       gc:'Kiểm tra căn chỉnh tủ , mất gas . Daikin bh' },
  { ma:'T002013', ngay:'03/08/2026 09:28:10', ch:'Dũng Anh Mart',      tb:'Tủ mát 1 cánh', maTb:'328018319', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T002027', ngay:'05/08/2026 11:12:05', ch:'TH Huấn Luyện',      tb:'Tủ mát 2 cánh', maTb:'348009386', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T002033', ngay:'06/08/2026 11:15:46', ch:'VA+ Mart',           tb:'Tủ mát 1 cánh', maTb:'328012555', tt:'Chờ xác nhận',  ttp:'Chờ P&C tiếp nhận',     gc:'' },
  { ma:'T001993', ngay:'29/07/2026 18:26:40', ch:'Tạp hóa Chị Chuyên', tb:'Tủ mát 1 cánh', maTb:'328018138', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T001939', ngay:'24/07/2026 11:04:44', ch:'Mini Mart A+',       tb:'Tủ mát 1 cánh', maTb:'328014113', tt:'Đang xử lý',    ttp:'(SC) Chờ P&C xác nhận', gc:'' },
  { ma:'T002005', ngay:'31/07/2026 10:54:52', ch:'TH Chị Thủy',        tb:'Tủ mát 1 cánh', maTb:'328018007', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T002006', ngay:'31/07/2026 11:03:03', ch:'Tạp hóa cô Nga',     tb:'Tủ mát 1 cánh', maTb:'328012692', tt:'Đã hoàn thành', ttp:'Yêu cầu đã đóng',       gc:'Không đúng MTS' },
  { ma:'T002012', ngay:'03/08/2026 09:06:05', ch:'Vi Hiến',            tb:'Tủ mát 1 cánh', maTb:'328013960', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T002029', ngay:'05/08/2026 16:32:41', ch:'Vui Cầu',            tb:'Tủ mát 1 cánh', maTb:'328014333', tt:'Chờ xác nhận',  ttp:'Chờ GSBH tiếp nhận',    gc:'' },
  { ma:'T001808', ngay:'06/07/2026 14:21:24', ch:'TH Phương Nam',      tb:'Tủ mát 1 cánh', maTb:'348009892', tt:'Chờ xác nhận',  ttp:'Chờ P&C tiếp nhận',     gc:'' },
  { ma:'T002026', ngay:'05/08/2026 11:09:24', ch:'Việt Nhung',         tb:'Tủ mát 1 cánh', maTb:'328018280', tt:'Chờ xác nhận',  ttp:'Chờ GSBH tiếp nhận',    gc:'' },
  { ma:'T002015', ngay:'03/08/2026 16:06:19', ch:'Ánh Hợp',            tb:'Tủ kem 340L',   maTb:'328019805', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T002021', ngay:'04/08/2026 16:03:52', ch:'Kim Oanh',           tb:'Tủ mát 1 cánh', maTb:'328003050', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' },
  { ma:'T001894', ngay:'18/07/2026 11:38:20', ch:'ST Bình An',         tb:'Tủ mát 1 cánh', maTb:'328012135', tt:'Đã hoàn thành', ttp:'(SC) Đã hoàn thành',    gc:'' }
];
const TICKETS_TOTAL = 1071;
const TICKETS_PAGES = 43;

/* ---------- 3. QUẢN LÝ CHI PHÍ ---------- */
const NCC = 'Công ty TNHH Minh Hoàng';
const FEES = [
  { ma:'CT000304', myc:'T001358', mtb:'348009526', ncc:NCC, tien:'809.000 đ',   ngayTao:'02/05/2026 10:22:58', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:46' },
  { ma:'CT000303', myc:'T001452', mtb:'328017847', ncc:NCC, tien:'158.000 đ',   ngayTao:'02/05/2026 10:19:30', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:41' },
  { ma:'CT000302', myc:'T001435', mtb:'328020507', ncc:NCC, tien:'864.000 đ',   ngayTao:'02/05/2026 10:18:40', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:37' },
  { ma:'CT000301', myc:'T001436', mtb:'328017964', ncc:NCC, tien:'297.000 đ',   ngayTao:'02/05/2026 10:18:01', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:33' },
  { ma:'CT000300', myc:'T001417', mtb:'328018528', ncc:NCC, tien:'3.206.000 đ', ngayTao:'02/05/2026 10:17:21', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:24' },
  { ma:'CT000299', myc:'T001418', mtb:'328011683', ncc:NCC, tien:'326.000 đ',   ngayTao:'02/05/2026 10:16:31', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:29' },
  { ma:'CT000298', myc:'T001415', mtb:'348009871', ncc:NCC, tien:'503.000 đ',   ngayTao:'02/05/2026 10:15:58', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:19' },
  { ma:'CT000297', myc:'T001409', mtb:'328018374', ncc:NCC, tien:'284.000 đ',   ngayTao:'02/05/2026 10:05:19', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:15' },
  { ma:'CT000296', myc:'T001401', mtb:'328012330', ncc:NCC, tien:'158.000 đ',   ngayTao:'02/05/2026 10:04:39', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:11' },
  { ma:'CT000295', myc:'T001399', mtb:'328011876', ncc:NCC, tien:'3.206.000 đ', ngayTao:'02/05/2026 10:03:48', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:08' },
  { ma:'CT000294', myc:'T001389', mtb:'348010233', ncc:NCC, tien:'558.000 đ',   ngayTao:'02/05/2026 10:02:50', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:04:04' },
  /* --- các dòng dưới điền thêm theo mẫu --- */
  { ma:'CT000293', myc:'T001382', mtb:'328017120', ncc:NCC, tien:'432.000 đ',   ngayTao:'02/05/2026 10:01:12', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:58' },
  { ma:'CT000292', myc:'T001377', mtb:'328013418', ncc:NCC, tien:'158.000 đ',   ngayTao:'02/05/2026 09:58:44', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:54' },
  { ma:'CT000291', myc:'T001371', mtb:'348010097', ncc:NCC, tien:'945.000 đ',   ngayTao:'02/05/2026 09:52:07', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:50' },
  { ma:'CT000290', myc:'T001364', mtb:'328016745', ncc:NCC, tien:'284.000 đ',   ngayTao:'02/05/2026 09:41:33', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:45' },
  { ma:'CT000289', myc:'T001349', mtb:'328012908', ncc:NCC, tien:'643.000 đ',   ngayTao:'02/05/2026 09:30:16', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:39' },
  { ma:'CT000288', myc:'T001318', mtb:'348009640', ncc:NCC, tien:'158.000 đ',   ngayTao:'02/05/2026 09:22:41', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:34' },
  { ma:'CT000287', myc:'T001302', mtb:'328017458', ncc:NCC, tien:'432.000 đ',   ngayTao:'02/05/2026 09:10:56', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:29' },
  { ma:'CT000286', myc:'T001305', mtb:'328012159', ncc:NCC, tien:'158.000 đ',   ngayTao:'02/05/2026 09:08:36', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'04/05/2026 23:03:24' },
  { ma:'CT000076', myc:'T001235', mtb:'328012230', ncc:NCC, tien:'945.000 đ',   ngayTao:'28/03/2026 09:27:28', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:58' },
  { ma:'CT000075', myc:'T001225', mtb:'328012344', ncc:NCC, tien:'643.000 đ',   ngayTao:'28/03/2026 09:22:30', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:54' },
  { ma:'CT000074', myc:'T001227', mtb:'328019949', ncc:NCC, tien:'158.000 đ',   ngayTao:'28/03/2026 09:21:37', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:49' },
  { ma:'CT000073', myc:'T001230', mtb:'328018257', ncc:NCC, tien:'158.000 đ',   ngayTao:'28/03/2026 09:20:33', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:45' },
  { ma:'CT000072', myc:'T001233', mtb:'328014608', ncc:NCC, tien:'558.000 đ',   ngayTao:'28/03/2026 09:19:47', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:40' },
  { ma:'CT000071', myc:'T001204', mtb:'328019948', ncc:NCC, tien:'158.000 đ',   ngayTao:'28/03/2026 09:18:54', nguoiTao:'Phạm Huyền Trang', tt:'Đã duyệt', nguoiDuyet:'Nguyễn Duy Đức', ngayDuyet:'28/04/2026 16:05:36' }
];
const FEES_TOTAL = 64;
const FEES_PAGES = 3;

/* ---------- 4. QUẢN LÝ QUYẾT TOÁN ---------- */
const SETTLEMENTS = [
  { tt:'Khởi tạo',  ncc:NCC, thang:4, nam:2026, nguoiTao:'Nguyễn Duy Đức',  ngayTao:'04/05/2026 23:05:29', nguoiDuyet:'',           ngayDuyet:'' },
  { tt:'Khởi tạo',  ncc:NCC, thang:2, nam:2026, nguoiTao:'Nguyễn Văn Thái', ngayTao:'19/03/2026 10:27:24', nguoiDuyet:'',           ngayDuyet:'' },
  { tt:'Khởi tạo',  ncc:'',  thang:1, nam:2026, nguoiTao:'Vũ Quang Hưng',   ngayTao:'22/01/2026 10:46:44', nguoiDuyet:'',           ngayDuyet:'' },
  { tt:'Chờ duyệt', ncc:NCC, thang:1, nam:2026, nguoiTao:'Nguyễn Văn Thái', ngayTao:'21/01/2026 15:11:04', nguoiDuyet:'',           ngayDuyet:'' },
  { tt:'Từ chối',   ncc:NCC, thang:1, nam:2025, nguoiTao:'Nguyễn Văn Thái', ngayTao:'31/08/2025 20:58:25', nguoiDuyet:'Ngô Thắng',  ngayDuyet:'10/10/2025 15:57:14' }
];

/* ---------- 5. DỮ LIỆU DASHBOARD ---------- */
const DASH = {
  range: { from:'09/08/2026', to:'15/08/2026' },
  cards: [
    { name:'Số lượng yêu cầu',        color:'#22c3e6', value:'0',
      rows:[ {dot:'#52c41a', label:'Đã hoàn thành', val:'2'},
             {dot:'#fa8c16', label:'Đang xử lý',    val:'0'},
             {dot:'#9254de', label:'Chờ xác nhận',  val:'0'} ] },
    { name:'Tổng chi phí đã duyệt',   color:'#0b9b3f', value:'0',
      rows:[ {dot:'#fa8c16', label:'Đang chờ duyệt', val:'0'},
             {dot:'#9254de', label:'Từ chối',        val:'0'} ] },
    { name:'Số lượng chi phí',        color:'#3b3be6', value:'0',
      rows:[ {dot:'#52c41a', label:'Đã duyệt',       val:'0'},
             {dot:'#fa8c16', label:'Đang chờ duyệt', val:'0'},
             {dot:'#9254de', label:'Từ chối',        val:'0'} ] },
    { name:'Số lượng thiết bị lắp đặt', color:'#f5a623', value:'0',
      rows:[ {dot:'#52c41a', label:'Cửa hàng',      val:'0'},
             {dot:'#faad14', label:'Nhà phân phối', val:'0'},
             {dot:'#595959', label:'Đã thanh lý',   val:'0'} ] }
  ],
  days: ['09/08/2026','10/08/2026','11/08/2026','12/08/2026','13/08/2026','14/08/2026','15/08/2026'],
  ticketLegend: [
    { label:'Khởi tạo',       color:'#b0b0b0' },
    { label:'Chờ xác nhận',   color:'#9c27b0' },
    { label:'Đang xử lý',     color:'#f5a623' },
    { label:'Đã hoàn thành',  color:'#3f9c2f' }
  ],
  feeLegend: [
    { label:'Chờ duyệt',   color:'#b0b0b0' },
    { label:'Đã duyệt',    color:'#3f9c2f' },
    { label:'Đã từ chối',  color:'#e53935' }
  ],
  ticketSeries: [
    { color:'#b0b0b0', points:[0,0,0,0,0,0,0] },
    { color:'#9c27b0', points:[0,0,0,0,0,0,0] },
    { color:'#f5a623', points:[0,0,0,0,0,0,0] },
    { color:'#3f9c2f', points:[2,0,0,0,0,0,0] }
  ],
  ticketMax: 2,
  feeSeries: [
    { color:'#b0b0b0', points:[0,0,0,0,0,0,0] },
    { color:'#3f9c2f', points:[0,0,0,0,0,0,0] },
    { color:'#e53935', points:[0,0,0,0,0,0,0] }
  ],
  feeMax: 1
};

/* ---------- Map trạng thái -> lớp màu badge ---------- */
const BADGE_CLASS = {
  'Đang hoạt động':'bg-green',
  'Đã hoàn thành':'bg-green',
  '(SC) Đã hoàn thành':'bg-green',
  'Đã duyệt':'bg-green',
  'Chờ xác nhận':'bg-blue',
  'Chờ duyệt':'bg-blue',
  'Đang xử lý':'bg-gold',
  '(SC) Chờ P&C xác nhận':'bg-gold',
  'Chờ P&C tiếp nhận':'bg-gold',
  'Chờ GSBH tiếp nhận':'bg-gold',
  'Yêu cầu đã đóng':'bg-gold',
  'Từ chối':'bg-red',
  'Khởi tạo':'bg-gray'
};

/* ---------- 6. CÀI ĐẶT > NHÀ CUNG CẤP ---------- */
const SUPPLIERS = [
  { ma:'NCC003', ten:'Công ty TNHH Thiết bị gia dụng Đông Nam Á',
    diaChi:'Số 77 Phạm Hồng Thái, Trúc Bạch, Ba Đình, Hà Nội',
    kinhDo:'105.842657', viDo:'21.044368', ngayThem:'25/11/2024 16:03:51', xoa:false },
  { ma:'NCC002', ten:'Công ty TNHH Minh Hoàng',
    diaChi:'Số 121 Đường Chiến Thắng, Phường Văn Quán, Quận Hà Đông, TP Hà Nội, Việt Nam',
    kinhDo:'105.792173', viDo:'20.9811269', ngayThem:'29/12/2023 12:04:24', xoa:false },
  { ma:'NCC001', ten:'Công ty TNHH Nhiệt Lạnh Nhất Tín',
    diaChi:'904/48 Nguyễn Kiệm, Phường 3, Gò Vấp, HCM',
    kinhDo:'106.6764693', viDo:'10.8233328', ngayThem:'29/12/2023 11:12:44', xoa:true }
];

/* ---------- 7. CÀI ĐẶT > ĐƠN GIÁ ---------- */
const PRICE_ITEMS = [
  { maHm:'1', danhMuc:'TỦ ĐÔNG TRÊN 305L', tt:'Đang hoạt động' },
  { maHm:'1', danhMuc:'TỦ ĐÔNG DƯỚI 305L', tt:'Đang hoạt động' },
  { maHm:'1', danhMuc:'TỦ MÁT 2 CÁNH',     tt:'Đang hoạt động' },
  { maHm:'1', danhMuc:'TỦ MÁT 1 CÁNH',     tt:'Đang hoạt động' }
];

/* ---------- 8. CÀI ĐẶT > CHI PHÍ DI CHUYỂN ---------- */
const MOVE_FEES = [
  { thuTu:'2', ten:'Chi phí đi lại ngoại thành',                        chiPhi:'105.000 đ', vat:'0%', loai:'Cố định',  ngayTao:'03/01/2026 13:07:19', nguoiTao:'Nguyễn Văn Thái' },
  { thuTu:'1', ten:'Chi phí đi lại nội thành',                          chiPhi:'50.000 đ',  vat:'0%', loai:'Cố định',  ngayTao:'03/01/2026 13:05:55', nguoiTao:'Nguyễn Văn Thái' },
  { thuTu:'6', ten:'Chi phí đi tỉnh từ trung tâm tới điểm bán',          chiPhi:'4.000 đ',   vat:'0%', loai:'Nhập (km)', ngayTao:'', nguoiTao:'' },
  { thuTu:'5', ten:'Chi phí đi tỉnh trên 100km',                        chiPhi:'5.000 đ',   vat:'0%', loai:'Nhập (km)', ngayTao:'', nguoiTao:'' },
  { thuTu:'4', ten:'Chi phí đi tỉnh hoặc ngoại thành > 50km – 100km',   chiPhi:'300.000 đ', vat:'0%', loai:'Cố định',  ngayTao:'', nguoiTao:'' },
  { thuTu:'3', ten:'Chi phí đi tỉnh hoặc ngoại thành > 30 -50km',       chiPhi:'240.000 đ', vat:'0%', loai:'Cố định',  ngayTao:'', nguoiTao:'' }
];

/* ---------- 9. CÀI ĐẶT > TOẠ ĐỘ ----------
   Các dòng từ "Thành phố Hà Nội" đến "Quảng Nam" và từ "Tỉnh Đồng Tháp"
   đến "Tỉnh Cà Mau" lấy nguyên theo ảnh. Đoạn giữa (Quảng Ngãi -> Tiền Giang)
   không nhìn thấy trong ảnh nên được điền thêm theo đúng quy luật mã.
   ------------------------------------------------------------------ */
const PROVINCES = [
  { ma:'N01', ten:'Thành phố Hà Nội',    vi:'21.027672',  kinh:'105.834232'  },
  { ma:'2',   ten:'Hà Giang',            vi:'22.8274462', kinh:'104.9833388' },
  { ma:'N04', ten:'Tỉnh Cao Bằng',       vi:'22.6640842', kinh:'106.2552234' },
  { ma:'6',   ten:'Bắc Kạn',             vi:'22.144244',  kinh:'105.834480'  },
  { ma:'N08', ten:'Tỉnh Tuyên Quang',    vi:'21.819199',  kinh:'105.215000'  },
  { ma:'N15', ten:'Tỉnh Lào Cai',        vi:'22.480835',  kinh:'103.975427'  },
  { ma:'N11', ten:'Tỉnh Điện Biên',      vi:'21.392334',  kinh:'103.016043'  },
  { ma:'N12', ten:'Tỉnh Lai Châu',       vi:'22.386135',  kinh:'103.470218'  },
  { ma:'N14', ten:'Tỉnh Sơn La',         vi:'21.326856',  kinh:'103.914385'  },
  { ma:'15',  ten:'Yên Bái',             vi:'21.716747',  kinh:'104.898574'  },
  { ma:'17',  ten:'Hoà Bình',            vi:'20.827488',  kinh:'105.339070'  },
  { ma:'N19', ten:'Tỉnh Thái Nguyên',    vi:'21.566978',  kinh:'105.825346'  },
  { ma:'N20', ten:'Tỉnh Lạng Sơn',       vi:'21.8520482', kinh:'106.7570826' },
  { ma:'N22', ten:'Tỉnh Quảng Ninh',     vi:'21.005588',  kinh:'107.293176'  },
  { ma:'24',  ten:'Bắc Giang',           vi:'21.282020',  kinh:'106.197473'  },
  { ma:'N25', ten:'Tỉnh Phú Thọ',        vi:'21.398076',  kinh:'105.218838'  },
  { ma:'26',  ten:'Vĩnh Phúc',           vi:'21.313545',  kinh:'105.394518'  },
  { ma:'N24', ten:'Tỉnh Bắc Ninh',       vi:'21.178138',  kinh:'106.070948'  },
  { ma:'30',  ten:'Hải Dương',           vi:'20.937481',  kinh:'106.314585'  },
  { ma:'N31', ten:'Thành phố Hải Phòng', vi:'20.844091',  kinh:'106.709410'  },
  { ma:'N33', ten:'Tỉnh Hưng Yên',       vi:'20.654618',  kinh:'106.057844'  },
  { ma:'34',  ten:'Thái Bình',           vi:'20.445260',  kinh:'106.337250'  },
  { ma:'35',  ten:'Hà Nam',              vi:'20.532405',  kinh:'105.918237'  },
  { ma:'36',  ten:'Nam Định',            vi:'20.437816',  kinh:'106.153997'  },
  { ma:'N37', ten:'Tỉnh Ninh Bình',      vi:'20.250492',  kinh:'105.974707'  },
  { ma:'N38', ten:'Tỉnh Thanh Hóa',      vi:'', kinh:'' },
  { ma:'N40', ten:'Tỉnh Nghệ An',        vi:'', kinh:'' },
  { ma:'N42', ten:'Tỉnh Hà Tĩnh',        vi:'', kinh:'' },
  { ma:'44',  ten:'Quảng Bình',          vi:'', kinh:'' },
  { ma:'N44', ten:'Tỉnh Quảng Trị',      vi:'', kinh:'' },
  { ma:'N46', ten:'Thành phố Huế',       vi:'', kinh:'' },
  { ma:'N48', ten:'Thành phố Đà Nẵng',   vi:'', kinh:'' },
  { ma:'49',  ten:'Quảng Nam',           vi:'', kinh:'' },
  /* --- đoạn dưới điền thêm, chưa đối chiếu được với ảnh --- */
  { ma:'51',  ten:'Quảng Ngãi',          vi:'', kinh:'' },
  { ma:'N52', ten:'Tỉnh Bình Định',      vi:'', kinh:'' },
  { ma:'54',  ten:'Phú Yên',             vi:'', kinh:'' },
  { ma:'N56', ten:'Tỉnh Khánh Hòa',      vi:'', kinh:'' },
  { ma:'58',  ten:'Ninh Thuận',          vi:'', kinh:'' },
  { ma:'N60', ten:'Tỉnh Bình Thuận',     vi:'', kinh:'' },
  { ma:'62',  ten:'Kon Tum',             vi:'', kinh:'' },
  { ma:'N64', ten:'Tỉnh Gia Lai',        vi:'', kinh:'' },
  { ma:'66',  ten:'Đắk Lắk',             vi:'', kinh:'' },
  { ma:'N67', ten:'Tỉnh Đắk Nông',       vi:'', kinh:'' },
  { ma:'68',  ten:'Lâm Đồng',            vi:'', kinh:'' },
  { ma:'N70', ten:'Tỉnh Bình Phước',     vi:'', kinh:'' },
  { ma:'72',  ten:'Tây Ninh',            vi:'', kinh:'' },
  { ma:'N74', ten:'Tỉnh Bình Dương',     vi:'', kinh:'' },
  { ma:'75',  ten:'Đồng Nai',            vi:'', kinh:'' },
  { ma:'N77', ten:'Tỉnh Bà Rịa - Vũng Tàu', vi:'', kinh:'' },
  { ma:'79',  ten:'Thành phố Hồ Chí Minh',  vi:'', kinh:'' },
  { ma:'N80', ten:'Tỉnh Long An',        vi:'', kinh:'' },
  { ma:'82',  ten:'Tiền Giang',          vi:'', kinh:'' },
  /* --- từ đây trở xuống lấy nguyên theo ảnh --- */
  { ma:'N82', ten:'Tỉnh Đồng Tháp',      vi:'', kinh:'' },
  { ma:'83',  ten:'Bến Tre',             vi:'', kinh:'' },
  { ma:'84',  ten:'Trà Vinh',            vi:'', kinh:'' },
  { ma:'N86', ten:'Tỉnh Vĩnh Long',      vi:'', kinh:'' },
  { ma:'87',  ten:'Đồng Tháp',           vi:'', kinh:'' },
  { ma:'N91', ten:'Tỉnh An Giang',       vi:'', kinh:'' },
  { ma:'91',  ten:'Kiên Giang',          vi:'', kinh:'' },
  { ma:'N92', ten:'Thành phố Cần Thơ',   vi:'', kinh:'' },
  { ma:'93',  ten:'Hậu Giang',           vi:'', kinh:'' },
  { ma:'94',  ten:'Sóc Trăng',           vi:'', kinh:'' },
  { ma:'95',  ten:'Bạc Liêu',            vi:'', kinh:'' },
  { ma:'N96', ten:'Tỉnh Cà Mau',         vi:'', kinh:'' }
];
