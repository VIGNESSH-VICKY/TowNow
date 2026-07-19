const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.townowcluster.yvuahxl.mongodb.net",
  (err, records) => {
    if (err) {
      console.error("SRV Error:", err);
    } else {
      console.log("SRV Records:", records);
    }
  }
);