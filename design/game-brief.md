# Game Brief: Ghe Lúa Miền Tây

## In your words
nông trại miền Tây: trồng lúa, chèo ghe đi chợ nổi

Trả lời các câu hỏi: "Tùy bạn
Lấy mọi phương án thường dùng, bạn vẫn duyệt bản tóm tắt trước khi dựng"

**Pitch:** Sáng gieo lúa, trưa chèo ghe né lục bình, ra chợ nổi bán lúa để sắm một cái Tết cho tươm tất.

**Genre:** nông trại kết hợp buôn bán trên sông *(inferred (strong))*

**Controls:** phím mũi tên hoặc WASD để đi và chèo, Space/E để làm việc, nói chuyện, mua bán; chuột dùng cho menu *(guessed)*

**Question:** vòng trồng, gặt, chèo ghe, bán có khiến người chơi muốn làm thêm một ngày nữa không? *(guessed)*

**Hooks:** chiếc ghe là cầu nối giữa ruộng và chợ: chở được bao nhiêu lúa, đi đường nào, ghé ghe nào *(guessed)*

**Intent:** soft or no failure *(provisional)*

## Look and references
- Look: pixel 2D miệt vườn, ấm và yên *(provisional)*. Phù sa nâu cho sông, xanh mạ và vàng lúa chín cho ruộng, gỗ nâu cho ghe và nhà sàn, đỏ cho điểm nhấn Tết; bóng ngả lạnh, sáng ngả ấm *(guessed)*. Chi tiết riêng: cây bẹo dựng trên mũi ghe, treo món hàng ghe đó mua bán *(guessed)*. Mọi nhân vật và đồ vật đều được vẽ, không dùng emoji hay hình tròn trơn.
- References: Stardew Valley (nhịp ngày và việc đồng áng), chợ nổi Cái Răng (ghe và cây bẹo) *(guessed)*
- View: 2D · Camera: nhìn từ trên xuống, bám theo người chơi *(provisional)*

## First minute
Người chơi thức dậy ở nhà sàn bên kênh, ruộng có sẵn một ô lúa chín. Ô sắp làm được viền sáng; gặt, bó lúa bật vào giỏ. Gieo lại ô đó, chất lúa xuống ghe, chèo vài khúc kênh né lục bình, rồi cập vào ghe đầu tiên có cây bẹo treo bó lúa và nghe tiếng tiền đầu tiên. *(guessed)*

## Challenge
Ngày 1 êm ả. Từ ngày 2, lục bình dày hơn và nước ròng đẩy ghe, đồng hồ buộc người chơi chọn giữa làm thêm ruộng hay đi chợ sớm. Đụng mạnh thì rơi một ít lúa; không bao giờ thua hẳn. Càng về sau giá chênh nhiều hơn và ghe chở nặng thì chèo chậm hơn. *(guessed)*

## Core loop
- Gieo và giữ nước cho ruộng, lúa lớn qua từng ngày, gặt
- Chất ghe, chèo ra chợ, chọn ghe khách trả giá tốt
- Lấy tiền mua giống, mở thêm ruộng, sắm đồ Tết
- Về nhà ngủ: tổng kết ngày, lưu game, sang ngày mới

Leads: farming (nhịp ngày, con người) · management (tiền, hàng, giá) · sailing (chiếc ghe và dòng nước)

## Goal & fail state
- Sắm đủ đồ Tết trong khoảng 7 ngày *(provisional)*. Trễ hẹn thì làm thêm ngày, không thua *(provisional)*.

## Features
- [x] Ruộng lúa: gieo, giữ nước, lớn qua từng ngày, gặt; quên nước chỉ chậm một ngày, không chết
- [x] Chèo ghe trên kênh: dòng nước, lục bình, vệt sóng sau ghe
- [x] Chợ nổi: nhiều ghe khách có cây bẹo, giá mỗi ngày một khác
- [x] Ngày có đồng hồ, về nhà ngủ thì tổng kết thu chi và lưu
- [x] Tiền, danh sách đồ Tết và mục tiêu gần luôn hiện trên màn hình
- [x] Một người hàng xóm để trò chuyện, tặng quà
- [x] Phản hồi rõ: đánh dấu ô sắp làm, đất ướt sậm màu, bó lúa bật vào giỏ, tiền nhảy khi bán
- [x] Toàn bộ chữ trong game bằng tiếng Việt *(inferred (strong))*

## Your systems
- trồng lúa · in the slice *(guessed)*
- chèo ghe · in the slice *(guessed)*
- chợ nổi · in the slice *(guessed)*

## Keep

## Avoid
- Sao chép nhân vật, hình ảnh hay giao diện của game khác

## Out of scope
- Mùa vụ và lịch lễ hội: grow it
- Câu cá, nấu ăn, chăn nuôi, máy chế biến: add it as a feature
- Nâng cấp nông cụ và nhà: change it after play
- Bão và gió đổi: change it after play

## Build order
1. Lát cắt: ruộng lúa, một đoạn kênh, chợ có vài ghe, ngủ sang ngày, mục tiêu sắm Tết
2. Thêm ruộng, giá thay đổi, người hàng xóm
3. Lục bình, nước ròng, âm thanh và hiệu ứng
