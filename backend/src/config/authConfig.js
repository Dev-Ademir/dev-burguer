export default {
    secret: process.env.JWT_SECRET || "Fallback-para-desenvolvimento",
    expiresIn: "7d",
}