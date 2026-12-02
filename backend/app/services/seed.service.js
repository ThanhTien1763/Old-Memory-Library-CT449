async function seedDatabase(client) {
    const db = client.db();

    // 1. Seed ADMIN
    const adminCol = db.collection("ADMIN");
    if ((await adminCol.countDocuments()) === 0) {
        await adminCol.insertOne({
            MaNV: "NV001",
            HoTenNV: "Quản trị viên",
            MatKhau: "123456",
            ChucVu: "Thủ thư trưởng",
            SoDienThoai: "0901234567",
            DiaChi: "Ninh Kiều, Cần Thơ",
        });
    }

    // 2. Seed DOCGIA (Kim Hưng - B2308363)
    const docgiaCol = db.collection("DOCGIA");
    if ((await docgiaCol.countDocuments()) === 0) {
        await docgiaCol.insertOne({
            MaDocGia: "B2308363",
            HoLot: "Kim",
            Ten: "Hưng",
            NgaySinh: "2005-01-01",
            Phai: "Nam",
            DiaChi: "Can Tho",
            SoDienThoai: "0987654321",
            MatKhau: "123456",
        });
    }

    // 3. Seed NHAXUATBAN
    const nxbCol = db.collection("NHAXUATBAN");
    if ((await nxbCol.countDocuments()) === 0) {
        await nxbCol.insertMany([
            { MaNXB: "NXB001", TenNXB: "NXB Trẻ", DiaChi: "HCM" },
            { MaNXB: "NXB002", TenNXB: "NXB Hồng Đức", DiaChi: "Hà Nội" },
            { MaNXB: "NXB003", TenNXB: "NXB Kim Đồng", DiaChi: "Hà Nội" },
            { MaNXB: "NXB004", TenNXB: "NXB Giáo Dục", DiaChi: "HCM" },
        ]);
    }

    // 4. Seed SACH (Toàn bộ 13 đầu sách giống hệt Hình 9, Hình 22, Hình 23 trong báo cáo)
    const sachCol = db.collection("SACH");
    if ((await sachCol.countDocuments()) === 0) {
        await sachCol.insertMany([
            {
                MaSach: "MS134055",
                TenSach: "BEARTOWN 3 - NHỮNG NGƯỜI CHIẾN THẮNG",
                DonGia: 0,
                SoQuyen: 1,
                NamXuatBan: 2026,
                MaNXB: "NXB001",
                NguonGocTacGia: "Fredrik Backman",
                TheLoai: "Văn học - Tiểu thuyết",
                SoTrang: 824,
                MoTa: "Chuyện bắt đầu với một cơn bão, một cái chết, và hai đám tang trong cùng một ngày. Một người nằm xuống được cả thị trấn Beartown tiễn đưa. Người còn lại bị lãng quên mãi mãi. Maya Andersson và Benji Ovich - hai thanh niên từng ra đi để tìm kiếm cuộc đời mới xa khỏi thị trấn bị...",
                AnhBia: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS871432",
                TenSach: "BEARTOWN 2 CHÚNG TÔI ĐẤU VỚI CÁC BẠN",
                DonGia: 185000,
                SoQuyen: 2,
                NamXuatBan: 2024,
                MaNXB: "NXB001",
                NguonGocTacGia: "Fredrik Backman",
                TheLoai: "Văn học - Tiểu thuyết",
                SoTrang: 612,
                MoTa: "Sau biến cố tại thị trấn Beartown, đội khúc côn cầu trẻ phải đối mặt với sự chia rẽ sâu sắc và cuộc đối đầu nảy lửa với thị trấn láng giềng Hed.",
                AnhBia: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS702335",
                TenSach: "BEARTOWN THỊ TRẤN NHỎ, GIẤC MƠ LỚN",
                DonGia: 175000,
                SoQuyen: 1,
                NamXuatBan: 2023,
                MaNXB: "NXB001",
                NguonGocTacGia: "Fredrik Backman",
                TheLoai: "Văn học - Tiểu thuyết",
                SoTrang: 540,
                MoTa: "Một thị trấn nhỏ nằm sâu trong rừng rậm Thụy Điển đặt toàn bộ hy vọng hồi sinh vào đội khúc côn cầu thanh thiếu niên.",
                AnhBia: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401001",
                TenSach: "HARRY POTTER VÀ HÒN ĐÁ PHÙ THỦY (BẢN TRANH MINH HỌA)",
                DonGia: 450000,
                SoQuyen: 1,
                NamXuatBan: 2022,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng - Thiếu nhi",
                SoTrang: 256,
                MoTa: "Phiên bản minh họa màu tuyệt đẹp của họa sĩ Jim Kay đưa độc giả bước vào thế giới phép thuật Hogwarts kỳ diệu cùng cậu bé Harry Potter.",
                AnhBia: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401002",
                TenSach: "HARRY POTTER VÀ TÊN TÙ NHÂN NGỤC AZKABAN (BẢN TRANH MINH HỌA)",
                DonGia: 480000,
                SoQuyen: 2,
                NamXuatBan: 2022,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng - Thiếu nhi",
                SoTrang: 336,
                MoTa: "Năm học thứ ba tại Hogwarts đầy rẫy hiểm nguy khi tên tù nhân khét tiếng Sirius Black vượt ngục Azkaban và đang truy tìm Harry.",
                AnhBia: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS502110",
                TenSach: "ĐÈO SHIOKARI",
                DonGia: 110000,
                SoQuyen: 3,
                NamXuatBan: 2021,
                MaNXB: "NXB002",
                NguonGocTacGia: "Miura Ayako",
                TheLoai: "Văn học Nhật Bản",
                SoTrang: 368,
                MoTa: "Tác phẩm kinh điển đầy xúc động của nữ văn sĩ Miura Ayako về đức hy sinh cao cả và tình yêu thương con người trên chuyến tàu định mệnh tại Hokkaido.",
                AnhBia: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401003",
                TenSach: "HARRY POTTER VÀ HÒN ĐÁ PHÙ THUỶ",
                DonGia: 150000,
                SoQuyen: 5,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 366,
                MoTa: "Tập 1 của bộ truyện nổi tiếng toàn cầu Harry Potter: Khởi đầu hành trình khám phá thân thế phù thủy của cậu bé mồ côi sống dưới gầm cầu thang.",
                AnhBia: "https://images.unsplash.com/photo-1626618012641-bfbca5a31239?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401004",
                TenSach: "HARRY POTTER VÀ BẢO BỐI TỬ THẦN",
                DonGia: 245000,
                SoQuyen: 3,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 750,
                MoTa: "Tập cuối cùng khép lại cuộc chiến sinh tử giữa Harry Potter và Chúa tể Hắc ám Voldemort để bảo vệ thế giới phù thủy.",
                AnhBia: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401005",
                TenSach: "HARRY POTTER VÀ HOÀNG TỬ LAI",
                DonGia: 220000,
                SoQuyen: 4,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 652,
                MoTa: "Cuốn sách độc dược cũ của 'Hoàng Tử Lai' cùng những ký ức về quá khứ của Tom Riddle hé lộ bí mật Trường Sinh Linh Giá.",
                AnhBia: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401006",
                TenSach: "HARRY POTTER VÀ TÊN TÙ NHÂN NGỤC AZKABAN",
                DonGia: 180000,
                SoQuyen: 4,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 480,
                MoTa: "Sự xuất hiện của những Giám ngục Azkaban lạnh lẽo và bí mật về người cha đỡ đầu của Harry Potter.",
                AnhBia: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401007",
                TenSach: "HARRY POTTER VÀ CHIẾC CỐC LỬA",
                DonGia: 235000,
                SoQuyen: 3,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 734,
                MoTa: "Giải đấu Tam Pháp Thuật đầy cam go diễn ra tại Hogwarts với ba thử thách sinh tử.",
                AnhBia: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401008",
                TenSach: "HARRY POTTER VÀ PHÒNG CHỨA BÍ MẬT",
                DonGia: 165000,
                SoQuyen: 5,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 412,
                MoTa: "Những dòng chữ máu trên tường hành lang báo hiệu Phòng Chứa Bí Mật đã bị mở ra một lần nữa.",
                AnhBia: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=400&q=80",
            },
            {
                MaSach: "MS401009",
                TenSach: "HARRY POTTER VÀ HỘI PHƯỢNG HOÀNG",
                DonGia: 260000,
                SoQuyen: 2,
                NamXuatBan: 2020,
                MaNXB: "NXB001",
                NguonGocTacGia: "J.K.Rowling",
                TheLoai: "Giả tưởng",
                SoTrang: 896,
                MoTa: "Hội Phượng Hoàng được tái lập để chống lại sự trỗi dậy của thế lực hắc ám trong khi Bộ Pháp Thuật phủ nhận sự thật.",
                AnhBia: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=400&q=80",
            },
        ]);
    }

    // 5. Seed THEODOIMUONSACH (Dữ liệu lịch sử mượn mẫu như Hình 16 & Hình 31)
    const muonCol = db.collection("THEODOIMUONSACH");
    if ((await muonCol.countDocuments()) === 0) {
        await muonCol.insertMany([
            {
                MaDocGia: "B2308363",
                MaSach: "MS134055",
                NgayMuon: "2026-08-04",
                NgayTra: "2026-08-04",
                TrangThai: "Đã trả",
            },
            {
                MaDocGia: "B2308363",
                MaSach: "MS134055",
                NgayMuon: "2026-08-04",
                NgayTra: "2026-08-04",
                TrangThai: "Đã trả",
            },
            {
                MaDocGia: "B2308363",
                MaSach: "MS871432",
                NgayMuon: "2026-08-04",
                NgayTra: "2026-08-04",
                TrangThai: "Đã trả",
            },
            {
                MaDocGia: "B2308363",
                MaSach: "MS702335",
                NgayMuon: "2026-08-04",
                NgayTra: "2026-08-04",
                TrangThai: "Đã trả",
            },
            {
                MaDocGia: "B2308363",
                MaSach: "MS871432",
                NgayMuon: "2026-08-04",
                NgayTra: "Chưa trả",
                TrangThai: "Đã hủy",
            },
            {
                MaDocGia: "B2308363",
                MaSach: "MS871432",
                NgayMuon: "2026-08-04",
                NgayTra: "Chưa trả",
                TrangThai: "Chờ duyệt",
            },
        ]);
    }
}

module.exports = seedDatabase;
