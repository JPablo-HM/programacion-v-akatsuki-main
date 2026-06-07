"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseExpiresInToSeconds = parseExpiresInToSeconds;
exports.addSecondsToNow = addSecondsToNow;
exports.expiresInToDate = expiresInToDate;
function parseExpiresInToSeconds(expiresIn) {
    const unit = expiresIn.slice(-1);
    const value = parseInt(expiresIn.slice(0, -1), 10);
    switch (unit) {
        case 's': return value;
        case 'm': return value * 60;
        case 'h': return value * 60 * 60;
        case 'd': return value * 24 * 60 * 60;
        default: return 300;
    }
}
function addSecondsToNow(seconds) {
    const date = new Date();
    date.setSeconds(date.getSeconds() + seconds);
    return date;
}
function expiresInToDate(expiresIn) {
    return addSecondsToNow(parseExpiresInToSeconds(expiresIn));
}
//# sourceMappingURL=date.util.js.map