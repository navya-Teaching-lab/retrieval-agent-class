const chunk = (text, size = 12, overlap = 3) => {
  const w = text.split(/\s+/), out = [];
  for (let i = 0; i < w.length; i += size - overlap) out.push(w.slice(i, i + size).join(" "));
  return out;
};
console.log(chunk("Open settings and choose security. Then select reset password. A link is sent to your email. It expires soon."));
