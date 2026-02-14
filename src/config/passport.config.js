import passport from 'passport';
import jwt from 'passport-jwt';

const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const initializePassport = () => {
    
    // 1. Función para robar... digo, extraer la cookie :)
    const cookieExtractor = req => {
        let token = null;
        if (req && req.cookies) {
            token = req.cookies['coderCookieToken']; // Buscamos la cookie específica
        }
        return token;
    }

    // 2. Configuración de la estrategia
    passport.use('jwt', new JWTStrategy({
        jwtFromRequest: ExtractJWT.fromExtractors([cookieExtractor]),
        secretOrKey: process.env.JWT_SECRET // Usamos la clave secreta del .env
    }, async (jwt_payload, done) => {
        try {
            // Si el token es válido, devolvemos el usuario que viene dentro
            return done(null, jwt_payload.user);
        } catch (error) {
            return done(error);
        }
    }));
}

export default initializePassport;