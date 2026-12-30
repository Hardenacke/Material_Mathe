from playwright.sync_api import sync_playwright
from pathlib import Path
import base64
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':1050,'height':750})
 page.set_content('<body style="background:#e6d6ad;margin:0;color:#34211c;font:bold 16px Georgia;display:grid;grid-template-columns:repeat(8,1fr);text-align:center"><script>'+Path('src/actors.js').read_text()+'</script>')
 for key,data in page.evaluate('''() => Object.entries(actors).map(([name])=>{
 const d=document.createElement("div"),c=document.createElement("canvas");c.width=112;c.height=123;
 blit(c.getContext("2d"),name,56,118,128);d.append(c,document.createElement("br"),name);document.body.appendChild(d);return [name,sheet(name).toDataURL().split(",")[1]]})'''):
  Path('assets/figuren/'+key+'.png').write_bytes(base64.b64decode(data))
 page.screenshot(path='assets/figuren.png',full_page=True)
 b.close()
