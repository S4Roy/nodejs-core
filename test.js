// Q11. Group transactions by user (10 marks)
// Given an array of transactions, calculate the total amount of successful transactions for each user.
const transactions = [
  { userId: "u1", amount: 100, status: "success" },
  { userId: "u2", amount: 200, status: "success" },
  { userId: "u1", amount: 300, status: "success" },
  { userId: "u2", amount: 500, status: "failed" },
];
//Expected output: { u1: 400, u2: 200 }
// calculate the total amount of successful transactions
const total = transactions.reduce((acc, curr) => {
  if (curr.status == "success") {
    if (acc[curr.userId]) {
      acc[curr.userId] = acc[curr.userId] + curr.amount;
    } else {
      acc[curr.userId] = curr.amount;
    }
  }
  return acc;
}, {});
// console.log(total);

// Q12. Promise concurrency limiter (10 marks)
// Implement an asynchronous function that executes multiple asynchronous tasks while allowing a maximum of limit tasks to run concurrently.

async function runWithLimit(tasks, limit) {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Invalid concurrency limit");
  }

  const results = new Array(tasks.length);
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const i = index++;

      try {
        results[i] = await tasks[i]();
      } catch (error) {
        results[i] = error;
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, worker),
  );

  return results;
}

console.log(
  runWithLimit(
    [
      () => new Promise((resolve) => setTimeout(() => resolve("Task 1"), 1000)),
      () => new Promise((resolve) => setTimeout(() => resolve("Task 2"), 500)),
      () => new Promise((resolve) => setTimeout(() => resolve("Task 3"), 2000)),
      () => new Promise((resolve) => setTimeout(() => resolve("Task 4"), 1500)),
    ],
    2,
  )
    .then((results) => console.log(results))
    .catch((error) => console.error(error)),
);
// Q13. LRU Cache — Ideal solution (15 marks)
// The easiest approach in JavaScript is using Map, because it maintains insertion order.
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const value = this.cache.get(key);

    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
  }
}

// let intervals = [
//   [1, 3],
//   [2, 6],
//   [8, 10],
//   [15, 18],
// ];
// function mergeIntervals(intervals) {
//   // Write your solution here
//   if (!intervals || intervals.length === 0) {
//     return [];
//   }
//   //sort intervals
//   intervals.sort((a, b) => a[0] - b[0]);
//   const merged = [[intervals[0][0], intervals[0][1]]];
//   console.log(merged);
//   for (let i = 1; i < intervals.length; i++) {
//     const [start, end] = intervals[i];
//     const lastMerged = merged[merged.length - 1];
//     if (start <= lastMerged[1]) {
//       lastMerged[1] = Math.max(lastMerged[1], end);
//     } else {
//       merged.push([start, end]);
//     }
//   }
//   return merged;
// }

// console.log(mergeIntervals(intervals));
// const string = "aabbcdd";

// function firstNonRepeating(str) {
//   const characterCount = new Map();

//   for (const character of str) {
//     characterCount.set(character, (characterCount.get(character) ?? 0) + 1);
//   }

//   for (const character of str) {
//     if (characterCount.get(character) === 1) {
//       return character;
//     }
//   }

//   return null;
// }
// console.log(firstNonRepeating(string));
// const users = [
//   { firstName: "akshay", lastName: "saini", age: 26 },
//   { firstName: "donald", lastName: "trump", age: 75 },
//   { firstName: "elon", lastName: "musk", age: 50 },
//   { firstName: "deepika", lastName: "padukone", age: 26 },
// ];
// let output = users
//   .filter((user) => user.age > 30)
//   .map((user) => user.firstName);

// console.log(output);
// // using reduce method;
// let output2 = users.reduce((acc, user) => {
//   if (user.age > 30) {
//     acc.push(user.firstName);
//   }
//   return acc;
// }, []);
// console.log(output2);
