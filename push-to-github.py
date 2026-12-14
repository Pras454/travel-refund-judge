#!/usr/bin/env python3
"""Publish to the dedicated repo Pras454/travel-refund-judge ROOT. Parent must create that repo first (browser), then run this script; it is the unique evidence repo for this submission.
Uses the registered custom.github connector helper; no token here.
Pass file paths as arguments, or none for the default full list."""
import base64, json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).parent
GH = str(Path.home() / "workspace/custom-connectors/custom.github/bin/gh.py")
REPO = "Pras454/travel-refund-judge"
PREFIX = ""
DEFAULT = ['README.md', 'SUBMISSION.md', '.gitignore', 'package.json', 'package-lock.json', 'client.mjs', 'deploy.mjs', 'test.mjs', 'test-output.txt', 'deploy-output.txt', 'contract-address.txt', 'push-to-github.py', 'push-hosting.py', 'contracts/travel_refund_judge.py', 'evidence/fare-rules.json', 'evidence/airline-cancelled.json', 'evidence/long-delay.json', 'evidence/voluntary-early.json', 'evidence/no-show.json']
def gh(method, path, body=None):
    cmd=[GH,method,path]
    if body is not None:
        tmp=ROOT/".push-body.json"; tmp.write_text(json.dumps(body)); cmd.append("@"+str(tmp))
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode!=0:
        print(method,path,"FAILED",r.stderr.strip()[:300]); return None
    return json.loads(r.stdout) if r.stdout.strip() else {}
def main():
    for rel in (sys.argv[1:] or DEFAULT):
        data=(ROOT/rel).read_bytes()
        body={"message":f"Add {PREFIX+'/' if PREFIX else ''}{rel}","content":base64.b64encode(data).decode()}
        path=f"/repos/{REPO}/contents/{PREFIX+'/' if PREFIX else ''}{rel}"
        existing=gh("GET",path)
        if existing and "sha" in existing: body["sha"]=existing["sha"]
        out=gh("PUT",path,body)
        print(rel,"->","ok" if out else "FAILED")
    print("done:", REPO, PREFIX)
if __name__=="__main__": main()
