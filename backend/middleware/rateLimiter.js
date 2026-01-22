const requests = {};
const blockedIPs = {};

const LIMIT = 100;          // req per minute
const WINDOW = 60 * 1000;  // 1 min
const BLOCK_TIME = 2 * 60 * 1000; // 2 min

module.exports = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  // Auto-unblock
  if (blockedIPs[ip] && now - blockedIPs[ip] > BLOCK_TIME) {
    delete blockedIPs[ip];
    delete requests[ip];
  }

  if (blockedIPs[ip]) {
    return res.status(403).json({ message: "IP temporarily blocked" });
  }

  if (!requests[ip]) {
    requests[ip] = { count: 1, start: now };
  } else {
    if (now - requests[ip].start < WINDOW) {
      requests[ip].count++;
    } else {
      requests[ip] = { count: 1, start: now };
    }
  }

  if (requests[ip].count > LIMIT) {
    blockedIPs[ip] = now;
    console.log("🚨 DDoS detected from", ip);
    return res.status(403).json({ message: "DDoS detected" });
  }

  next();
};
