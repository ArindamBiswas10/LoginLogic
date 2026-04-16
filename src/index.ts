import express from "express"
import {z} from "zod"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import {UserModel} from "./db"
const app = express();

const JWT_SECRET = "mysecretkey";

app.use(express.json());


const registerSchema = z.object({
	username: z.string().min(3).max(12),
	password:z.string().min(6).max(20)
});

const loginSchema = z.object({
	username:z.string().min(3).max(12),
	password:z.string().min(6).max(20)
}); 


app.post("/api/v1/signup",async (req,res)=>{
	const result = registerSchema.safeParse(req.body);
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

app.post("/api/v1/signin",async(req,res)=>{
	const result = loginSchema.safeParse(req.body);
	if(!result.success){
		res.status(401).json({
			message:"Validation error"
		})
		return;
	}

	const {username,password} = result.data;

	const user = await UserModel.findOne({username})
	if(!user){
		res.status(401).json({
			message:"User not found"
		})
		return;
	}
	
	const isMatch = await bcrypt.compare(password,user.password);
	if(!isMatch){
		res.status(401).json({
			message:"Password is incorrect"
		})
		return;
	}

	const token = jwt.sign({ userId: user._id },JWT_SECRET,{ expiresIn : "7d"});
	res.json({message:"SignedIn successfully",token});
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
