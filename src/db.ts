import mongoose,{Schema,model,Document} from "mongoose"
mongoose.connect("mongodb://localhost:27017/umang");

interface IUser extends Document{
	username:string,
	password:string
}

const UserSchema = new Schema<IUser>({
	username:{type:String,required:true,unique:true},
	password:{type:String,required:true}
});

export const UserModel = model<IUser>("User",UserSchema);

interface IContent extends Document{
	title:string,
	link:string,
	tags:mongoose.Types.ObjectId[],
	userId:mongoose.Types.ObjectId
}

const ContentSchema = new Schema<IContent>({
	title:String,
	link:String,
	tags:[{type:mongoose.Types.ObjectId,ref:'Tag'}],
	userId:{type:mongoose.Types.ObjectId,ref:'User',
	required:true}
});

export const ContentModel = model<IContent>("Content",ContentSchema);
