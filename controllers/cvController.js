const CV = require('../models/CV');

exports.download = async (req, res) => {
  try{
    // increment counter and store record
    const cv = (await CV.findOne()) || new CV();
    cv.downloads = (cv.downloads || 0) + 1;
    cv.lastDownloadedAt = new Date();
    cv.records.push({ ip: req.ip, email: req.body.email || '' });
    await cv.save();
    // Return the URL to the CV file (you can store in S3 or serve static file)
    // For simplicity, return a /assets/CV.pdf path (you should upload CV file to frontend or storage)
    res.json({ ok: true, url: process.env.CV_URL || '/assets/CV.pdf' });
  } catch(err){ console.error(err); res.status(500).json({ error: 'Cannot record download' }); }
};
