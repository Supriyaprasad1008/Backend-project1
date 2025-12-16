
const dotenv=require('dotenv')
dotenv.config(); 
const express=require('express');
const connectToDB=require('./config/db')
const userRouter=require('./routes/user.routes')
const cookieParser=require('cookie-parser');
const app=express();



app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());
connectToDB();


app.use('/user',userRouter);

app.listen(4000,()=>{
    console.log("Server started at port 4000");

})