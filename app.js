if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}
const express = require("express");
const ejsMate = require("ejs-mate");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const dbUrl = process.env.ATLASDB_URL;
const path = require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review.js");//Require Model of reviews to Create Documents of it
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const session = require("express-session");//to create unique session id while using our website that id is accessible on each and every page
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");//passport by default uses pbkdf2 hashing algorithm
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
process.noDeprecation = true;
const cors = require("cors");
app.use(cors());

const store = MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600,
});
store.on("error",()=>{
    console.log("error In Mongo Session Store",err);
});
const sessionOptions = {
    store,
    secret :process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge:7 * 24 * 60 * 60 * 1000,
        httpOnly: true,//to prevent crossScripting attacks
    }
};
// app.get("/",(req,res)=>{
//     res.send("Hi Iam Root");
// });

app.use(session(sessionOptions));//middleware to create session id on any type of request generates a session id and saves in browser in the sform of cookies
app.use(flash());//flash must  be used before routes because first of all flash should be reflected and then route is triggerd
app.use(passport.initialize());//har request ke liye passport initialise hojayega
app.use(passport.session());//to use passport session must be implemented
passport.use(new LocalStrategy(User.authenticate()));// jo bhi hamare users aai vo local strategy se authenticate hone chahiye
passport.serializeUser(User.serializeUser());//storing user info into session(Serailise user into session)
passport.deserializeUser(User.deserializeUser());//deserailise user from session
//passport will automatically stores users info into req object after he logged in (req.users)
// if req.users object is empty we have realise that no user have not logged in yet! we have to show all options(signup,login)
//if user is already logged in we have to show only (logout option)
//jab bhi user logged in nahi hai req.user (undefined) rehta hai 
//req object kai saari information save hoti hai it stores routesIinfo,path,sessionInfo,TotalPathName
//req object stores (req.originalUrl) gives the exact link of our request. By storing its value into a variable we can redirect into Same Path which we appeard before loggin in


main().then(()=>{
console.log("Connection Successful");//Establishing connection with Wanderlust Db
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(dbUrl);
}
app.use((req,res,next)=>{
    res.locals.success = req.flash("success");//jo message success key se pairup hua vuse locals me success naam ke variable create karko store karo
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();//res.locals are directly accessible into ejs templates(success variable is directly accessible into ejs templates)
});//succcess is created in the form an array

app.get("/demouser",async(req,res)=>{
    let fakeUser = new User({
        email:"student@gmail.com",
        username:"delta-student"
    });
  let registerdUser = await User.register(fakeUser,"helloworld");//register(User,password,cb) static method to register a new User instance with given password and automatically checks weather username is unique or not
  res.send(registerdUser);
});//we dont need to implement from scratch to check weather enterd user name is unique or not

app.use("/listings",listingRouter);//Combining All Listing routes into a file within routes folder and any req on listing route search for within listings required from routes folder

app.use("/listings/:id/reviews",reviewRouter);//Combibining all Reviews Routes into a file within routes folder and any req on review route search for within reviews required from routes folder
app.use("/",userRouter);

app.all('*', (req, res, next) => {
  next(new ExpressError(404, "page Not Found"));
});

app.use((err,req,res,next)=>{
    let{statusCode=500,message="Something Went wrong!"} = err;
    res.status(statusCode).render("error.ejs",{message});
    //res.status(statusCode).send(message);
});
app.listen(port,()=>{
    console.log(`App is Listening to port${port}`);
});