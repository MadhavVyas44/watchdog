export function sleep(ms: number) {
  console.log("1.sleep called");
  return new Promise((resolve) => {
    console.log("2.timer started");
    setTimeout(() => {
      console.log("4.timer fired");
      resolve(ms);
    }, ms);
  });
}
