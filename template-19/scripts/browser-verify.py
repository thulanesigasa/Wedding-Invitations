from playwright.sync_api import sync_playwright
from pathlib import Path
import json,hashlib,math,os
B=os.environ.get('CHROMIUM_EXECUTABLE','/usr/bin/chromium');URL=os.environ.get('TERRACE_URL','http://127.0.0.1:8391/');Path('qa').mkdir(exist_ok=True)
ARGS=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
def check(p,w,h):
 ctx=p.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce',has_touch=w<=390,is_mobile=w<=390,accept_downloads=True,permissions=['clipboard-read','clipboard-write'])
 page=ctx.new_page();errors=[];external=[];failed=[];posts=[];console_errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r:external.append(r.url) if not r.url.startswith((URL,'blob:','data:')) else (posts.append(r.url) if r.method not in ['GET','HEAD'] else None))
 page.on('requestfailed',lambda r:failed.append(r.url))
 page.on('console',lambda m:console_errors.append(m.text) if m.type=='error' else None)
 page.goto(URL);page.locator('.terrace-canvas[data-ready]').wait_for(timeout=45000);page.evaluate('document.fonts.ready')
 assert page.evaluate('document.documentElement.scrollWidth===innerWidth'),w
 assert page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
 assert page.evaluate("document.fonts.check('16px Fraunces') && document.fonts.check('16px Jost')")
 # direct pointer press on actual model, not a separate toggle
 target=page.locator('.shutter');target.scroll_into_view_if_needed();box=target.bounding_box();x=box['x']+box['width']*.76;y=box['y']+box['height']*.43
 drag=min(box['width']*.55,220)
 if w<=390:
  cdp=ctx.new_cdp_session(page);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  for i in range(1,8):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-drag*i/7,'y':y}]})
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 else:
  page.mouse.move(x,y);page.mouse.down();page.mouse.move(x-drag,y,steps=8);page.mouse.up()
 page.wait_for_timeout(130);percent=int(target.get_attribute('aria-valuenow'));assert percent>=84,(w,percent)
 target.focus();page.keyboard.press('Home');assert target.get_attribute('aria-valuenow')=='0';page.keyboard.press('End');assert target.get_attribute('aria-valuenow')=='100';page.keyboard.press('ArrowLeft');assert target.get_attribute('aria-valuenow')=='90'
 page.screenshot(path=f'qa/gesture-{w}.png')
 # Guest tasks
 page.locator('a[href="#details"]').last.click();page.locator('#details').wait_for()
 with page.expect_download() as d:page.get_by_role('button',name='Save the date').click()
 assert d.value.suggested_filename=='sofia-matteo.ics'
 contents=Path(d.value.path()).read_text();assert 'DTSTART:20270918T143000Z' in contents
 page.get_by_text('Can I bring someone?',exact=True).click();assert page.get_by_text('Please select the one or two seats',exact=False).is_visible()
 page.locator('#rsvp').scroll_into_view_if_needed();page.get_by_role('button',name='Review response').click();assert page.get_by_text('Enter your full name.',exact=True).is_visible();assert page.get_by_text('Choose whether you can attend.',exact=True).is_visible()
 page.get_by_label('Your full name').fill('Sample Guest');page.get_by_text('Joyfully accept',exact=True).click();page.get_by_label('Seats',exact=True).select_option('2');page.get_by_label('Dietary preferences (optional)').fill('Vegan')
 page.get_by_role('button',name='Review response').click();assert '2 seats' in page.locator('.review pre').inner_text();assert 'Vegan' in page.locator('.review pre').inner_text()
 page.get_by_role('button',name='Copy response').click();page.get_by_text('Copied. Share your response with the hosts.').wait_for(timeout=6000);assert 'Sample Guest' in page.evaluate('navigator.clipboard.readText()')
 page.screenshot(path=f'qa/rsvp-{w}.png')
 page.get_by_text('Regretfully decline',exact=True).click();page.get_by_role('button',name='Review response').click();assert 'Vegan' not in page.locator('.review pre').inner_text();assert '2 seats' not in page.locator('.review pre').inner_text()
 page.reload();assert page.get_by_label('Your full name').input_value()=='';assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
 assert not (errors or external or failed or posts or console_errors),(w,errors,external,failed,posts,console_errors)
 ctx.close()
 return {'width':w,'height':h,'webgl':'ready','gesture':'touch' if w<=390 else 'pointer','dragged_percent':percent,'keyboard_home_end_arrow':True,'reduced_motion':True,'calendar_download':True,'faq':True,'rsvp_validation_accept_decline':True,'copy':True,'no_overflow':True,'no_storage':True,'external':external,'posts':posts,'page_errors':errors,'console_errors':console_errors,'failed_requests':failed}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=B,headless=True,args=ARGS)
 result=[]
 for width,height in [(320,720),(390,844),(768,900),(1440,900)]:
  result.append(check(b,width,height));print(result[-1],flush=True)
 # Force no WebGL through JS create context hook, retain normal UI and real fallback source.
 c=b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce');page=c.new_page()
 page.add_init_script("const old=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,...a){return String(type).toLowerCase().includes('webgl')?null:old.call(this,type,...a)}")
 page.goto(URL);page.wait_for_timeout(350);assert not page.locator('.terrace-canvas[data-ready]').count()
 target=page.locator('.shutter');assert page.locator('.closed-view').is_visible();target.focus();page.keyboard.press('End');assert page.locator('.open-view').is_visible();assert not page.locator('.closed-view').is_visible();page.screenshot(path='qa/no-webgl.png');c.close()
 c=b.new_context(viewport={'width':390,'height':844},java_script_enabled=False);page=c.new_page();page.goto(URL);assert page.locator('h1').is_visible();assert page.locator('.closed-view').is_visible();assert 'Enable JavaScript to prepare a response' in page.locator('body').inner_text()
 assert page.evaluate('document.documentElement.scrollWidth===innerWidth');c.close();b.close()
 Path('docs/browser-verification.json').write_text(json.dumps({'viewport_runs':result,'no_webgl':True,'no_javascript':True,'browser':'actual Chromium with SwiftShader for WebGL; simulated mobile touch, not physical hardware'},indent=2)+'\n')
