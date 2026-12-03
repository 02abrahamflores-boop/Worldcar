import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { Account } from '../models/index.js';

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};
  const normalizedEmail = typeof email === 'string' ? email.trim() : '';

  if (
    !normalizedEmail ||
    typeof password !== 'string' ||
    !password.trim()
  ) {
    return res.status(400).json({
      message: 'Se requieren email y password.',
    });
  }

  try {
    const account = await Account.findOne({
      where: { email: normalizedEmail },
    });

    if (!account || !(await account.comparePassword(password))) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('Falta configurar la variable JWT_SECRET.');
    }

    const token = jwt.sign(
      { id: account.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' },
    );

    return res.status(200).json({
      token,
      user: {
        id: account.id,
        email: account.email,
        username: account.username,
        person: account.person,
        roleId: account.roleId,
        isActived: account.isActived,
      },
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return res.status(500).json({ message: 'Error interno al iniciar sesión.' });
  }
};