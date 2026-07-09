/**
 * Restricts route access to specific roles.
 * Must be used AFTER the protect middleware.
 *
 * Usage: router.get('/admin-only', protect, restrictTo('admin'), handler)
 */
const restrictTo = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' })
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}. Your role: ${req.user.role}`,
      })
    }

    next()
  }
}

module.exports = { restrictTo }
