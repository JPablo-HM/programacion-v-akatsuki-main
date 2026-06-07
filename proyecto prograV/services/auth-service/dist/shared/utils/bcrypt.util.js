"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
const bcrypt = require("bcrypt");
const SALT_ROUNDS = 10;
async function hashPassword(plain) {
    return bcrypt.hash(plain, SALT_ROUNDS);
}
async function comparePassword(plain, hashed) {
    return bcrypt.compare(plain, hashed);
}
//# sourceMappingURL=bcrypt.util.js.map