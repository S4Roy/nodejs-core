const { Buffer } = require("buffer");

const buff = new Buffer.alloc(3); // 24 Bits / 8 => 3 Bytes

// Store Value 0100 1000 0110 1001 0010 0001

buff[0] = 0x48; // Set the first byte to 0100 1000 (72 in decimal)
buff[1] = 0x69; // Set the second byte to 0110 1001 (105 in decimal)
buff[2] = 0x21; // Set the third byte to 0010 0001 (33 in decimal)

console.log(buff); // Output the updated contents of the memory container
// console.log(buff[0]); // Output the contents of the first byte
// console.log(buff[1]); // Output the contents of the second byte
// console.log(buff[2]); // Output the contents of the third byte
console.log(buff.toString("utf-8")); // Output the string representation of the buffer
