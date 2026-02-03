import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

// NOTE: for this project we arenot using a real database, 
// we simulate the User interaction to prevent crashes.
const mockUserDb = [];

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:3000/api/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // 1. Simulate finding a user
        let user = mockUserDb.find(u => u.googleId === profile.id);

        // 2. Simulate creating a user if they don't exist
        if (!user) {
          user = {
            id: profile.id, // Using Google ID as local ID for the mock
            googleId: profile.id,
            email: profile.emails[0].value,
            name: profile.displayName
          };
          mockUserDb.push(user);
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

// Required for Passport logic even if using JWT cookies
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  const user = mockUserDb.find(u => u.id === id);
  done(null, user);
});

export default passport;