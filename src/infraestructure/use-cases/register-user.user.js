class RegisterUserUseCase {
    constructor({ userRepository, authService }) {
        this.userRepository = userRepository;
        this.authService = authService;
    }
    async execute(userdata) {
        const existingUser = await this.userRepository.findByEmail(userdata.email);
        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await this.authService.hashPassword(userdata.password);

        const User = {
            ...userdata,
            password: hashedPassword
        }

        return this.userRepository.create(User);
    }
}

module.exports = RegisterUserUseCase;