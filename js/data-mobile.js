/* =========================================================
   DỮ LIỆU CHO BẢN MOBILE (Zalo Mini App)
   - Danh sách thiết bị dùng chung mảng ITEMS của bản web.
   - MTICKETS: 25 phiếu sửa chữa. Các mã đọc được từ ảnh chụp
     giữ nguyên; phần khuất điền thêm theo đúng mẫu.
   ========================================================= */

/* Số trên 3 tab, lấy theo lần chụp 19:56 */
const MTAB_COUNT = { cho: 29, dang: 29, xong: 1023 };

/* Tổng số thiết bị hiện trên đầu màn Danh sách thiết bị */
const MDEV_TOTAL = 10054;

/* Người dùng đang đăng nhập - đọc nguyên văn từ ảnh màn Hồ sơ */
const MUSER = {
  ten:'Nguyễn Văn Thái', maNv:'-', viTri:'-',
  email:'thai.nv2@thmilk.vn', sdt:'0348999387'
};

/* Loại ảnh: 'ph' = khung ảnh xám mặc định; các mã khác là ảnh mô phỏng */
const MSERVICE_TYPES = ['Bảo hành', 'Sửa chữa', 'Thanh lý', 'P&C sửa chữa'];

const MFILTER_STATUS = [
  'Chờ GSBH tiếp nhận', 'Chờ P&C tiếp nhận',
  'Chờ NCC điều phối',  'Chờ KTV tiếp nhận',
  'Thay đổi nhà cung cấp', 'Thay đổi thông tin'
];

/* Cửa hàng đọc nguyên văn từ ảnh chi tiết yêu cầu */
const MSTORES = {
  kimOanh: { ten:'Kim Oanh', sdt:'0853270223',
    diaChi:'115,Đường Mỹ Xá,Phường Thành Nam,Phường Thành Nam,Tỉnh Ninh Bình' },
  vuiCau:  { ten:'Vui Cầu', sdt:'0985004168',
    diaChi:'Chợ Móng,Núi Móng,Xã Đại Đồng,Xã Đại Đồng,Xã Đại Đồng,Tỉnh Bắc Ninh' },
  hoaHoa:  { ten:'Hoa Hòa', sdt:'0984715681',
    diaChi:'Xóm 6,Bình Dân,Xã Tân Dân,Xã Triệu Việt Vương,Xã Triệu Việt Vương,Tỉnh Hưng Yên' },
  /* --- các cửa hàng dưới điền thêm theo mẫu --- */
  aMart:   { ten:'A Mart', sdt:'0912473085',
    diaChi:'Số 24,Trần Phú,Phường Lê Chân,Phường Lê Chân,Thành phố Hải Phòng' },
  coNga:   { ten:'Tạp hóa cô Nga', sdt:'0973518402',
    diaChi:'Xóm 3,Nghĩa Hưng,Xã Nghĩa Hưng,Xã Nghĩa Hưng,Tỉnh Ninh Bình' },
  binhAn:  { ten:'ST Bình An', sdt:'0985204713',
    diaChi:'Số 78,Lê Lợi,Phường Hiến Nam,Phường Hiến Nam,Tỉnh Hưng Yên' },
  viHien:  { ten:'Vi Hiến', sdt:'0968431725',
    diaChi:'Thôn Đoài,Tiên Du,Xã Tiên Du,Xã Tiên Du,Tỉnh Bắc Ninh' },
  vaMart:  { ten:'VA+ Mart', sdt:'0904617238',
    diaChi:'Số 12,Hùng Vương,Phường Nông Trang,Phường Nông Trang,Tỉnh Phú Thọ' },
  cocoMart:{ ten:'Coco Mart', sdt:'0947280516',
    diaChi:'Số 156,Giải Phóng,Phường Phương Liệt,Quận Thanh Xuân,Thành phố Hà Nội' },
  anhHop:  { ten:'Ánh Hợp', sdt:'0983712064',
    diaChi:'Khu 2,Thanh Ba,Xã Thanh Ba,Xã Thanh Ba,Tỉnh Phú Thọ' },
  tienIch: { ten:'Siêu thị tiện ích', sdt:'0916027543',
    diaChi:'Số 9,Ngô Quyền,Phường Đông Khê,Phường Đông Khê,Thành phố Hải Phòng' },
  dungAnh: { ten:'Dũng Anh Mart', sdt:'0975431862',
    diaChi:'Số 41,Nguyễn Trãi,Phường Đông Vệ,Phường Đông Vệ,Tỉnh Thanh Hóa' }
};

/* Rút gọn khi khai báo phiếu */
function mTb(ten, ma, ngayLD, hang, bh, kh, maKh){
  return { ten, ma, ngayLD, hang, bh, kh, maKh };
}

const MTICKETS = [
  /* ===================== CHỜ XÁC NHẬN ===================== */
  { ma:'T002087', nhom:'cho', ten:'Tủ mát 1 cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'12/08/2026 16:08:48', anh:'ph',
    /* trỏ vào thiết bị 348012818 của ITEMS để màn Thông tin thiết bị hiện
       trạng thái nút "Đang có yêu cầu sửa chữa" */
    tb: mTb('Tủ Kem 500L','348012818','23/07/2026','Sanaky','Còn bảo hành','pavel mart','C001557632'),
    ch: MSTORES.kimOanh, moTa:'Quạt kẹt,quay có tiếng động to,tủ ko được lạnh',
    anhHT:['tu1'], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'12/08 16:08', label:'Chờ P&C tiếp nhận' },
      { tg:'12/08 16:08', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002085', nhom:'cho', ten:'Tủ Mát 1 cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'12/08/2026 09:41:20', anh:'ph',
    tb: mTb('Tủ Mát 1 cánh','328018203','15/06/2020','Sanaky','Hết bảo hành','A Mart','C000418205'),
    ch: MSTORES.aMart, moTa:'Tủ không lạnh, có tiếng kêu lạ', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'12/08 09:41', label:'Chờ P&C tiếp nhận' },
      { tg:'11/08 15:02', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002084', nhom:'cho', ten:'Tủ Mát 1 Cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'11/08/2026 17:26:11', anh:'ph',
    tb: mTb('Tủ Mát 1 Cánh','328012604','22/11/2019','Sanaky','Hết bảo hành','Tạp hóa cô Nga','C000374196'),
    ch: MSTORES.coNga, moTa:'Cửa tủ đóng không khít', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'11/08 17:26', label:'Chờ P&C tiếp nhận' },
      { tg:'11/08 08:15', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002082', nhom:'cho', ten:'Tủ kem 340L', ttp:'Chờ GSBH tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'11/08/2026 10:04:37', anh:'ph',
    tb: mTb('Tủ kem 340L','328019805','07/03/2021','Sanaky','Hết bảo hành','Ánh Hợp','C001485032'),
    ch: MSTORES.anhHop, moTa:'Tủ kem chảy nước ra sàn', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[ { tg:'11/08 10:04', label:'Chờ GSBH tiếp nhận' } ] },

  { ma:'T002067', nhom:'cho', ten:'Tủ kem 210L', ttp:'Chờ GSBH tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'09/08/2026 14:52:08', anh:'ph',
    tb: mTb('Tủ kem 210L','328013418','19/09/2020','Sanaky','Hết bảo hành','ST Bình An','C000531274'),
    ch: MSTORES.binhAn, moTa:'Nắp kính bị nứt', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[ { tg:'09/08 14:52', label:'Chờ GSBH tiếp nhận' } ] },

  { ma:'T002061', nhom:'cho', ten:'Tủ Kem 500L', ttp:'Chờ KTV tiếp nhận', dv:'Sửa chữa', ngayDK:'15/08/2026',
    ngayTT:'08/08/2026 11:30:44', anh:'ph',
    tb: mTb('Tủ Kem 500L','348012818','23/07/2026','Sanaky','Còn bảo hành','pavel mart','C001557632'),
    ch: MSTORES.vaMart, moTa:'Máy nén chạy liên tục không ngắt', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'08/08 11:30', label:'Chờ KTV tiếp nhận' },
      { tg:'07/08 16:20', label:'Chờ NCC điều phối' },
      { tg:'06/08 09:05', label:'Chờ P&C tiếp nhận' },
      { tg:'05/08 08:41', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002058', nhom:'cho', ten:'Tủ mát 1 cánh', ttp:'Chờ KTV tiếp nhận', dv:'Sửa chữa', ngayDK:'15/08/2026',
    ngayTT:'08/08/2026 10:12:19', anh:'ph',
    /* trỏ vào thiết bị 348015698 của ITEMS - xem ghi chú ở T002087 */
    tb: mTb('Tủ Mát 1 Cánh','348015698','28/07/2026','Sanaky','Còn bảo hành','Mini Mart','C001563927'),
    ch: MSTORES.viHien, moTa:'Đèn led trong tủ không sáng', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'08/08 10:12', label:'Chờ KTV tiếp nhận' },
      { tg:'07/08 14:38', label:'Chờ NCC điều phối' },
      { tg:'06/08 08:22', label:'Chờ P&C tiếp nhận' },
      { tg:'04/08 17:10', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002046', nhom:'cho', ten:'Tủ Mát 2 Cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'08/08/2026 08:35:53', anh:'ph',
    tb: mTb('Tủ Mát 2 Cánh','328012337','30/01/2020','Sanden','Hết bảo hành','Siêu thị tiện ích','C000942318'),
    ch: MSTORES.tienIch, moTa:'Tủ kêu to khi chạy', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'08/08 08:35', label:'Chờ P&C tiếp nhận' },
      { tg:'07/08 19:07', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002045', nhom:'cho', ten:'Tủ mát 1 cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'08/08/2026 08:12:07', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328020351','18/08/2021','Sanaky','Hết bảo hành','Coco Mart','C001317690'),
    ch: MSTORES.cocoMart, moTa:'Gioăng cửa bị rách', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'08/08 08:12', label:'Chờ P&C tiếp nhận' },
      { tg:'07/08 18:44', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002044', nhom:'cho', ten:'Tủ mát 1 cánh', ttp:'Chờ P&C tiếp nhận', dv:'', ngayDK:'-',
    ngayTT:'07/08/2026 20:18:52', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328013960','05/12/2019','Sanaky','Hết bảo hành','Dũng Anh Mart','C000856103'),
    ch: MSTORES.dungAnh, moTa:'Tủ mát nhưng đọng nhiều nước đá', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'07/08 20:18', label:'Chờ P&C tiếp nhận' },
      { tg:'07/08 09:33', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002041', nhom:'cho', ten:'Tủ mát 1 cánh', ttp:'Chờ NCC điều phối', dv:'Sửa chữa', ngayDK:'-',
    ngayTT:'07/08/2026 19:07:33', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328013960','05/12/2019','Sanaky','Hết bảo hành','Vi Hiến','C000212925'),
    ch: MSTORES.viHien, moTa:'Tủ không xuống nhiệt', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 },
    timeline:[
      { tg:'07/08 19:07', label:'Chờ NCC điều phối' },
      { tg:'06/08 10:45', label:'Chờ P&C tiếp nhận' },
      { tg:'05/08 08:02', label:'Chờ GSBH tiếp nhận' }
    ] },

  /* ===================== ĐANG XỬ LÍ ===================== */
  { ma:'T002029', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(SC) Chờ GSBH xác nhận', dv:'P&C sửa chữa',
    ngayDK:'11/08/2026', ngayTT:'11/08/2026 21:00:00', anh:'tu2',
    tb: mTb('Tủ mát 1 cánh','328014333','16/08/2019','Sanaky','Hết bảo hành','Vui Cầu','C000730915'),
    ch: MSTORES.vuiCau, moTa:'Tủ chạy nhưng  không mát', anhHT:['tu2'], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'11/08 21:00', label:'(SC) Chờ GSBH xác nhận' },
      { tg:'10/08 20:49', label:'(SC) Chờ đại lý xác nhận' },
      { tg:'10/08 20:49', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'10/08 20:49', label:'(SC) Chờ KTV kiểm tra' },
      { tg:'10/08 09:12', label:'Chờ P&C tiếp nhận' },
      { tg:'05/08 16:32', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001842', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'P&C sửa chữa',
    ngayDK:'11/07/2026', ngayTT:'11/07/2026 14:22:05', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328012355','21/02/2019','Sanaky','Hết bảo hành','Coco Mart','C001317690'),
    ch: MSTORES.cocoMart, moTa:'Tủ bị chảy nước phía dưới', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'11/07 14:22', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'10/07 09:18', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'08/07 08:40', label:'Chờ P&C tiếp nhận' },
      { tg:'05/07 16:11', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001786', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'Sửa chữa',
    ngayDK:'05/07/2026', ngayTT:'05/07/2026 11:07:41', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328018334','14/07/2020','Sanaky','Hết bảo hành','ST Bình An','C000531274'),
    ch: MSTORES.binhAn, moTa:'Bảng điều khiển không lên nguồn', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'05/07 11:07', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'03/07 15:52', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'01/07 10:26', label:'Chờ P&C tiếp nhận' },
      { tg:'28/06 09:03', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001682', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'P&C sửa chữa',
    ngayDK:'16/06/2026', ngayTT:'16/06/2026 09:35:12', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328014166','03/06/2019','Sanaky','Hết bảo hành','VA+ Mart','C001449278'),
    ch: MSTORES.vaMart, moTa:'Quạt dàn lạnh không quay', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'16/06 09:35', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'14/06 14:07', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'12/06 08:55', label:'Chờ P&C tiếp nhận' },
      { tg:'10/06 17:42', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001544', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'P&C sửa chữa',
    ngayDK:'23/05/2026', ngayTT:'23/05/2026 16:48:30', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328018379','25/10/2020','Sanaky','Hết bảo hành','Tạp hóa cô Nga','C000374196'),
    ch: MSTORES.coNga, moTa:'Tủ mất gas', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'23/05 16:48', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'21/05 10:14', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'19/05 09:30', label:'Chờ P&C tiếp nhận' },
      { tg:'17/05 08:12', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001487', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'Sửa chữa',
    ngayDK:'14/05/2026', ngayTT:'14/05/2026 10:52:26', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328012492','08/08/2019','Sanaky','Hết bảo hành','Dũng Anh Mart','C000856103'),
    ch: MSTORES.dungAnh, moTa:'Tủ đóng tuyết dày', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'14/05 10:52', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'12/05 15:36', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'10/05 09:47', label:'Chờ P&C tiếp nhận' },
      { tg:'08/05 08:20', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T001469', nhom:'dang', ten:'Tủ mát 1 cánh', ttp:'(LVH) Chờ đại lý xác nhận', dv:'P&C sửa chữa',
    ngayDK:'05/05/2026', ngayTT:'05/05/2026 13:19:58', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328018138','11/01/2021','Sanaky','Hết bảo hành','Siêu thị tiện ích','C000942318'),
    ch: MSTORES.tienIch, moTa:'Cánh tủ bị xệ', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    timeline:[
      { tg:'05/05 13:19', label:'(LVH) Chờ đại lý xác nhận' },
      { tg:'03/05 11:05', label:'(LVH) Chờ KTV sửa chữa' },
      { tg:'30/04 09:14', label:'Chờ P&C tiếp nhận' },
      { tg:'28/04 16:50', label:'Chờ GSBH tiếp nhận' }
    ] },

  /* ===================== ĐÃ HOÀN THÀNH ===================== */
  { ma:'T002042', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'Hủy yêu cầu', dv:'', ngayDK:'-',
    ngayTT:'08/08/2026 08:35:53', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328020351','18/08/2021','Sanaky','Hết bảo hành','Coco Mart','C001317690'),
    ch: MSTORES.cocoMart, moTa:'Tạo nhầm yêu cầu', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'08/08 08:35', label:'Hủy yêu cầu' },
      { tg:'07/08 19:12', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002036', nhom:'xong', ten:'Tủ mát 2 cánh', ttp:'Hủy yêu cầu', dv:'', ngayDK:'-',
    ngayTT:'07/08/2026 09:56:49', anh:'ph',
    tb: mTb('Tủ mát 2 cánh','328012337','30/01/2020','Sanden','Hết bảo hành','Siêu thị tiện ích','C000942318'),
    ch: MSTORES.tienIch, moTa:'Khách tự khắc phục được', anhHT:[], cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'07/08 09:56', label:'Hủy yêu cầu' },
      { tg:'06/08 14:31', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002031', nhom:'xong', ten:'Tủ mát 2 cánh', ttp:'Yêu cầu đã đóng', dv:'P&C sửa chữa',
    ngayDK:'08/08/2026', ngayTT:'08/08/2026 17:20:44', anh:'ph',
    tb: mTb('Tủ mát 2 cánh','328012337','30/01/2020','Sanden','Hết bảo hành','Siêu thị tiện ích','C000942318'),
    ch: MSTORES.tienIch, moTa:'Kiểm tra căn chỉnh tủ , mất gas . Daikin bh', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002031', tg:'08/08/2026 17:20:44' } ],
    timeline:[
      { tg:'08/08 17:20', label:'Yêu cầu đã đóng' },
      { tg:'07/08 10:02', label:'Chờ P&C tiếp nhận' },
      { tg:'06/08 08:23', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002030', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'P&C sửa chữa',
    ngayDK:'09/08/2026', ngayTT:'09/08/2026 09:00:00', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328020562','04/04/2022','Sanden','Hết bảo hành','Hoa Hòa','C000538218'),
    ch: MSTORES.hoaHoa, moTa:'Bị hỏng đèn led', anhHT:['tu3'],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[
      { ma:'T002030', tg:'09/08/2026 09:00:00' },
      { ma:'T001878', tg:'15/07/2026 11:09:52' }
    ],
    bcTruoc:{ anh:['bc1','bc2'], moTa:'Tủ tuột rắc đèn led' },
    bcSau:  { anh:['bc3','bc2'], moTa:'Kiểm tra đèn hđbt' },
    timeline:[
      { tg:'09/08 09:00', label:'(SC) Đã hoàn thành' },
      { tg:'09/08 09:00', label:'(SC) Đã hoàn thành' },
      { tg:'08/08 09:00', label:'(SC) Chờ GSBH xác nhận' },
      { tg:'07/08 08:46', label:'(SC) Chờ đại lý xác nhận' },
      { tg:'07/08 08:46', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'07/08 08:46', label:'(SC) Chờ KTV kiểm tra' },
      { tg:'06/08 07:54', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002028', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'Sửa chữa',
    ngayDK:'08/08/2026', ngayTT:'08/08/2026 15:41:12', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328018091','12/05/2021','Sanaky','Hết bảo hành','Vi Hiến','C000212925'),
    ch: MSTORES.viHien, moTa:'Thay gioăng cửa', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002028', tg:'08/08/2026 15:41:12' } ],
    bcTruoc:{ anh:['bc1'], moTa:'Gioăng cửa rách, đóng không kín' },
    bcSau:  { anh:['bc3'], moTa:'Đã thay gioăng, tủ kín' },
    timeline:[
      { tg:'08/08 15:41', label:'(SC) Đã hoàn thành' },
      { tg:'07/08 09:12', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'06/08 08:30', label:'Chờ P&C tiếp nhận' },
      { tg:'05/08 13:33', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002027', nhom:'xong', ten:'Tủ mát 2 cánh', ttp:'(SC) Đã hoàn thành', dv:'Sửa chữa',
    ngayDK:'08/08/2026', ngayTT:'08/08/2026 14:05:36', anh:'ph',
    tb: mTb('Tủ mát 2 cánh','348009386','17/03/2020','Sanden','Hết bảo hành','ST Bình An','C000531274'),
    ch: MSTORES.binhAn, moTa:'Vệ sinh dàn nóng', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002027', tg:'08/08/2026 14:05:36' } ],
    timeline:[
      { tg:'08/08 14:05', label:'(SC) Đã hoàn thành' },
      { tg:'06/08 10:20', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'05/08 11:12', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002021', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'Sửa chữa',
    ngayDK:'07/08/2026', ngayTT:'07/08/2026 16:22:48', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328003050','29/06/2018','Sanaky','Hết bảo hành','Kim Oanh','C001375490'),
    ch: MSTORES.kimOanh, moTa:'Thay bóng đèn led', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002021', tg:'07/08/2026 16:22:48' } ],
    timeline:[
      { tg:'07/08 16:22', label:'(SC) Đã hoàn thành' },
      { tg:'05/08 09:40', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'04/08 16:03', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002020', nhom:'xong', ten:'Tủ kem 340L', ttp:'Thanh lý', dv:'Thanh lý', ngayDK:'-',
    ngayTT:'07/08/2026 09:18:02', anh:'tu4',
    tb: mTb('Tủ kem 340L','328019805','07/03/2021','Sanaky','Hết bảo hành','Ánh Hợp','C001485032'),
    ch: MSTORES.anhHop, moTa:'Tủ hỏng nặng, đề nghị thanh lý', anhHT:['tu4'],
    cp:{ sc:0, dc:0 }, lichSu:[],
    timeline:[
      { tg:'07/08 09:18', label:'Thanh lý' },
      { tg:'03/08 16:06', label:'Chờ GSBH tiếp nhận' }
    ] },

  { ma:'T002015', nhom:'xong', ten:'Tủ kem 340L', ttp:'(SC) Đã hoàn thành', dv:'P&C sửa chữa',
    ngayDK:'06/08/2026', ngayTT:'06/08/2026 11:47:25', anh:'ph',
    tb: mTb('Tủ kem 340L','328019805','07/03/2021','Sanaky','Hết bảo hành','Ánh Hợp','C001485032'),
    ch: MSTORES.anhHop, moTa:'Nạp gas, vệ sinh máy', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002015', tg:'06/08/2026 11:47:25' } ],
    timeline:[
      { tg:'06/08 11:47', label:'(SC) Đã hoàn thành' },
      { tg:'04/08 08:52', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'03/08 16:06', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002014', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'P&C sửa chữa',
    ngayDK:'04/08/2026', ngayTT:'04/08/2026 10:33:19', anh:'tu5',
    tb: mTb('Tủ mát 1 cánh','328020152','21/09/2021','Sanaky','Hết bảo hành','VA+ Mart','C001449278'),
    ch: MSTORES.vaMart, moTa:'Thay quạt dàn lạnh', anhHT:['tu5'],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002014', tg:'04/08/2026 10:33:19' } ],
    bcTruoc:{ anh:['bc1'], moTa:'Quạt dàn lạnh kẹt trục' },
    bcSau:  { anh:['bc3'], moTa:'Đã thay quạt, tủ chạy êm' },
    timeline:[
      { tg:'04/08 10:33', label:'(SC) Đã hoàn thành' },
      { tg:'02/08 14:26', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'01/08 09:05', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002013', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'P&C sửa chữa',
    ngayDK:'08/08/2026', ngayTT:'08/08/2026 09:28:10', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328018319','06/02/2021','Sanaky','Hết bảo hành','Dũng Anh Mart','C000856103'),
    ch: MSTORES.dungAnh, moTa:'Kiểm tra board mạch', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002013', tg:'08/08/2026 09:28:10' } ],
    timeline:[
      { tg:'08/08 09:28', label:'(SC) Đã hoàn thành' },
      { tg:'05/08 10:11', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'03/08 09:28', label:'Chờ P&C tiếp nhận' }
    ] },

  { ma:'T002012', nhom:'xong', ten:'Tủ mát 1 cánh', ttp:'(SC) Đã hoàn thành', dv:'Sửa chữa',
    ngayDK:'06/08/2026', ngayTT:'06/08/2026 08:44:51', anh:'ph',
    tb: mTb('Tủ mát 1 cánh','328013960','05/12/2019','Sanaky','Hết bảo hành','Vi Hiến','C000212925'),
    ch: MSTORES.viHien, moTa:'Vệ sinh, nạp gas', anhHT:[],
    cp:{ sc:0, dc:0 }, ncc:{ ten:'P&C', sao:0 }, ktv:'Vũ Quang Hưng',
    lichSu:[ { ma:'T002012', tg:'06/08/2026 08:44:51' } ],
    timeline:[
      { tg:'06/08 08:44', label:'(SC) Đã hoàn thành' },
      { tg:'04/08 15:30', label:'(SC) Chờ KTV sửa chữa' },
      { tg:'03/08 09:06', label:'Chờ P&C tiếp nhận' }
    ] }
];

/* Nhãn hiển thị ở góc phải mỗi thẻ */
const MGROUP_LABEL = { cho:'Chờ xác nhận', dang:'Đang xử lý', xong:'Đã hoàn thành' };

function mTicketsOf(nhom){ return MTICKETS.filter(t => t.nhom === nhom); }
function mTicketByCode(ma){ return MTICKETS.find(t => t.ma === ma); }
