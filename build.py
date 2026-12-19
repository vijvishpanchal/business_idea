"""Bundle offline app with standard-library Python 3."""
from pathlib import Path
import base64
base = Path(__file__).resolve().parent
src=base/'src'
html=(src/'shell.html').read_text(encoding='utf-8')
for marker,name in [('style','style.css'),('model','weights.js'),('engine','engine.js'),('app','app.js')]:
    html=html.replace('@'+marker,(src/name).read_text(encoding='utf-8'))
html=html.replace('@image',base64.b64encode((src/'founder.jpg').read_bytes()).decode())
(base/'index.html').write_text(html,encoding='utf-8')
