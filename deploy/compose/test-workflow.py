from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess, os, yaml
workflows = Path(__file__).resolve().parents[2] / '.github/workflows'
jobs = yaml.safe_load((workflows/'images.yml').read_text())['jobs']
assert jobs['deploy']['needs']=='images'
script = yaml.safe_load((workflows/'deploy.yml').read_text())['jobs']['production']['steps'][-1]['run']
with TemporaryDirectory() as tmp:
    d = Path(tmp)
    for tool, body in [('ssh','''echo "$*" >> "$TMPDIR/log"
if [ "$RESULT" = busy ]; then
    [ "$(wc -l < "$TMPDIR/log")" = 1 ] && exit 75
    exit 0
fi
exit "$RESULT"'''),('sleep','exit 0')]:
        (d/tool).write_text('#!/bin/sh\n'+body+'\n')
        (d/tool).chmod(0o700)
    sha = '1'*40
    for host, result, count, expected in [('100.64.1.2','busy',2,0),('100.64.1.2','255',4,255),('100.64.1.2','1',1,1),('127.0.0.1','0',0,1)]:
        log = d/'log'
        log.write_text('')
        env = dict(os.environ, PATH=tmp+':'+os.environ['PATH'], TMPDIR=tmp, HOST=host, HOST_KEY='ssh-ed25519 AAAA', KEY='placeholder', GITHUB_SHA=sha, RESULT=result)
        assert subprocess.run(['bash','-c',script],env=env).returncode == expected
        calls = log.read_text().splitlines()
        assert len(calls)==count
        assert all('StrictHostKeyChecking=yes' in c and c.endswith('koala@'+host+' '+sha) for c in calls)
        assert not list(d.glob('tmp.*'))
print('Workflow SSH tests passed')
