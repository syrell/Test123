const localtunnel = require('localtunnel');
const fs = require('fs');

(async () => {
  try {
    const tunnel = await localtunnel({ port: 8000 });

    const message = `===========================================
Your Hello World website is now accessible at:
${tunnel.url}
===========================================`;

    console.log(message);
    fs.writeFileSync('/tmp/tunnel_url.txt', tunnel.url);

    tunnel.on('close', () => {
      console.log('Tunnel closed');
    });

    // Keep the tunnel open
    process.stdin.resume();
  } catch (error) {
    console.error('Error creating tunnel:', error);
    process.exit(1);
  }
})();
