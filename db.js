import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config(); // โหลดค่าตัวแปรจากไฟล์ .env

const pool = mysql.createPool({ // สร้าง connection pool
    host: process.env.DB_HOST || "localhost", // ใช้ค่าจาก .env หรือค่าเริ่มต้น
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "backend103",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

});

//Test connection
try {
    const connection = await pool.getConnection(); // รับ connection จาก pool
    console.log('Successfully connected to MySQL database: ' + (process.env.DB_NAME || "bookstore_db")); // แสดงข้อความเมื่อเชื่อมต่อสำเร็จ
    connection.release(); // ปล่อย connection กลับไปยัง pool
} catch (error) {
    console.error('Database connection failed! Error details: ', error.message);
}
export default pool; // ส่งออก pool เพื่อให้ไฟล์อื่นสามารถใช้งานได้