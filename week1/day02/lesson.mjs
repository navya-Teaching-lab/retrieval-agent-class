const res = await fetch("https://api.github.com/repos/nodejs/node");
console.log(res.status, (await res.json()).description);
