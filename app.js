

const dotenv = require('dotenv')
dotenv.config();
const express = require('express');
const connectToDB = require('./config/db')
const userRouter = require('./routes/user.routes')
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken'); // Import jsonwebtoken
const app = express();


app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
connectToDB();

// Middleware to protect routes
const auth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect('/user/login');
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.redirect('/user/login');
    }
};

app.get('/', auth, (req, res) => {
    res.render('index');
});

app.use('/user', userRouter);

app.listen(4000, () => {
    console.log("Server started at port 4000");

})