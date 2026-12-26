timeout 110 node side_t.js s1 s2 > a5.txt 2>&1 &
timeout 110 node side_t.js s3 s4 > a6.txt 2>&1 &
wait
timeout 170 node side_t.js s5 s6 s7 > a7.txt 2>&1 &
timeout 110 node side_t.js s8 s9 > a8.txt 2>&1 &
wait
timeout 110 node side_t.js > a9.txt 2>&1 &
timeout 110 node side_t.js s10 s11 s15 > a10.txt 2>&1 &
timeout 110 node side_t.js s12 s13 s14 > a11.txt 2>&1 &
wait
timeout 60 node bg_t.js s8 > b8.txt 2>&1 &
timeout 60 node bg_t.js s9 > b9.txt 2>&1 &
wait
timeout 100 node yb.js > r7.txt 2>&1 &
timeout 100 node t3.js > r2.txt 2>&1 &
timeout 100 node lost_t.js > r6.txt 2>&1 &
wait
timeout 100 node t15.js > r3.txt 2>&1 &
timeout 100 node pwa_t.js > r5.txt 2>&1 &
timeout 100 node bp2.js > r9.txt 2>&1 &
timeout 90 node pre_t.js > rp.txt 2>&1 &
timeout 115 node act_t.js > act.txt 2>&1 &
wait
timeout 60 node chk50.js > r8.txt 2>&1 &
timeout 115 node brush_t.js > rb.txt 2>&1 &
timeout 60 node bg_t.js t5 > b7.txt 2>&1 &
timeout 115 node nb_t.js > rn.txt 2>&1 &
wait
for k in t0 t1 t2 t3 t4 t5; do timeout 115 node act2_t.js $k > at$k.txt 2>&1 & done
wait
grep -c OK a5.txt a6.txt a7.txt a8.txt a9.txt a10.txt a11.txt b8.txt b9.txt r7.txt r6.txt r3.txt r5.txt r9.txt rp.txt act.txt rb.txt b7.txt rn.txt att?.txt
grep -c "overflow 0" r2.txt; tr -d '\n ' < r8.txt | cut -c1-200; echo
grep -HE "NG|ERR|停止" a?.txt a1?.txt b?.txt r?.txt act.txt att?.txt
