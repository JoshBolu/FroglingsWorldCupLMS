import mongoose,{Schema,models,model}from'mongoose';export type RoundStatus='upcoming'|'active'|'locked'|'resolved';
export interface RoundDoc{roundNumber:number;status:RoundStatus;startedAt?:Date;endedAt?:Date;advancingCountries:string[];resolvedAt?:Date;createdAt:Date;updatedAt:Date}
const RoundSchema=new Schema<RoundDoc>({roundNumber:{type:Number,required:true,unique:true,index:true},status:{type:String,enum:['upcoming','active','locked','resolved'],default:'upcoming',index:true},startedAt:Date,endedAt:Date,advancingCountries:{type:[String],default:[]},resolvedAt:Date},{timestamps:true});
export const Round=(models.Round as mongoose.Model<RoundDoc>)||model<RoundDoc>('Round',RoundSchema);
