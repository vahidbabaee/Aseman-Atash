"""Bundle this project into a local HTML file, using only Python's standard library."""
from pathlib import Path
import base64, re, json, argparse, posixpath

def build(game, out):
    def url(raw, mime):
        if isinstance(raw, str):
            raw=raw.encode("utf-8")
        return "data:"+mime+";base64,"+base64.b64encode(raw).decode("ascii")
    def data(path):
        kind={".webp":"image/webp",".svg":"image/svg+xml",".woff2":"font/woff2",".glb":"model/gltf-binary",".bin":"application/octet-stream",".json":"application/json",".mjs":"text/javascript",".js":"text/javascript"}[path.suffix]
        return url(path.read_bytes(),kind)
    def read(name):
        return (game/name).read_text(encoding='utf-8')
    files={p.name:data(p) for p in sorted((game/"assets").iterdir()) if p.is_file()}
    resources={k:v for k,v in files.items() if k.endswith(('.webp','.glb','.bin'))}
    assets=json.dumps({k:'@asset/'+k for k in resources if k.endswith('.webp') and k not in ('control.webp','cover.webp')},separators=(',',':'))
    page=read("index.html").replace('assets/wing.svg',files['wing.svg'])
    page=re.sub(r'<link rel="preload"[^>]+>','',page)
    for fn in ('base.css','station.css'):
        styles=read(fn)
        styles=re.sub(r'url\(assets/([^)]+)\)',lambda m:'url('+files[m[1]]+')',styles)
        page=page.replace('<link rel="stylesheet" href="'+fn+'">','<style>'+styles+'</style>')
    manifest=read('melty.components.json')
    part_urls={p.relative_to(game).as_posix():data(p) for p in sorted((game/'gameplay').glob('*/*.mjs'))}
    imports={}
    paths=[*sorted(game.glob('*.mjs')),game/'_melty/sdk.js',game/'_melty/net.js',game/'_melty/gameplay-v1.mjs']
    for p in paths:
        name=p.relative_to(game).as_posix()
        code=read(name)
        def translate(m):
            rel=m[2]
            path=posixpath.normpath(posixpath.join(posixpath.dirname(name),rel)).lstrip('/')
            return m[1]+'"fire/'+path+'"'
        code=re.sub(r"""(\bfrom\s+|\bimport\(\s*)["']((?:\./|/)[^"']+)["']""",translate,code)
        if name=='_melty/gameplay-v1.mjs':
            # Use the packaged manifest and component code with the same loader logic.
            code=code.replace('new globalThis.URL("../", import.meta.url)',"new globalThis.URL('./',document.baseURI)")
            code=code.replace("new URL(GAMEPLAY_FILE, root)",json.dumps(url(manifest,'application/json')))
            code=code.replace("new URL(part.path, root).href","embeddedParts[part.path]")
            code=code.replace("bytesFor(new URL(path, root))","bytesFor(embeddedParts[path])")
            code="const embeddedParts="+json.dumps(part_urls)+";\n"+code
        if name=='finishes.mjs':
            code="const offlineMaps="+assets+";\n"+code.replace("'./assets/'+key+s+'.webp'","offlineMaps[key+s+'.webp']")
        for item in ['cover.webp','operator.glb','valley.bin','horizon.bin','control.webp','wind.webp','atlas.webp','base.webp']:
            code=code.replace('./assets/'+item,'@asset/'+item).replace('assets/'+item,'@asset/'+item)
        imports["fire/"+name]=code
    # Short object URLs let the browser compile each module just as it would over HTTP.
    def script_value(obj):
        return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    block='<script>\n(()=>{\nconst data='+script_value(resources)+';\nconst code='+script_value(imports)+';\n'+r"""
    const assets={}, imports={};
    for(const [name,uri] of Object.entries(data)){
      const comma=uri.indexOf(',');
      const text=atob(uri.slice(comma+1)), bytes=new Uint8Array(text.length);
      for(let j=0;j<text.length;j++)bytes[j]=text.charCodeAt(j);
      assets[name]=URL.createObjectURL(new Blob([bytes],{type:uri.slice(5,uri.indexOf(';'))}));
    }
    for(const [key,src] of Object.entries(code)){
      const js=src.replace(/@asset\/([\w.-]+)/g,(_,name)=>assets[name]);
      imports[key]=URL.createObjectURL(new Blob([js],{type:'text/javascript'}));
    }
    const map=document.createElement('script');
    map.type='importmap';map.textContent=JSON.stringify({imports});
    document.head.append(map);
    import('fire/simulation.mjs').catch(e=>{
      console.error(e);
      document.body.textContent=String(e).slice(0,350);
    });
    })();
    </script>"""
    page=page.replace('<script type="module" src="simulation.mjs"></script>',block)
    page=page.replace('</body>', '<!--\n'+read('SOURCES.md').replace('--','- -')+'\n-->\n</body>')
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(page, encoding='utf-8')
    print(out, out.stat().st_size)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--game',type=Path,default=Path('game'))
    parser.add_argument('--output',type=Path,default=Path('Aseman-Atash.html'))
    args=parser.parse_args()
    build(args.game,args.output)
