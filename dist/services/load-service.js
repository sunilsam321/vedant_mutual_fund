"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LoadService {
    constructor() {
        this.requests = 0;
        this.inc = () => this.requests++;
        this.dec = () => this.requests--;
        this.status = () => this.requests;
        this.currentMemory = () => process.memoryUsage();
    }
}
exports.default = new LoadService();
