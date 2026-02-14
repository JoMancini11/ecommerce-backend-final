import { userModel } from '../dao/models/user.model.js';
import UserRepository from './UserRepository.js';

export const userService = new UserRepository(userModel);