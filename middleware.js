const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema} = require("./schema.js");
const {reviewSchema} = require("./schema.js");

module.exports.isLoggedIn = (req,res,next)=>{if(!req.isAuthenticated()){//kya hamare user ne signup/login kiya hai nai kiya toh ye message flash karado
     req.session.redirectUrl = req.originalUrl;//saving redirectUrl agar user logged in nahi hai toh vuska current url save karaleti aur login kare baad same uspoch redirect karati inOrder to make our website Easier to use
      req.flash("error","You must be Logged in To create Listinig");//but above has some issue authenticate hote hi session reset hojata so we use localvariables to store
      return res.redirect("/login");//current session me jo user ki info stored hai kya vo authenticated hai ya nai
    }
    next();
}
module.exports.saveRedirectUrl = (req,res,next)=>{
   if(req.session.redirectUrl){
      res.locals.redirectUrl = req.session.redirectUrl;
   }
   next();
};
module.exports.isOwner = async(req,res,next)=>{
   let{id} = req.params;
   let listing =await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
       req.flash("error","You are not the Owner of this listing");
       return res.redirect(`/listings/${id}`);
    }
    next();
}

//Server side error handling middleware because from hoppScotch and postman people can add empty listings to avoid that we created server side schema validation//middle ware for validations of schema (function)
module.exports.validateListing = (req,res,next) =>{
     let {error} =  listingSchema.validate(req.body);//compares our request body to schema of JOI and detects any missing fields 
       if(error){//compares to schema which is defined by us in schema.js
        let errorMsg = error.details.map((el)=> el.message).join(",");//details are in the form of object to extract exact error message we write this line
        throw new ExpressError(400,errorMsg);
       }else{
        next();
       }
}

//Creating a middleware function which handles error from serverSide and validates the correct schema for review Model
module.exports.validateReview = (req,res,next)=>{//ensures that review send by user from hoppscoth is 100% correct without missing any required fields
    let {error} = reviewSchema.validate(req.body);
    if(error){//if we miss any fields it throws an error before submitting our schema into database
        let errorMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errorMsg);
    }else{
        next();
    }
}
module.exports.isReviewAuthor = async(req,res,next) =>{
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are Not Author for this listing");
       return res.redirect(`/listings/${id}`);
    }
    next();
}


//we are saving a parameter in session object named redirect url jab 
// jab user authenticate success hota jab upar save kareso variable automatically reset or delete hojata session object se
//so we save url in locals such that we can access it anyWhere