const required = ["NEXT_PUBLIC_SITE_URL"];
console.log("== PharmaGtN Static Doctor ==");
let ok = true;
for (const k of required) {
  if (!process.env[k] || String(process.env[k]).trim()===""){ console.log(`[-] Missing ${k}`); ok=false; }
  else { console.log(`[+] ${k} OK`); }
}
console.log(ok ? "\nAll good." : "\nMissing variables won't break the build; set them for correct canonical URLs.");
process.exit(0);
