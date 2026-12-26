python3 mkimg.py
{ python3 -c "import sys;h=open('a_head.html').read();sys.stdout.write(h.replace('/*SKIN*/',open('skin.css').read()+'</style>\n<style id=land media=\"not all\">\n'+open('land.css').read()))"; cat b0_img.js b_art.js c2_story.js c3_talk.js c4_act2.js c5_book.js c_data.js d_hub.js e_board.js f_battle.js g_pwa.js; echo '</script></body></html>'; } > ../midnight-dice.html
python3 pwa.py
