const mysql = require('mysql2/promise');

class Database {
    constructor() {
        this.pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'auth_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }
    
    async execute(query, params = []) {
        return this.pool.execute(query, params);
    }
    
    async close() {
        return this.pool.end();
    }
}

module.exports = Database;