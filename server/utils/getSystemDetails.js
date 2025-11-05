const geoip = require('geoip-lite')

const getSystemDetails = (req) => {

    const ip = req.clientIp || 'unknown';
    const location = geoip.lookup(ip) || 'unknown';
    const country = location.country ? location.country.toString() : 'unknown';
    const city = location.city ? location.city.toString() : 'unknown';
    const browser = req.useragent.browser ? req.useragent.browser.toString() : 'unknown';
    const platform = req.useragent.platform ? req.useragent.platform.toString() : 'unknown';
    const version = req.useragent.version ? req.useragent.version.toString() : 'unknown';
    const os = req.useragent.os ? req.useragent.os.toString() : 'unknown';
    const device = req.useragent.device ? req.useragent.device.toString() : 'unknown';

    const isMobile = req.useragent.isMobile ? req.useragent.isMobile.toString() : 'unknown';
    const isLaptop = req.useragent.isLaptop ? req.useragent.isLaptop.toString() : 'unknown';
    const isTablet = req.useragent.isTablet ? req.useragent.isTablet.toString() : 'unknown';

    const deviceType = isMobile ? 'Mobile' : isLaptop ? 'Laptop' : isTablet ? 'Tablet' : 'Unknown';

    browser = `${browser} ${version}`;

    return { ip, country, city, platform, browser, os, device, deviceType };

}

module.exports = { getSystemDetails }