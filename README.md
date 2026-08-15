# TH Retail Demo — bản sao giao diện

Bản dựng lại giao diện `retail.thmilk.vn` theo ảnh chụp màn hình, dùng cho mục đích demo.
Không có server, không có database — toàn bộ dữ liệu fix cứng trong `js/data.js`.

## Cách chạy

**Mở trực tiếp:** giải nén rồi double-click `index.html` (bản web) hoặc `mobile.html`
(bản mobile). Ở màn đăng nhập bản web có nút **Xem bản mobile** để chuyển sang.

**Xem trên điện thoại thật:** đưa lên GitHub Pages (hoặc chạy `python -m http.server 8000`
rồi vào `http://<IP máy tính>:8000` khi cùng mạng Wi-Fi), mở link bằng điện thoại rồi
bấm **Xem bản mobile** ở cuối màn đăng nhập. Nên bấm tiếp **Thêm vào màn hình chính**
và mở từ icon: khi đó chạy toàn màn hình, không còn thanh Safari, vùng nội dung đúng
bằng app thật.

**Lấy link web qua GitHub:**
1. github.com → **New** → đặt tên repo → chọn **Public** → **Create repository**
2. Bấm **uploading an existing file** → kéo thả toàn bộ file và thư mục vào → **Commit changes**
3. **Settings** → **Pages** → Source: *Deploy from a branch* → Branch: **main** / **(root)** → **Save**
4. Đợi 1–2 phút, link hiện ở đầu trang Pages

## Đăng nhập

| | |
|---|---|
| Tên đăng nhập | `thai.nv2@thmilk.vn` |
| Mật khẩu | `123456` |
| CAPTCHA | `BTKG2Q` (cố định) |

Nhập CAPTCHA → bấm **Xác thực** → nút **Đăng nhập** mới bật.

## Cấu trúc

```
index.html              khung layout + màn đăng nhập + màn tạo mật khẩu mới
assets/logo.png         logo TH lấy từ hệ thống gốc
css/base.css            biến màu, font, màn đăng nhập
css/layout.css          sidebar, topbar, footer
css/components.css      bảng, badge, nút, phân trang, thẻ dashboard
js/data.js              toàn bộ dữ liệu fix cứng
js/components.js        hàm dựng breadcrumb, badge, phân trang, biểu đồ SVG, tooltip
js/drawers.js           2 drawer: Xem chi tiết Thiết bị / Tạo yêu cầu bảo trì

mobile.html             bản mobile (Zalo Mini App) - mở riêng, không dùng chung khung với bản web
css/mobile.css          toàn bộ CSS bản mobile
js/data-mobile.js       MTICKETS: 25 phiếu sửa chữa đầy đủ trường cho bản mobile
js/mobile/app.js        khung app: icon, thanh trạng thái iOS, nav, tab bar, router #/m/...
js/mobile/screens.js    7 màn hình
js/mobile/sheets.js     3 bottom sheet
js/router.js            khai báo menu và các route
js/app.js               đăng nhập, CAPTCHA, render trang
js/pages/*.js           mỗi màn hình một file
```

## Đã chạy được

- Đăng nhập + CAPTCHA; link "Quên mật khẩu?" mở màn **Tạo mật khẩu mới**
- Sidebar chuyển giữa 6 màn hình, mục **Cài đặt** xổ ra 4 mục con
- Nút `‹` thu gọn sidebar
- Trang thiết bị: chuyển 2 tab *Danh sách Thiết bị* / *Danh sách Khách hàng*
- Tab **Danh sách Khách hàng**: bấm `+` bung ra bảng thiết bị của khách hàng đó,
  bung được nhiều dòng cùng lúc, bảng con có vùng cuộn riêng
- Ô **Từ khóa** đổi placeholder theo tab đang mở
- Nút **ⓘ** mở drawer **Xem chi tiết Thiết bị** (đủ 14 dòng thông tin + bảng
  *Lịch sử sửa chữa*), dùng được ở cả bảng thiết bị lẫn bảng con khách hàng
- Nút **＋** và nút **Tạo mới yêu cầu** mở drawer **Tạo yêu cầu bảo trì**;
  bấm từ trang thiết bị sẽ nhảy sang Quản lý yêu cầu rồi mở drawer với
  *Mã cửa hàng* / *Tên cửa hàng* điền sẵn
- Dropdown **Loại dịch vụ** chọn được thật (Bảo hành / Sửa chữa / Thanh lý / P&C sửa chữa)
- Drawer đóng bằng ✕, bấm nền mờ, hoặc phím `Esc`
- Tooltip đen trên các nút hành động
- Bảng cuộn ngang, cột **Hành động** dính bên phải

## Chưa làm (chờ hướng dẫn)

Tìm kiếm, lọc, sắp xếp, lưu trữ, gán kỹ thuật viên, gán nhà cung cấp, Export/Import,
chuông thông báo, dropdown avatar, phân trang chuyển trang thật.
Trong drawer *Tạo yêu cầu bảo trì*: ô chọn **Thiết bị**, 2 ô tải tệp và nút
**Gửi yêu cầu** chỉ để trưng bày (nút Gửi/Huỷ chỉ đóng drawer, không lưu gì).
Các nút này hiện đúng vị trí và màu nhưng bấm chưa có tác dụng.

4 màn hình con của **Cài đặt** đã dựng đầy đủ: Nhà cung cấp, Đơn giá (2 tab),
Chi phí di chuyển, Toạ độ.

## Bản mobile (`mobile.html`)

Mở thẳng `mobile.html`, hoặc bấm nút **Xem bản mobile** ở cuối màn đăng nhập của
bản web. Đây là **ứng dụng khác**, không phải bản responsive của
`index.html`: nó mô phỏng Zalo Mini App chạy trong ứng dụng TH TrueMilk, nên có
thanh trạng thái iOS giả lập, header navy `··· | ✕` và thanh tab 5 mục ở đáy.

Khung điện thoại cố định **428 x 926** đúng bằng máy trên ảnh chụp. Mở trên máy
tính có màn hình thấp hơn 926px thì cả khung được **thu nhỏ theo tỉ lệ** bằng
`transform: scale()` (hàm `mFitPhone()` trong `js/mobile/app.js`) chứ không bị
bóp chiều cao, nên tỉ lệ luôn khớp ảnh chụp. Mở trên điện thoại thật thì tràn viền.

Các màn đã chạy được:

- **Đăng nhập** -> bấm để vào Trang chủ
- **Trang chủ** - thẻ THFC, ảnh bìa, ô *Chương trình* mở màn Bảo trì
- **Danh sách thiết bị** - đầu danh sách hiện tổng số thiết bị (`10.054 thiết bị`);
  nút ⊕ mở sheet *Yêu cầu sửa chữa* với thiết bị điền sẵn; dòng **Tìm kiếm 🔍** mở ô nhập,
  lọc ngay khi gõ theo *mã thiết bị / tên khách hàng / mã khách hàng / số điện thoại khách hàng*;
  bấm vào thẻ mở màn **Thông tin thiết bị**
- **Thông tin thiết bị** - khung ảnh + nút camera, 13 dòng thông tin, nút *Yêu cầu sửa chữa*,
  2 thẻ *Luỹ kế hạng mục sửa chữa* và *Lịch sử sửa chữa*
- **Danh sách sửa chữa** - 3 tab, mục **Chọn** chỉ có ở tab *Chờ xác nhận*
  (đúng như hệ thống gốc); chế độ Chọn hiện checkbox và thay thanh tab bằng
  2 nút *Quay lại* / *Tiếp tục*
- **Chi tiết yêu cầu** - dựng **theo dữ liệu**, không dựng cứng: khối *Nhà cung cấp*,
  *Kỹ thuật viên*, *Dịch vụ*, *Lịch sử sửa chữa*, 2 accordion báo cáo và thanh nút
  *Đóng yêu cầu / Xác nhận* chỉ hiện khi phiếu có dữ liệu tương ứng
- **Sheet Trạng thái yêu cầu** - timeline dọc, mốc mới nhất chấm xanh ✓
- **Sheet Bộ lọc tìm kiếm** - chip bấm chọn được (chưa lọc thật)
- **Hồ sơ** (tab *Thông tin*) - logo, tên, 4 dòng thông tin, nút *Đăng xuất* quay về màn đăng nhập
- 2 accordion báo cáo và dropdown *Loại dịch vụ* bấm được thật

Chưa làm vì **chưa có ảnh chụp**: màn *Quét QR*, chi tiết thiết bị
trên mobile, và màn tiếp theo sau khi bấm *Tiếp tục* ở chế độ Chọn (nút này
hiện chỉ thoát chế độ chọn). Nút `···|✕`, chuông, *Xem thiết bị*, *Xem* ở
*Lịch sử sửa chữa*, 2 ô tải ảnh/video và nút *Gửi yêu cầu* chỉ để trưng bày.

Ảnh chụp thật trong ứng dụng (tủ mát, tem QR) không có trong bản demo tĩnh:
phần lớn dùng khung ảnh xám giống hệ thống gốc, vài chỗ dùng ảnh mô phỏng
vẽ bằng SVG (`mFridgeSvg`). Ảnh bìa cánh đồng hoa hướng dương ở Trang chủ
và logo TH true MILK ở màn đăng nhập cũng là SVG vẽ lại.

Số trên 3 tab lấy theo lần chụp lúc 19:56 (**29 / 29 / 1023**); lần chụp lúc
08:20 cho bộ số khác (25 / 38 / 1014).

## Ghi chú về dữ liệu điền thêm

Trong `js/data.js`, các đoạn được đánh dấu `/* --- điền thêm theo mẫu --- */`
là dòng không nhìn thấy trong ảnh chụp nên được điền để đủ số lượng.
Riêng bảng **Toạ độ**, đoạn từ *Quảng Ngãi* đến *Tiền Giang* bị khuất trong ảnh
nên mã tỉnh có thể chưa khớp hệ thống thật.

**Thông tin chi tiết thiết bị.** Mỗi dòng trong `ITEMS` nay có thêm
`maCh`, `sdtKh`, `diaChi`, `gsbh`, `sdtGsbh`; các giá trị dùng chung cho mọi thiết bị
(Loại thiết bị *Tủ*, Hãng *Sanaky*, *Còn bảo hành*, *Null*, `0 đ`) nằm trong
`ITEM_DEFAULTS`. Ba thiết bị đọc được nguyên văn từ ảnh drawer là `348012818`,
`348015688`, `348015575`; 22 dòng còn lại điền thêm theo đúng mẫu đó.

**Danh sách khách hàng.** `CUSTOMERS` có 25 dòng, tổng `12.372` / `495` trang.
13 khách hàng đọc nguyên văn từ ảnh (*Mini Mart* → *CÔ LOAN* và *A_T Mart* → *Tùng Dương*),
giữ nguyên cả phần lặp cấp hành chính trong địa chỉ của hệ thống gốc
(ví dụ *CÔ LOAN*, *Tùng Dương*). 12 dòng khuất giữa trang điền thêm theo mẫu.
Mỗi khách hàng kèm 1 thiết bị con; 3 thiết bị con thấy trong ảnh là
`348015698`, `348015032`, `348015485`.

**Phiếu sửa chữa bản mobile.** `MTICKETS` có 25 phiếu. Các mã đọc được từ ảnh
giữ nguyên (T002087, T002085, T002084, T002082, T002067, T002061, T002058,
T002046, T002045, T002044, T002041, T002042, T002036, T002031, T002030,
T002029, T002028, T002027, T002021, T002020, T002015, T002014, T002013,
T002012, T001842...). Ba cửa hàng đọc nguyên văn từ màn chi tiết là
*Kim Oanh*, *Vui Cầu*, *Hoa Hòa*; timeline của T002029 và T002030 chép đúng
từng mốc trong ảnh. Phần còn lại điền thêm theo mẫu.

## Ghi chú về tỉ lệ ảnh chụp

Ảnh chụp màn hình được chụp ở mức phóng to **~90%** của trình duyệt, không phải 100%
(kiểm chứng: sidebar đo được 215px ứng với 240px CSS; header 56px ứng với 64px).
Vì vậy mọi số đo lấy từ ảnh đều phải chia cho 0.9 trước khi so với CSS.
Cỡ chữ tên khách hàng ở tab *Danh sách Khách hàng* được đặt theo **tỉ lệ** so với
tên thiết bị (nguyên bản 17px / 14px ≈ 1.21 → `18px × 1.21 ≈ 22px`) để hai tab cân nhau.

Sau khi quy đổi, phần đầu bảng của bản clone (`46px`) vẫn cao hơn hệ thống gốc
(`~38px`, tương ứng Ant Design `size="small"`, padding `8px`). Đây là sai lệch có sẵn
từ trước, áp dụng cho **tất cả** các bảng, và chưa được sửa. Muốn khớp thì đổi
`.tbl-mid th,.tbl-mid td{padding:12px 8px}` trong `css/components.css` thành `8px`.

## Màu lấy từ DevTools của hệ thống gốc

| Vai trò | Mã |
|---|---|
| Nút chính, tiêu đề mục, nút sửa | `#6366f1` |
| Thêm mới / Tạo mới / nút ＋ | `#10b981` |
| Nút xem chi tiết | `#0ea5e9` |
| Nút xoá | `#ef4444` |
| Nút lưu trữ | `#f59e0b` |
| Admin / P&C Export | `#f8b648` |
| Gán kỹ thuật viên / nhà cung cấp | `#be80f9` |
| Import, Cập nhật | `#a855f7` |
| Nền sidebar, header, panel lọc | `#f1f5f9` |
| Menu đang chọn | nền `#e6f7ff`, chữ `#1890ff` |

Bo góc `6px` (Ant Design v5 `borderRadius`), badge `4px`.
Sidebar rộng `240px`, header cao `64px` — đúng theo `ant-layout-sider` và
`.header-logo` đọc được trong DevTools.

## Sửa dữ liệu

Mở `js/data.js`, sửa trực tiếp các mảng `ITEMS`, `CUSTOMERS`, `TICKETS`, `FEES`,
`SETTLEMENTS`, `DASH`. Số tổng và số trang ở phân trang nằm trong các hằng
`ITEMS_TOTAL`, `CUSTOMERS_PAGES`, `TICKETS_PAGES`…


## Tìm kiếm ở màn Danh sách thiết bị

Bấm **Tìm kiếm 🔍** ở đầu danh sách để mở ô nhập; nút **Hủy** đóng lại, nút ✕ tròn
xoá nhanh nội dung đang gõ. Danh sách lọc ngay khi gõ, không cần Enter.

- Tìm trên 4 trường: `ma` (mã thiết bị), `kh` (tên khách hàng), `maKh` (mã khách hàng),
  `sdtKh` (số điện thoại khách hàng)
- **Bỏ dấu tiếng Việt** và không phân biệt hoa thường: gõ `tap hoa` ra *Tạp Hóa Của Mẹ*
- Bỏ khoảng trắng khi so khớp: gõ `0987 807` vẫn khớp `0987807218`
- Nhiều từ khoá cách nhau bởi dấu cách = điều kiện **AND**
- Có dòng *Tìm thấy N thiết bị*; không khớp gì thì hiện trạng thái rỗng

Hàm liên quan nằm trong `js/mobile/screens.js`: `mDevFilter()` lọc, `mDevCards()` dựng
thẻ, `mUpdateDevList()` **chỉ vẽ lại danh sách** (không vẽ lại cả màn hình) để ô nhập
không bị mất con trỏ khi gõ. Hàm bỏ dấu `mNoAccent()` nằm trong `js/mobile/app.js`.
Nút ⊕ trên mỗi thẻ vẫn giữ đúng thiết bị vì `mDevFilter()` trả về kèm vị trí gốc
trong mảng `ITEMS`.

## Ghi chú về kích thước bản mobile

Máy trên ảnh chụp là **428 x 926 pt** (iPhone 12/13/14 Pro Max). Căn cứ trên ảnh
chụp gốc `1284 x 2778 px` (@3x), chia đúng 3:

1. Ba dải cộng lại đúng chiều cao máy:
   `90.0` (header navy) + `749.0` (nội dung) + `87.0` (thanh tab) = `926`
2. Vạch home indicator đo được `445px` = `148pt` - đúng chuẩn của máy 428pt

Loạt ảnh `870 x 1883` dùng ở các lần đo trước chính là loạt gốc này bị thu nhỏ còn
**67.76%**, nên hệ số quy đổi của loạt đó là `870 / 428 = 2.0327 px ảnh cho 1 px CSS`.

> **Đã sửa một lần đo sai.** Ở một bản trước, loạt 870px bị nhận nhầm là máy 390pt nên
> chia cho 2.2308; toàn bộ token khi đó nhỏ hơn thực tế **9.74%** và đã được nhân lại
> `1.0974`.

### Cỡ chữ đo bằng cách so bề rộng chuỗi

Cỡ chữ suy từ chiều cao nét chữ có sai số lớn với chữ tiếng Việt có dấu, nên được đo
lại bằng cách **so bề rộng cùng một chuỗi** giữa ảnh chụp bản demo và ảnh chụp app thật
trên **cùng một máy** (cùng font SF Pro của iOS):

| Chuỗi | Demo | App thật | Kết quả |
|---|---|---|---|
| "Mã thiết bị" | 70.0 | 65.7 | dòng thông tin 15 -> **14** |
| "348012818" | 82.3 | 76.0 | (xác nhận lại 14) |
| "Danh sách thiết bị" | 158.3 | 145.0 | tiêu đề nav 20 -> **18** |
| "Trang chủ" | 51.0 | 54.7 | nhãn tab 11 -> **12** |
| "THFC" | 69.3 | 51.0 | 27 -> **20** |
| Slogan THFC | 253 | 241 | 15 -> **14** |
| "Chương trình" | 77 | 72 | 13 -> **12** |
| "Tủ Kem 500L" | 111.7 | 110.0 | 18 giữ nguyên |

Khối hộp thì đã khớp sẵn: thẻ thiết bị 165 / 166, thanh tab 86 / 87, chiều cao dòng
22 / 22.3.

Một số mốc đã đo (đơn vị px CSS):

| | App thật | Bản đầu tiên |
|---|---|---|
| Bề ngang khung | 428 | 428 |
| Header navy (status + nav) | 48 + 42 | 44 + 46 |
| Thanh tab dưới | 87 | ~90 |
| Lề trang - màn thiết bị / màn sửa chữa | 12 / 16 | 16 / 16 |
| Thẻ thiết bị | cao 167, ảnh 107x107 | cao ~210, ảnh 107x107 |
| Thẻ yêu cầu | cao 164 | cao ~200 |
| Cỡ chữ dòng thông tin | 14 / line-height 22.4 | 15 / 29 |
| Cỡ chữ tên thiết bị | 18 | 20 |
| Tiêu đề nav | 20 | 19 |

Các màn **chưa có ảnh chụp** (chi tiết yêu cầu, 3 bottom sheet) được thu theo cùng
thang chữ mới chứ không đo trực tiếp, nên có thể lệch vài px so với hệ thống thật.

## Màn Thông tin thiết bị

Vào từ danh sách thiết bị (bấm vào thẻ) - route `#/m/device/<mã thiết bị>`.
Số đo lấy từ ảnh gốc `IMG_4904` / `IMG_4905`: thẻ lề 12 rộng 404 cách nav 17,
lề trong 13; khung ảnh 380x382 có nút camera 50 đè góc dưới phải; tên thiết bị 20px
cách khung ảnh 36; mỗi dòng 14px / line-height 30; nút *Yêu cầu sửa chữa* 376x40.

13 dòng thông tin đúng theo bản thiết kế, **không thêm dòng nào khác**. Trong đó:

- **Loại thiết bị** lấy đúng bằng **Tên thiết bị** (không dùng `ITEM_DEFAULTS.loai`)
- **Số điện thoại khách hàng** và **Số điện thoại giám sát bán hàng** là link `tel:`
  (chữ xanh gạch chân) - trên điện thoại mở trình gọi, trên máy tính không có tác dụng
- **Địa chỉ lắp đặt** là link mở Google Maps ở tab mới (chữ đen gạch chân)

Nút dưới cùng có 2 trạng thái: nền hồng **⚠ Yêu cầu sửa chữa** (mở sheet tạo yêu cầu
với thiết bị điền sẵn), hoặc nền xám **Đang có yêu cầu sửa chữa** không bấm được khi
thiết bị đang có phiếu chưa đóng. Trạng thái này suy ra từ `MTICKETS`: hàm
`mDevHasOpenTicket()` tìm phiếu có `tb.ma` trùng mã thiết bị và `nhom !== 'xong'`.
Để bản demo nhìn thấy được cả 2 trạng thái, `tb` của 2 phiếu **T002087** và **T002058**
đã được trỏ sang thiết bị `348012818` và `348015698` của `ITEMS` (trước đó là mã
`328xxxxxx` không có trong danh sách thiết bị); phần *Thông tin cửa hàng* của 2 phiếu
này giữ nguyên nên tên cửa hàng không khớp tên khách hàng.

2 thẻ *Luỹ kế hạng mục sửa chữa* (0 / 0 / 0) và *Lịch sử sửa chữa* + link *Xem* dùng lại
đúng style của màn Chi tiết yêu cầu.

**Trường dữ liệu thêm vào `ITEMS`:**

- `dungTich` - đọc từ tên khi tên có dung tích (*Tủ Kem 500L* -> `500L`,
  *Tủ Kem 340L* -> `340L`); *Tủ Mát 1 Cánh* -> `350L` theo 3 ảnh chụp thật
  (`348015698`, `348015688`, `348015640`)
- `npp` (nhà phân phối) - *điền thêm theo mẫu* cho cả 25 dòng

Tổng số thiết bị hiện ở đầu danh sách nằm trong `MDEV_TOTAL` (`js/data-mobile.js`),
hiện đang để `10054` -> hiển thị `10.054 thiết bị`. Khi đang tìm kiếm, dòng này được
thay bằng *Tìm thấy N thiết bị*.


## Chạy trên điện thoại thật

Khi bề ngang màn hình <= 520px (tức đang mở trên điện thoại), `@media` ở cuối
`css/mobile.css` sẽ **tắt toàn bộ phần giao diện giả lập** vì máy đã có sẵn:

- ẩn thanh trạng thái giả (`.m-status`) - trước đó bị chồng lên thanh thật của iPhone
- ẩn vạch home giả (`.m-home-bar`)
- thanh nav và thanh tab dùng `env(safe-area-inset-top / bottom)` để chừa đúng vùng
  an toàn: nav `42 + inset-top`, tab bar `53 + inset-bottom` (53 = 87 - 34 vùng an toàn)

Mở trên máy tính thì vẫn giữ khung điện thoại giả lập như cũ.

`mobile.html` có các thẻ `apple-mobile-web-app-capable` và
`apple-mobile-web-app-status-bar-style=black-translucent`, nên khi **Thêm vào màn hình
chính** rồi mở từ icon sẽ chạy toàn màn hình: không còn thanh địa chỉ và thanh công cụ
Safari, vùng nội dung trở lại đúng **749px** như app thật (trong Safari thường chỉ còn
khoảng 569px vì bị 2 thanh của trình duyệt chiếm chỗ).

## Hình ảnh trong bản demo

Bản demo **không có ảnh gốc** của app thật, nên tất cả vị trí ảnh đều dùng **ô xám kèm
icon ảnh** đúng như app thật đang hiển thị: ảnh thiết bị, ảnh tình trạng hư hỏng, ảnh
bìa trang chủ, avatar nhà cung cấp. Các hình vẽ tay bằng SVG trước đây (cánh đồng hoa
hướng dương, hình tủ lạnh, hình người) đã bỏ hết vì nhìn rất giả.

Nếu có file ảnh thật (ảnh bìa trang chủ chẳng hạn), bỏ vào `assets/` rồi sửa
`mBannerSvg()` trong `js/mobile/screens.js` thành thẻ `<img>` là xong.
