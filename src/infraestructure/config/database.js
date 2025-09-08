const mysql = require('mysql2/promise');

class Database {
    constructor() {
        this.pool = mysql.createPool({
            host: proccess.env.DB_HOST || 'localhost',
            user: proccess.env.DB_USER || 'root',
            password: proccess.env.DB_PASSWORD || '',
            database: proccess.env.DB_NAME || 'auth_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }
    async execute(query, params) {
        return this.pool.execute(query, params);
    }
    async close() {
        return this.pool.end();
    }
}
module.exports = Database();