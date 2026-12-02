import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload || typeof payload !== "object" || !payload.sub) {
      return res.status(401).json({ error: { message: "Unauthorized" } });
    }
    req.user = { id: String(payload.sub) };
    next();
  } catch {
    return res.status(401).json({ error: { message: "Invalid or expired token" } });
  }
}
