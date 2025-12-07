import mongoose, { models } from 'mongoose'

const userSchems = mongoose.Schema({
    name:{
        type:String,
        require:[true, "Name is Require"]
    }, email:{
        type: String,
        require: true,
        unique: true,
    }, password:{
        type:String,
        require: true
    }
    
}, {
    timestamps: true
})
const User = mongoose.model("User", userSchems)

export default User;