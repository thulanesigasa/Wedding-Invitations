"""Capture 96 actual Chromium compositor frames at 12 fps; no synthesized motion."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess,os,re,datetime,math,json,base64
ROOT=Path(__file__).resolve().parents[1]
FRAMES=ROOT/'qa/frames';FRAMES.mkdir(exist_ok=True)
server=subprocess.Popen(['node','scripts/serve.mjs','out'],cwd=ROOT,env={**os.environ,'PORT':'0'},stdout=subprocess.PIPE,text=True)
URL='http://127.0.0.1:'+re.search(r'http://localhost:(\d+)',server.stdout.readline()).group(1)+'/'
def smooth(t):return t*t*(3-2*t)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  ctx=browser.new_context(viewport={'width':1440,'height':900},device_scale_factor=1,reduced_motion='no-preference')
  pg=ctx.new_page();errors=[];external=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('request',lambda r:external.append(r.url) if not r.url.startswith((URL,'data:','blob:')) else None)
  pg.clock.install();pg.goto(URL,wait_until='domcontentloaded');pg.locator('.colour-pavilion[data-active=true]').wait_for(timeout=45000);pg.evaluate('document.fonts.ready')
  target=pg.get_by_role('slider');box=target.bounding_box();x=box['x']+box['width']*.18;y=box['y']+box['height']*.42
  top=pg.evaluate("document.querySelector('.journey').getBoundingClientRect().bottom+scrollY-innerHeight+20")
  details=pg.evaluate("document.querySelector('#details').getBoundingClientRect().top+scrollY")
  t=pg.evaluate("Date.now()");pg.clock.pause_at(datetime.datetime.fromtimestamp((t+1000)/1000,datetime.timezone.utc))
  cdp=ctx.new_cdp_session(pg);pg.mouse.move(x,y);trace=[]
  for i in range(96):
   if i==8:pg.mouse.down()
   if 8<i<=32:pg.mouse.move(x+205*smooth((i-8)/24),y)
   if i==33:pg.mouse.up()
   if 47<=i<75:pg.evaluate("(v)=>window.scrollTo({top:v,behavior:'instant'})",top*smooth((i-46)/28))
   if 82<=i<96:pg.evaluate("(v)=>window.scrollTo({top:v,behavior:'instant'})",top+(details-top)*smooth((i-81)/14))
   pg.clock.run_for(83 if i%3!=0 else 84)
   screenshot=cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':90,'captureBeyondViewport':False})['data'];(FRAMES/f'{i:04d}.jpg').write_bytes(base64.b64decode(screenshot))
   if i in [0,32,46,62,74,81,95]:
    h=pg.locator('.colour-pavilion');trace.append(dict(frame=i,iris=h.get_attribute('data-iris'),travel=h.get_attribute('data-travel'),scroll=pg.evaluate('scrollY')));print(trace[-1],flush=True)
  assert int(trace[2]['iris'])>=97,trace
  assert int(trace[4]['travel'])>=70,trace
  assert not errors and not external,(errors,external)
  (ROOT/'qa/record-evidence.json').write_text(json.dumps(dict(actual_frames=96,fps=12,duration=8,trace=trace,errors=errors,external=external),indent=2))
  browser.close()
finally:server.terminate();server.wait()
