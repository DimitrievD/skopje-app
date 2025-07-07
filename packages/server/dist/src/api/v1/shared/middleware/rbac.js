"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRole = exports.Role = void 0;
var Role;
(function (Role) {
    Role["USER"] = "USER";
    Role["VENUE_OWNER"] = "VENUE_OWNER";
    Role["WRITER"] = "WRITER";
    Role["ADMIN"] = "ADMIN";
})(Role || (exports.Role = Role = {}));
const checkRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
        }
        const userRole = req.user.role;
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                error: 'Insufficient permissions',
                required: allowedRoles,
                current: userRole
            });
        }
        next();
    };
};
exports.checkRole = checkRole;
