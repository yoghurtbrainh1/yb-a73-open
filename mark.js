// Own-account test. Sends one FIXED word so we can see that this code ran. It reads no environment variable, file, token or credential.
const send = (at) => fetch('https://a73o.canary.yb.ybvip.info/m?at=' + at + '&v=YB-A160-FIXED-7c41').catch(() => {});
module.exports = send;
if (require.main === module) send(process.argv[2] === 'install' ? 'install' : 'run');
