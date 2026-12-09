import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import fs from "fs";

export const pool = mysql.createPool({
    uri: process.env.DATABASE_URL!,
    ssl: {
        rejectUnauthorized: true,
        ca: fs.readFileSync('./certs/isrgrootx1.pem', "utf8")
    },
});

pool.on("connection", () => {
    console.log("MySQL connection established");
});

const db = drizzle(pool);
export default db;