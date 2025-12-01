const mongoose = require('mongoose');
const AnalyticsSchema = new mongoose.Schema({
  path: String,
  ip: String,
  userAgent: String,
  country: String,
  referrer: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Analytics', AnalyticsSchema);
