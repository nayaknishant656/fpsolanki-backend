export function checkAuth(req, res) {
  return res.status(200).json({
    message: "Authenticated",
    user: req.user,
  });
}
