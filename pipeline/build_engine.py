# Une la cabecera (three.js + utilidades), la biblioteca de escenas y la capa de textos en engine.html
import pathlib
d = pathlib.Path(__file__).parent
html = (d/'engine_head.html').read_text() + (d/'presets.js').read_text() + '\n' + (d/'comic.js').read_text() + '\n' + (d/'overlay_frame.js').read_text() + '\n</script></body></html>\n'
(d/'engine.html').write_text(html)
print('engine.html', len(html))
