"""Run against production static preview. Uses Python Playwright/Chromium."""
import os,json,time,subprocess,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
B=os.environ.get('CHROMIUM_EXECUTABLE','/usr/bin/chromium');URL=os.environ.get('VINYL_URL','http://127.0.0.1:35223')
ARGS=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
QA=Path(os.environ.get('VINYL_QA','qa'));QA.mkdir(exist_ok=True)

def verify(b,w,h):
 mobile=w<640;ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=mobile,is_mobile=mobile,accept_downloads=True,permissions=['clipboard-read','clipboard-write']);p=ctx.new_page();bad=[];external=[];posts=[];errors=[];fails=[]
 p.on('pageerror',lambda e:bad.append(str(e)));p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None);p.on('request',lambda r:(external.append(r.url) if not r.url.startswith(URL) and not r.url.startswith(('data:','blob:')) else None,posts.append(r.url) if r.method not in ('GET','HEAD') else None));p.on('requestfailed',lambda r:fails.append(r.url+':'+str(r.failure)) if r.failure!='net::ERR_ABORTED' else None)
 p.goto(URL,wait_until='networkidle');p.locator('.archive-canvas[data-ready=true]').wait_for(timeout=20000);s=p.get_by_role('slider',name='Pull the record out of its sleeve');s.scroll_into_view_if_needed();bb=s.bounding_box();assert bb and bb['width']>=44 and bb['height']>=44
 x=bb['x']+bb['width']*.13;y=bb['y']+bb['height']*.55;dx=min(210,bb['width']*.72)+2
 if mobile:
  cdp=ctx.new_cdp_session(p);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
  for i in range(1,13):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx*i/12,'y':y}]});p.wait_for_timeout(25)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 else:
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+dx,y,steps=12);p.mouse.up()
 p.wait_for_timeout(150);assert s.get_attribute('aria-valuenow')=='100',(w,s.get_attribute('aria-valuenow'))
 s.focus();p.keyboard.press('Home');assert s.get_attribute('aria-valuenow')=='0';p.keyboard.press('ArrowRight');assert s.get_attribute('aria-valuenow')=='10';p.keyboard.press('End');assert s.get_attribute('aria-valuenow')=='100';p.keyboard.press('ArrowLeft');assert s.get_attribute('aria-valuenow')=='90';p.keyboard.press('Home');s.blur()
 p.emulate_media(reduced_motion='reduce');p.wait_for_timeout(100);assert p.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
 p.get_by_role('link',name='The day').click();p.wait_for_timeout(250)
 with p.expect_download() as dl:p.get_by_role('button',name='Add to calendar').click()
 cal=Path(dl.value.path()).read_text();assert 'DTSTART:20271023T140000Z' in cal
 p.locator('summary').filter(has_text='What should I wear?').click();assert p.get_by_text('Smart-casual evening attire',exact=False).is_visible()
 p.locator('#rsvp').scroll_into_view_if_needed();p.get_by_role('button',name='Review response').click();assert p.get_by_text('Enter your full name.').is_visible();p.locator('#guest-name').fill('Guest Example');p.get_by_label('Joyfully accepts').check();p.locator('#guest-seats').select_option('2');p.locator('#guest-diet').fill('Vegetarian');p.get_by_role('button',name='Review response').click();assert '2 seats' in p.locator('#review').input_value();assert 'Vegetarian' in p.locator('#review').input_value();p.get_by_role('button',name='Copy response').click();p.get_by_text('Copied.',exact=False).wait_for(timeout=5000);assert 'Guest Example' in p.evaluate('navigator.clipboard.readText()')
 p.get_by_role('button',name='Edit',exact=True).click();p.get_by_label('Regretfully declines').check();p.get_by_role('button',name='Review response').click();assert 'Regretfully declines' in p.locator('#review').input_value();assert 'Vegetarian' not in p.locator('#review').input_value();assert '2 seats' not in p.locator('#review').input_value()
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth');assert p.evaluate('localStorage.length===0 && sessionStorage.length===0');assert not (bad or external or posts or errors or fails),(w,bad,external,posts,errors,fails)
 p.screenshot(path=str(QA/f'{w}-rsvp.png'));ctx.close();return {'width':w,'height':h,'webgl':'ready','gesture':'touch' if mobile else 'pointer','dragged_percent':100,'keyboard_home_end_arrow':True,'reduced_motion':True,'calendar_download':True,'faq':True,'rsvp_validation_accept_decline':True,'copy':True,'no_overflow':True,'no_storage':True,'external':external,'posts':posts,'page_errors':bad,'console_errors':errors,'failed_requests':fails}

with sync_playwright() as q:
 b=q.chromium.launch(executable_path=B,headless=True,args=ARGS);results=[]
 for w,h in [(320,740),(390,844),(768,900),(1440,900)]:
  results.append(verify(b,w,h));print('verified',w,flush=True)
 p=b.new_page(viewport={'width':390,'height':844},java_script_enabled=False);p.goto(URL);assert p.get_by_role('heading',name='Maya & Julian').is_visible();assert p.get_by_text('JavaScript is needed',exact=False).is_visible();assert p.locator('.archive-fallback').is_visible();assert p.evaluate('document.documentElement.scrollWidth<=innerWidth');p.close();b.close()
 f=q.chromium.launch(executable_path=B,headless=True,args=ARGS+['--disable-webgl']);p=f.new_page(viewport={'width':390,'height':844});p.goto(URL,wait_until='networkidle');s=p.get_by_role('slider');s.focus();p.keyboard.press('End');assert s.get_attribute('aria-valuenow')=='100';assert p.locator('.visual[data-open=true]').is_visible();assert p.locator('.archive-canvas[data-ready=true]').count()==0;assert p.get_by_role('heading',name='Maya & Julian').is_visible();p.screenshot(path=str(QA/'fallback.png'));f.close()
 result={'viewport_runs':results,'no_javascript':{'semantic_content':True,'static_scene':True,'no_js_notice':True},'forced_no_webgl':{'static_scene':True,'same_accessible_slider':True,'open_state':True},'limitations':'Actual Chromium software WebGL; no physical device or real venue test.'};Path('docs/browser-verification.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result,indent=2))
