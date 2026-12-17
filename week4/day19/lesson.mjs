async function retry(job, times = 3) {
  for (let i = 1; ; i++) {
    try { return await job(); }
    catch (e) {
      if (i === times) throw e;
      console.log("retry", i);
      await new Promise((r) => setTimeout(r, i * 1000));
    }
  }
}
let n = 0;
console.log(await retry(async () => { if (++n < 3) throw new Error("busy"); return "ok"; }));
