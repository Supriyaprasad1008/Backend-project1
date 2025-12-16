const express = require('express');
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user.model');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')



router.get('/register', (req, res) => {
    res.render('register')
})

router.post('/register',
    body('email').trim().isEmail().isLength({ min: 10 }),
    body('password').trim().isLength({ min: 6 }),
    body('username').trim().isLength({ min: 3 }),
    async (req, res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
                message: 'Invalid Data'
            });
        }
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            username,
            email,
            password: hashedPassword

        });
        // res.json(user)
        res.redirect('/user/login');


    })
router.get('/login', (req, res) => {
    res.render('login')
})

router.post('/login',
    body('username').trim().isLength({ min: 3 }),
    body('password').trim().isLength({ min: 6 }),
    async (req, res) => {




        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('login', {
                errors: errors.array(),
                message: 'Invalid data'
            });
        }
        const { username, password } = req.body;
        const user = await userModel.findOne({
            username: username.toLowerCase().trim()
        });
        if (!user) {
            return res.render('login', {
                message: 'Username or password is incorrect'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', {
                message: 'Username or password is incorrect'
            });
        }
        const token = jwt.sign({
            userId: user._id,
            email: user.email,
            username: user.username

        },
            process.env.JWT_SECRET,
        );
        res.cookie('token', token)
        res.redirect('/');
        // res.send('Logged in')


    }
);
module.exports = router;