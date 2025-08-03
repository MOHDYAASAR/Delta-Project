const Listing = require("../models/listing");
const Review = require("../models/review");
module.exports.createReview = async(req,res)=>{
   let listing =  await Listing.findById(req.params.id);//To access Listing
   let newReview = new Review(req.body.review);//Accessing the whole review Object sent from Frontend Form
   //newReview.author = req.user._id;
   //console.log(req.user);
   newReview.author = req.user._id;
   listing.reviews.push(newReview);//Pushing into array of Listing Model to appear for Individual Models
   await newReview.save();
   await listing.save();
   req.flash("success","New Review Created");
   res.redirect(`/listings/${listing._id}`);
}

module.exports.destroyReview = async(req,res)=>{
    let {id,reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});//Pull Operator is use to to delete an instance in array matched by sentId by us 
    await Review.findByIdAndDelete(reviewId);//reviews array me reviewId se match hua so object delete karrna
    req.flash("success","Review Deleted!");
    res.redirect(`/listings/${id}`);
};