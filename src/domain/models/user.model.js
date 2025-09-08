class User {
    constructor({ id, name, email, username, password, createdAt }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.username = username; // Nuevo campo
        this.password = password;
        this.createdAt = createdAt;
    }

    validate() {
        if (!this.username || !this.password) {
            throw new Error("Username and password are required.");
        }
        if (!this.email) {
            throw new Error("Email is required.");
        }
        if (this.password.length < 4) {
            throw new Error("Password must have at least 4 characters.");
        }
        if (this.username.length < 3) {
            throw new Error("Username must have at least 3 characters.");
        }
        // Validar que el username no tenga espacios
        if (this.username.includes(' ')) {
            throw new Error("Username cannot contain spaces.");
        }
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            username: this.username,
            createdAt: this.createdAt,
        };
    }
}

module.exports = User;