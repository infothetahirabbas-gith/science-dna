#!/usr/bin/env python3
"""Upload source files to Vercel by SHA, then create a production deployment.
Resumable via deploy-manifest.json (excluded from the deployment itself)."""
import os, json, base64, subprocess, hashlib, sys

MANIFEST = "deploy-manifest.json"
manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
files = []
for root, dirs, names in os.walk("."):
    dirs[:] = [d for d in dirs if d not in ("node_modules", ".next")]
    for n in names:
        p = os.path.join(root, n)[2:]
        if p != MANIFEST and p != "tsconfig.tsbuildinfo":
            files.append(p)
for p in sorted(files):
    data = open(p, "rb").read()
    sha = hashlib.sha1(data).hexdigest()
    if manifest.get(p, {}).get("sha") == sha:
        continue
    args = {"contentLength": len(data), "xVercelDigest": sha,
            "requestBody": base64.b64encode(data).decode()}
    r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", "upload_file",
                        "--arguments-json", json.dumps(args)], capture_output=True, text=True)
    if r.returncode != 0:
        print("FAIL", p, r.stderr[:300], r.stdout[:300]); sys.exit(1)
    manifest[p] = {"sha": sha, "size": len(data)}
    json.dump(manifest, open(MANIFEST, "w"), indent=1)
    print("uploaded", p, len(data))
print("all uploaded", len(files))
deploy_files = [{"file": p, "sha": manifest[p]["sha"], "size": manifest[p]["size"]} for p in sorted(files)]
args = {"requestBody": {"name": "science-dna", "project": "science-dna",
        "target": "production", "files": deploy_files}}
r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", "create_deployment",
                    "--arguments-json", json.dumps(args)], capture_output=True, text=True)
print(r.stdout[:4000]); print(r.stderr[:1000])
