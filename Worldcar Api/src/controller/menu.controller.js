import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { Account, Role } from '../models/index.js';

const unauthorized = (res) =>
  res.status(401).json({ message: 'Token de autenticación inválido o ausente.' });

export const getMenu = async (req, res) => {
  const authorization = req.get('authorization');
  const tokenMatch = typeof authorization === 'string'
    ? authorization.match(/^Bearer\s+(\S+)$/i)
    : null;

  if (!tokenMatch) {
    return unauthorized(res);
  }

  if (!process.env.JWT_SECRET) {
    console.error('Error al obtener el menú: falta configurar la variable JWT_SECRET.');
    return res.status(500).json({ message: 'Error interno al obtener el menú.' });
  }

  let payload;
  try {
    payload = jwt.verify(tokenMatch[1], process.env.JWT_SECRET);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return unauthorized(res);
    }

    console.error('Error al verificar el token para obtener el menú:', error);
    return res.status(500).json({ message: 'Error interno al obtener el menú.' });
  }

  if (
    payload === null ||
    typeof payload !== 'object' ||
    !Number.isInteger(payload.id) ||
    payload.id < 1
  ) {
    return unauthorized(res);
  }

  try {
    const account = await Account.findByPk(payload.id, {
      attributes: ['id', 'roleId'],
    });

    if (!account) {
      return res.status(404).json({ message: 'No se encontró la cuenta asociada al token.' });
    }

    const role = await Role.findByPk(account.roleId, {
      attributes: ['id', 'menu'],
    });

    if (!role) {
      return res.status(404).json({ message: 'No se encontró el rol de la cuenta.' });
    }

    return res.status(200).json({ menu: role.menu });
  } catch (error) {
    console.error('Error al consultar el menú:', error);
    return res.status(500).json({ message: 'Error interno al obtener el menú.' });
  }
};