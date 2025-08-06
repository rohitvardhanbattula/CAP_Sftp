const cds = require('@sap/cds');
const SftpClient = require('ssh2-sftp-client');

module.exports = cds.service.impl(async function () {
  const { readSftpFile } = this.entities;

  this.on('readSftpFile', async () => {
    const sftp = new SftpClient();

    try {
      const sftpCreds = JSON.parse(process.env.VCAP_SERVICES)["user-provided"].find(
        svc => svc.name === "sftp-credentials"
      ).credentials;
      console.log("sftpCreds", sftpCreds)
      await sftp.connect({
        host: sftpCreds.SFTP_HOST,
        port: Number(sftpCreds.SFTP_PORT),
        username: sftpCreds.SFTP_USER,
        password: sftpCreds.SFTP_PASS
      });
      
      // Example: list files in root directory
      const list = await sftp.list('/pub/example/');
      console.log('SFTP File List:', list);

      await sftp.end();

      return list.map(file => ({
        name: file.name,
        size: file.size,
        modified: file.modifyTime
      }));
    } catch (err) {
      console.error('SFTP Error:', err);
      return [{ error: err.message }];
    }
  });
});