const express = require('express');
const passport = require('passport');
const session = require('express-session');
const app = express();
const morgan = require('morgan')
require('dotenv').config();
require('./auth/google'); // Import the Google authentication strategy
const PORT = process.env.PORT || 3000;


// logging middleware
app.use(morgan('dev'));

//session setup
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
})) // this middleware is used to manage user sessions
app.use(passport.initialize()); // This method is used to initialize Passport
app.use(passport.session()); // This method is used to manage user sessions

app.get('/', (req, res) => {
    res.send(`<a href="/auth/google">Login with Google</a>`);
})
app.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
    passport.authenticate('google',
        {
            failureRedirect: '/',
            successRedirect: '/profile',
        }
    ),
);

//profile
app.get('/profile', isAuthenticated, (req, res) => {
    console.log(`User Profile: ${JSON.stringify(req.user)}`)
    res.send(`<h1>Hello ${req.user.displayName}</h1><br><a href="/logout">Logout</a> <img src="${req.user.photos[0].value}" />`);
});

//logout
app.get('/logout', isAuthenticated, (req, res) => {
    req.logout(
        function (err) {
            if (err) { return next(err); }
            res.redirect('/');
        }
    );
});

//auth check middleware
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/');
}
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});