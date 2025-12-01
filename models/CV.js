const mongoose = require('mongoose');
const CVSchema = new mongoose.Schema({
  downloads: { type: Number, default: 0 },
  lastDownloadedAt: Date,
  records: [{ ip: String, email: String, createdAt: { type: Date, default: Date.now } }]
});
module.exports = mongoose.model('CV', CVSchema);
