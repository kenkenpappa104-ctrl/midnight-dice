# 全試験。長いものから順に、4本ずつ続けて流す（時間切れは「停止」と出す）
while read -r out cmd; do echo "$out $cmd"; done <<'E' | xargs -P4 -L1 sh -c 'o=$0; timeout 170 "$@" > $o 2>&1; r=$?; [ $r = 124 ] && echo "NG 時間切れで停止" >> $o; exit 0'
a7.txt node side_t.js s5 s6 s7
act.txt node act_t.js
cp1.txt node cap_t.js ja
cp2.txt node cap_t.js en
rl1.txt node rel_t.js ja
rl2.txt node rel_t.js en
en1.txt node en_t.js m s
en2.txt node en_t.js y p
rb.txt node brush_t.js
rn.txt node nb_t.js
la.txt node land_t.js phone
lp.txt node land_t.js pc
att0.txt node act2_t.js t0
att1.txt node act2_t.js t1
att2.txt node act2_t.js t2
att3.txt node act2_t.js t3
att4.txt node act2_t.js t4
att5.txt node act2_t.js t5
a5.txt node side_t.js s1 s2
a6.txt node side_t.js s3 s4
a8.txt node side_t.js s8 s9
a9.txt node side_t.js
a10.txt node side_t.js s10 s11 s15
a11.txt node side_t.js s12 s13 s14
a12.txt node side_t.js s16 s17 s18
a13.txt node side_t.js s19 s20 s21
a14.txt node side_t.js s22 s23
a15.txt node side_t.js s24 s25
a16.txt node side_t.js s26 s27
aa.txt node side_t.js s28 s29
ac.txt node side_t.js s30 s31
ad.txt node side_t.js s32 s33
an.txt node alt_look.js s28\ s29\ s30
ao.txt node alt_look.js s31\ s32\ s33
ax.txt node book_t.js
al.txt node alt_look.js
am.txt node alt_look.js s22\ s23\ s24\ s25\ s26\ s27
r7.txt node yb.js
r2.txt node t3.js
r6.txt node lost_t.js
r3.txt node t15.js
r5.txt node pwa_t.js
r4.txt node art_t.js
fl1.txt node flick_t.js m
fl2.txt node flick_t.js l
fl3.txt node flick2_t.js 40
r9.txt node bp2.js
rp.txt node pre_t.js
b8.txt node bg_t.js s8
b9.txt node bg_t.js s9
bb.txt node bg_t.js s18
bc.txt node bg_t.js s21
bd.txt node bg_t.js s22
r8.txt node chk50.js
tri.txt node trio_t.js
ab_ja.txt node ab_t.js ja
ab_en.txt node ab_t.js en
att6.txt node act2_t.js u0
att7.txt node act2_t.js u1
att8.txt node act2_t.js u2
att9.txt node act2_t.js u3
atta.txt node act2_t.js u4
attb.txt node act2_t.js u5
be.txt node bg_t.js u0
bf.txt node bg_t.js u1
bh.txt node bg_t.js u2
bi.txt node bg_t.js u3
bj.txt node bg_t.js u4
bk.txt node bg_t.js u5
b7.txt node bg_t.js t5
bl.txt node bg_t.js s28
bm.txt node bg_t.js s32
E
grep -c OK a5.txt a6.txt a7.txt a8.txt a9.txt a10.txt a11.txt a12.txt a13.txt a14.txt a15.txt a16.txt aa.txt ac.txt ad.txt al.txt am.txt an.txt ao.txt ax.txt b8.txt b9.txt bb.txt bc.txt bd.txt be.txt bf.txt bh.txt bi.txt bj.txt bk.txt bl.txt bm.txt r7.txt r6.txt r3.txt r5.txt r4.txt fl1.txt fl2.txt fl3.txt r9.txt rp.txt act.txt cp1.txt cp2.txt rl1.txt rl2.txt rb.txt b7.txt rn.txt la.txt lp.txt en1.txt en2.txt tri.txt ab_ja.txt ab_en.txt att?.txt
grep -c "overflow 0" r2.txt; tr -d '\n ' < r8.txt | cut -c1-200; echo
grep -HE "NG|ERR|停止" a?.txt a1?.txt b?.txt r?.txt fl?.txt rl?.txt cp?.txt act.txt la.txt lp.txt en1.txt en2.txt tri.txt ab_ja.txt ab_en.txt att?.txt
