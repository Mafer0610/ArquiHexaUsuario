const User = require('../../domain/models/user.model');

class UserRepository {
    constructor(database) {
        this.database = database;
    }

    async create(userData) {
        const user = new User(userData);
        user.validate();

        const query = `
            INSERT INTO users (name, email, password, created_at) 
            VALUES (?, ?, ?, NOW())
        `;
        
        const [result] = await this.database.execute(query, [
            user.name,
            user.email,
            user.password
        ]);

        return new User({
            id: result.insertId,
            name: user.name,
            email: user.email,
            password: user.password,
            createdAt: new Date()
        });
    }

    async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await this.database.execute(query, [email]);
        
        if (rows.length === 0) {
            return null;
        }

        const userData = rows[0];
        return new User({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            password: userData.password,
            createdAt: userData.created_at
        });
    }

    async findById(id) {
        const query = 'SELECT * FROM users WHERE id = ?';
        const [rows] = await this.database.execute(query, [id]);
        
        if (rows.length === 0) {
            return null;
        }

        const userData = rows[0];
        return new User({
            id: userData.id,
            name: userData.name,
            email: userData.email,
            password: userData.password,
            createdAt: userData.created_at
        });
    }
}

module.exports = UserRepository;