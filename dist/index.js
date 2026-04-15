"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const zod_1 = require("zod");
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = require("./db");
const app = (0, express_1.default)();
app.use(express_1.default.json());
const userSchema = zod_1.z.object({
    username: zod_1.z.string().min(3).max(12),
    password: zod_1.z.string().min(6).max(20)
});
app.post("/api/v1/signup", async (req, res) => {
    const result = userSchema.safeParse(req.body);
    if (!result.success) {
        res.status(401).json({
            message: "Validation error"
        });
        return;
    }
    const { username, password } = result.data;
    const salt = 10;
    const hashedPassword = await bcrypt_1.default.hash(password, salt);
    const existingUser = await db_1.UserModel.findOne({ username });
    if (existingUser) {
        res.status(401).json({
            message: "User already exists"
        });
        return;
    }
    await db_1.UserModel.create({
        username,
        password: hashedPassword
    });
    res.json({
        message: "User signed in successfully"
    });
});
app.post("/api/v1/signin", (req, res) => {
});
app.get("/api/v1/content", (req, res) => {
});
app.delete("/api/v1/content", (req, res) => {
});
app.post("/api/v1/arindam/share", (req, res) => {
});
app.get("/api/v1/arindam:sharLink", (req, res) => {
});
app.listen(3000, () => {
    console.log("Server is running");
});
//# sourceMappingURL=index.js.map