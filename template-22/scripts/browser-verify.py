"""Run against the local static preview. CHROMIUM_PATH optionally selects a local browser executable."""
import json, os, pathlib, time, io, sys, shutil
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
ROOT=pathlib.Path(__file__).resolve().parents[1]
WORK=pathlib.Path(os.environ.get('VERIFY_OUTPUT',str(ROOT.parent.parent/'verification')))
WORK.mkdir(exist_ok=True,parents=True)
BASE=os.environ.get('VERIFY_URL','http://127.0.0.1:41622')
ARGS=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox']
def setup(browser,w,h,mode='normal'):
    touch=w<500
    context=browser.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,java_script_enabled=mode!='nojs',reduced_motion='reduce' if mode=='reduced' else 'no-preference',permissions=['clipboard-read','clipboard-write'])
    page=context.new_page();errors=[];requests=[];bad=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    page.on('request',lambda r:requests.append((r.method,r.url)))
    page.on('response',lambda r:bad.append((r.status,r.url)) if r.status>=400 else None)
    if mode=='nowebgl':
        page.add_init_script("const old=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...a){return ['webgl','webgl2','experimental-webgl'].includes(type)?null:old.call(this,type,...a)}")
    reply=page.goto(BASE,wait_until='networkidle',timeout=45000)
    assert reply.status==200 and "form-action 'none'" in reply.headers['content-security-policy']
    if mode in ('normal','reduced'):page.wait_for_selector('.loom-scene[data-ready=true]',timeout=35000)
    if mode!='nojs':page.wait_for_selector('[role=slider]')
    page.wait_for_timeout(200)
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    return context,page,errors,requests,bad
def audit(page,errors,requests,bad,mode):
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    assert all(url.startswith(BASE) or url.startswith('data:') or url.startswith('blob:') for _,url in requests),requests
    assert all(method in ('GET','HEAD') for method,_ in requests),requests
    if mode=='nojs':
        assert not bad,bad
    else:
        assert not errors,errors
        assert not bad,bad
        assert page.evaluate("localStorage.length===0 && sessionStorage.length===0")
def controls(page,w):
    slider=page.locator('[role=slider]');slider.scroll_into_view_if_needed();box=slider.bounding_box()
    initial=Image.open(io.BytesIO(page.locator('.loom-scene').screenshot())).convert('RGB')
    x=box['x']+box['width']*.22;y=box['y']+box['height']*.57;dx=box['width']*.55
    if w<500:
        cdp=page.context.new_cdp_session(page)
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        for n in range(1,7):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx*n/6,'y':y}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+dx,y,steps=6);page.mouse.up()
    assert int(slider.get_attribute('aria-valuenow'))>20
    slider.focus();page.keyboard.press('End');assert slider.get_attribute('aria-valuenow')=='100'
    slider.blur();page.wait_for_timeout(350)
    woven=Image.open(io.BytesIO(page.locator('.loom-scene').screenshot())).convert('RGB')
    assert initial.size==woven.size
    diff=ImageChops.difference(initial,woven).convert('L');changed=sum(diff.histogram()[12:])/(initial.width*initial.height)
    assert changed>.025,changed
    print('actual weave pixel change',w,round(changed*100,2),flush=True)
    slider.focus();page.keyboard.press('Home');assert slider.get_attribute('aria-valuenow')=='0'
    page.keyboard.press('ArrowRight');assert slider.get_attribute('aria-valuenow')=='10'
    page.keyboard.press('ArrowLeft');assert slider.get_attribute('aria-valuenow')=='0'
    # User journeys, local review only.
    page.locator('a.header-rsvp').click();page.locator('button:has-text("Review response")').click()
    assert page.locator('#name-error').is_visible()
    page.locator('#guest-name').fill('Guest Sample')
    page.get_by_label('Joyfully accepts').check();page.locator('#guest-seats').select_option('2');page.locator('#guest-diet').fill('Vegetarian')
    page.locator('button:has-text("Review response")').click();assert '2 seats' in page.locator('#review').input_value()
    page.locator('button:has-text("Copy response")').click();assert 'Guest Sample' in page.evaluate('navigator.clipboard.readText()')
    page.locator('button:has-text("Edit")').click();page.get_by_label('Regretfully declines').check()
    page.locator('button:has-text("Review response")').click();assert 'Vegetarian' not in page.locator('#review').input_value()
    with page.expect_download() as download:page.locator('button:has-text("Save the date")').click()
    assert download.value.suggested_filename=='amara-elias-wedding.ics'
    assert 'DTSTART:20270424T130000Z' in pathlib.Path(download.value.path()).read_text()
    page.locator('summary').first.click();assert page.locator('details').first.get_attribute('open') is not None
    page.reload(wait_until='networkidle');assert page.locator('#guest-name').input_value()==''
    return round(changed*100,2)
def video(page):
    frames=WORK/'frames';frames.mkdir(exist_ok=True)
    slider=page.locator('[role=slider]');r=slider.bounding_box();x=r['x']+r['width']*.15;y=r['y']+r['height']*.52
    n=0
    def capture():
        nonlocal n
        page.screenshot(path=str(frames/f'{n:04}.jpg'),type='jpeg',quality=90,timeout=45000);n+=1
    for _ in range(10):capture()
    page.mouse.move(x,y);page.mouse.down()
    for i in range(1,21):
        page.mouse.move(x+min(350,r['width']*.65)*i/20,y);capture()
    page.mouse.up()
    page.locator('[role=slider]').blur()
    for _ in range(10):capture()
    # Capture actual scrolling through the camera approach and the photo foreground.
    for i in range(1,20):
        page.evaluate('(y)=>window.scrollTo({top:y,behavior:"instant"})',i*49);capture()
    for _ in range(10):capture()
    page.evaluate("document.querySelector('#day').scrollIntoView({behavior:'instant'})")
    for _ in range(9):capture()
    page.evaluate("document.querySelector('#rsvp').scrollIntoView({behavior:'instant'})")
    page.locator('#guest-name').fill('Guest Sample');page.get_by_label('Joyfully accepts').check();page.locator('button:has-text("Review response")').click()
    for _ in range(14):capture()
    return n
def capture_fallback(browser):
    for w,h in [(1440,900),(390,844)]:
        ctx,page,errors,requests,bad=setup(browser,w,h)
        suffix='-mobile' if w<500 else ''
        for woven in (False,True):
            if woven:
                page.locator('[role=slider]').focus();page.keyboard.press('End');page.locator('[role=slider]').blur()
                page.wait_for_timeout(400)
            page.evaluate("document.querySelectorAll('.loom-note,.loom-touch').forEach(e=>e.style.visibility='hidden')")
            img=Image.open(io.BytesIO(page.locator('.loom-scene').screenshot())).convert('RGB')
            page.evaluate("document.querySelectorAll('.loom-note,.loom-touch').forEach(e=>e.style.visibility='')")
            filename='fallback'+('-woven' if woven else '')+suffix+'.webp'
            target=ROOT/'public/heritage'/filename
            img.save(target,quality=83)
            shutil.copyfile(target,ROOT/'out/heritage'/filename)
        audit(page,errors,requests,bad,'normal');ctx.close()
        print('Rendered true fallback',w,flush=True)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=ARGS)
    if '--fallback' in sys.argv:
        capture_fallback(browser)
    if '--video-only' not in sys.argv:
        results=[]
        for w,h in [(320,800),(390,844),(768,900),(1440,900)]:
            ctx,page,errors,requests,bad=setup(browser,w,h)
            change=controls(page,w);audit(page,errors,requests,bad,'normal')
            print('PASS actual viewport',w,h,flush=True)
            results.append({'width':w,'height':h,'input':'touch' if w<500 else 'pointer','controls':'pass','webgl':'pass','woven_scene_changed_pixels_percent':change,'requests_external':0,'errors':0})
            page.screenshot(path=str(WORK/f'actual-{w}.png'));ctx.close()
        for mode in ['reduced','nowebgl','nojs']:
            ctx,page,errors,requests,bad=setup(browser,390,844,mode)
            if mode!='nojs':
                page.locator('[role=slider]').focus();page.keyboard.press('End');assert page.locator('[role=slider]').get_attribute('aria-valuenow')=='100'
            if mode=='nowebgl':assert page.locator('.loom-scene[data-ready=true]').count()==0 and page.locator('.scene-fallback').evaluate("(e)=>getComputedStyle(e).backgroundImage.includes('fallback-woven')")
            if mode=='nojs':assert page.get_by_text('JavaScript is needed to prepare a response.').count()==1
            page.get_by_role('heading',name='A day to remember').scroll_into_view_if_needed()
            audit(page,errors,requests,bad,mode)
            results.append({'mode':mode,'pass':True,'errors':len(errors)})
            ctx.close();print('PASS mode',mode,flush=True)
        ctx,page,errors,requests,bad=setup(browser,1440,900)
        page.locator('[role=slider]').focus();page.keyboard.press('End');page.locator('[role=slider]').blur();page.wait_for_timeout(450)
        page.screenshot(path=str(WORK/'preview.png'))
        Image.open(WORK/'preview.png').convert('RGB').save(ROOT/'docs/preview.webp',quality=86)
        page.locator('#story').scroll_into_view_if_needed();page.wait_for_timeout(250);page.screenshot(path=str(WORK/'story.png'))
        audit(page,errors,requests,bad,'normal');ctx.close()
        (ROOT/'docs/browser-verification.json').write_text(json.dumps({'results':results,'capture':'actual production browser','chromium':browser.version,'physical_device':False},indent=2)+'\n')
        print('PASS',results,flush=True)
    if '--test-only' not in sys.argv:
        ctx,page,errors,requests,bad=setup(browser,1440,900)
        count=video(page);audit(page,errors,requests,bad,'normal');ctx.close()
        print('Actual silent preview frames',count,flush=True)
    browser.close()
