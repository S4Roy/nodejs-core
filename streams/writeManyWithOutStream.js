// console.time("writeMany");
// let a = 2 + 4;
// console.timeEnd("writeMany");

// Promises Version
// Excecution time: 12.8s
// CPU Usage: 100%
// Memory Usage: 50.2MB
//Taking a lot of time because of the await function that is being called 1 million times.**********************************

// const fs = require("node:fs/promises");
// (async () => {
//   console.time("writeMany");
//   const fileHandle = await fs.open("test.txt", "w");
//   for (let i = 0; i < 1000000; i++) {
//     await fileHandle.write(` ${i} `);
//   }
//   console.timeEnd("writeMany");
//   await fileHandle.close();
// })();

// Callback Version
// Excecution time: 800.544ms
// CPU Usage: 100%
// Memory Usage: 936.2MB
//Taking a lot of time because of the await function that is being called 1 million times.**********************************
// const fs = require("node:fs");
// console.time("writeMany");
// fs.open("test-cb.txt", "w", (err, fd) => {
//   if (err) console.log(err);
//   for (let i = 0; i < 1000000; i++) {
//     // taking a lot of time because of the await function that is being called 1 million times.**********************************
//     fs.write(fd, ` ${i} `, () => {});
//   }
//   console.timeEnd("writeMany");
//   fs.closeSync(fd);
// });

// Callback Version
// Excecution time: 2.82ms
// CPU Usage: 100%
// Memory Usage: 27.2MB
//Taking less memory because of the callback function that is being called 1 million times.*********************************
const fs = require("node:fs");
console.time("writeMany");
fs.open("test-cb.txt", "w", (err, fd) => {
  if (err) console.log(err);
  for (let i = 0; i < 1000000; i++) {
    const buffer = Buffer.from(` ${i} `, "utf-8"); //Slightly slower than the below line because of the larger buffer size.
    // const buffer = Buffer.from("a", "utf-8"); //Slightly faster than the above line because of the smaller buffer size.
    fs.writeSync(fd, buffer);
    // fs.writeSync(fd, ` ${i} `);
  }
  console.timeEnd("writeMany");
  fs.closeSync(fd);
});

/*
==========================================================
DIFFERENCE BETWEEN fs.write(), fs.writeSync()
AND fs.createWriteStream()
==========================================================

1. fs.write() - ASYNCHRONOUS
----------------------------------------------------------
- Non-blocking I/O operation.
- Uses callback functions.
- Does not wait for each write to complete.
- Scheduling 1 million writes without backpressure
  can consume a large amount of memory.
- Pending requests, callbacks, and buffers consume memory.
- The event loop is not blocked while waiting for I/O.
- Closing the file before callbacks complete is unsafe.
- console.timeEnd() before completion gives misleading results.

2. fs.writeSync() - SYNCHRONOUS
----------------------------------------------------------
- Blocking I/O operation.
- Does not require callbacks or await.
- Each write completes before the next write starts.
- Generally uses less memory for repeated sequential writes.
- Blocks the JavaScript main thread.
- Can reduce server responsiveness.
- Not recommended for large writes inside API request handlers.

3. fs.createWriteStream() - STREAMING
----------------------------------------------------------
- Asynchronous and non-blocking I/O.
- Uses internal buffering.
- Supports backpressure using write() and drain.
- Prevents excessive memory usage when backpressure is handled.
- Does not require creating 1 million pending write requests.
- Suitable for large files, logs, CSV exports, and data processing.

==========================================================
COMPARISON
==========================================================

fs.write()
  -> Asynchronous
  -> Non-blocking
  -> Callback-based
  -> High memory usage if writes are queued without control
  -> Must wait for pending writes before closing

fs.writeSync()
  -> Synchronous
  -> Blocking
  -> No callback required
  -> Generally low memory usage
  -> Each write finishes before the next begins

fs.createWriteStream()
  -> Asynchronous
  -> Non-blocking I/O
  -> Buffered writing
  -> Memory-efficient with backpressure
  -> Recommended for large sequential file writes

==========================================================
IMPORTANT INTERVIEW POINTS
==========================================================

- Asynchronous does NOT always mean faster.
- Synchronous does NOT always mean slower.
- Non-blocking does NOT mean zero memory consumption.
- Callback functions do NOT automatically reduce memory.
- await is NOT used in callback-based fs.write().
- fs.writeSync() blocks the event loop.
- fs.write() without backpressure can exhaust memory.
- Streams manage data efficiently through buffering.
- Backpressure prevents producers from overwhelming consumers.
- Measure execution time only after all writes complete.

==========================================================
BEST PRACTICE
==========================================================

Small startup/configuration file:
  -> fs.writeFileSync() can be acceptable.

Asynchronous one-time file writing:
  -> fs.promises.writeFile().

Large sequential file writing:
  -> fs.createWriteStream() with backpressure.

High-concurrency Node.js server:
  -> Avoid synchronous filesystem operations
     inside request handlers.

==========================================================
FINAL CONCLUSION
==========================================================

fs.write()        = Non-blocking, but uncontrolled requests
                    can consume excessive memory.

fs.writeSync()    = Lower pending-request overhead,
                    but blocks the event loop.

createWriteStream = Non-blocking, buffered, and
                    memory-efficient with backpressure.

RECOMMENDED: fs.createWriteStream() for large files.
==========================================================
*/
