import re,sys
VER='3.6.3'; DATE='Dec 8 2026'
s=open('shell.html').read()
eng=open('engine.js').read().replace("if (typeof module !== 'undefined') module.exports = RM;","")
for k,f in [('__FONTS__',open('fonts.css').read()),('__CSS__',open('style.css').read()),('__ENGINE__',open('base.js').read().replace("if (typeof module !== 'undefined') module.exports = BASE;","")+'\n'+eng),('__ART__',open('art.js').read()),('__UI__',open('ui.js').read())]:
    s=s.replace(k,f)
s=s.replace('__VER__',VER).replace('__DATE__',DATE)
import os; os.makedirs('dist',exist_ok=True)
open('dist/index.html','w').write(s)
sw=open('sw.js').read().replace('__VER__',VER)
open('dist/sw.js','w').write(sw)
print('built',len(s)//1024,'KB')
import shutil, glob
for f in glob.glob('art/*'): shutil.copy(f, 'dist/')
shutil.copy('village-iso.js','dist/')
