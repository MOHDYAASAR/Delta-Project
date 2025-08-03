const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
   url:String,
   filename:String,
  },
  price: Number,
  location: String,
  country: String,
  reviews:[//Storing reference of child into parent because for every Listing Review is must be located below of that listing
    {//So we are using approach 2 of db relationships
      type:Schema.Types.ObjectId,
      ref:"Review"
    },
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
  },
  geometry:{
    type:{
      type:String,
      enum:['Point'],
      required:true
    },
    coordinates:{
      type:[Number],
      required:true,
    },
  },
});


//setting Mongoose middleware to delete all reviews after immidieate deletion of listing in reviews Collection
//async function me delete hui so listing aajati we can access that jlisting to delete inner properties
//Jaise hi findByIdAndDelete call hota jaise hi ye midddleWare Trigger Hojata
listingSchema.post("findOneAndDelete",async(listing)=>{
if(listing){
  await Review.deleteMany({_id:{$in:listing.reviews}});
}
//id ki value aako listing ke andar ke reviews ki id's. upar ki line ka meaning
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;