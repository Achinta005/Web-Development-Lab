const mongoose=require('mongoose')
const bcrypt=require('bcrypt')

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:true,
        trim:true,
        minlength:[3,"Username must be 3 charecter long"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true,
        match:[/^\S+@\S+\.\S+$/,"Please enter valid emails"]
    },
    password:{
        type:String,
        required:[true,"Password is requred"],
        minlength:[6,"Password must be atleast 6 charecter"]
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    }
},{
    timestamps:true
});

//Hash password before saving
userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) return next();
    try {
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;
        this.password = await bcrypt.hash(this.password, saltRounds);
        next();
    } catch(error) {
        next(error);
    }
});


//Comparing Hashed password with the given password
userSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
}

//creating jwt token
userSchema.methods.generateAuthToken=async function(){
    const jwt=require('jsonwebtoken')

    return jwt.sign(
        {
            userId:this._id,
            username:this.username,
            email:this.email,
            role:this.role
        },
        process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRES_IN}
    );
};


module.exports=mongoose.model('User',userSchema)