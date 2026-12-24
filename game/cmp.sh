# sh cmp.sh 回数 ... : 主な組を並列に
N=${1:-40}
for c in '{}' '{"CFG":{"chain":0}}' '{"CFG":{"twist":0}}' '{"CFG":{"chain":0,"twist":0}}'; do for p in greedy smart; do echo "$c|$p"; done; done | xargs -P 4 -d '\n' -I{} sh -c 'x="{}"; timeout 55 node sim.js "${x%|*}" '$N' ${x#*|}' 
