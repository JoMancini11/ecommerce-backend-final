import UserDTO from '../dto/User.dto.js';

export default class UserRepository {
    constructor(dao) {
        this.dao = dao;
    }

    // Método para obtener el usuario limpio (Current)
    async getUserCurrent(email) {
        const user = await this.dao.findOne({ email });
        if (!user) return null;
        return new UserDTO(user); // <--- Aquí aplicamos el filtro DTO
    }

    // Método para buscar usuario normal (para el Login, necesitamos la pass)
    async getUserByEmail(email) {
        return await this.dao.findOne({ email });
    }

    // Método para crear usuario
    async createUser(user) {
        return await this.dao.create(user);
    }
}