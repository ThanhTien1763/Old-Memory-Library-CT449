const app = require("./app");
const config = require("./app/config");
const MongoDB = require("./app/utils/mongodb.util");
const seedDatabase = require("./app/services/seed.service");

async function startServer() {
    try {
        const client = await MongoDB.connect(config.db.uri);
        console.log("Đã kết nối thành công tới MongoDB!");
        await seedDatabase(client);
        console.log("Đã kiểm tra và nạp dữ liệu mẫu (13 đầu sách, NXB, Độc giả, Admin)!");

        const PORT = config.app.port;
        app.listen(PORT, () => {
            console.log(`Server đang chạy tại http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log("Không thể kết nối tới cơ sở dữ liệu!", error);
        process.exit();
    }
}

startServer();
