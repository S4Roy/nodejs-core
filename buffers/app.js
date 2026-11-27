const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4); // Allocate 4 bytes of memory

memoryContainer[0] = 0x01; // Set the first byte to 1
memoryContainer[1] = 0x02; // Set the second byte to 2
memoryContainer[2] = 0x03; // Set the third byte to 3
memoryContainer[3] = 0x04; // Set the fourth byte to 4

console.log(memoryContainer); // Output the contents of the memory container
console.log(memoryContainer[0]); // Output the contents of the first byte
console.log(memoryContainer[1]); // Output the contents of the second byte
console.log(memoryContainer[2]); // Output the contents of the third byte
console.log(memoryContainer[3]); // Output the contents of the fourth byte

const buff = Buffer.from([0x48, 0x69, 0x21]); // Create a buffer from an array of bytes
console.log(buff.toString("utf-8")); // Output the string representation of the buffer
