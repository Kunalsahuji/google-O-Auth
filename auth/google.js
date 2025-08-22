const passport = require('passport');
require('dotenv').config();
var GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
},
    function (accessToken, refreshToken, profile, cb) {
        return cb(null, profile); // Pass the entire profile object 
    }
));

// Serialize user information into the session
passport.serializeUser(function (user, done) {
    done(null, user);
});

// Deserialize user information from the session
passport.deserializeUser(function (obj, done) {
    done(null, obj);
});