"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CurrentUser {
    constructor() {
        this.userInfo = null;
    }
    hydrate(data) {
        this.userInfo = data;
    }
    getCurrentUser() {
        return this.userInfo;
    }
}
let currentUser = new CurrentUser();
exports.default = currentUser;
