import mongoose,{Schema,models,model}from'mongoose';
export interface PlayerDoc{walletAddress:string;joinedAt:Date;isActive:boolean;isEliminated:boolean;eliminatedRound?:number;usedCountries:string[];currentPick?:string;hasClaimed:boolean;createdAt:Date;updatedAt:Date}
const PlayerSchema=new Schema<PlayerDoc>({walletAddress:{type:String,required:true,unique:true,lowercase:true,index:true},joinedAt:{type:Date,default:Date.now},isActive:{type:Boolean,default:true,index:true},isEliminated:{type:Boolean,default:false,index:true},eliminatedRound:Number,usedCountries:{type:[String],default:[]},currentPick:String,hasClaimed:{type:Boolean,default:false}},{timestamps:true});
export const Player=(models.Player as mongoose.Model<PlayerDoc>)||model<PlayerDoc>('Player',PlayerSchema);
