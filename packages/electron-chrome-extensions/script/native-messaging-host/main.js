const fs = require('node:fs')

function readMessage() {
  let buffer = Buffer.alloc(4)
  if (fs.readSync(0, buffer, 0, 4, null) !== 4) {
    process.exit(1)
  }

  let messageLength = buffer.readUInt32LE(0)
  let messageBuffer = Buffer.alloc(messageLength)
  fs.readSync(0, messageBuffer, 0, messageLength, null)

  return JSON.parse(messageBuffer.toString())
}

function sendMessage(message) {
  let json = Buffer.from(JSON.stringify(message))
  let header = Buffer.alloc(4)
  header.writeUInt32LE(json.length, 0)

  fs.writeSync(1, Buffer.concat([header, json]))
}

const message = readMessage()
sendMessage(message)
