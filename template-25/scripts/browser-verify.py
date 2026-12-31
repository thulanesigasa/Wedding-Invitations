"""Run against the local production export; uses an existing Chromium executable."""
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops,ImageStat
from pathlib import Path
import json,os,re,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'qa';OUT.mkdir(exist_ok=True)
B=os.environ.get('CHROMIUM_EXECUTABLE','/usr/bin/chromium')
ARGS=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
def move(page,ctx,target,w,direction):
    box=target.bounding_box();x=box['x']+box['width']*(.10 if direction>0 else .90);y=box['y']+box['height']*.46;delta=min(194,box['width']*.76)*direction
    assert box['width']>=44 and box['height']>=44
    if w<=390:
        cdp=ctx.new_cdp_session(page);cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        for i in range(1,8):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+delta*i/7,'y':y}]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:
        page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+delta,y,steps=8);page.mouse.up()
def check(browser,url,w,h):
    ctx=browser.new_context(viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce',has_touch=w<=390,is_mobile=w<=390,accept_downloads=True,permissions=['clipboard-read','clipboard-write'])
    page=ctx.new_page();errors=[];external=[];failed=[];posts=[];console_errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if not r.url.startswith((url,'blob:','data:')) else (posts.append(r.url) if r.method not in ['GET','HEAD'] else None))
    page.on('requestfailed',lambda r:failed.append(r.url))
    page.on('console',lambda m:console_errors.append(m.text) if m.type=='error' else None)
    response=page.goto(url,wait_until='domcontentloaded');hds=response.headers;assert "form-action 'none'" in hds['content-security-policy'];assert "default-src 'self'" in hds['content-security-policy'];assert hds['x-content-type-options']=='nosniff';assert hds['x-frame-options']=='DENY'
    hall=page.locator('.colour-pavilion[data-active=true]');hall.wait_for(timeout=45000);page.evaluate('document.fonts.ready')
    assert page.evaluate('document.documentElement.scrollWidth===innerWidth'),w
    assert page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
    assert page.evaluate("document.fonts.check('16px Cormorant') && document.fonts.check('16px DM')")
    assert ' '.join(page.locator('h1').inner_text().split())=='Maya & Theo'
    target=page.get_by_role('slider');target.scroll_into_view_if_needed();assert target.get_attribute('aria-valuenow')=='0'
    assert int(hall.get_attribute('data-static-instances'))>180
    draw=int(hall.get_attribute('data-draw-calls'));assert draw<170,draw
    page.screenshot(path=str(OUT/f'closed-{w}.png'))
    move(page,ctx,target,w,1)
    val=int(target.get_attribute('aria-valuenow'));assert val>=75,(w,val)
    page.wait_for_timeout(130)
    assert int(hall.get_attribute('data-iris'))>=75
    # Exact endpoint via accessible keyboard after real touch/pointer gesture.
    target.focus();page.keyboard.press('End');assert target.get_attribute('aria-valuenow')=='100';page.locator('.colour-pavilion[data-iris="100"]').wait_for(timeout=30000);target.blur()
    page.screenshot(path=str(OUT/f'open-{w}.png'))
    a=Image.open(OUT/f'closed-{w}.png').convert('RGB');b=Image.open(OUT/f'open-{w}.png').convert('RGB');diff=sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3/255*100
    assert diff>.45,(w,diff)
    move(page,ctx,target,w,-1);assert int(target.get_attribute('aria-valuenow'))<=25
    target.focus();page.keyboard.press('Home');assert target.get_attribute('aria-valuenow')=='0';page.keyboard.press('ArrowUp');assert target.get_attribute('aria-valuenow')=='10';page.keyboard.press('End');page.keyboard.press('ArrowDown');assert target.get_attribute('aria-valuenow')=='90'
    assert page.locator('.colour-pavilion').get_attribute('data-travel')=='0'
    # Essential guest journey on the actual export.
    page.get_by_role('link',name='The day').click()
    with page.expect_download() as d:page.get_by_role('button',name='Save the date').click()
    assert d.value.suggested_filename=='maya-theo.ics'
    assert 'DTSTART:20271120T133000Z' in Path(d.value.path()).read_text()
    page.get_by_text('Can I bring a guest?',exact=True).click();assert page.get_by_text('Please choose the one or two seats',exact=False).is_visible()
    page.locator('#rsvp').scroll_into_view_if_needed();page.get_by_role('button',name='Review response').click()
    assert page.get_by_text('Enter your full name.',exact=True).is_visible()
    assert page.get_by_text('Choose whether you can attend.',exact=True).is_visible()
    page.get_by_label('Your full name').fill('Sample Guest')
    page.get_by_text('Joyfully accept',exact=True).click();page.get_by_label('Seats',exact=True).select_option('2');page.get_by_label('Dietary preferences (optional)').fill('Vegan')
    page.get_by_role('button',name='Review response').click();assert '2 seats' in page.locator('.review pre').inner_text();assert 'Vegan' in page.locator('.review pre').inner_text()
    page.get_by_role('button',name='Copy response').click();page.get_by_text('Copied. Share your response with the hosts.').wait_for(timeout=6000)
    assert 'Sample Guest' in page.evaluate('navigator.clipboard.readText()')
    page.locator('#rsvp').screenshot(path=str(OUT/f'rsvp-{w}.png'))
    page.get_by_text('Regretfully decline',exact=True).click();page.get_by_role('button',name='Review response').click();assert 'Vegan' not in page.locator('.review pre').inner_text();assert '2 seats' not in page.locator('.review pre').inner_text()
    page.reload(wait_until='domcontentloaded');assert page.get_by_label('Your full name').input_value()==''
    assert page.evaluate('localStorage.length===0 && sessionStorage.length===0')
    assert not (errors or external or failed or posts or console_errors),(w,errors,external,failed,posts,console_errors)
    ctx.close()
    return dict(width=w,height=h,webgl='ready',gesture='touch' if w<=390 else 'pointer',dragged_percent=val,pixel_difference_percent=round(diff,3),draw_calls=draw,keyboard_home_end_arrow=True,reduced_motion=True,calendar_download=True,faq=True,rsvp_validation_accept_decline=True,copy=True,no_overflow=True,no_storage=True,external=external,posts=posts,page_errors=errors,console_errors=console_errors,failed_requests=failed)
def main():
    server=subprocess.Popen(['node','scripts/serve.mjs','out'],cwd=ROOT,env={**os.environ,'PORT':'0'},stdout=subprocess.PIPE,text=True)
    url='http://127.0.0.1:'+re.search(r'http://localhost:(\d+)',server.stdout.readline()).group(1)+'/'
    try:
      with sync_playwright() as p:
        b=p.chromium.launch(executable_path=B,headless=True,args=ARGS);result=[]
        for w,h in [(320,720),(390,844),(768,900),(1440,900)]:
          result.append(check(b,url,w,h));print(result[-1],flush=True)
        c=b.new_context(viewport={'width':1440,'height':900},reduced_motion='no-preference');pg=c.new_page();pg.goto(url);pg.locator('.colour-pavilion[data-active=true]').wait_for(timeout=45000)
        pg.evaluate("window.scrollTo({top:document.querySelector('.journey').getBoundingClientRect().bottom+scrollY-innerHeight+20,behavior:'instant'})");
        for _ in range(100):
          if int(pg.locator('.colour-pavilion').get_attribute('data-travel') or 0)>65:break
          pg.wait_for_timeout(200)
        assert int(pg.locator('.colour-pavilion').get_attribute('data-travel') or 0)>65
        pg.screenshot(path=str(OUT/'story-travel.png'));travel=int(pg.locator('.colour-pavilion').get_attribute('data-travel'));c.close()
        c=b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce');pg=c.new_page()
        pg.add_init_script("const old=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,...a){return String(type).toLowerCase().includes('webgl')?null:old.call(this,type,...a)}")
        pg.goto(url);pg.wait_for_timeout(400);assert not pg.locator('.colour-pavilion[data-active=true]').count()
        assert pg.locator('.closed-view').is_visible() and pg.locator('.closed-view img').evaluate("(i)=>i.complete&&i.naturalWidth>100")
        target=pg.get_by_role('slider');target.focus();pg.keyboard.press('End');assert pg.locator('.open-view').is_visible() and not pg.locator('.closed-view').is_visible();pg.screenshot(path=str(OUT/'no-webgl.png'));c.close()
        c=b.new_context(viewport={'width':390,'height':844},java_script_enabled=False);pg=c.new_page();pg.goto(url);assert pg.locator('h1').is_visible();assert pg.locator('.closed-view').is_visible();assert pg.locator('.closed-view img').evaluate("(i)=>i.complete&&i.naturalWidth>100")
        assert 'Enable JavaScript to prepare a response' in pg.locator('body').inner_text();assert pg.evaluate('document.documentElement.scrollWidth===innerWidth');c.close();b.close()
        (ROOT/'docs/browser-verification.json').write_text(json.dumps(dict(viewport_runs=result,no_webgl=True,no_javascript=True,normal_motion_scroll_percent=travel,browser='Actual Chromium SwiftShader; simulated mobile touch, not physical devices'),indent=2)+'\n')
    finally:server.terminate();server.wait()
if __name__=='__main__':main()
