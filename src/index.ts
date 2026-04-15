import express from "express"
import {z} from "zod"
import bcrypt from "bcrypt"
import {UserModel} from "./db"
const app = express();

app.use(express.json());


const userSchema = z.object({
	username: z.string().min(3).max(12),
	password:z.string().min(6).max(20)
});

app.post("/api/v1/signup",async (req,res)=>{
	const result = userSchema.safeParse(req.body);
	if(!result.success){
		res.status(401).json({
			message:"Validation error"
		})
		return;
	}
	
	const {username,password} = result.data;

	const salt = 10;
	const hashedPassword = await bcrypt.hash(password,salt);
	
	const existingUser = await UserModel.findOne({username});
	if(existingUser){
		res.status(401).json({
			message: "User already exists"
		})
		return;
	}

	await UserModel.create({
		username,
		password: hashedPassword
	});

	res.json({
		message:"User signed in successfully"
	});

});

app.post("/api/v1/signin",(req,res)=>{

});

app.get("/api/v1/content",(req,res)=>{

});

app.delete("/api/v1/content",(req,res)=>{

});

app.post("/api/v1/arindam/share",(req,res)=>{

});

app.get("/api/v1/arindam:sharLink",(req,res)=>{

});

app.listen(3000,()=>{
	console.log("Server is running")
});
