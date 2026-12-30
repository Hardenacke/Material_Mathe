"""Build the offline browser edition from src, assets and vendor."""
import argparse
import base64, re
from pathlib import Path
root=Path(__file__).resolve().parent
material_path = Path("klasse-9/02-funktionen/01-quadratische-funktionen/parabelchroniken.html")
material_file = root.parents[1] / material_path
def read(p):
    return (root/p).read_text(encoding="utf-8")
def url(p,mime):
    return 'data:'+mime+';base64,'+base64.b64encode((root/p).read_bytes()).decode('ascii')
def make(output):
    css=read('vendor/katex/dist/katex.min.css')
    css=re.sub(r'src:url\((fonts/[^)]+\.woff2)\)[^;}]*',lambda m:'src:url('+url('vendor/katex/dist/'+m[1],'font/woff2')+') format("woff2")',css)
    assert 'url(fonts/' not in css
    for name,family,weights in [('lora','Lora',[500,700]),('nunito-sans','Nunito',[600,800])]:
        for weight in weights:
            src=url(f'vendor/fonts/{name}/files/{name}-latin-{weight}-normal.woff2','font/woff2')
            css+='@font-face{font-family:'+family+';font-weight:'+str(weight)+';font-display:swap;src:url('+src+') format("woff2")}'
    style=read('src/style.css').replace('@@title@@',url('assets/abend.webp','image/webp'))
    style+='\n'+read('src/theater.css')+'\n'+read('src/plus.css')
    js='\n'.join(read('src/'+s+'.js') for s in ['story','actors','tasks','core','plot','life','craft','souvenirs','world','controls','dialogue','theater','paper','villageplus','rooms','air','field','study','app'])
    html=read('src/index.tpl').replace('/*STYLE*/',style).replace('/*KATEX*/',read('vendor/katex/dist/katex.min.js')).replace('/*GAME*/',js).replace('/*VENDOR*/',css)
    for i in [1,2]:
        html=html.replace(f'@@map{i}@@',url('assets/regionen-'+str(i)+'.webp','image/webp'))
    terms='\n\n'.join(read('vendor/'+l+'/LICENSE') for l in ['katex','fonts/lora','fonts/nunito-sans'])
    html=html.replace('</body>','<!-- '+terms.replace('--','—')+' -->\n</body>')
    output.write_text(html, encoding="utf-8", newline="\n")
    print(output.name, len(html.encode("utf-8")), "bytes")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=material_file)
    make(parser.parse_args().output)
