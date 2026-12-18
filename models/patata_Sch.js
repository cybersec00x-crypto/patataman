const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// define the Schema (the structure of the article)
const articleSchema = new Schema({
  name: { type: String, required: true, maxlength: 30 },
  review: { type: String, required: true, maxlength: 300 },
});

// Create a model based on that schema
const review_Patata = mongoose.model("Review_Patata", articleSchema);

// export the model
module.exports = review_Patata;