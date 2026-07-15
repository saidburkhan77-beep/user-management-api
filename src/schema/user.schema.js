import {model, Schema, Types} from 'mongoose'

const userSchema = new Schema ({
    id:{type: Types.ObjectId},
    username:{type:String, unique:true},
    phone:{type:Number, unique: true , nulleble:true},
    address:{type:String, nulleble:true}
})
export default model('User',userSchema)