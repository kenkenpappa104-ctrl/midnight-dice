# 完成品を作る。英語版は、日本語のソースと対訳表（en/*.tsv）から差し替え表を作って、いっしょに入れる
set -e
JS="b_art.js c2_story.js c3_talk.js c4_act2.js c5_book.js c6_alt.js c7_last.js c_data.js d_hub.js e_board.js f_battle.js g_pwa.js"
python3 mkimg.py
{ printf '\n'; cat $JS; } | node tr.js build
{ python3 -c "import sys;h=open('a_head.html').read();sys.stdout.write(h.replace('/*SKIN*/',open('skin.css').read()+open('en.css').read()+'</style>\n<style id=land media=\"not all\">\n'+open('land.css').read()))"; cat b0_img.js; printf '</script>\n<script type="text/plain" id="src">\n'; cat $JS; printf '</script>\n<script type="application/json" id="en">'; cat en/patch.json; printf '</script>\n<script>\n'; cat boot.js; echo '</script></body></html>'; } > ../midnight-dice.html
python3 pwa.py
