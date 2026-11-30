const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const AuthController = require('./controllers/auth.controller');
const RequestController = require('./controllers/request.controller');
const BookService = require('./services/book.service'); 
const RequestService = require('./services/request.service'); 

const { isAuthenticated, authorizeRole } = require('./middlewares/auth.middleware');
const { errorHandler } = require('./middlewares/error.middleware');
const { validate } = require('./middlewares/validate.middleware');

const { loginSchema, registerSchema } = require('./schemas/auth.schema');
const { createBookSchema } = require('./schemas/book.schema');
const { createRequestSchema, updateRequestStatusSchema } = require('./schemas/request.schema');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'rahasia_super_praktikum_12345',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 2
    }
}));

app.get('/login', AuthController.renderLogin);
app.get('/register', AuthController.renderRegister);
app.post('/register', validate(registerSchema), AuthController.register);
app.post('/login', validate(loginSchema), AuthController.login);
app.get('/logout', AuthController.logout);

app.get('/dashboard', isAuthenticated, async (req, res, next) => {
    try {
        const user = req.session.user;
        const books = await BookService.getAllBooks();
        const requests = await RequestService.getAllRequests(); 

        res.render('dashboard', { 
            user: user, 
            books: books,
            requests: requests
        });
    } catch (error) {
        next(error);
    }
});

app.post('/books/add', isAuthenticated, authorizeRole('admin'), validate(createBookSchema), async (req, res, next) => {
    try {
        const { title, author_id, published_year, stock } = req.body;
        await BookService.createBook(title, author_id, published_year, stock);
        res.redirect('/dashboard');
    } catch (error) {
        next(error);
    }
});

app.post('/books/propose', isAuthenticated, authorizeRole('member'), validate(createRequestSchema), RequestController.submitProposal);
// [Tugas 2] Update status usulan buku (khusus admin)
app.patch('/api/v1/requests/:id/status', isAuthenticated, authorizeRole('admin'), validate(updateRequestStatusSchema), RequestController.updateStatus);
app.post('/requests/:id/status', isAuthenticated, authorizeRole('admin'), validate(updateRequestStatusSchema), RequestController.updateStatus);

app.use((req, res) => {
    res.redirect('/login');
});

app.use(errorHandler);

module.exports = app;
