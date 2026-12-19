module.exports = {
  mongodbMemoryServerOptions: {
    binary: {
      version: '7.0.14',
      skipMD5: true
    },
    autoStart: true,
    instance: {
      dbName: 'jest',
      ip: '127.0.0.1'
    }
  }
}