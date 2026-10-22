async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`invalid Url. Failed with ${res.status}`);
  }
  const data = await res.json();
  return data;
}

try {
  const profile = await fetchJson("https://api.github.com/users/MadhavVyas4");

  console.log(profile.public_repos);
} catch (err) {
  console.error(err.message);
}

const names = ["MadhavVyas44", "torvalds", "gaearon"];

const start1 = performance.now();
const profiles = await Promise.all(
  names.map((name) => fetchJson(`https://api.github.com/users/${name}`)),
);
for (const profile of profiles) {
  console.log(profile.public_repos);
}

const end2 = performance.now();
console.log(end2 - start1);

const start = performance.now();
for (const name of names) {
  const publicRepoNo = await fetchJson(`https://api.github.com/users/${name}`);
  console.log(publicRepoNo.public_repos);
}
const end = performance.now();
console.log(end - start);
