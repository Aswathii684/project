import jwt from "jsonwebtoken";

const generateToken = (user, res, message, statusCode = 200) => {

  const token = jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );


  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: false,
    sameSite: "lax",
  });


  res.status(statusCode).json({

    success: true,

    message,

    token,   // ⭐ ADD THIS

    user: {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      phone: user.phone,
      profile: user.profile,
    },

  });
};

export default generateToken;