import { add, multiply } from "../src/lib/math.js";
import { sleep } from "../src/lib/sleep.js";

console.log("add ", add(2, 4));
console.log("multiply", multiply(3, 8));
console.log(process.argv);
console.log(process.cwd());

sleep(4000).then((value) => {
  console.log("5. .then called");
  console.log(`ran after ${value / 1000} seconds`);
});
console.log("3.next line");
