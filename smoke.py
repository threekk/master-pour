from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import os, json, tempfile
from PIL import Image
source=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(1100,840),(390,844)]:
  page=b.new_page(viewport={'width':w,'height':h},is_mobile=w<500,has_touch=w<500,accept_downloads=True)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto((source/'index.html').as_uri())
  expect(page.locator('#stat-community')).to_have_text('303');expect(page.locator('#stat-iba')).to_have_text('14')
  page.screenshot(path=str(source/f'catalog-{w}.png'))
  page.locator('#recipe-search').fill('Negroni');assert page.locator('#recipes .row').count()>=1
  page.locator('#recipe-search').fill('')
  page.locator('.nav [data-nav=pantry]').click();page.locator('#pantry-demo').click()
  expect(page.locator('#pantry-count')).to_contain_text('1 款配料齐全')
  expect(page.locator('#pantry-results')).to_contain_text('Negroni')
  page.screenshot(path=str(source/f'pantry-{w}.png'))
  page.locator('.nav [data-nav=game]').click()
  page.locator('#ice').click()
  for id in ['gin','campari','vermouth']:
   page.locator(f'.bottle-card[data-id={id}]').click()
   page.locator('[data-ml="15"]').click();page.locator('[data-ml="15"]').click()
  page.locator('#stir').click();page.locator('#garnish').click();page.locator('#sheet-content').get_by_role('button',name='橙片',exact=True).click()
  page.screenshot(path=str(source/f'game-{w}.png'))
  page.locator('#finish').click();expect(page.locator('.scores')).to_have_text('100 / 100');page.locator('#close-sheet').click()
  page.locator('.nav [data-nav=bars]').click();page.locator('[data-year=all]').click();expect(page.locator('#bar-count')).to_have_text('5 份原文')
  assert page.locator('#bar-list a').count()==5
  page.locator('[data-region=asia]').click();assert page.locator('#bar-list a').count()==5
  page.locator('.nav [data-nav=me]').click()
  with page.expect_download() as e:page.locator('#download-db').click()
  with tempfile.TemporaryDirectory() as d:
   path=Path(d)/'export.json';e.value.save_as(path);data=json.loads(path.read_text())
   assert len(data['community'])==303 and len(data['rank_sources'])==10 and 'ranked_venues' not in data
  page.locator('.nav [data-nav=library]').click();assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
  assert not errors,errors
  print('PASS',w,'catalog, ingredient matching, perfect simulation, ranking source links, JSON export, no overflow or JS errors')
  page.close()
 b.close()
# README preview of actual UI, two mobile screens next to desktop; no third-party photo.
canvas=Image.new('RGB',(1100+390+390+64,880),'#eeeae1')
for f,x in [('catalog-1100.png',16),('pantry-390.png',1132),('game-390.png',1538)]:
 im=Image.open(source/f).convert('RGB');canvas.paste(im,(x,16))
canvas.resize((1400,630)).save(source/'preview.png',optimize=True)
