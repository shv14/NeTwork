const crypto = require('crypto')

const devicefingerprint = (currentContext) => {
    const raw = `${currentContext.ip}-${currentContext.location}-${currentContext.country}-${currentContext.city}-${currentContext.browser}-${currentContext.os}-${currentContext.platform}-${currentContext.device}`
    
    const device_fingerprint = crypto.createHash("sha256").update(raw).digest("hex");
    
    return device_fingerprint;
}

module.exports = { devicefingerprint }