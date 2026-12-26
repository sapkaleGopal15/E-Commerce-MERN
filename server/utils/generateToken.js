import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'store-secret-key-change-in-production',
    { expiresIn: '30d' }
  );
};

export default generateToken;
