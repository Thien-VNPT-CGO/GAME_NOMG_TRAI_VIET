# Game Brief: Ghe Lúa Miền Tây

## In your words
nông trại miền Tây: trồng lúa, chèo ghe đi chợ nổi

Trả lời các câu hỏi: "Tùy bạn
Lấy mọi phương án thường dùng, bạn vẫn duyệt bản tóm tắt trước khi dựng"

After play: tôi muốn game giao diện và cách chơi giống game hayday
After play: Đổi cả hai (làm bản gốc cùng thể loại, không chép hình hay tên của Hay Day)

**Pitch:** Trồng lúa, bắp, khoai, dưa, nuôi vịt, nấu bánh tét rồi giao hàng cho ghe ở bến nhà để sắm một cái Tết tươm tất.

**Genre:** nông trại kết hợp buôn bán trên sông *(inferred (strong))*

**Controls:** chạm hoặc kéo chuột để gieo, tưới, gặt; bấm vào ghe, kho, chuồng, lò; bàn phím: mũi tên + Space, phím 1-8, P tạm dừng, M tắt tiếng

**Question:** vòng trồng, gặt, chèo ghe, bán có khiến người chơi muốn làm thêm một ngày nữa không? *(guessed)*

**Hooks:** khách hàng là những chiếc ghe cập bến, cây bẹo trên ghe treo món họ cần *(guessed)*

**Intent:** soft or no failure *(provisional)*

## Look and references
- Look: hoạt hình tươi sáng, bo tròn, viền nâu; ruộng ô thoi nhìn nghiêng từ trên; miền Tây: nhà sàn mái lá, dừa, sông, ghe, nón lá. Mọi hình được vẽ, không dùng emoji.
- References: thể loại nông trại thư giãn (hình và tên tự làm, không chép game nào), chợ nổi Cái Răng
- View: 2.5D (ô thoi) · Camera: cố định, cả nông trại trong một màn hình *(guessed)*

## First minute
Lúa đã chín sẵn: kéo liềm gặt, giao cho ghe Chú Tư lấy xu, bấm ô trống chọn giống và kéo gieo, kéo giọt nước tưới cho mau lớn. *(guessed)*

## Challenge
Không thua. Áp lực là xu mua giống, sức chứa kho, chờ cây lớn và chọn đơn nào giao trước; đồ Tết giá tăng dần. *(guessed)*

## Core loop
- Gieo, tưới, chờ, gặt
- Giao đơn cho ghe hoặc bán ở chợ nổi lấy xu và kinh nghiệm
- Lên cấp mở cây mới, vịt, lò bánh; mua thêm ô ruộng, nới kho
- Sắm đồ Tết

Leads: farming (trồng và chờ) · management (đơn hàng, giá, kho)

## Goal & fail state
- Sắm đủ 4 món Tết; sau đó vẫn chơi tiếp. Không có thua.

## Features
- [x] Kéo để gieo, tưới, gặt nhiều ô ruộng; cây lớn theo thời gian thực
- [x] 4 loại cây mở theo cấp
- [x] Chuồng vịt lấy trứng, lò nấu bánh tét
- [x] Ghe đặt đơn hàng ở bến, chợ nổi đổi giá
- [x] Kho có sức chứa, xu, kinh nghiệm, lên cấp, mở ô ruộng
- [x] Sắm Tết, tự lưu, cây vẫn lớn khi đi vắng (tối đa 1 giờ)
- [x] Toàn bộ chữ tiếng Việt

## Your systems
- trồng lúa · in the slice
- chèo ghe · later
- chợ nổi · in the slice

## Keep

## Avoid
- Sao chép nhân vật, hình ảnh hay giao diện của game khác

## Out of scope
- Tự chèo ghe (bỏ khi đổi cách chơi): change it after play
- Mùa vụ và lễ hội: grow it
- Bạn bè, giao dịch online: needs a server, not built yet
- Mua bằng tiền thật, quảng cáo: not built yet

## Build order
1. Ruộng, gặt, giao hàng cho ghe, sắm Tết
2. Cấp độ, vịt, lò bánh, chợ nổi
3. Âm thanh và hiệu ứng
