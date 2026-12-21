// Unofficial, worked practice keys for weeks 4-7. Option indices are zero-based.
// Numerical traces were checked independently; official GA keys are not overwritten.
window.SEEK_KEYS = Object.assign(window.SEEK_KEYS || {}, {
  "W04-PA01-Q01": {
    "accept": [
      "1.1,1.2,1.3,2.0,2.1,2.3"
    ],
    "steps": [
      "Step 1 - Read P(a..f)=0.11,0.12,0.13,0.20,0.21,0.23.",
      "Step 2 - Multiply each probability by 10 and retain exactly one decimal place."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q02": {
    "accept": [
      "1,1,1,2,2,2"
    ],
    "steps": [
      "Step 1 - The expectations for 10 throws are 1.1,1.2,1.3,2.0,2.1,2.3.",
      "Step 2 - Round each separately to its nearest integer."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q03": {
    "accept": [
      "9"
    ],
    "steps": [
      "Step 1 - Use the rounded counts 1,1,1,2,2,2.",
      "Step 2 - Their sum is 9, not 10; independent rounding does not preserve population size."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q04": {
    "accept": [
      "6.6,7.2,7.8,12.0,12.6,13.8"
    ],
    "steps": [
      "Step 1 - Multiply P(a..f) by 60.",
      "Step 2 - Write the six expectations with exactly one decimal place."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q05": {
    "accept": [
      "7,7,8,12,13,14"
    ],
    "steps": [
      "Step 1 - The 60-throw expectations are 6.6,7.2,7.8,12.0,12.6,13.8.",
      "Step 2 - Round each to the nearest integer."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q06": {
    "accept": [
      "61"
    ],
    "steps": [
      "Step 1 - The rounded counts are 7,7,8,12,13,14.",
      "Step 2 - Their sum is 61; separate rounding again changes the required total."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA01-Q07": {
    "accept": [
      "1,1,1,2,2,3"
    ],
    "steps": [
      "Step 1 - The cumulative thresholds are 0.11,0.23,0.36,0.56,0.77,1.00.",
      "Step 2 - Assign each r to the first threshold at least as large as r: c,b,d,a,d,e,f,f,e,f.",
      "Step 3 - Count a,b,c,d,e,f: 1,1,1,2,2,3."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q01": {
    "ok": [
      0,
      1
    ],
    "steps": [
      "Step 1 - Follow the pictured cycle F,L,A,M,E,B,I,N,G,O,J,K,H,C,D, returning to F.",
      "Step 2 - Options 0 and 1 are rotations of this cycle; the other sequences use missing edges."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q02": {
    "ok": [
      1
    ],
    "steps": [
      "Step 1 - Record each city's successor in the pictured cycle.",
      "Step 2 - In A..O order the successors are M,I,D,F,B,L,O,C,N,K,H,A,E,G,J."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q03": {
    "ok": [
      2,
      3
    ],
    "steps": [
      "Step 1 - Start with the remaining-city list A..O and encode each visited city's one-based position, deleting it afterward.",
      "Step 2 - F,L,A,M,E,B,I,N,G,O,J,K,H,C,D gives 6,11,1,10,4,1,5,7,3,6,4,4,3,1,1.",
      "Step 3 - The rotation beginning L gives 12,1,11,4,1,6,8,4,7,5,5,4,1,1,1."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q04": {
    "accept": [
      "J,L,E,A,M,B,I,N,G,O,H,C,F,D,K",
      "F,N,I,M,O,J,A,L,K,E,B,G,H,C,D"
    ],
    "steps": [
      "Step 1 - Use positions 6..10: B,I,N,G,O in P1 and J,A,L,K,E in P2.",
      "Step 2 - Keep one segment and copy the other parent's outside positions, resolving duplicate cities through the paired mapping.",
      "Step 3 - The two PMX children are J,L,E,A,M,B,I,N,G,O,H,C,F,D,K and F,N,I,M,O,J,A,L,K,E,B,G,H,C,D."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q05": {
    "accept": [
      "M,J,A,L,K,B,I,N,G,O,E,H,C,F,D",
      "F,M,B,I,N,J,A,L,K,E,G,O,H,C,D"
    ],
    "steps": [
      "Step 1 - Keep positions 6..10 from one parent.",
      "Step 2 - Scan the other parent left to right, deleting the five kept cities, as in the official GA Order Crossover example.",
      "Step 3 - Insert the kept segment between the first five and last five survivors; either resulting child is acceptable."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q06": {
    "accept": [
      "F,N,A,M,E,B,I,L,K,O,J,C,H,D,G",
      "B,L,O,I,M,J,A,N,G,E,H,K,F,C,D"
    ],
    "steps": [
      "Step 1 - Find the position cycles: (1,6,11,13), (2,8), (3,10,5,4,7), (9,12,14,15).",
      "Step 2 - Alternate the contributing parent between successive cycles, following the official GA convention.",
      "Step 3 - This gives F,N,A,M,E,B,I,L,K,O,J,C,H,D,G and its complementary child B,L,O,I,M,J,A,N,G,E,H,K,F,C,D."
    ],
    "confidence": "high",
    "verified": true
  },
  "W04-PA02-Q07": {
    "accept": [
      "6,11,1,10,4,8,1,8,7,3,5,1,2,1,1",
      "2,13,13,8,11,1,5,7,3,6,4,4,3,1,1"
    ],
    "steps": [
      "Step 1 - Encode P1 as 6,11,1,10,4,1,5,7,3,6,4,4,3,1,1.",
      "Step 2 - Encode P2 as 2,13,13,8,11,8,1,8,7,3,5,1,2,1,1.",
      "Step 3 - Exchange the suffixes after position 5; return either child in ordinal form."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q01": {
    "accept": [
      "E,D,F,C,B"
    ],
    "steps": [
      "Step 1 - Compute Manhattan h(A,B,C,D,E,F,G,S)=4,5,6,11,18,10,0,11.",
      "Step 2 - Use f=g+h and revise a seen node when a cheaper path is found.",
      "Step 3 - After S, the next five removals from OPEN are E,D,F,C,B."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q02": {
    "accept": [
      "26,27,30,36,39"
    ],
    "steps": [
      "Step 1 - The next five nodes are E,D,F,C,B with g=8,16,20,30,34.",
      "Step 2 - Add h=18,11,10,6,5 to obtain f=26,27,30,36,39."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q03": {
    "accept": [
      "D,B,G"
    ],
    "steps": [
      "Step 1 - E improves D from g=20 to 16.",
      "Step 2 - F improves B from g=36 to 34.",
      "Step 3 - A improves G from g=44 to 42; revision order is D,B,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q04": {
    "accept": [
      "31,41,44"
    ],
    "steps": [
      "Step 1 - D is first generated from S with f=20+11=31.",
      "Step 2 - B is first generated from D with f=36+5=41.",
      "Step 3 - G is first generated from C with f=44+0=44."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q05": {
    "accept": [
      "S,E,F,C,A,G"
    ],
    "steps": [
      "Step 1 - After the improvements, follow G's parent A, then C,F,E,S.",
      "Step 2 - Reverse the parent chain to obtain S,E,F,C,A,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q06": {
    "accept": [
      "42"
    ],
    "steps": [
      "Step 1 - The returned path is S,E,F,C,A,G.",
      "Step 2 - Sum the edge costs: 8+12+10+6+6=42."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q07": {
    "ok": [
      0
    ],
    "steps": [
      "Step 1 - A* returns a path of cost 42.",
      "Step 2 - An independent uniform-cost/Dijkstra calculation also gives the shortest-path cost 42, so the answer is Yes."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q08": {
    "accept": [
      "S,D,B,G"
    ],
    "steps": [
      "Step 1 - BFS appends unseen children in alphabetical MoveGen order, filtering against OPEN and CLOSED.",
      "Step 2 - D discovers B before the E branch can reach G.",
      "Step 3 - G is reached with parent B, giving S,D,B,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q09": {
    "accept": [
      "S,D,B,G"
    ],
    "steps": [
      "Step 1 - DFS prepends unseen children in alphabetical order and starts S,D,B,C,A.",
      "Step 2 - When C and A are expanded, G is already in OPEN with parent B, so RemoveSeen does not assign it a new parent.",
      "Step 3 - The returned parent chain is S,D,B,G, not the entire inspection sequence."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01-Q10": {
    "accept": [
      "S,D,B,G"
    ],
    "steps": [
      "Step 1 - Best-First orders OPEN using h only.",
      "Step 2 - D has lower h than E; B has lower h than the remaining frontier; G has h=0.",
      "Step 3 - The selected parent chain is S,D,B,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q01": {
    "accept": [
      "E,H,K,L,O"
    ],
    "steps": [
      "Step 1 - Measure Manhattan distance in 5-unit grid tiles.",
      "Step 2 - A* orders OPEN by g+h and updates cheaper paths to seen nodes.",
      "Step 3 - After S, the next five inspected nodes are E,H,K,L,O."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q02": {
    "accept": [
      "110,115,120,125,135"
    ],
    "steps": [
      "Step 1 - For E,H,K,L,O, g=25,55,80,100,105.",
      "Step 2 - Their h-values are 85,60,40,25,30, giving f=110,115,120,125,135."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q03": {
    "accept": [
      "C,J,F"
    ],
    "steps": [
      "Step 1 - E improves C from f=180 to 155.",
      "Step 2 - H improves J from f=155 to 150.",
      "Step 3 - D improves F from f=160 to 145; the revision order is C,J,F."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q04": {
    "accept": [
      "180,155,160"
    ],
    "steps": [
      "Step 1 - C first receives g=80 from S, so f=80+100=180.",
      "Step 2 - J first receives g=90 from E, so f=90+65=155.",
      "Step 3 - F first receives g=125 from L, so f=125+35=160."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q05": {
    "accept": [
      "S,E,H,D,F,G"
    ],
    "steps": [
      "Step 1 - D improves F before G is inspected.",
      "Step 2 - Follow G's final parents F,D,H,E,S.",
      "Step 3 - The path is S,E,H,D,F,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q06": {
    "accept": [
      "150"
    ],
    "steps": [
      "Step 1 - Use S,E,H,D,F,G.",
      "Step 2 - Sum 25+30+30+25+40=150."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q07": {
    "ok": [
      0
    ],
    "steps": [
      "Step 1 - A* returns cost 150.",
      "Step 2 - Independent uniform-cost/Dijkstra search confirms that 150 is the optimal cost, so select Yes."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q08": {
    "accept": [
      "S,C,A,F,G"
    ],
    "steps": [
      "Step 1 - BFS starts with S's children C,E,I,M in alphabetical order.",
      "Step 2 - C first discovers A; A first discovers F; F discovers G.",
      "Step 3 - The resulting shortest-edge-count path is S,C,A,F,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q09": {
    "accept": [
      "S,C,A,D,H,K,O,N,G"
    ],
    "steps": [
      "Step 1 - Use alphabetical DFS with RemoveSeen against both OPEN and CLOSED.",
      "Step 2 - The inspection order is S,C,A,D,H,J,K,O,N,G; J is a dead-end branch in the search tree.",
      "Step 3 - Reconstruct parents, omitting J: S,C,A,D,H,K,O,N,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q10": {
    "accept": [
      "S,M,J,H,K,O,N,G"
    ],
    "steps": [
      "Step 1 - Best-First uses h only: M,P,J,H,K,L,O,N,G after S.",
      "Step 2 - P and L are inspected but are not on G's parent chain.",
      "Step 3 - Reconstruct S,M,J,H,K,O,N,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA01B-Q11": {
    "accept": [
      "195,280,255,150"
    ],
    "steps": [
      "Step 1 - Sum each returned path's road costs, not its heuristic values.",
      "Step 2 - BFS costs 195; DFS costs 280; Best-First costs 255.",
      "Step 3 - A* costs 150; preserve the requested BFS,DFS,Best-First,A* order."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q01": {
    "accept": [
      "12"
    ],
    "steps": [
      "Step 1 - For symmetric TSP, fix one start city to remove rotations.",
      "Step 2 - Identify each cycle with its reversal: (5-1)!/2=12."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q02": {
    "accept": [
      "6"
    ],
    "steps": [
      "Step 1 - Contract the required PQ segment into a block.",
      "Step 2 - Its two orientations cancel reversal equivalence, leaving (5-2)!=6 tours."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q03": {
    "ok": [
      5,
      6,
      7,
      8,
      9
    ],
    "steps": [
      "Step 1 - PQ and PR saturate P; PS and PT cannot be added, and QR would close a premature triangle.",
      "Step 2 - The remaining completable segments are QS,QT,RS,RT,ST."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q04": {
    "accept": [
      "2"
    ],
    "steps": [
      "Step 1 - PQ and PR form the fixed path Q-P-R.",
      "Step 2 - Place S and T between the path endpoints in either order: 2!=2 tours."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q05": {
    "ok": [
      5,
      8,
      9
    ],
    "steps": [
      "Step 1 - PQ and PR saturate P, and excluding RS forces RT.",
      "Step 2 - The only tour is P,Q,S,T,R, returning to P.",
      "Step 3 - The new segments are QS,RT,ST."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q06": {
    "accept": [
      "1"
    ],
    "steps": [
      "Step 1 - The two tours containing PQ and PR are P,Q,S,T,R and P,Q,T,S,R.",
      "Step 2 - The second contains RS and is excluded; one tour remains."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q07": {
    "accept": [
      "4"
    ],
    "steps": [
      "Step 1 - Six tours contain PQ.",
      "Step 2 - Two of those also contain PR; exclude them to obtain 6-2=4."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q08": {
    "ok": [
      2,
      4,
      8,
      9
    ],
    "steps": [
      "Step 1 - Excluding PR and RS leaves R with only QR and RT, so both are forced.",
      "Step 2 - Then Q is saturated and the path Q-P cannot close with PT; PS and ST are forced.",
      "Step 3 - The additional segments are PS,QR,RT,ST."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q09": {
    "accept": [
      "1"
    ],
    "steps": [
      "Step 1 - With PQ included and PR,RS excluded, R must connect to Q and T.",
      "Step 2 - Degree-2 and no-subtour inference force the single tour P,Q,R,T,S."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q10": {
    "ok": [
      0,
      3,
      4,
      7,
      9
    ],
    "steps": [
      "Step 1 - Excluding PR and PS forces PQ and PT; excluding QS and PS forces RS and ST.",
      "Step 2 - The resulting path Q-P-T-S-R must close with QR.",
      "Step 3 - The allowed new segments are PQ,PT,QR,RS,ST."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q11": {
    "accept": [
      "1"
    ],
    "steps": [
      "Step 1 - The exclusions force P's neighbours Q,T and S's neighbours R,T.",
      "Step 2 - QR is the only edge that closes the full five-city cycle, so one tour remains."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q12": {
    "accept": [
      "0"
    ],
    "steps": [
      "Step 1 - PQ,RQ,QS give Q three permanently included neighbours.",
      "Step 2 - A tour has degree exactly two at every city; therefore no tour satisfies the selection."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA02-Q13": {
    "accept": [
      "0"
    ],
    "steps": [
      "Step 1 - PQ,RQ,PR form a closed triangle on P,Q,R.",
      "Step 2 - That premature cycle cannot include S and T, so the number of five-city tours is zero."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q01": {
    "ok": [
      0,
      1,
      2,
      3,
      4
    ],
    "steps": [
      "Step 1 - The supplied notation defines XY and YX as distinct directed edges in one symmetric segment.",
      "Step 2 - Their costs are equal, and a complete N-city tour has N segments and 2N directed edges.",
      "Step 3 - All five statements follow from these definitions."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q02": {
    "ok": [
      1,
      2,
      3
    ],
    "steps": [
      "Step 1 - A search-tree node represents all permanent include/exclude decisions along its root path, not just its last segment label.",
      "Step 2 - Those decisions define a partial or complete solution and the set of tours consistent with it."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q03": {
    "ok": [
      1
    ],
    "steps": [
      "Step 1 - Each city contributes its two cheapest allowed outgoing edges, respecting mandatory segments.",
      "Step 2 - Half their total is a lower bound, hence no greater than any represented tour's cost."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q04": {
    "accept": [
      "0"
    ],
    "steps": [
      "Step 1 - At S0 no segment has yet been permanently included.",
      "Step 2 - Thus none of the initial selected edges is a PI edge."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q05": {
    "accept": [
      "0"
    ],
    "steps": [
      "Step 1 - At S0 no segment has yet been permanently excluded.",
      "Step 2 - Therefore the number of PE edges is zero."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q06": {
    "accept": [
      "10"
    ],
    "steps": [
      "Step 1 - There are N=5 cities and two selected outgoing edges per city.",
      "Step 2 - At the root all 2N=10 selected edges are default edges."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q07": {
    "accept": [
      "1"
    ],
    "steps": [
      "Step 1 - a1 permanently includes only the CB segment.",
      "Step 2 - No additional inclusion is forced yet, so there is one PI segment."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q08": {
    "accept": [
      "2"
    ],
    "steps": [
      "Step 1 - The one PI segment CB consists of CB and BC.",
      "Step 2 - Count the two directed edges separately."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q09": {
    "accept": [
      "0"
    ],
    "steps": [
      "Step 1 - Including CB gives each endpoint only one PI neighbour.",
      "Step 2 - No degree-2 or premature-cycle exclusion follows yet, so there are zero PE edges."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q10": {
    "accept": [
      "8"
    ],
    "steps": [
      "Step 1 - The invariant requires ten selected edges.",
      "Step 2 - CB and BC are permanent; the other 10-2=8 are default edges."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q11": {
    "ok": [
      0,
      1
    ],
    "steps": [
      "Step 1 - Chennai must contribute the PI edge CB at cost 360.",
      "Step 2 - Its cheapest other allowed edge is CG at cost 800."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q12": {
    "ok": [
      0,
      1
    ],
    "steps": [
      "Step 1 - Mumbai has no PI edge at a1.",
      "Step 2 - Its two cheapest outgoing edges are MG=590 and MB=1210; incoming GM and DM do not count as Mumbai's contributions."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q13": {
    "ok": [
      0,
      2
    ],
    "steps": [
      "Step 1 - Bangalore contributes its PI edge BC=360.",
      "Step 2 - Its cheapest other allowed outgoing edge is BG=570."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q14": {
    "ok": [
      2,
      3,
      7
    ],
    "steps": [
      "Step 1 - CB and BG are explicitly PI, making the fixed path C-B-G.",
      "Step 2 - The only two unvisited cities are D,M; they must connect to each other to complete this path into a tour.",
      "Step 3 - Thus the full PI segment set is CB,BG,DM."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q15": {
    "ok": [
      0,
      1,
      5
    ],
    "steps": [
      "Step 1 - B has its two PI neighbours C,G, so BD and BM are excluded.",
      "Step 2 - CG would close the three-city subtour C-B-G, so it too is excluded."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q16": {
    "ok": [
      3,
      4,
      7,
      9
    ],
    "steps": [
      "Step 1 - After human-level inference, CB,BG,DM are PI and BD,BM,CG are PE.",
      "Step 2 - Fill the remaining outgoing slots with the cheapest allowed edges.",
      "Step 3 - The default edges are CM,DG,GM,MG; DM and MD are permanent, not defaults."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q17": {
    "accept": [
      "4740"
    ],
    "steps": [
      "Step 1 - Include the forced segment DM as well as CB and BG.",
      "Step 2 - The two-edge outgoing sums for C,B,G,M,D are 1640,930,1160,2130,3620.",
      "Step 3 - Divide their total by two: 9480/2=4740."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q18": {
    "accept": [
      "2"
    ],
    "steps": [
      "Step 1 - CB and BG create the fixed path C-B-G.",
      "Step 2 - The remaining D,M can connect the endpoints in two orders, giving two distinct tours."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q19": {
    "ok": [
      0,
      2
    ],
    "steps": [
      "Step 1 - b2 includes CB and excludes BG.",
      "Step 2 - The only PI segment is CB, consisting of the directed edges CB and BC."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q20": {
    "ok": [
      1,
      4
    ],
    "steps": [
      "Step 1 - The excluded segment BG contains the directed edges BG and GB.",
      "Step 2 - No other exclusion is forced at b2."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q21": {
    "ok": [
      0,
      2
    ],
    "steps": [
      "Step 1 - After excluding BG, B replaces its outgoing BG edge with BM=1210.",
      "Step 2 - G replaces GB with GC=800; CG is the opposite direction and is not that replacement."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q22": {
    "accept": [
      "4"
    ],
    "steps": [
      "Step 1 - Six tours contain CB.",
      "Step 2 - Two of those also contain BG; excluding BG leaves 6-2=4 tours."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q23": {
    "ok": [
      2,
      3,
      5,
      7,
      8
    ],
    "steps": [
      "Step 1 - At c4, BG and GM are excluded; G can therefore use only GC and GD.",
      "Step 2 - With CB and CG fixed, exclude CD,CM and the premature closing edge BD.",
      "Step 3 - BM and DM are forced, completing PI segments CB,CG,DG,DM,BM."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q24": {
    "ok": [
      0,
      1,
      4,
      6,
      9
    ],
    "steps": [
      "Step 1 - BG and GM are explicitly excluded.",
      "Step 2 - CB and CG saturate C, excluding CD and CM; the path B-C-G-D excludes BD.",
      "Step 3 - The full PE set is BD,BG,CD,CM,GM."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q25": {
    "accept": [
      "1"
    ],
    "steps": [
      "Step 1 - Inference fixes the full cycle B,C,G,D,M.",
      "Step 2 - All five segments are permanent, so c4 represents exactly one tour."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q26": {
    "accept": [
      "5990"
    ],
    "steps": [
      "Step 1 - The fixed tour uses BC=360,CG=800,GD=2080,DM=1540,MB=1210.",
      "Step 2 - Sum 360+800+2080+1540+1210=5990."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q27": {
    "ok": [
      0
    ],
    "steps": [
      "Step 1 - At c3, CB and GM are included and BG is excluded.",
      "Step 2 - The cheapest remaining undecided segment in the supplied ordered list is CG=800.",
      "Step 3 - Hence XY is CG."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q28": {
    "accept": [
      "5724"
    ],
    "steps": [
      "Step 1 - Including CG joins the fixed segments into B-C-G-M, excluding the premature closing segment BM.",
      "Step 2 - Degree-2 inference then forces BD and MD, giving B,C,G,M,D.",
      "Step 3 - Its cost is 360+800+590+1540+2434=5724."
    ],
    "confidence": "high",
    "verified": true
  },
  "W05-PA03-Q29": {
    "accept": [
      "5975"
    ],
    "steps": [
      "Step 1 - Excluding CG, in addition to BG, forces GD; the fixed path M-G-D excludes MD.",
      "Step 2 - The outgoing two-edge sums for C,B,G,M,D are 1640,1570,2670,1800,4270.",
      "Step 3 - The node's lower bound is 11950/2=5975, not the cost of either fully refined tour."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01-Q01": {
    "accept": [
      "S,D,B,G"
    ],
    "steps": [
      "Step 1 - Use the multiplier convention f=g+3h, checked against the official WA* examples.",
      "Step 2 - After S, D has f=53 versus E=62; D generates B=55 and F=58.",
      "Step 3 - B generates G with f=50, so the inspection order is S,D,B,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01-Q02": {
    "accept": [
      "33,53,55,50"
    ],
    "steps": [
      "Step 1 - Use g(S,D,B,G)=0,20,40,50.",
      "Step 2 - Use h(S,D,B,G)=11,11,5,0.",
      "Step 3 - Compute g+3h to obtain 33,53,55,50."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01-Q03": {
    "accept": [
      "S,D,B,G"
    ],
    "steps": [
      "Step 1 - G is generated from B, which is generated from D, which is generated from S.",
      "Step 2 - Reverse the parent chain to obtain S,D,B,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01-Q04": {
    "accept": [
      "50"
    ],
    "steps": [
      "Step 1 - The returned path costs SD+DB+BG=20+20+10=50.",
      "Step 2 - This is worse than the A* optimum 42; weighted A* prioritizes the heuristic more strongly."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q01": {
    "accept": [
      "E,H,K,L"
    ],
    "steps": [
      "Step 1 - Use f=g+2h with Manhattan distance measured in 5-unit tiles.",
      "Step 2 - The inspection order begins S,E,H,K,L.",
      "Step 3 - The requested second through fifth nodes are E,H,K,L."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q02": {
    "accept": [
      "195,175,160,150"
    ],
    "steps": [
      "Step 1 - For E,H,K,L, g=25,55,80,100 and h=85,60,40,25.",
      "Step 2 - Compute g+2h: 195,175,160,150."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q03": {
    "accept": [
      "C,J"
    ],
    "steps": [
      "Step 1 - E improves C from g=80 to 55, changing f from 280 to 255.",
      "Step 2 - H improves J from g=90 to 85, changing f from 220 to 215.",
      "Step 3 - G is found before D can revise F; only C,J are revised."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q04": {
    "accept": [
      "280,220"
    ],
    "steps": [
      "Step 1 - C is first generated by S with f=80+2(100)=280.",
      "Step 2 - J is first generated by E with f=90+2(65)=220."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q05": {
    "accept": [
      "S,E,H,K,O,N,G"
    ],
    "steps": [
      "Step 1 - The inspection sequence is S,E,H,K,L,O,N,G.",
      "Step 2 - L is a side branch; follow G's parents N,O,K,H,E,S.",
      "Step 3 - The returned path is S,E,H,K,O,N,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA01B-Q06": {
    "accept": [
      "160"
    ],
    "steps": [
      "Step 1 - Sum the returned path's costs: 25+30+25+25+30+25=160.",
      "Step 2 - This is above the A* optimal cost 150."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q01": {
    "accept": [
      "B,F"
    ],
    "steps": [
      "Step 1 - The first three inspections are S,E,D.",
      "Step 2 - After generating D's neighbours, the uninspected frontier is B,F; report alphabetically."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q02": {
    "accept": [
      "D,E"
    ],
    "steps": [
      "Step 1 - After S,E,D, S has no neighbour outside CLOSED.",
      "Step 2 - D and E each still have F or B outside CLOSED, so the boundary is D,E."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q03": {
    "accept": [
      "S"
    ],
    "steps": [
      "Step 1 - After S,E,D, both neighbours of S have been inspected.",
      "Step 2 - S is in the kernel, although its protected storage slot is not counted against the four-node capacity."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q04": {
    "accept": [
      "A,B,G"
    ],
    "steps": [
      "Step 1 - The first five inspections are S,E,D,F,C.",
      "Step 2 - After C is expanded, A,B,G remain in OPEN."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q05": {
    "accept": [
      "C,D,F"
    ],
    "steps": [
      "Step 1 - Among the five inspected nodes, C still touches A,B,G; D and F still touch B.",
      "Step 2 - These are precisely the nodes with neighbours outside CLOSED: C,D,F."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q06": {
    "accept": [
      "E,S"
    ],
    "steps": [
      "Step 1 - After S,E,D,F,C, all neighbours of E and S have been inspected.",
      "Step 2 - They form the retained kernel E,S; no deletion is needed."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q07": {
    "accept": [
      "G"
    ],
    "steps": [
      "Step 1 - The first seven inspections are S,E,D,F,C,B,A.",
      "Step 2 - Only G remains uninspected in OPEN."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q08": {
    "accept": [
      "A,B,C"
    ],
    "steps": [
      "Step 1 - A,B,C all have the uninspected goal G as a neighbour.",
      "Step 2 - The other inspected nodes have no neighbours outside CLOSED; boundary is A,B,C."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02-Q09": {
    "accept": [
      "D,E,F,S"
    ],
    "steps": [
      "Step 1 - D,E,F,S have all their neighbours in CLOSED after seven inspections.",
      "Step 2 - The three ordinary kernel nodes fit the four-node capacity, and S uses its protected slot.",
      "Step 3 - Report D,E,F,S alphabetically."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q01": {
    "accept": [
      "B,C,D,I,J,K,M"
    ],
    "steps": [
      "Step 1 - SMGS's first three inspections are S,E,H.",
      "Step 2 - The uninspected generated nodes are B,C,D,I,J,K,M; sort alphabetically."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q02": {
    "accept": [
      "E,H,S"
    ],
    "steps": [
      "Step 1 - After S,E,H, every inspected node still has at least one uninspected neighbour.",
      "Step 2 - Thus all three are boundary nodes: E,H,S."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q03": {
    "accept": [
      "NIL"
    ],
    "steps": [
      "Step 1 - None of S,E,H has all its neighbours in CLOSED.",
      "Step 2 - The kernel is empty, so enter NIL."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q04": {
    "accept": [
      "B,C,D,F,I,J,M,N"
    ],
    "steps": [
      "Step 1 - The first six inspections are S,E,H,K,L,O.",
      "Step 2 - O generates N, while the remaining frontier is B,C,D,F,I,J,M.",
      "Step 3 - Report the union alphabetically."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q05": {
    "accept": [
      "E,H,L,O,S"
    ],
    "steps": [
      "Step 1 - K's neighbours H,L,O have all been inspected.",
      "Step 2 - Every other inspected node still touches an uninspected neighbour.",
      "Step 3 - The boundary is E,H,L,O,S."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q06": {
    "accept": [
      "K"
    ],
    "steps": [
      "Step 1 - After six inspections, all neighbours of K are in CLOSED.",
      "Step 2 - No other inspected node has this property, so the retained kernel is K."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q07": {
    "accept": [
      "A,B,C,I,J,M,N"
    ],
    "steps": [
      "Step 1 - The inspection order is S,E,H,K,L,O,D,F,G; the tie at f=150 selects G before J.",
      "Step 2 - Remove G from OPEN when GoalTest succeeds.",
      "Step 3 - The remaining OPEN nodes are A,B,C,I,J,M,N; this is unchanged by either goal/CLOSED timing convention."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA02B-Q08": {
    "accept": [
      "D,E,F,H,O,S"
    ],
    "steps": [
      "Step 1 - Before G is inspected, CLOSED contains S,E,H,K,L,O,D,F.",
      "Step 2 - With K,L in the kernel, the remaining boundary nodes are D,E,F,H,O,S.",
      "Step 3 - This answer assumes GoalTest succeeds before G is inserted into CLOSED; the supplied GA snapshots do not settle goal-time bookkeeping."
    ],
    "confidence": "medium",
    "verified": false
  },
  "W06-PA02B-Q09": {
    "accept": [
      "K,L"
    ],
    "steps": [
      "Step 1 - When G is found, H,L,O are all neighbours of K and D,F,K,O are all neighbours of L; each set is inspected.",
      "Step 2 - Other expanded nodes still have uninspected neighbours, so the kernel is K,L.",
      "Step 3 - The kernel stays the same whether or not G is inserted into CLOSED at termination."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q01": {
    "accept": [
      "NIL"
    ],
    "steps": [
      "Step 1 - For width 2, the successive improving beams are (S),(M,I),(P,M).",
      "Step 2 - Generating the next layer again gives best h=50, so there is no strict improvement.",
      "Step 3 - Beam Search stops before reaching G; enter NIL."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q02": {
    "accept": [
      "NIL"
    ],
    "steps": [
      "Step 1 - Width-2 Beam Search stops on the (P,M) plateau without a goal.",
      "Step 2 - There is no returned path and hence no path cost; enter NIL."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q03": {
    "ok": [
      2
    ],
    "steps": [
      "Step 1 - Keep the two lowest-h candidates from each generated layer without removing duplicates.",
      "Step 2 - The improving beam sequence is (S)->(M,I)->(P,M)."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q04": {
    "accept": [
      "S,E,H,K,O,N,G"
    ],
    "steps": [
      "Step 1 - Width 3 yields (S)->(M,I,E)->(P,H,M)->(K,P,D)->(L,L,O)->(N,L,O)->(G,N,L).",
      "Step 2 - The goal's ancestry follows E,H,K,O,N from S.",
      "Step 3 - Return S,E,H,K,O,N,G."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q05": {
    "accept": [
      "160"
    ],
    "steps": [
      "Step 1 - The returned path is S,E,H,K,O,N,G.",
      "Step 2 - Sum 25+30+25+25+30+25=160."
    ],
    "confidence": "high",
    "verified": true
  },
  "W06-PA03B-Q06": {
    "ok": [
      3
    ],
    "steps": [
      "Step 1 - Keep duplicates and break equal-h ties alphabetically.",
      "Step 2 - The beams are (S),(M,I,E),(P,H,M),(K,P,D),(L,L,O),(N,L,O),(G,N,L).",
      "Step 3 - This is option 3, using zero-based option indices."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q01": {
    "accept": [
      "48"
    ],
    "steps": [
      "Step 1 - Back up MIN values at d1..d8: 11,48,53,74,23,30,50,45.",
      "Step 2 - Back up MAX values at c1..c4: 48,74,30,50, then MIN values b1=48,b2=30.",
      "Step 3 - The MAX root is max(48,30)=48."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q02": {
    "accept": [
      "C,D,G,H"
    ],
    "steps": [
      "Step 1 - MAX selects b1 at the root, but must retain both replies c1 and c2 at MIN node b1.",
      "Step 2 - MAX then selects d2 under c1 and d4 under c2.",
      "Step 3 - Retain both leaves at each selected MIN node: C,D,G,H."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q03": {
    "accept": [
      "J,L,M,N,O,P"
    ],
    "steps": [
      "Step 1 - Searching b1 establishes root alpha=48; the beta-cut in c2 has already omitted G,H.",
      "Step 2 - In b2, I=25 causes an alpha-cut of J and K=30 causes an alpha-cut of L.",
      "Step 3 - b2 then cannot beat 48, so c4's leaves M,N,O,P are also alpha-pruned."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q04": {
    "accept": [
      "G,H"
    ],
    "steps": [
      "Step 1 - c1 returns 48, making b1's beta bound 48.",
      "Step 2 - c2 reaches alpha=48 after searching d3, triggering a beta-cut before d4.",
      "Step 3 - The skipped d4 leaves are G,H."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q05": {
    "accept": [
      "d2,11,48"
    ],
    "steps": [
      "Step 1 - After d1 is searched, c1 has alpha=11 and beta=+INF.",
      "Step 2 - At d2, evaluating C=48 sets beta=48 while inherited alpha remains 11.",
      "Step 3 - This is the first internal node with both finite bounds: d2,11,48."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q06": {
    "accept": [
      "A,C,I,K"
    ],
    "steps": [
      "Step 1 - The initial SSS* cluster takes every child at MAX and only the leftmost child at MIN.",
      "Step 2 - Choose c1 and c3 at b1,b2, then both their MIN children, then each MIN child's leftmost leaf.",
      "Step 3 - The initial horizon nodes are A,C,I,K."
    ],
    "confidence": "high",
    "verified": true
  },
  "W07-PA01-Q07": {
    "accept": [
      "A,C,D,E,F,I,K"
    ],
    "steps": [
      "Step 1 - The initial LIVE leaves A,C,I,K are evaluated and assigned SOLVED status.",
      "Step 2 - C's bound 48 leads to D, then c2's E and F; these are also assigned SOLVED.",
      "Step 3 - When b1 solves at 48, the root solves and purges the other entries.",
      "Step 4 - Count assignments, not only SOLVED entries later popped: A,C,D,E,F,I,K."
    ],
    "confidence": "high",
    "verified": true
  }
});

window.SEEK_MODULES = Object.assign(window.SEEK_MODULES || {}, {
  "W04-GA4-Q01": "M03",
  "W04-GA4-Q02": "M03",
  "W04-GA4-Q03": "M03",
  "W04-GA4-Q04": "M03",
  "W04-GA4-Q05": "M03",
  "W04-GA4-Q06": "M03",
  "W04-GA4-Q07": "M03",
  "W04-GA4-Q08": "M03",
  "W04-GA4-Q09": "M03",
  "W04-GA4-Q10": "M03",
  "W04-GA4-Q11": "M03",
  "W04-GA4-Q12": "M03",
  "W04-GA4-Q13": "M03",
  "W04-GA4-Q14": "M03",
  "W04-GA4-Q15": "M03",
  "W04-GA4-Q16": "M02",
  "W04-GA4-Q17": "M02",
  "W04-GA4-Q18": "M02",
  "W04-GA4-Q19": "M02",
  "W04-GA4-Q20": "M02",
  "W04-PA01-Q01": "M03",
  "W04-PA01-Q02": "M03",
  "W04-PA01-Q03": "M03",
  "W04-PA01-Q04": "M03",
  "W04-PA01-Q05": "M03",
  "W04-PA01-Q06": "M03",
  "W04-PA01-Q07": "M03",
  "W04-PA02-Q01": "M03",
  "W04-PA02-Q02": "M03",
  "W04-PA02-Q03": "M03",
  "W04-PA02-Q04": "M03",
  "W04-PA02-Q05": "M03",
  "W04-PA02-Q06": "M03",
  "W04-PA02-Q07": "M03",
  "W05-GA5-Q01": "M05",
  "W05-GA5-Q02": "M05",
  "W05-GA5-Q03": "M05",
  "W05-GA5-Q04": "M05",
  "W05-GA5-Q05": "M05",
  "W05-GA5-Q06": "M05",
  "W05-GA5-Q07": "M04",
  "W05-GA5-Q08": "M04",
  "W05-GA5-Q09": "M04",
  "W05-GA5-Q10": "M04",
  "W05-GA5-Q11": "M04",
  "W05-GA5-Q12": "M04",
  "W05-GA5-Q13": "M04",
  "W05-GA5-Q14": "M04",
  "W05-GA5-Q15": "M04",
  "W05-GA5-Q16": "M04",
  "W05-GA5-Q17": "M04",
  "W05-GA5-Q18": "M04",
  "W05-GA5-Q19": "M04",
  "W05-GA5-Q20": "M04",
  "W05-PA01-Q01": "M04",
  "W05-PA01-Q02": "M04",
  "W05-PA01-Q03": "M04",
  "W05-PA01-Q04": "M04",
  "W05-PA01-Q05": "M04",
  "W05-PA01-Q06": "M04",
  "W05-PA01-Q07": "M04",
  "W05-PA01-Q08": "M01",
  "W05-PA01-Q09": "M01",
  "W05-PA01-Q10": "M04",
  "W05-PA01B-Q01": "M04",
  "W05-PA01B-Q02": "M04",
  "W05-PA01B-Q03": "M04",
  "W05-PA01B-Q04": "M04",
  "W05-PA01B-Q05": "M04",
  "W05-PA01B-Q06": "M04",
  "W05-PA01B-Q07": "M04",
  "W05-PA01B-Q08": "M01",
  "W05-PA01B-Q09": "M01",
  "W05-PA01B-Q10": "M04",
  "W05-PA01B-Q11": "M04",
  "W05-PA02-Q01": "M05",
  "W05-PA02-Q02": "M05",
  "W05-PA02-Q03": "M05",
  "W05-PA02-Q04": "M05",
  "W05-PA02-Q05": "M05",
  "W05-PA02-Q06": "M05",
  "W05-PA02-Q07": "M05",
  "W05-PA02-Q08": "M05",
  "W05-PA02-Q09": "M05",
  "W05-PA02-Q10": "M05",
  "W05-PA02-Q11": "M05",
  "W05-PA02-Q12": "M05",
  "W05-PA02-Q13": "M05",
  "W05-PA03-Q01": "M05",
  "W05-PA03-Q02": "M05",
  "W05-PA03-Q03": "M05",
  "W05-PA03-Q04": "M05",
  "W05-PA03-Q05": "M05",
  "W05-PA03-Q06": "M05",
  "W05-PA03-Q07": "M05",
  "W05-PA03-Q08": "M05",
  "W05-PA03-Q09": "M05",
  "W05-PA03-Q10": "M05",
  "W05-PA03-Q11": "M05",
  "W05-PA03-Q12": "M05",
  "W05-PA03-Q13": "M05",
  "W05-PA03-Q14": "M05",
  "W05-PA03-Q15": "M05",
  "W05-PA03-Q16": "M05",
  "W05-PA03-Q17": "M05",
  "W05-PA03-Q18": "M05",
  "W05-PA03-Q19": "M05",
  "W05-PA03-Q20": "M05",
  "W05-PA03-Q21": "M05",
  "W05-PA03-Q22": "M05",
  "W05-PA03-Q23": "M05",
  "W05-PA03-Q24": "M05",
  "W05-PA03-Q25": "M05",
  "W05-PA03-Q26": "M05",
  "W05-PA03-Q27": "M05",
  "W05-PA03-Q28": "M05",
  "W05-PA03-Q29": "M05",
  "W06-GA6-Q01": "M07",
  "W06-GA6-Q02": "M07",
  "W06-GA6-Q03": "M02",
  "W06-GA6-Q04": "M02",
  "W06-GA6-Q05": "M02",
  "W06-GA6-Q06": "M06",
  "W06-GA6-Q07": "M06",
  "W06-GA6-Q08": "M06",
  "W06-GA6-Q09": "M06",
  "W06-GA6-Q10": "M07",
  "W06-GA6-Q11": "M07",
  "W06-GA6-Q12": "M07",
  "W06-GA6-Q13": "M07",
  "W06-GA6-Q14": "M07",
  "W06-GA6-Q15": "M07",
  "W06-GA6-Q16": "M07",
  "W06-GA6-Q17": "M07",
  "W06-GA6-Q18": "M07",
  "W06-PA01-Q01": "M06",
  "W06-PA01-Q02": "M06",
  "W06-PA01-Q03": "M06",
  "W06-PA01-Q04": "M06",
  "W06-PA01B-Q01": "M06",
  "W06-PA01B-Q02": "M06",
  "W06-PA01B-Q03": "M06",
  "W06-PA01B-Q04": "M06",
  "W06-PA01B-Q05": "M06",
  "W06-PA01B-Q06": "M06",
  "W06-PA02-Q01": "M07",
  "W06-PA02-Q02": "M07",
  "W06-PA02-Q03": "M07",
  "W06-PA02-Q04": "M07",
  "W06-PA02-Q05": "M07",
  "W06-PA02-Q06": "M07",
  "W06-PA02-Q07": "M07",
  "W06-PA02-Q08": "M07",
  "W06-PA02-Q09": "M07",
  "W06-PA02B-Q01": "M07",
  "W06-PA02B-Q02": "M07",
  "W06-PA02B-Q03": "M07",
  "W06-PA02B-Q04": "M07",
  "W06-PA02B-Q05": "M07",
  "W06-PA02B-Q06": "M07",
  "W06-PA02B-Q07": "M07",
  "W06-PA02B-Q08": "M07",
  "W06-PA02B-Q09": "M07",
  "W06-PA03B-Q01": "M02",
  "W06-PA03B-Q02": "M02",
  "W06-PA03B-Q03": "M02",
  "W06-PA03B-Q04": "M02",
  "W06-PA03B-Q05": "M02",
  "W06-PA03B-Q06": "M02",
  "W07-GA7-Q01": "M08",
  "W07-GA7-Q02": "M08",
  "W07-GA7-Q03": "M08",
  "W07-GA7-Q04": "M08",
  "W07-GA7-Q05": "M08",
  "W07-GA7-Q06": "M09",
  "W07-GA7-Q07": "M09",
  "W07-GA7-Q08": "M08",
  "W07-GA7-Q09": "M08",
  "W07-GA7-Q10": "M08",
  "W07-GA7-Q11": "M08",
  "W07-GA7-Q12": "M08",
  "W07-GA7-Q13": "M08",
  "W07-GA7-Q14": "M08",
  "W07-GA7-Q15": "M08",
  "W07-GA7-Q16": "M08",
  "W07-GA7-Q17": "M08",
  "W07-GA7-Q18": "M08",
  "W07-GA7-Q19": "M09",
  "W07-GA7-Q20": "M09",
  "W07-PA01-Q01": "M08",
  "W07-PA01-Q02": "M08",
  "W07-PA01-Q03": "M08",
  "W07-PA01-Q04": "M08",
  "W07-PA01-Q05": "M08",
  "W07-PA01-Q06": "M09",
  "W07-PA01-Q07": "M09"
});

