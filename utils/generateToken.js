import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Expires in 30 days
  });

  // Note: We are returning the token to be sent in the response body.
  // You could also set it as an HTTP-only cookie here.
  return token;
};

export default generateToken;