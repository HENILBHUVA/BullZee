const mongoose = require("mongoose");
const { HoldingsSchema } = require("../schemas/HoldingsSchema");

// Create the model
const HoldingsModel = mongoose.model("holding", HoldingsSchema);

// Export the model properly
module.exports = { HoldingsModel };
