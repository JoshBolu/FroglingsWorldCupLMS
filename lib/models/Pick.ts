import mongoose,{Schema,models,model}from'mongoose';export interface PickDoc{playerWallet:string;roundNumber:number;country:string;submittedAt:Date;createdAt:Date;updatedAt:Date}
const PickSchema=new Schema<PickDoc>({playerWallet:{type:String,required:true,lowercase:true,index:true},roundNumber:{type:Number,required:true,index:true},country:{type:String,required:true},submittedAt:{type:Date,default:Date.now}},{timestamps:true});PickSchema.index({playerWallet:1,roundNumber:1},{unique:true});
export const Pick=(models.Pick as mongoose.Model<PickDoc>)||model<PickDoc>('Pick',PickSchema);
