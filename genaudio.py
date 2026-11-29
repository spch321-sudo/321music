#!/usr/bin/env python3
"""掃描 audio/ 資料夾，重新產生 audio.js。用法：python3 genaudio.py
檔名規則：<系列id>-01.mp3 … -10.mp3（id：example standard king glory system heal peace thanks praise shepherd sleep）"""
import os,re
ids=['example', 'standard', 'spirit', 'king', 'glory', 'system', 'heal', 'peace', 'thanks', 'praise', 'shepherd', 'sleep', 'home', 'child', 'kingdom', 'shine', 'love', 'faith', 'hope']
have={i:[] for i in ids}
for f in sorted(os.listdir('audio') if os.path.isdir('audio') else []):
    m=re.match(r'^([a-z]+)-(\d\d)\.mp3$',f)
    if m and m.group(1) in have: have[m.group(1)].append(int(m.group(2)))
body=",\n".join("  %s: { have: %s }"%(i,have[i]) for i in ids)
open('audio.js','w',encoding='utf8').write("/* 內建音檔清單（由 genaudio.py 自動產生；請勿手改） */\nwindow.A321 = {\n"+body+"\n};\n")
print({i:len(v) for i,v in have.items()})
