#!/usr/bin/env python3
"""アイコンと LINE の紹介画像を、ゲームの絵(ボスの顔)から作り直す(第7弾 2026-12-27)。
  source ~/.local/venvs/ryokoshi/bin/activate
  python3 tools/icons.py [--lv 3] [--expr smug] [--try]   ← --try は _check/icon-try.png だけ作る(本物は上書きしない)
  作るもの: icon-512.png icon-192.png apple-touch-icon.png maskable-512.png ogp.jpg
  ※ 音は出ない(--mute-audio)。Mac の画面もつけない(headless)。"""
import argparse, base64, functools, io, socketserver, threading, time, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from playtest import NoCache, ROOT, CHROME

OGP_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN",sans-serif;
 background:repeating-linear-gradient(135deg,#ffd43b 0 34px,#ffe169 34px 68px);position:relative}
.t1{position:absolute;left:44px;top:86px;font-size:52px;font-weight:900;line-height:1.18;color:#17102b}
.t2{position:absolute;left:30px;top:272px;font-size:142px;font-weight:900;color:#e8222e;letter-spacing:-4px;
 -webkit-text-stroke:10px #17102b;paint-order:stroke fill}
.pill{position:absolute;left:40px;top:462px;width:518px;height:74px;border-radius:40px;background:#17102b;color:#ffd43b;
 font-size:40px;font-weight:900;display:flex;align-items:center;justify-content:center}
.box{position:absolute;left:612px;top:38px;width:556px;height:556px;border-radius:44px;border:8px solid #17102b;box-sizing:border-box;overflow:hidden;background:#000}
.box img{width:100%;height:100%;display:block}
.bk{position:absolute;right:46px;bottom:28px;font-size:64px;font-weight:900;color:#e8222e;-webkit-text-stroke:9px #fff;paint-order:stroke fill;transform:rotate(-8deg)}
</style></head><body><div class="t1">1分間<br>殴りまくれ!</div><div class="t2">殴られ屋</div><div class="pill">ストレス解消ゲーム</div>
<div class="box"><img src="data:image/png;base64,IMG"></div><div class="bk">バキッ!</div></body></html>"""

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--lv", type=int, default=3); ap.add_argument("--expr", default="smug"); ap.add_argument("--try", dest="tr", action="store_true")
    a = ap.parse_args()
    from playwright.sync_api import sync_playwright
    from PIL import Image
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(NoCache, directory=str(ROOT))) as srv:
        port = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()
        with sync_playwright() as p:
            br = p.chromium.launch(executable_path=CHROME, headless=True, args=["--mute-audio", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"])
            ctx = br.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True); page = ctx.new_page()
            page.goto(f"http://127.0.0.1:{port}/index.html#play&c=11&t=99&unlock&noinstall"); time.sleep(2.2)
            page.evaluate(f"""(()=>{{const g=__g,S=g.S;g.lv({a.lv});S.ai.tauntT=999;S.ai.smug=0;S.sayT=0.01;S.ai.mvDef=null;S.ai.mv={{name:'close',t:0,dur:999,p:{{}}}};S.ai.hitT=0;
              for(const id of ['hud','bubble','pops','hint']){{const e=document.getElementById(id); if(e) e.style.visibility='hidden';}}
              const R=S.R; R.tex.idle=R.tex['{a.expr}']||R.tex.idle; S.ai.expr='';}})()""")
            time.sleep(1.4)
            hs = page.evaluate("__g.S.headScr"); f = ROOT / "_check/icon-raw.png"; f.parent.mkdir(exist_ok=True); page.screenshot(path=str(f))
            im = Image.open(f).convert("RGB"); r = hs[2] * 1.75 * 3; cx, cy = hs[0] * 3, hs[1] * 3 - hs[2] * 0.35 * 3
            face = im.crop((int(cx - r), int(cy - r), int(cx + r), int(cy + r))).resize((1024, 1024), Image.LANCZOS)
            if a.tr:
                face.resize((512, 512), Image.LANCZOS).save(ROOT / "_check/icon-try.png"); print("試し:", "_check/icon-try.png"); br.close(); srv.shutdown(); return
            face.resize((512, 512), Image.LANCZOS).save(ROOT / "icon-512.png")
            face.resize((192, 192), Image.LANCZOS).save(ROOT / "icon-192.png")
            face.resize((180, 180), Image.LANCZOS).save(ROOT / "apple-touch-icon.png")
            mk = Image.new("RGB", (512, 512), "#ffd43b"); mk.paste(face.resize((410, 410), Image.LANCZOS), (51, 51)); mk.save(ROOT / "maskable-512.png")
            buf = io.BytesIO(); face.resize((556, 556), Image.LANCZOS).save(buf, "PNG")
            pg = br.new_page(viewport={"width": 1200, "height": 630}); pg.set_content(OGP_HTML.replace("IMG", base64.b64encode(buf.getvalue()).decode())); time.sleep(0.6)
            pg.screenshot(path=str(ROOT / "_check/ogp.png")); Image.open(ROOT / "_check/ogp.png").convert("RGB").save(ROOT / "ogp.jpg", quality=88)
            br.close()
        srv.shutdown()
    print("作った: icon-512.png icon-192.png apple-touch-icon.png maskable-512.png ogp.jpg")
if __name__ == "__main__": main()
