service SFTPService {
  function readSftpFile() returns many {
    name: String;
    size: Integer;
    modified: Integer;
  };
}
