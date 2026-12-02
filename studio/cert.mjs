// npm run studio:cert [-- --force]
//
// Makes a local TLS certificate for the Studio HTTPS virtual host
// (default https://office-comedy.ai, override with STUDIO_HTTPS_HOST).
// Uses the openssl that ships with Git for Windows; downloads nothing.
//
//   1. A one-off CA limited by nameConstraints to this one host name.
//   2. A server certificate for the name, signed by that CA.
//   3. The CA private key is deleted right away: even when the CA is trusted,
//      nobody can sign another certificate with it. To renew, run again with
//      --force and trust the new CA.
//
// Output (runtime/, not in Git):
//   runtime/certs/<name>.crt, <name>.key   used by the Studio server
//   runtime/certs/<name>-ca.crt            the CA to trust (user does this)
// Trusting the CA and editing the hosts file are left to the user (they change
// Windows settings); the commands are printed at the end.
import { execFileSync } from "node:child_process";
import { createHash, X509Certificate } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NAME = process.env.STUDIO_HTTPS_HOST ?? "office-comedy.ai";
if (!/^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(NAME)) {
  console.error(`Tên máy không hợp lệ: "${NAME}".`);
  process.exit(1);
}
const DIR = join(ROOT, "runtime", "certs");
const out = { crt: join(DIR, `${NAME}.crt`), key: join(DIR, `${NAME}.key`), ca: join(DIR, `${NAME}-ca.crt`) };
const force = process.argv.includes("--force");

if (!force && (existsSync(out.crt) || existsSync(out.key))) {
  console.log(`Đã có chứng chỉ cho ${NAME} (runtime/certs/). Không tạo lại.`);
  console.log("Tạo lại (sẽ phải tin cậy CA mới): npm run studio:cert -- --force");
  process.exit(0);
}

const findOpenssl = () => {
  const candidates = ["openssl", "C:\\Program Files\\Git\\usr\\bin\\openssl.exe", "C:\\Program Files\\Git\\mingw64\\bin\\openssl.exe"];
  for (const c of candidates) {
    try {
      execFileSync(c, ["version"], { stdio: "pipe" });
      return c;
    } catch {
      /* try next */
    }
  }
  console.error("Không tìm thấy openssl. Git for Windows có sẵn openssl (C:\\Program Files\\Git\\usr\\bin\\openssl.exe).");
  process.exit(1);
};
const OPENSSL = findOpenssl();
const ssl = (args, cwd) => execFileSync(OPENSSL, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });

mkdirSync(DIR, { recursive: true });
const tmp = mkdtempSync(join(DIR, ".tmp-"));
try {
  const days = "825";
  // Own minimal config files: the default openssl.cnf adds extensions of its
  // own (a second basicConstraints makes the CA invalid).
  writeFileSync(
    join(tmp, "ca.cnf"),
    [
      "[req]", "distinguished_name=dn", "prompt=no", "x509_extensions=v3_ca",
      "[dn]", `CN=Office Comedy Studio local CA (${NAME} only)`,
      "[v3_ca]", "basicConstraints=critical,CA:TRUE,pathlen:0", "keyUsage=critical,keyCertSign,cRLSign", `nameConstraints=critical,permitted;DNS:${NAME}`, "subjectKeyIdentifier=hash",
    ].join("\n") + "\n",
  );
  writeFileSync(join(tmp, "server.cnf"), ["[req]", "distinguished_name=dn", "prompt=no", "[dn]", `CN=${NAME}`].join("\n") + "\n");
  // 1. CA, limited to this one name.
  ssl(["req", "-config", "ca.cnf", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:P-256", "-nodes", "-keyout", "ca.key", "-out", "ca.crt", "-days", days, "-sha256"], tmp);
  // 2. Server key + certificate for the name.
  ssl(["req", "-config", "server.cnf", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:P-256", "-nodes", "-keyout", "server.key", "-out", "server.csr"], tmp);
  writeFileSync(
    join(tmp, "server.ext"),
    [
      "basicConstraints=critical,CA:FALSE",
      "keyUsage=critical,digitalSignature",
      "extendedKeyUsage=serverAuth",
      `subjectAltName=DNS:${NAME}`,
      "subjectKeyIdentifier=hash",
      "authorityKeyIdentifier=keyid",
    ].join("\n") + "\n",
  );
  ssl(["x509", "-req", "-in", "server.csr", "-CA", "ca.crt", "-CAkey", "ca.key", "-CAcreateserial", "-out", "server.crt", "-days", days, "-sha256", "-extfile", "server.ext"], tmp);
  // 3. Check the chain, then throw the CA key away.
  ssl(["verify", "-CAfile", "ca.crt", "server.crt"], tmp);
  rmSync(join(tmp, "ca.key"));
  for (const f of ["server.csr", "server.ext", "server.cnf", "ca.cnf", "ca.srl"]) rmSync(join(tmp, f), { force: true });

  renameSync(join(tmp, "server.crt"), out.crt);
  renameSync(join(tmp, "server.key"), out.key);
  renameSync(join(tmp, "ca.crt"), out.ca);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

const ca = new X509Certificate(readFileSync(out.ca));
const thumb = createHash("sha1").update(ca.raw).digest("hex").toUpperCase();
const rel = (p) => p.slice(ROOT.length + 1).replace(/\\/g, "/");
console.log(`Đã tạo chứng chỉ cho ${NAME} (hạn đến ${new Date(ca.validTo).toISOString().slice(0, 10)}):`);
console.log(`  ${rel(out.crt)}, ${rel(out.key)}   (Studio dùng)`);
console.log(`  ${rel(out.ca)}   (CA chỉ ký được cho ${NAME}; khoá riêng của CA đã xoá)`);
console.log(`  Dấu vân tay CA (SHA-1, Windows hiện khi tin cậy): ${thumb}`);
console.log("");
console.log("Hai bước bạn tự làm (thay đổi cài đặt Windows):");
console.log(`  1) PowerShell "Run as administrator": thêm ${NAME} vào file hosts`);
console.log(`     Add-Content -Path "$env:windir\\System32\\drivers\\etc\\hosts" -Value "127.0.0.1 ${NAME}"`);
console.log("  2) PowerShell thường: tin cậy CA cho tài khoản của bạn (Windows hỏi xác nhận, so dấu vân tay ở trên)");
console.log(`     Import-Certificate -FilePath "${out.ca}" -CertStoreLocation Cert:\\CurrentUser\\Root`);
console.log("Rồi khởi động lại Studio.");
