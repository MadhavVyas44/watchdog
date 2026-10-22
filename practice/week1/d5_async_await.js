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
