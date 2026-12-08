import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

export const pool = mysql.createPool({
    uri: process.env.DATABASE_URL!
});

pool.on("connection", () => {
    console.log("MySQL connection established");
});

const db = drizzle(pool);
export default db;