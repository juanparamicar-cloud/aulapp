import jwt from "jsonwebtoken";


export async function Autenticar(req,res,next) {
  try {
    const AuthHeader = req.headers.authorization;
    if (!AuthHeader ){
      return res.status(401).json({error:"shhh"});
    }
    const token = AuthHeader.substring(7);
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user= decoded;
    next();

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(500).json({ error: 'Server error' });

  }
}
