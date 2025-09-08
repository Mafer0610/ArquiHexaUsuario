class User {
    constructor({ id, name, email, password, createdAt }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.createdAt = createdAt;
    }

    validate() {
        if (!this.email || !this.password) {
            throw new Error("Email and password es requerido.");
        }
        if (this.password.length < 4) {
            throw new Error("Password debe tener cuatro caracteres.");
        }
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            createdAt: this.createdAt,
        };
    }
}

module.exports = User;