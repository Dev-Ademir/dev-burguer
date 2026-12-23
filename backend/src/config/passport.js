import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { v4 } from "uuid";
import User from "../app/models/User.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value.toLowerCase().trim();

        // 1. Busca pelo google_id
        let user = await User.findOne({ where: { google_id: profile.id } });

        // 2. Se não achou, busca pelo email (evita duplicidade)
        if (!user) {
          user = await User.findOne({ where: { email } });
        }

        // 3. Se achou por email, vincula o google_id
        if (user) {
          if (!user.google_id) {
            user.google_id = profile.id;
            await user.save();
          }
          return done(null, user);
        }

        // 4. Não existe: cria novo usuário
        user = await User.create({
          id: v4(),
          name: profile.displayName,
          email,
          google_id: profile.id,
          password_hash: null,
          admin: false,
        });

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

export default passport;