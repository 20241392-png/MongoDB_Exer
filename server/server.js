const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const app = express();

app.use(cors());
app.use(express.json());

//Connection Sring Database
mongoose.connect("mongodb+srv://romerojanerose07:Soreness.05@cluster0.jtcsgau.mongodb.net/aptech?retryWrites=true&w=majority")
.then(()=>console.log("MongoDB Connected Successfully"))
.catch(console.error);

//Schema + Model
const userSchema = new mongoose.Schema({
      fullName: String,
      email: String,
      password: String,
});

const User = mongoose.model("registration",userSchema,"registration")

//Routes
app.post("/register", async(req,res)=>{
    try{
        const user = await User.create(req.body);
        res.json({message: "User registration successfully.", user});
    }catch(err){
       res.status(200).json({error:err.message})
    }

})

//Start Server
app.listen(5000, () => console.log("Server running on port 5000"));