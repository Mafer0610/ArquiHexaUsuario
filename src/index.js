require ('dotenv').config();
const express = require ('express');
const cors = require ('cors');
const helmet = require ('helmet');

//Infraestructure
const Database = require ('./infraestructure/config/database');
const createAuthMiddleware = require ('./infraestructure/config/middleware/auth.middleware');

//Domain
const authService = require ('./infraestructure/services/auth.service');

//Application
const RegisterUserUseCase = require ('./infraestructure/use-cases/register-user.user');
const LoginUserUseCase = require ('./infraestructure/use-cases/login-user.user');

//Adapters
const UserRepository = require ('./infraestructure/repositories/user.repository');
const AuthController = require ('./infraestructure/controllers/auth.controller');
const createAuthRoutes = require ('./infraestructure/routes/auth.routes');

class Application {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;
        this.database = new Database();
    }

    async initialize() {
        //Initialize Services
        const authService = new authService(process.env.JWT_SECRET);

        //Initialize Repositories
        const userRepository = new UserRepository(this.database);

        //Initialize Use Cases

        //Middlewares
        this.app.use(helmet());
        this.app.use(cors());
        this.app.use(express.json());

        //Routes
        this.app.use('/api/auth', createAuthRoutes(AuthController, 