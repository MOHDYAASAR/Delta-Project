const User = require("../models/user");

module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs");
};


module.exports.signup = async(req,res)=>{
    try{
    let {username,email,password} = req.body;//extracting form data through req body because post request
    const newUser = new User({email,username});//creating user document 
   const registerdUser =  await User.register(newUser,password);//saving the above document by passing password
   //console.log(registerdUser);//printing the document
   req.login(registerdUser,(err)=>{//method that automatically logs in after immediate signUp of a user and stotes the user info in req.user object
    if(err){
        return next(err);
    }
    req.flash("success","Welcome to WanderLust");
    res.redirect("/listings");
   });
    } catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
};
module.exports.login = async(req,res)=>{
    req.flash("success","Welcome to wanderLust! You are logged in");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);//jaise hi authenticate success hua jab passport req.session ko reset kardeta hai tab isme undefined aata inOrder to avoid this we have to write some thing in middleWare
};
//middleware (passport.authenticate) used for authentication check if user exists or not in Database
//req aai baad db mein dekta ky user hai kya kato hai toh async execute karata nahi toh redirectFailure hojata

module.exports.logout = (req,res,next)=>{//session me user saved info ku delete karko session end kardal 
    req.logout((err)=>{//jaise hi user loggout hojaye vuskebaad immediately kya kaam hona chahiye is call back me define karte hai
        if(err){//logout karte waqt error aaya toh is call back me aako store hojaiga
           return next(err);
        }
        req.flash("success","you are Logged out Now!");
        res.redirect("/listings");
    });
};