const Analytics = require('../models/Analytics');

exports.track = async (req, res) => {
  try{
    const { path, country, referrer } = req.body;
    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const ua = req.headers['user-agent'];
    const a = new Analytics({ path, country, referrer, ip, userAgent: ua });
    await a.save();
    res.json({ ok: true });
  } catch(err){ console.error(err); res.status(500).json({ error: 'Cannot track' }); }
};

exports.stats = async (req, res) => {
  // simple stats: hits count
  const count = await Analytics.countDocuments();
  res.json({ ok: true, totalHits: count });
};
