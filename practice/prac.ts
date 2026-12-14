import { sleep } from "../src/lib/sleep.ts";

// sleep(2000).then(() => {
//   const start = performance.now();
//   Promise.all([sleep(1000), sleep(2000), sleep(3000)]).then((values) =>
//     console.log(
//       "all done",
//       values,
//       performance.now() - start,
//       performance.now(),
//     ),
//   );
// });

// await sleep(2000);
// const start = performance.now();
// const values = await Promise.all([sleep(1000), sleep(2000), sleep(3000)]);
// console.log("done", values, performance.now(), performance.now() - start);
const chunks = [];
chunks.push("a");
chunks.push("b");
console.log(chunks);
chunks.pop();
console.log(chunks);

