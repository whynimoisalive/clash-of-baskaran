window.EXTRAS = {
  "mock_predicted_2026T3": [
    {
      "qid": "MOCK1-Q1",
      "qnum": 1,
      "module": "M04",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Symbolic A* / BnB Boundary",
      "prompt": "In a 3-node graph (S, A, G), edge costs are k(S,A)=2a, k(A,G)=3a, k(S,G)=b (a>0, b>0, r=a/b). Heuristics are h(S)=b, h(A)=b, h(G)=0. For what range of r = a/b does Branch-and-Bound return S,A,G as the UNIQUE optimal path? (Format: 0<r<val)",
      "accept": [
        "0<r<1/5",
        "0<r<0.2",
        "0 < r < 1/5",
        "0 < r < 0.2"
      ],
      "placeholder": "e.g. 0<r<1/5",
      "hints": [
        "Compare the symbolic cost of S->A->G (2a+3a=5a) against direct S->G (b).",
        "Strict uniqueness requires 5a < b with a,b > 0."
      ],
      "steps": [
        "Step 1 — Path S->A->G costs 2a + 3a = 5a; path S->G costs b.",
        "Step 2 — For S,A,G to be strictly unique optimal, 5a < b => r = a/b < 1/5 (0.2).",
        "Step 3 — Since a>0 and b>0, 0 < r < 1/5."
      ],
      "trap": "Use strict '<' (not '<=') because r=1/5 creates a tie between S,A,G and S,G!"
    },
    {
      "qid": "MOCK1-Q2",
      "qnum": 2,
      "module": "M06",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Monotonicity Failure Check",
      "prompt": "Under the Q1 condition (0 < r < 1/5) on the same graph (k(S,A)=2a, k(A,G)=3a, k(S,G)=b; h(S)=b, h(A)=b, h(G)=0), is h monotone (consistent)? (YES/NO)",
      "accept": [
        "NO"
      ],
      "placeholder": "YES / NO",
      "hints": [
        "Monotonicity requires h(m) <= k(m,n) + h(n) on EVERY directed edge.",
        "Test edge (A, G): is h(A) <= k(A,G) + h(G)?"
      ],
      "steps": [
        "Step 1 — Check edge (S,A): b <= 2a + b (holds). Check edge (S,G): b <= b + 0 (holds).",
        "Step 2 — Check edge (A,G): h(A) = b vs k(A,G) + h(G) = 3a + 0 = 3a.",
        "Step 3 — Since 5a < b, we have 3a < b, so h(A) > k(A,G) + h(G) -> VIOLATES monotonicity!",
        "Final Answer: NO."
      ],
      "trap": "Even if 2 of 3 edges satisfy consistency, a single violated edge breaks monotonicity!"
    },
    {
      "qid": "MOCK1-Q3",
      "qnum": 3,
      "module": "M07",
      "difficulty": "L1",
      "type": "MCQ",
      "marks": "1 mark",
      "twistTag": "Week 6 SMGS KERNEL Pruning",
      "prompt": "In Sparse Memory Graph Search (SMGS) with a monotone heuristic, which nodes can be safely deleted from CLOSED without causing re-expansion back into CLOSED?",
      "options": [
        "All BOUNDARY nodes",
        "All KERNEL nodes whose neighbors are all in CLOSED",
        "All OPEN nodes with f > h(S)",
        "Every node at depth < d/2 regardless of neighbors"
      ],
      "correctIndices": [
        1
      ],
      "hints": [
        "Recall how SMGS splits CLOSED into an outer shell (BOUNDARY) and interior (KERNEL).",
        "Interior nodes with no unclosed neighbors cannot be reached again when h is monotone."
      ],
      "steps": [
        "Step 1 — BOUNDARY nodes keep at least one neighbor outside CLOSED and act as a firewall preventing leakage.",
        "Step 2 — KERNEL nodes have ALL neighbors already in CLOSED.",
        "Step 3 — Under a monotone heuristic, search never leaks back across BOUNDARY, so KERNEL nodes can be safely pruned."
      ],
      "trap": "Deleting BOUNDARY breaks the firewall and causes infinite cycles!"
    },
    {
      "qid": "MOCK1-Q4",
      "qnum": 4,
      "module": "M06",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "IDA* Next Threshold Trace",
      "prompt": "IDA* runs on a tree: S(h=4) has children A(g=2,h=3) and B(g=3,h=2). A has children C(g=5,h=2) and D(g=4,h=2). B has goal child E(g=6,h=0). What are the f-thresholds used in the first THREE iterations of IDA*? (Format: t1,t2,t3)",
      "accept": [
        "4,5,6",
        "4, 5, 6"
      ],
      "placeholder": "e.g. 4,5,6",
      "hints": [
        "Iteration 1 starts at threshold = h(S) = 4.",
        "Each next threshold is the MINIMUM f-value among all nodes pruned in the previous iteration."
      ],
      "steps": [
        "Step 1 — Iter 1 (thresh=4): S(f=4) expanded; A(f=5)>4 and B(f=5)>4 pruned => next thresh = min(5,5) = 5.",
        "Step 2 — Iter 2 (thresh=5): S(4)->A(5) prunes C(7), D(6); B(5) prunes E(6) => next thresh = min(7,6,6) = 6.",
        "Step 3 — Iter 3 (thresh=6): reaches goal E(f=6). Thresholds = 4,5,6."
      ],
      "trap": "Do NOT increment threshold by +1 blindly — ALWAYS take the exact minimum pruned f-value!"
    },
    {
      "qid": "MOCK1-Q5",
      "qnum": 5,
      "module": "M02",
      "difficulty": "L2",
      "type": "MCQ",
      "marks": "1 mark",
      "twistTag": "Sep 2026 Tabu Line 8/10 Swap",
      "prompt": "In the UPDATED Sep 2026 Week 4 Tabu Search pseudocode (Line 8 swapped before Line 10), suppose current state x has best_ever = 12 (maximizing). Neighbor y1 is TABU with score 15; neighbor y2 is NON-TABU with score 11. Which move is selected?",
      "options": [
        "y1 (aspiration overrides tabu because Line 8 checks best_ever FIRST)",
        "y2 (non-tabu always overrides tabu before checking best_ever)",
        "Neither — algorithm terminates immediately",
        "Random tie-break between y1 and y2"
      ],
      "correctIndices": [
        0
      ],
      "hints": [
        "Remember Baskaran's Oct 26, 2026 GMeet announcement about swapping Line 8 and Line 10!",
        "In the Sep 2026 version, beating best_ever (aspiration) is prioritized FIRST."
      ],
      "steps": [
        "Step 1 — Baskaran confirmed [2026-10-26 @ 66:44] that Sep 2026 swapped Lines 8 & 10 so best_ever is preferred FIRST.",
        "Step 2 — y1 has score 15 > 12 = best_ever, triggering aspiration before filtering strictly by non-tabu.",
        "Step 3 — Therefore y1 is selected and best_ever updates to 15."
      ],
      "trap": "Pre-Sep-2026 PYQ notes had Lines 8 & 10 reversed — follow ONLY the Sep 2026 rule!"
    },
    {
      "qid": "MOCK1-Q6",
      "qnum": 6,
      "module": "M05",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "2D Grid TSP Root LB",
      "prompt": "8 cities sit on a 2D Euclidean grid in 2 vertical columns of 4 cities each (adjacent vertical spacing = 1, horizontal gap between columns = 7). What is the TSP BnB root lower bound LB(S0)?",
      "accept": [
        "10"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Compute the 2 shortest incident edges for each of the 4 cities in one column.",
        "Multiply by 2 columns and divide by 2."
      ],
      "steps": [
        "Step 1 — In one 4-city column: top city (1+2=3), middle-top (1+1=2), middle-bottom (1+1=2), bottom (1+2=3) => column sum = 10.",
        "Step 2 — Across 2 identical columns: total = 20.",
        "Step 3 — LB(S0) = 20 / 2 = 10."
      ],
      "trap": "Never forget to divide the total incident sum by 2!"
    },
    {
      "qid": "MOCK1-Q7",
      "qnum": 7,
      "module": "M05",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "TSP Multi-Edge Exclusion",
      "prompt": "On the same 8-city grid (Col 1: A,B,C,D top-to-bottom; Col 2: E,F,G,H top-to-bottom), what is LB(S0, ~BC, ~FG)?",
      "accept": [
        "12"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Which 4 cities lose one of their length-1 neighbors when BC and FG are excluded?",
        "Each of B, C, F, G replaces length-1 with length-2 in the same column."
      ],
      "steps": [
        "Step 1 — Excluding BC and FG removes one length-1 edge from each of B, C, F, G.",
        "Step 2 — Their next cheapest allowed neighbor is 2 units away in the same column (still < 7 gap), so each of those 4 cities increases by +1 (2 -> 3).",
        "Step 3 — New sum = 20 + 4 = 24 => LB = 24 / 2 = 12."
      ],
      "trap": "Don't jump across the 7-unit gap when a 2-unit intra-column edge is still allowed!"
    },
    {
      "qid": "MOCK1-Q8",
      "qnum": 8,
      "module": "M07",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Sequence Alignment Edit Distance",
      "prompt": "In biological Sequence Alignment (Week 6), align X = 'AC' and Y = 'AGC' with costs: match = 0, mismatch = 2, gap = 1. What is the minimum optimal alignment cost?",
      "accept": [
        "1"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Model it as shortest path from (0,0) to (2,3) on a grid: diagonal = match(0)/mismatch(2), right/down = gap(1).",
        "Compare inserting a single gap in X ('A-C' vs 'AGC') against mismatching."
      ],
      "steps": [
        "Step 1 — Aligning 'A-C' with 'AGC' uses: (A,A)=0, (-,G)=1, (C,C)=0 => total cost 1.",
        "Step 2 — Any alignment without a gap cannot match lengths 2 and 3, so at least 1 gap (cost >= 1) is unavoidable.",
        "Final Answer: 1."
      ],
      "trap": "Check whether the problem minimizes COST (penalty) or maximizes SCORE (similarity)!"
    },
    {
      "qid": "MOCK1-Q9",
      "qnum": 9,
      "module": "M08",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Symbolic Even k-Ply Minimax",
      "prompt": "Consider a complete binary game tree of EVEN depth k (root = MAX, alternating MAX/MIN) whose 2^k leaves are numbered 1, 2, 3, ..., 2^k from left to right. What is the exact minimax value of the root in terms of k? (Test k=2, 4!)",
      "accept": [
        "(2^(k+1)+1)/3",
        "(2**(k+1)+1)/3",
        "(2^(k+1) + 1)/3"
      ],
      "placeholder": "e.g. (2^(k+1)+1)/3",
      "hints": [
        "Test small even k: k=2 gives leaves [1,2,3,4] -> max(min(1,2), min(3,4)) = 3! Now compute k=4 -> 11!",
        "Look at 3, 11, 43: multiply each by 3 -> 9, 33, 129 = 2^3+1, 2^5+1, 2^7+1!"
      ],
      "steps": [
        "Step 1 — k=2: leaves [1,2,3,4] -> MIN gives [1,3] -> MAX gives 3.",
        "Step 2 — k=4: leaves 1..16 -> MIN gives [1,3,5,7,9,11,13,15] -> MAX gives [3,7,11,15] -> MIN gives [3,11] -> MAX gives 11.",
        "Step 3 — Pattern: 3*3 = 9 = 2^3+1; 3*11 = 33 = 2^5+1; 3*43 = 129 = 2^7+1 => (2^(k+1) + 1) / 3.",
        "Final Answer: (2^(k+1)+1)/3."
      ],
      "trap": "NEVER guess GP formulas in your head — ALWAYS compute k=2 and k=4 on rough paper and plug back in!"
    },
    {
      "qid": "MOCK1-Q10",
      "qnum": 10,
      "module": "M08",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Mid-Flight Alpha-Beta Window",
      "prompt": "Mid-flight Alpha-Beta: MAX node M is called with window (alpha=12, beta=20). M has 3 MIN children left-to-right: MIN1 (leaves A=15, B=9, C=14), MIN2 (leaves D=22, E=25), MIN3 (leaves F=10, G=30). Which leaves are PRUNED (never evaluated)? (Format: A,B,C)",
      "accept": [
        "C,F,G",
        "C, F, G"
      ],
      "placeholder": "e.g. C,F,G",
      "hints": [
        "Do NOT reset (alpha,beta) to (-inf,+inf) — pass (12,20) directly into MIN1!",
        "At MIN1: B=9 lowers beta to 9 <= 12 -> alpha-cut prunes C! Then watch what MIN2 returns to M."
      ],
      "steps": [
        "Step 1 — M(12,20) -> MIN1(12,20): A=15 sets beta=15; B=9 sets beta=9 <= alpha=12 => ALPHA-CUT prunes C! MIN1 returns 9; M keeps alpha=12.",
        "Step 2 — M(12,20) -> MIN2(12,20): D=22 keeps beta=20; E=25 keeps beta=20. MIN2 returns 20 to M.",
        "Step 3 — M updates alpha = max(12, 20) = 20 >= beta=20 => BETA-CUT at M prunes entire MIN3 subtree (leaves F and G)!",
        "Final Answer: C,F,G."
      ],
      "trap": "Remember: equality alpha = beta = 20 DOES trigger a cutoff in Alpha-Beta!"
    },
    {
      "qid": "MOCK1-Q11",
      "qnum": 11,
      "module": "M09",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Mid-Flight Pure Iterative SSS*",
      "prompt": "Mid-flight pure iterative SSS*: OPEN currently holds ONLY (M, LIVE, 15) where M is a MAX node with 2 MIN children: MIN1 (leaves A=18, B=10) and MIN2 (leaves C=12, D=20). Using DFS tie-breaking, which leaf is the FIRST leaf to be POPPED in SOLVED state?",
      "accept": [
        "A"
      ],
      "placeholder": "Enter leaf letter",
      "hints": [
        "Expand M(LIVE,15) -> push BOTH MIN1 and MIN2 LIVE(15). Expand MIN1 -> push LEFTMOST child A(LIVE,15).",
        "When A is popped LIVE(15), its new h is min(15, 18) = 15 (NOT 18!), so (A, SOLVED, 15) stays at the top of OPEN under DFS tie-breaking!"
      ],
      "steps": [
        "Step 1 — Pop (M, LIVE, 15) -> push (MIN1, LIVE, 15), (MIN2, LIVE, 15).",
        "Step 2 — DFS tie-break pops (MIN1, LIVE, 15) -> push leftmost child (A, LIVE, 15).",
        "Step 3 — Pop (A, LIVE, 15) -> leaf update h = min(15, 18) = 15 -> push (A, SOLVED, 15) ahead of (MIN2, LIVE, 15) by DFS order.",
        "Step 4 — Next pop is (A, SOLVED, 15)!",
        "Final Answer: A."
      ],
      "trap": "NEVER set h = 18 at leaf A — SSS* ALWAYS caps leaf evaluation at min(current_h, eval(leaf)) = min(15, 18) = 15!"
    },
    {
      "qid": "MOCK1-Q12",
      "qnum": 12,
      "module": "M13",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "AO* DAG Expanded-Parents-Only Trap",
      "prompt": "AO* on an AND-OR DAG: Start S (OR, already expanded) has children B (edge=2, h=6, unexpanded) and C (edge=1, h=4, unexpanded). Expanding C gives OR-children J (edge=2, h=3) and K (edge=4, primitive h=8). Expanding J gives primitive L (edge=6, h=0). In the underlying DAG, B ALSO has an edge to J (edge=2) and primitive M (edge=3, h=10). Give the exact sequence of S-values after EACH node expansion (excluding initial S=5). (Format: v1,v2,v3)",
      "accept": [
        "6,8,9",
        "6, 8, 9"
      ],
      "placeholder": "e.g. 6,8,9",
      "hints": [
        "CRITICAL DAG RULE: When J updates from 3 to 6, B is NOT expanded yet — so J propagates ONLY to C, NOT to B!",
        "Trace all 3 expansions in order: (1) Expand C, (2) Expand J, (3) Expand B."
      ],
      "steps": [
        "Step 1 — Init: S->B = 2+6 = 8; S->C = 1+4 = 5 (marked). Expand C -> children J(2+3=5), K(4+8=12). C updates to 5 => S = min(8, 1+5) = 6. (v1 = 6)",
        "Step 2 — Expand J -> primitive L(6+0=6, SOLVED). J becomes 6 (SOLVED). Propagate ONLY to ALREADY-EXPANDED parent C (NOT unexpanded B!): C = min(2+6=8, 12) = 8 (SOLVED). Now S = min(2+6=8 [via B], 1+8=9 [via C]) = 8! S switches to B! (v2 = 8)",
        "Step 3 — Expand B -> J(2+6=8 SOLVED) | M(3+10=13 SOLVED). B becomes 8 (SOLVED) => S = min(2+8=10, 1+8=9) = 9 (switches back to C, SOLVED!). (v3 = 9)",
        "Final Answer: 6,8,9."
      ],
      "trap": "If you leaked J's update into unexpanded B at Step 2, you got '6,9' and missed expanding B — Baskaran specifically called this out in [2026-08-31 @ 90:04]!"
    },
    {
      "qid": "MOCK1-Q13",
      "qnum": 13,
      "module": "M13",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "AO* Expansion Order",
      "prompt": "In the Q12 AO* DAG run above, what is the exact order of nodes expanded AFTER S? (Format: X,Y,Z)",
      "accept": [
        "C,J,B",
        "C, J, B"
      ],
      "placeholder": "e.g. C,J,B",
      "hints": [
        "Follow the marked best connector from S at each step.",
        "Remember: primitive nodes (L, K, M) are already SOLVED and NEVER expanded!"
      ],
      "steps": [
        "Step 1 — Initially S->C is marked => expand C.",
        "Step 2 — Marked path S->C->J => expand J (L is primitive, so J becomes SOLVED).",
        "Step 3 — Because unexpanded B still looks like S->B=8 < S->C=9, S switches to B => expand B (terminates at S=9).",
        "Final Answer: C,J,B."
      ],
      "trap": "Never include primitive leaf L in the expanded list!"
    },
    {
      "qid": "MOCK1-Q14",
      "qnum": 14,
      "module": "M13",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "AO* Heuristic Admissibility",
      "prompt": "In the Q12 AO* DAG, is the initial heuristic h admissible? (YES/NO)",
      "accept": [
        "YES"
      ],
      "placeholder": "YES / NO",
      "hints": [
        "Check h(n) <= h*(n) for EVERY node: S, B, C, J, K, L, M."
      ],
      "steps": [
        "Step 1 — True optimal costs h*: L=0, K=8, M=10, J=6, C=8, B=8, S=9.",
        "Step 2 — Initial h: L=0<=0, K=8<=8, M=10<=10, J=3<=6, C=4<=8, B=6<=8, S=5<=9.",
        "Step 3 — Every node satisfies h(n) <= h*(n) => YES, admissible."
      ],
      "trap": "Always check ALL nodes in the graph, not just nodes on the final solution!"
    },
    {
      "qid": "MOCK1-Q15",
      "qnum": 15,
      "module": "M14",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Multi-Cycle Math Rete Archetype",
      "prompt": "Multi-Cycle Rete: WM starts with (n 1) and (sum 0). R1: IF (n ?x) & (?x <= 3) & (sum ?s) THEN delete(n ?x), delete(sum ?s), add(n ?x+1), add(sum ?s+?x). R2: IF (n ?x) & (?x > 3) & (sum ?s) THEN add(done ?s). Using Refractoriness, how many TOTAL rule firings occur before the system halts, and what is the final value in (done ?v)? (Format: firings,value)",
      "accept": [
        "4,6",
        "4, 6"
      ],
      "placeholder": "e.g. 4,6",
      "hints": [
        "Trace every Match-Resolve-Act cycle cleanly from (n 1, sum 0).",
        "R1 fires for x=1, 2, 3; then R2 fires ONCE for x=4 and Refractoriness halts the loop."
      ],
      "steps": [
        "Step 1 — Cycle 1 (R1): n=1, sum=0 -> n=2, sum=1.",
        "Step 2 — Cycle 2 (R1): n=2, sum=1 -> n=3, sum=3.",
        "Step 3 — Cycle 3 (R1): n=3, sum=3 -> n=4, sum=6.",
        "Step 4 — Cycle 4 (R2): n=4 > 3 -> adds (done 6). Refractoriness prevents R2 re-firing on the same WMEs -> HALT! Total firings = 4, value = 6.",
        "Final Answer: 4,6."
      ],
      "trap": "Don't forget to count R2's final firing (4 total, not 3)!"
    },
    {
      "qid": "MOCK1-Q16",
      "qnum": 16,
      "module": "M14",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Option-Less Rete Specificity",
      "prompt": "Cycle-1 Rete Conflict Set contains: (R1, 102, 105) [2 LHS conditions], (R2, 101, 103, 104) [3 LHS conditions], and (R3, 105, 106) [2 LHS conditions]. Which tuple wins under SPECIFICITY? (Format: Rx,w1,w2...)",
      "accept": [
        "R2,101,103,104",
        "R2, 101, 103, 104"
      ],
      "placeholder": "e.g. R2,101,103,104",
      "hints": [
        "Specificity ignores WME timestamps completely and picks the rule with the MOST LHS condition elements/tests."
      ],
      "steps": [
        "Step 1 — Count LHS conditions: R1 has 2, R2 has 3, R3 has 2.",
        "Step 2 — R2 has the highest specificity (3 > 2), regardless of having older timestamps (101..104).",
        "Final Answer: R2,101,103,104."
      ],
      "trap": "Never mix up Recency (timestamps) with Specificity (number of LHS tests)!"
    },
    {
      "qid": "MOCK1-Q17",
      "qnum": 17,
      "module": "M14",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Option-Less Rete Recency",
      "prompt": "For the SAME conflict set {(R1, 102, 105), (R2, 101, 103, 104), (R3, 105, 106)}, which tuple wins under RECENCY? (Format: Rx,w1,w2...)",
      "accept": [
        "R3,105,106",
        "R3, 105, 106"
      ],
      "placeholder": "e.g. R3,105,106",
      "hints": [
        "Sort each tuple's WME timestamps descending and compare lexicographically."
      ],
      "steps": [
        "Step 1 — Sorted descending timestamps: R1=(105,102), R2=(104,103,101), R3=(106,105).",
        "Step 2 — Highest max timestamp is 106 -> R3,105,106 wins!",
        "Final Answer: R3,105,106."
      ],
      "trap": "If two tuples tie on max timestamp, break ties using their 2nd highest timestamp (NOT their sum!)."
    },
    {
      "qid": "MOCK1-Q18",
      "qnum": 18,
      "module": "M11",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Open Goal + Threat Count",
      "prompt": "In a POP partial plan: A0 adds {p, q}. Action X needs {p, r}, adds {s}, deletes {q}. Action Y needs {q}, adds {t}. A_inf needs {s, t}. Current causal links: A0--p-->X, A0--q-->Y, X--s-->A_inf, Y--t-->A_inf. No other ordering links exist. Enter: (open_goals,threats) (Format: INT,INT)",
      "accept": [
        "1,1",
        "1, 1"
      ],
      "placeholder": "e.g. 1,1",
      "hints": [
        "Check every precondition of X, Y, and A_inf for unlinked open goals.",
        "Check if X deletes q of A0--q-->Y while unordered relative to Y."
      ],
      "steps": [
        "Step 1 — Open goals: X's p is linked, Y's q is linked, A_inf's s & t are linked; ONLY X's precondition r has no causal link => 1 open goal.",
        "Step 2 — Threats: X deletes q, and X is currently unordered with respect to A0--q-->Y => 1 threat (resolvable by Demotion in L8.7: Y < X!).",
        "Final Answer: 1,1."
      ],
      "trap": "Promotion (X < A0, advancing before A0) is impossible since A0 precedes all actions — Demotion (Y < X, delaying X after Y per L8.7) is the sole valid fix!"
    },
    {
      "qid": "MOCK1-Q19",
      "qnum": 19,
      "module": "M11",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Parallel Makespan (Excl. A0/A_inf)",
      "prompt": "A complete valid POP plan has dummy A0, A_inf and 5 real actions {U, V, W, X, Y} with minimal ordering constraints: U < W, V < W, W < X, W < Y (and A0 before all, A_inf after all). What is its parallel makespan?",
      "accept": [
        "3"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Makespan = length (number of REAL actions) of the longest directed chain from A0 to A_inf, EXCLUDING A0 and A_inf!",
        "U & V can run in parallel (step 1), then W (step 2), then X & Y in parallel (step 3)."
      ],
      "steps": [
        "Step 1 — Longest chains of real actions: U -> W -> X (length 3), V -> W -> Y (length 3).",
        "Step 2 — Exclude dummy actions A0 and A_inf!",
        "Final Answer: 3."
      ],
      "trap": "NEVER count A0/A_inf (would falsely give 5) and NEVER count total actions (5) when parallel execution is allowed!"
    },
    {
      "qid": "MOCK1-Q20",
      "qnum": 20,
      "module": "M12",
      "difficulty": "L2",
      "type": "MSQ",
      "marks": "1 mark",
      "twistTag": "GraphPlan Action Mutex Rules",
      "prompt": "In GraphPlan layer Ak, which pairs of actions (a, b) are GUARANTEED to be mutex? (Select ALL that apply)",
      "options": [
        "Action a deletes a proposition p that action b adds (Inconsistent Effects)",
        "Action a deletes a precondition of action b (Interference)",
        "A precondition of a is mutex with a precondition of b in P_{k-1} (Competing Needs)",
        "Action a and action b share the same precondition p, and NEITHER deletes p"
      ],
      "correctIndices": [
        0,
        1,
        2
      ],
      "hints": [
        "Recall the exact 3 formal action mutex conditions in GraphPlan.",
        "Two actions merely reading (requiring) the same proposition without deleting it can run concurrently!"
      ],
      "steps": [
        "Step 1 — A (Inconsistent Effects), B (Interference), and C (Competing Needs) are the exact 3 GraphPlan action mutex conditions.",
        "Step 2 — D is FALSE: sharing a non-deleted precondition does NOT make two actions mutex (that's why No-Op(p) and a non-deleting consumer of p can coexist!).",
        "Final Answer: A, B, C."
      ],
      "trap": "Students wrongly assume two actions needing the same precondition are always mutex — only if one DELETES it (Interference)!"
    },
    {
      "qid": "MOCK1-Q21",
      "qnum": 21,
      "module": "M12",
      "difficulty": "L2",
      "type": "SUBJ",
      "marks": "1 mark",
      "twistTag": "64-Word Subjective: GraphPlan Level-Off",
      "prompt": "State the exact condition for a GraphPlan planning graph to level off, and explain why checking proposition equality alone (P_k = P_{k+1}) is insufficient. (Max 64 words)",
      "modelAnswer": "A planning graph levels off at layer k when two consecutive proposition layers have identical proposition sets (Pk = Pk+1) AND identical proposition mutex pairs. Checking Pk = Pk+1 alone is insufficient because mutex pairs can continue shrinking monotonically in later layers, enabling previously mutex goals or action preconditions to become mutex-free and allowing a valid plan at a deeper layer.",
      "keywords": [
        "identical proposition",
        "identical",
        "mutex",
        "shrink",
        "monotonically",
        "mutex-free"
      ],
      "hints": [
        "Include BOTH conditions for level-off.",
        "Explain what can still change even after all propositions have appeared."
      ],
      "steps": [
        "Step 1 — Level-off requires Pk = Pk+1 AND Mutex(Pk) = Mutex(Pk+1).",
        "Step 2 — Even after all reachable propositions appear, mutexes still shrink monotonically until fixed point; stopping early could miss a valid plan!"
      ],
      "trap": "Exceeding 64 words or omitting mutex-pair equality costs marks!"
    },
    {
      "qid": "MOCK1-Q22",
      "qnum": 22,
      "module": "M15",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Model-Based Diagnosis Minimal Hitting Sets",
      "prompt": "In Model-Based Diagnosis (Week 11), observed discrepancies yield exactly three minimal conflict sets: {M1, A1}, {M2, A1}, and {M1, M3}. How many MINIMAL DIAGNOSES exist? (Enter an integer)",
      "accept": [
        "3"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "A minimal diagnosis is a MINIMAL HITTING SET intersecting every conflict set.",
        "Check if any single component hits all 3; if not, test all pairs!"
      ],
      "steps": [
        "Step 1 — Size-1 sets: A1 misses {M1,M3}; M1 misses {M2,A1}; M2 & M3 miss multiple => 0 size-1 diagnoses.",
        "Step 2 — Size-2 sets hitting all 3: {M1, A1} (hits all 3), {M1, M2} (hits all 3), {M3, A1} (hits all 3).",
        "Step 3 — All size-3 sets are supersets of these 3 => exactly 3 minimal diagnoses.",
        "Final Answer: 3."
      ],
      "trap": "Don't forget {M1, M2} or {M3, A1} — enumerate pairs systematically!"
    },
    {
      "qid": "MOCK1-Q23",
      "qnum": 23,
      "module": "M15",
      "difficulty": "L1",
      "type": "MCQ",
      "marks": "1 mark",
      "twistTag": "CSP 3-Consistency vs Arc Consistency",
      "prompt": "A 3-variable CSP has X, Y, Z each with domain {0, 1} and binary constraints X != Y, Y != Z, X != Z (3-coloring a triangle with 2 colors). Which statement is TRUE?",
      "options": [
        "The CSP is 2-consistent (arc consistent) AND has a valid solution",
        "The CSP is 2-consistent (arc consistent), NOT 3-consistent, and has NO solution",
        "The CSP is NOT 2-consistent, so AC-3 immediately wipes out all domains",
        "The CSP is 3-consistent and has 2 solutions"
      ],
      "correctIndices": [
        1
      ],
      "hints": [
        "Check arc consistency: for X=0, does Y have a valid value != 0? Yes (Y=1)! Check all pairs.",
        "Now try extending (X=0, Y=1) to Z with Z != X and Z != Y!"
      ],
      "steps": [
        "Step 1 — Every value in {0,1} has a different value in every neighbor's domain => 2-consistent (AC-3 deletes NOTHING!).",
        "Step 2 — For consistent pair (X=0, Y=1), NO value in Z={0,1} satisfies both Z!=0 and Z!=1 => FAILS 3-consistency (path consistency) and has 0 solutions!",
        "Final Answer: B."
      ],
      "trap": "Classic Baskaran exam concept: Arc consistency (2-consistency) is NOT sufficient to detect unsolvable triangles!"
    },
    {
      "qid": "MOCK1-Q24",
      "qnum": 24,
      "module": "M16",
      "difficulty": "L2",
      "type": "MSQ",
      "marks": "1 mark",
      "twistTag": "Waltz Restricted Catalog & Virtual T",
      "prompt": "Select ALL TRUE statements about the CS3003 Waltz Line-Labeling exam procedure (per Baskaran S's GMeets):",
      "options": [
        "T-junctions are virtual junctions (no physical 3D vertex dot) yet still impose CSP constraints",
        "You may mirror-flip an L-junction catalog entry out of the page to match the drawing",
        "Starting constraint propagation at W (Arrow) or Y (Fork) junctions minimizes branching (3 choices vs 6 for L)",
        "Under the restricted 4-type T-junction exam catalog, failing to match any of those 4 forces NO SOLUTION"
      ],
      "correctIndices": [
        0,
        2,
        3
      ],
      "hints": [
        "Recall the 4 Waltz traps from Baskaran's April/Aug/Sep 2026 GMeets!",
        "Can L1 ever be flipped out of the page into L4?"
      ],
      "steps": [
        "Step 1 — A is TRUE: T-junctions are virtual (omitted dot) and still act as CSP junctions.",
        "Step 2 — B is FALSE: ONLY 2D in-plane rotation is legal — NEVER mirror-flip out of the page!",
        "Step 3 — C is TRUE: W and Y have only 3 catalog entries (MRV!) vs 6 for L.",
        "Step 4 — D is TRUE: Restricted 4-type T catalog forces NO SOLUTION if none of the 4 match.",
        "Final Answer: A, C, D."
      ],
      "trap": "Never mirror-flip a catalog junction — rotate ONLY within the 2D plane of the paper!"
    },
    {
      "qid": "MOCK1-Q25",
      "qnum": 25,
      "module": "M16",
      "difficulty": "L2",
      "type": "SUBJ",
      "marks": "1 mark",
      "twistTag": "64-Word Subjective: FC vs MAC",
      "prompt": "Distinguish between Forward Checking (FC) and Full Lookahead (MAC) during CSP backtracking search. (Max 64 words)",
      "modelAnswer": "After assigning Xi = v, Forward Checking checks arc consistency only from Xi to its immediate unassigned neighbors, pruning inconsistent values and backtracking immediately on any domain wipe-out. Full Lookahead (MAC) propagates arc consistency (AC-3) transitively across all remaining unassigned variable pairs, spending more time per search node to detect dead ends much earlier.",
      "keywords": [
        "immediate",
        "unassigned neighbors",
        "wipe-out",
        "AC-3",
        "transitively",
        "dead ends"
      ],
      "hints": [
        "Contrast local 1-step neighbor filtering (FC) vs transitive AC-3 across all unassigned pairs (MAC)."
      ],
      "steps": [
        "Step 1 — FC filters only arcs (Xj, Xi) for unassigned neighbors Xj of Xi.",
        "Step 2 — MAC runs full AC-3 across all unassigned pairs (Xj, Xk)."
      ],
      "trap": "Keep it crisp and <=64 words!"
    }
  ],
  "traps_32": [
    {
      "id": 1,
      "week": "W2",
      "module": "M01",
      "title": "CLOSED List = Haskell Head-to-Tail Order",
      "source": "[2026-10-19 @ 85:20]",
      "rule": "New popped nodes are prepended to the HEAD (left) of CLOSED. If BFS visits S,A,C,B,D,E, then CLOSED (head-to-tail) = E,D,B,C,A,S — NOT S,A,C,B,D,E!",
      "checkQ": "BFS pops nodes in order S, A, B, G. What is CLOSED (head-to-tail)?",
      "checkAns": "G,B,A,S"
    },
    {
      "id": 2,
      "week": "W2",
      "module": "M01",
      "title": "CS3003 DFS ≠ PDSA DFS",
      "source": "[2026-10-19 @ 11:16]",
      "rule": "CS3003 DFS runs RemoveSeen(children, OPEN ∪ CLOSED) UPON GENERATION and prepends surviving children in MoveGen order to OPEN — never re-pushing a node already in OPEN!",
      "checkQ": "If node C is already waiting in OPEN and DFS generates C again from A, does CS3003 DFS push a duplicate C onto OPEN? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 3,
      "week": "W2",
      "module": "M01",
      "title": "SimpleSearch2 Finds a GOAL, Not a PATH",
      "source": "[2025-01-29 @ 55:00]",
      "rule": "SimpleSearch2 adds a CLOSED list (so it terminates on finite graphs), but stores bare nodes instead of (node, parent) pairs — so it CANNOT reconstruct the solution path!",
      "checkQ": "Can SimpleSearch2 reconstruct the path to the goal? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 4,
      "week": "W2",
      "module": "M01",
      "title": "State Space vs Reachable Subspace vs Directed Games",
      "source": "[2026-10-19 @ 18:48]",
      "rule": "8-Puzzle has 9! states in 2 disjoint components; Rubik's Cube has 12 disjoint components. Chess & Tic-Tac-Toe are DIRECTED state spaces because player turns alternate!",
      "checkQ": "How many disjoint connected components does the 8-Puzzle state space have?",
      "checkAns": "2"
    },
    {
      "id": 5,
      "week": "W2",
      "module": "M01",
      "title": "Course Time/Space Complexity Convention",
      "source": "[2025-01-22 @ 33:00]",
      "rule": "In CS3003: Time = |CLOSED| (expanded nodes), Space = |OPEN| (frontier). Search is MEMORY-BOUND, not compute-bound!",
      "checkQ": "In CS3003, which list measures Space complexity? (OPEN / CLOSED)",
      "checkAns": "OPEN"
    },
    {
      "id": 6,
      "week": "W2",
      "module": "M01",
      "title": "Format Placeholder ≠ Answer Length",
      "source": "[2026-10-26 @ 18:28]",
      "rule": "'Format: X,Y,Z' or 'X,17' demonstrates punctuation syntax ONLY — NEVER truncate your node sequence to 3 nodes!",
      "checkQ": "If Format says A,B,C and your true path has 5 nodes, should you enter all 5? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 7,
      "week": "W3-4",
      "module": "M02",
      "title": "BREAKING SEP 2026 TABU SEARCH LINE 8/10 SWAP!",
      "source": "[2026-10-26 @ 66:44]",
      "rule": "In Sep 2026 Week 4 PDF, Line 8 (best_ever aspiration check) was swapped BEFORE Line 10! Pre-Sep-2026 PYQ traces fail when aspiration triggers. Always check best_ever FIRST!",
      "checkQ": "In the Sep 2026 Tabu Search pseudocode, is best_ever checked BEFORE or AFTER Line 10?",
      "checkAns": "BEFORE"
    },
    {
      "id": 8,
      "week": "W3-4",
      "module": "M02",
      "title": "Voronoi Eviction in Beam Search & Iterated HC",
      "source": "[2026-10-26 @ 40:24]",
      "rule": "Even if every Voronoi basin (including global optimum G) gets a start state, Beam Search can evict G's basin in Round 1 if another basin has B better neighbors! Nothing guarantees global optimum.",
      "checkQ": "Does putting 1 start state in every Voronoi basin guarantee Beam Search finds the global optimum? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 9,
      "week": "W3-4",
      "module": "M04",
      "title": "Best-First Search h(n) Can Rise (Non-Monotonic)",
      "source": "[2026-10-26 @ 25:00]",
      "rule": "When Best-First hits a dead end, it JUMPS to another branch on OPEN whose h(n) may be HIGHER than the dead-end's h. Best-First jumps; DFS backtracks.",
      "checkQ": "Can h(n) of popped nodes increase during Best-First Search? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 10,
      "week": "W3-4",
      "module": "M02",
      "title": "Configuration vs Planning & Constructive vs Perturbative",
      "source": "[2026-10-30 @ 60:18]",
      "rule": "Planning = path is the solution (8-puzzle, Blocks World). Configuration = state itself is the solution (SAT, N-Queens, TSP). TSP Savings uses exact n-2 merges and negative savings ARE possible!",
      "checkQ": "How many merges does the TSP Savings constructive algorithm perform on n cities?",
      "checkAns": "n-2"
    },
    {
      "id": 11,
      "week": "W3-4",
      "module": "M02",
      "title": "Back-Edges Across Alternate Levels",
      "source": "[2026-10-26 @ 73:24]",
      "rule": "Both 8-Puzzle and 1-bit-flip SAT are bipartite / have back-edges skipping 1 level (grandchild -> grandparent, parity-preserving).",
      "checkQ": "In 1-bit-flip SAT, can two states at the exact same Hamming distance have an edge between them? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 12,
      "week": "W4-5",
      "module": "M05",
      "title": "TSP Tour Notation & Alphabetical Direction",
      "source": "[2026-10-30 @ 08:44]",
      "rule": "Do NOT repeat the start city at the end (write A,B,D,C,E — NOT A,B,D,C,E,A). From base city A, go to the alphabetically smaller adjacent city first. Write edges alphabetically (BC, never CB).",
      "checkQ": "For 5-city tour A-C-D-E-B-A starting at A, which direction is canonical? (A,B,E,D,C or A,C,D,E,B)",
      "checkAns": "A,B,E,D,C"
    },
    {
      "id": 13,
      "week": "W5",
      "module": "M05",
      "title": "TSP BnB Fixed-Point Inference & Mandatory Edge Split Order",
      "source": "[2026-07-27 @ 01:32]",
      "rule": "Root S0 has (n-1)!/2 tours; LB = 0.5*sum(2 cheapest allowed edges/city). Repeat PI/PE closure until fixed point (e.g. AB,BC in PI => ~AC in PE). Branch strictly in ASCENDING edge cost. Stop on FIRST singleton popped! Any node with LB < C* MUST be refined.",
      "checkQ": "If AB and BC are both permanently included (PI) in a 5-city TSP, what edge becomes permanently excluded (PE)?",
      "checkAns": "AC"
    },
    {
      "id": 14,
      "week": "W5-6",
      "module": "M06",
      "title": "A* CLOSED PropagateImprovement vs Monotone SMGS",
      "source": "[2025-02-12 @ 31:00]",
      "rule": "Course A* NEVER reopens CLOSED; instead it runs DFS PropagateImprovement through CLOSED! Under monotone h (h(m)<=c(m,n)+h(n)), search NEVER leaks into CLOSED, so SMGS can safely delete KERNEL nodes keeping only BOUNDARY!",
      "checkQ": "Which interior CLOSED nodes can SMGS safely delete under a monotone heuristic? (BOUNDARY / KERNEL)",
      "checkAns": "KERNEL"
    },
    {
      "id": 15,
      "week": "W7",
      "module": "M08",
      "title": "Strategy vs Cluster Dual Rule",
      "source": "[2026-04-06 @ 12:31]",
      "rule": "MAX Strategy = 1 child at MAX, ALL children at MIN (value = MIN leaf). Cluster = ALL children at MAX, 1 (LEFTMOST) child at MIN (h = UPPER BOUND on all strategies inside).",
      "checkQ": "In an SSS* cluster, how many children are picked at each MIN node?",
      "checkAns": "1"
    },
    {
      "id": 16,
      "week": "W7",
      "module": "M09",
      "title": "SSS* Lecture Recursive Bug — Use Pure Iterative ONLY!",
      "source": "[2026-04-06 @ 43:20]",
      "rule": "Lecture slides had a 1-node recursive glitch! In PURE ITERATIVE SSS*, a SOLVED node NEVER backs up or purges until it reaches the HEAD of OPEN! Popped SOLVED MIN (child of MAX) => unconditionally push MAX parent SOLVED & purge ALL descendants of that MAX parent!",
      "checkQ": "In pure iterative SSS*, when does a SOLVED node trigger backup/pruning? (IMMEDIATELY / WHEN POPPED)",
      "checkAns": "WHEN POPPED"
    },
    {
      "id": 17,
      "week": "W7",
      "module": "M08",
      "title": "Course Alpha-Beta ≠ Russell & Norvig (Equality + Last Child!)",
      "source": "[215428 #24]",
      "rule": "CS3003 Alpha-Beta tests alpha >= beta (equality COUNTS!) after EVERY child — including single and last children — when counting interval collapses!",
      "checkQ": "If alpha=2 and beta=2 after evaluating the ONLY child of a MAX node, does CS3003 count an interval collapse? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 18,
      "week": "W8",
      "module": "M11",
      "title": "POP Monotonicity, Self-Threat & Dummy-Action Makespan",
      "source": "[2024-07-31 @ 09:00]",
      "rule": "POP ALWAYS ADDS to a plan (never deletes causal links except via backtracking). An action NEVER threatens its own incoming link. Open goals CANNOT be threatened. EXCLUDE A0 and A_inf from makespan!",
      "checkQ": "A POP plan has A0 -> U -> P -> K -> S -> A_inf (4 real actions). What is its makespan?",
      "checkAns": "4"
    },
    {
      "id": 19,
      "week": "W8",
      "module": "M10",
      "title": "GSP Compound-Goal Repush (Solves Sussman!)",
      "source": "[213123 #35]",
      "rule": "CS3003 GSP keeps the main compound goal on the stack and repushes unsatisfied subgoals — so it CAN solve Sussman's Anomaly! When counting compound-goal pushes, count ONLY the main compound goal, NOT action preconditions!",
      "checkQ": "Can CS3003 course Goal Stack Planning solve Sussman's Anomaly? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 20,
      "week": "W9",
      "module": "M12",
      "title": "Multi-Arm Blocks World Clear(A) Midair Stacking Trap",
      "source": "[2026-08-24 @ 03:28]",
      "rule": "With >=2 arms, Pickup(r,A) and Unstack(r,A,Y) MUST explicitly delete Clear(A) — otherwise Arm 2 could Stack(C,A) in midair while Arm 1 holds A!",
      "checkQ": "In 2-arm Blocks World, must Pickup(r1, A) delete Clear(A)? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 21,
      "week": "W9",
      "module": "M13",
      "title": "AO* DAG TRAP: Propagate ONLY to ALREADY-EXPANDED Parents!",
      "source": "[2026-08-31 @ 90:04]",
      "rule": "If shared child J has parents B and C, and ONLY C has been expanded, J does NOT know B exists — propagate updates ONLY to C! Once BOTH B and C are expanded, propagate to BOTH (even unmarked parents!). Keep an explicit 'expanded' checkmark on every node!",
      "checkQ": "In an AO* DAG, J has parents B (unexpanded) and C (expanded). When J's cost updates, does B get updated? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 22,
      "week": "W9",
      "module": "M13",
      "title": "AO* 2c Edge Cost, Highest-Cost Child, Primitives & S-List Excludes t=0",
      "source": "[2026-08-31 @ 78:40]",
      "rule": "AND-hyperedge G->(A,B) adds 2*c (one c per edge!). Expand HIGHEST-cost unexpanded child of an AND-node first (tie: alphabetical). NEVER expand primitive (SOLVED) nodes. S-value sequence EXCLUDES initial t=0 value!",
      "checkQ": "For AND-connector G -> {A, B} with h(A)=5, h(B)=8 and edge cost c=2 per edge, what is the connector cost?",
      "checkAns": "17"
    },
    {
      "id": 23,
      "week": "W9",
      "module": "M12",
      "title": "GraphPlan IITM Layer Indexing: P0, A1, P1, A2, P2...",
      "source": "[2026-04-27 @ 09:04]",
      "rule": "CS3003 uses P0 -> A1 -> P1 -> A2 -> P2 (NOT Blum & Furst's 1-1, 2-2). P0 is the start state and NEVER contains any mutex proposition pairs!",
      "checkQ": "Can layer P0 in GraphPlan ever contain mutex proposition pairs? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 24,
      "week": "W9",
      "module": "M12",
      "title": "GraphPlan No-Ops Are Actions + Exact Level-Off Condition",
      "source": "[2026-04-27 @ 11:04]",
      "rule": "Every p in P_{k-1} spawns a No-Op action in A_k (which PARTICIPATES in action mutexes!). Action applicability requires preconditions PAIRWISE MUTEX-FREE in P_{k-1}. Level-Off requires SAME propositions AND SAME mutex pairs!",
      "checkQ": "Does GraphPlan level off as soon as P_k = P_{k+1} even if mutex pairs still shrink? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 25,
      "week": "W10",
      "module": "M14",
      "title": "Two Exact Rete Exam Archetypes",
      "source": "[2026-08-24 @ 27:24]",
      "rule": "Archetype 1: Tiny 2–3 rule math system -> trace ALL Match-Resolve-Act cycles to termination! Archetype 2: Larger industry Rete net -> trace Cycle 1 Conflict-Set, Specificity, and Recency!",
      "checkQ": "In Recency conflict resolution, how are two tuples with the same highest WME timestamp tie-broken?",
      "checkAns": "2nd highest timestamp"
    },
    {
      "id": 26,
      "week": "W10",
      "module": "M14",
      "title": "Baskaran's Raw IF-THEN Rete Cross-Check Shortcut",
      "source": "[215428 #60]",
      "rule": "A Rete network MUST produce the EXACT same conflict set as directly evaluating the raw IF-THEN rules on Working Memory! Always cross-check your Rete tokens directly against the raw rules!",
      "checkQ": "Can a Rete network ever produce a different conflict set from direct IF-THEN evaluation? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 27,
      "week": "W11-12",
      "module": "M16",
      "title": "Waltz TRAP #1: ZERO 3D Physics Intuition on Exam Fragments!",
      "source": "[2026-08-31 @ 49:44]",
      "rule": "Exam drawings are fragments of larger scenes — physically 'floating' or wall-attached labelings (e.g. Y2 all-minus) are 100% VALID if catalog constraints allow them. Apply pure mechanical CSP ONLY!",
      "checkQ": "Should you reject a catalog-consistent Waltz labeling because the fragment looks 'floating' in 3D? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 28,
      "week": "W11-12",
      "module": "M16",
      "title": "Waltz TRAP #2: T-Junction Is VIRTUAL (No Vertex Dot!)",
      "source": "[2026-09-07 @ 25:32]",
      "rule": "Baskaran deliberately omits the vertex dot on T-junctions because two surfaces don't physically touch in 3D — STILL treat it as a CSP junction! The top bar is an occluding arrow (solid on right).",
      "checkQ": "If a T-junction has no black dot drawn on it in the exam figure, do you still enforce T-junction catalog constraints on it? (YES/NO)",
      "checkAns": "YES"
    },
    {
      "id": 29,
      "week": "W11-12",
      "module": "M16",
      "title": "Waltz TRAP #3: Restricted 4-Type T Catalog & Shifting L1–L6 Numbers",
      "source": "[2026-04-27 @ 28:40]",
      "rule": "The exam uses ONLY 4 T-junction types — if a T-junction can't match those 4, declare NO SOLUTION (NIL)! And NEVER memorize L1–L6 indices; read the exact catalog printed on THAT paper!",
      "checkQ": "How many T-junction labelings are in the restricted CS3003 exam catalog?",
      "checkAns": "4"
    },
    {
      "id": 30,
      "week": "W11-12",
      "module": "M16",
      "title": "Waltz TRAP #4: In-Plane 2D Rotation ONLY (Never Mirror-Flip!)",
      "source": "[2026-08-31 @ 42:00]",
      "rule": "You may rotate a catalog junction 0-360 deg in the 2D plane of the page, NEVER flip it out of the page (mirror reflection)! L1 can NEVER become L4!",
      "checkQ": "Can you mirror-flip a Waltz L-junction catalog entry out of the page to match a drawing? (YES/NO)",
      "checkAns": "NO"
    },
    {
      "id": 31,
      "week": "W11-12",
      "module": "M16",
      "title": "Waltz Speed-Run: ALWAYS Start at W (Arrow) or Y (Fork) Junctions!",
      "source": "[2026-04-27 @ 45:16]",
      "rule": "NEVER start with L-junctions (6 choices)! Start at W or Y junctions (only 3 choices — MRV!). Exhausting all 3 choices of ONE W/Y junction proves NO SOLUTION in 60 seconds!",
      "checkQ": "Which junction types have only 3 catalog choices and should ALWAYS be tried first? (Format: W,Y)",
      "checkAns": "W,Y"
    },
    {
      "id": 32,
      "week": "W11",
      "module": "M15",
      "title": "General CSP Matching Diagram for 1/2/3/i-Consistency",
      "source": "[2026-04-27 @ 55:28]",
      "rule": "Always draw the Matching Diagram (variables with expanded domain nodes + relation edges R_AB, R_AC, R_BC) to verify 1-consistency (node), 2-consistency (arc), and 3-consistency (path: every edge in R_AB extends to a triangle via every third var C!).",
      "checkQ": "In a Matching Diagram, 3-consistency (path consistency) means every valid pair edge (a,b) in R_AB extends to a valid triangle through every third variable C. True or False?",
      "checkAns": "True"
    }
  ],
  "subjective_15": [
    {
      "id": "SUBJ-01",
      "module": "M04",
      "title": "Admissible Heuristic",
      "prompt": "Define an admissible heuristic function in heuristic search (max 64 words).",
      "modelAnswer": "A heuristic function h(n) is admissible if for every state n in the state space, h(n) <= h*(n), where h*(n) is the true minimum cost from n to a goal state. Thus h never overestimates the optimal remaining cost, ensuring A* returns an optimal solution when one exists.",
      "keywords": [
        "h(n) <= h*(n)",
        "never overestimates",
        "optimal",
        "every state",
        "true cost"
      ],
      "trap": "Must say 'for EVERY state n' — being <= h* at S alone is NOT enough!"
    },
    {
      "id": "SUBJ-02",
      "module": "M06",
      "title": "Monotone (Consistent) Heuristic",
      "prompt": "Define a monotone (consistent) heuristic and state its key consequence for A* (max 64 words).",
      "modelAnswer": "A heuristic h is monotone (consistent) if h(G) = 0 for every goal G and h(m) <= c(m,n) + h(n) for every directed edge (m,n). Every monotone heuristic is admissible, f-values are non-decreasing along paths, and A* finds the optimal g(n) the first time n is popped from OPEN without ever updating CLOSED.",
      "keywords": [
        "h(m) <= c(m,n) + h(n)",
        "h(G) = 0",
        "admissible",
        "first time",
        "CLOSED"
      ],
      "trap": "Always include h(G) = 0 and mention zero CLOSED updates / PropagateImprovement!"
    },
    {
      "id": "SUBJ-03",
      "module": "M07",
      "title": "BOUNDARY vs KERNEL in SMGS",
      "prompt": "Distinguish between BOUNDARY and KERNEL nodes in Sparse Memory Graph Search (SMGS) (max 64 words).",
      "modelAnswer": "In SMGS, CLOSED is partitioned into BOUNDARY nodes (closed nodes that still have at least one neighbor outside CLOSED) and KERNEL nodes (interior closed nodes whose neighbors are all already in CLOSED). Under a monotone heuristic, search never leaks back into CLOSED, so KERNEL nodes can be safely deleted to save memory.",
      "keywords": [
        "BOUNDARY",
        "KERNEL",
        "CLOSED",
        "neighbor",
        "monotone",
        "deleted"
      ],
      "trap": "Must state that deletion requires a monotone heuristic (no leakback into CLOSED)!"
    },
    {
      "id": "SUBJ-04",
      "module": "M08",
      "title": "Horizon Effect in Game Playing",
      "prompt": "Explain the horizon effect in fixed-depth game tree search (max 64 words).",
      "modelAnswer": "In fixed-depth (k-ply) game search, an inevitable loss or severe threat lying just beyond depth k can be pushed past the search horizon by executing futile delaying moves. The evaluator then mistakes the delayed threat as avoided, causing the agent to make poor decisions that worsen its true position.",
      "keywords": [
        "fixed-depth",
        "beyond",
        "delaying",
        "threat",
        "horizon"
      ],
      "trap": "Mention delaying moves pushing an unavoidable loss just beyond the search depth limit!"
    },
    {
      "id": "SUBJ-05",
      "module": "M09",
      "title": "MAX Strategy vs Cluster in SSS*",
      "prompt": "Distinguish between a strategy for MAX and a cluster of strategies in SSS* (max 64 words).",
      "modelAnswer": "A MAX strategy is a game-tree subtree selecting one move at every MAX node and all replies at every MIN node; its value is the minimum of its leaves. A cluster selects all moves at MAX nodes and one (leftmost) move at MIN nodes; its h-value is an upper bound on all strategies contained in it.",
      "keywords": [
        "one move",
        "MAX",
        "all",
        "MIN",
        "upper bound",
        "cluster"
      ],
      "trap": "State both the branching duality (1/all vs all/1) AND the value meaning (min leaf vs upper bound)!"
    },
    {
      "id": "SUBJ-06",
      "module": "M02",
      "title": "Pure Exploitation vs Pure Exploration",
      "prompt": "Which local search algorithms represent pure exploitation and pure exploration, and how does Simulated Annealing bridge them? (max 64 words).",
      "modelAnswer": "Hill Climbing represents pure exploitation (always moving to a better neighbor, stopping at local optima), whereas Random Walk represents pure exploration (picking neighbors uniformly regardless of quality). Simulated Annealing bridges both via Boltzmann acceptance P = exp(deltaE/T): high temperature T behaves like Random Walk, while T -> 0 converges to Hill Climbing.",
      "keywords": [
        "Hill Climbing",
        "Random Walk",
        "Simulated Annealing",
        "exp",
        "temperature"
      ],
      "trap": "Pure exploration is RANDOM WALK — NOT BFS or DFS!"
    },
    {
      "id": "SUBJ-07",
      "module": "M10",
      "title": "Sussman Anomaly",
      "prompt": "What is the Sussman Anomaly in automated planning, and which planners solve it? (max 64 words).",
      "modelAnswer": "The Sussman Anomaly is a Blocks World problem with non-serializable subgoals where achieving either subgoal first requires clobbering (undoing) it while solving the second, defeating naive linear planners. It is solved by interleaving actions in Partial Order Planning (POP), GraphPlan, and CS3003's Goal Stack Planning (which rechecks and repushes the main compound goal).",
      "keywords": [
        "non-serializable",
        "clobber",
        "interleaving",
        "POP",
        "GraphPlan",
        "GSP"
      ],
      "trap": "Remember: CS3003 course GSP DOES solve Sussman's Anomaly because it repushes the compound goal!"
    },
    {
      "id": "SUBJ-08",
      "module": "M12",
      "title": "GraphPlan Valid Plan & Failure Condition (2026T2 Q21)",
      "prompt": "State the conditions under which GraphPlan returns a valid plan and when it terminates reporting that no plan exists (max 64 words).",
      "modelAnswer": "GraphPlan returns a valid plan when all goal propositions appear pairwise mutex-free in some layer Pk and backward DFS extraction finds a consistent mutex-free action sequence back to P0. It reports no plan exists when the planning graph levels off (consecutive layers share identical propositions and identical mutex pairs) and fixed-point nogood sets stop changing without extraction succeeding.",
      "keywords": [
        "mutex-free",
        "backward",
        "levels off",
        "identical propositions",
        "identical mutex",
        "nogood"
      ],
      "trap": "Forgetting 'identical MUTEX pairs' in the level-off condition loses half the marks!"
    },
    {
      "id": "SUBJ-09",
      "module": "M11",
      "title": "Causal Links, Ordering Links & Threats in POP",
      "prompt": "Explain the roles of causal links, ordering links, and threats in Partial Order Planning (max 64 words).",
      "modelAnswer": "A causal link Ai --p--> Aj records that Ai achieves precondition p for Aj, resolves an open goal, and implies ordering Ai < Aj. An action T threatens Ai --p--> Aj if T deletes p and can occur between Ai and Aj. Threats are resolved by ordering links via promotion (T < Ai, before producer) or demotion (Aj < T, after consumer).",
      "keywords": [
        "causal link",
        "open goal",
        "deletes",
        "promotion",
        "demotion",
        "ordering link"
      ],
      "trap": "Prof. Khemani L8.7 defines Promotion = T < Ai (advance before producer) and Demotion = Aj < T (delay after consumer) — reversed from AIMA!"
    },
    {
      "id": "SUBJ-10",
      "module": "M14",
      "title": "Why Rete Network Is Efficient (Baskaran [221728])",
      "prompt": "Explain the two kinds of pattern-matching redundancy eliminated by the Rete algorithm (max 64 words).",
      "modelAnswer": "Rete eliminates within-cycle redundancy by sharing common condition sub-expressions across rules in a compiled alpha/beta discrimination network, and eliminates across-cycle redundancy by storing partial matches in persistent alpha and beta token memories so each recognize-act cycle processes only incremental Working Memory additions and deletions.",
      "keywords": [
        "within-cycle",
        "shared",
        "across-cycle",
        "token",
        "memory",
        "incremental"
      ],
      "trap": "Baskaran explicitly tests BOTH dimensions: within-cycle (structural sharing) AND across-cycle (temporal token memory)!"
    },
    {
      "id": "SUBJ-11",
      "module": "M14",
      "title": "Specificity, Recency & Refractoriness",
      "prompt": "Define Specificity, Recency, and Refractoriness in rule-based conflict resolution (max 64 words).",
      "modelAnswer": "Refractoriness forbids a rule from firing more than once on the exact same WME tuple, preventing infinite loops. Specificity selects the rule with the most LHS conditions/constraints. Recency prefers the instantiation matching the most recently added or modified WMEs, comparing sorted WME timestamps lexicographically from highest to lowest.",
      "keywords": [
        "same",
        "infinite",
        "most",
        "conditions",
        "timestamp",
        "lexicographically"
      ],
      "trap": "Specify lexicographic timestamp comparison for Recency tie-breaks!"
    },
    {
      "id": "SUBJ-12",
      "module": "M15",
      "title": "i-Consistency Definition (2026T2 Q26)",
      "prompt": "Define i-consistency for a Constraint Satisfaction Problem (CSP) network (max 64 words).",
      "modelAnswer": "A CSP network is i-consistent if for every consistent assignment to any (i - 1) variables and any i-th variable, there exists at least one value in the i-th variable's domain that satisfies all constraints involving those (i - 1) variables together with the i-th variable.",
      "keywords": [
        "i - 1",
        "consistent assignment",
        "i-th variable",
        "domain",
        "constraints"
      ],
      "trap": "Must say 'ANY (i-1) variables' and 'ANY i-th variable' — not just one specific ordering!"
    },
    {
      "id": "SUBJ-13",
      "module": "M15",
      "title": "Strong k-Consistency & Backtrack-Free Search",
      "prompt": "Define strong k-consistency and state when it guarantees backtrack-free CSP solving (max 64 words).",
      "modelAnswer": "A CSP is strongly k-consistent if it is j-consistent for every 1 <= j <= k (not just k-consistent alone). If a CSP with ordered constraint-graph width w is strongly (w + 1)-consistent, then variables can be instantiated sequentially along that ordering with guaranteed backtrack-free search.",
      "keywords": [
        "every",
        "1 <= j <= k",
        "width",
        "w + 1",
        "backtrack-free"
      ],
      "trap": "k-consistency alone does NOT imply (k-1)-consistency — you MUST specify STRONG k-consistency!"
    },
    {
      "id": "SUBJ-14",
      "module": "M15",
      "title": "Model-Based Diagnosis (Conflict Sets & Hitting Sets)",
      "prompt": "Explain how Model-Based Diagnosis identifies minimal diagnoses from system observations (max 64 words).",
      "modelAnswer": "Model-Based Diagnosis compares observed outputs against predictions assuming all components behave normally (OK). Whenever discrepancies arise, it identifies conflict sets — subsets of components that cannot all be simultaneously healthy. Each minimal diagnosis is a minimal hitting set intersecting every conflict set, representing the smallest set of faulty components explaining all observations.",
      "keywords": [
        "normally",
        "conflict set",
        "minimal hitting set",
        "faulty",
        "observations"
      ],
      "trap": "Connect BOTH terms cleanly: Conflict Sets -> Minimal Hitting Sets = Minimal Diagnoses!"
    },
    {
      "id": "SUBJ-15",
      "module": "M16",
      "title": "Forward Checking vs Full Lookahead (MAC)",
      "prompt": "Compare Forward Checking (FC) and Full Lookahead (MAC) in CSP backtracking search (max 64 words).",
      "modelAnswer": "After assigning Xi = v, Forward Checking filters domains only along arcs directly connecting Xi to its unassigned neighbors, backtracking immediately on any domain wipe-out. Full Lookahead (MAC) propagates arc consistency (AC-3) transitively across all remaining unassigned variable pairs, performing more work per node to prune infeasible subtrees much earlier.",
      "keywords": [
        "unassigned neighbors",
        "wipe-out",
        "AC-3",
        "transitively",
        "all",
        "prune"
      ],
      "trap": "Highlight direct neighbors ONLY (FC) vs transitive propagation across ALL unassigned pairs (MAC)!"
    }
  ],
  "cheatsheet_16": {
    "divergences": [
      {
        "topic": "CLOSED List Order",
        "external": "FIFO append at tail (S, A, B, G)",
        "course": "Haskell head-prepend! Read left-to-right = G, B, A, S (reverse of visit order!)"
      },
      {
        "topic": "DFS Duplicate Check",
        "external": "PDSA DFS pushes duplicates onto stack, checks visited on pop",
        "course": "CS3003 DFS runs RemoveSeen(children, OPEN ∪ CLOSED) ON GENERATION!"
      },
      {
        "topic": "Tabu Search (Sep 2026!)",
        "external": "Old pre-May-2026 notes checked non-tabu before aspiration",
        "course": "Sep 2026 swapped Lines 8 & 10: check best_ever aspiration FIRST!"
      },
      {
        "topic": "A* CLOSED Updates",
        "external": "Reopen CLOSED node and push back onto OPEN",
        "course": "NEVER reopens CLOSED — runs DFS PropagateImprovement through CLOSED!"
      },
      {
        "topic": "Alpha-Beta Cutoffs",
        "external": "R&N checks cutoff only when siblings remain",
        "course": "CS3003 tests alpha >= beta (equality counts!) AFTER EVERY CHILD incl. single/last!"
      },
      {
        "topic": "SSS* Backup Timing",
        "external": "Lecture had a 1-node recursive jump bug",
        "course": "Pure Iterative SSS*: SOLVED node NEVER backs up/purges until POPPED from head of OPEN!"
      },
      {
        "topic": "AO* DAG Two Parents",
        "external": "Propagate cost change to all graph parents",
        "course": "Propagate ONLY to ALREADY-EXPANDED parents (even unmarked ones; NEVER unexpanded)!"
      },
      {
        "topic": "GraphPlan Indexing",
        "external": "Blum & Furst paper: 1-1, 2-2",
        "course": "CS3003: P0 -> A1 -> P1 -> A2 -> P2 (P0 has 0 mutexes; No-Ops ARE actions!)"
      },
      {
        "topic": "POP Promotion vs Demotion",
        "external": "AIMA / R&N: Promotion = Aj < T (after), Demotion = T < Ai (before)",
        "course": "Prof. Khemani L8.7 REVERSES THEM! Promotion = T < Ai (advance before producer); Demotion = Aj < T (delay after consumer)!"
      }
    ],
    "examOrder": [
      {
        "step": 1,
        "section": "Rete Network (M14)",
        "mins": "3–5 min",
        "tip": "Cross-check Rete tokens directly against raw IF-THEN rules!"
      },
      {
        "step": 2,
        "section": "AO* Decomposition (M13)",
        "mins": "4–6 min",
        "tip": "Put an 'E' checkmark on every expanded node; omit t=0 from S-list!"
      },
      {
        "step": 3,
        "section": "CSP, MBD & Waltz (M15–M16)",
        "mins": "10–12 min",
        "tip": "Draw Matching Diagram; start Waltz at W/Y (3 choices), 4-type T only!"
      },
      {
        "step": 4,
        "section": "Planning: GraphPlan / POP / GSP (M10–M12)",
        "mins": "15–18 min",
        "tip": "P0/A1/P1; exclude A0/A_inf from POP makespan; check reuse repair!"
      },
      {
        "step": 5,
        "section": "Games: Minimax / α-β / SSS* (M08–M09)",
        "mins": "12–15 min",
        "tip": "Test k=1,2,3 for symbolic trees; keep given (α,β); pure iterative SSS*!"
      },
      {
        "step": 6,
        "section": "Search & Week 6 ('Ton of Bricks') (M01–M07)",
        "mins": "25–30 min",
        "tip": "Edge labels = k(x,y), Geometry = h(n) ONLY! Test small k & symmetry!"
      }
    ],
    "cards": [
      {
        "mod": "M01",
        "title": "Uninformed Search",
        "bullets": [
          "Time = |CLOSED|, Space = |OPEN|",
          "CLOSED = head-to-tail (reverse pop order!)",
          "CS3003 DFS: RemoveSeen(OPEN ∪ CLOSED) at generation",
          "SS2 terminates but CANNOT reconstruct path (no parent pointers)",
          "DFID: complete, optimal (unit cost), O(bd) space"
        ]
      },
      {
        "mod": "M02",
        "title": "Local & Tabu Search",
        "bullets": [
          "Pure exploitation = Hill Climbing; Pure exploration = Random Walk",
          "Beam Search width B = O(B) space (NOT 2^d!)",
          "Voronoi basin start != global optimum guarantee",
          "Sep 2026 Tabu: Line 8 (best_ever) checked BEFORE Line 10!",
          "VND resets to N1 on every improvement"
        ]
      },
      {
        "mod": "M03",
        "title": "Stochastic Search",
        "bullets": [
          "SA Boltzmann: P = exp(ΔE / T) for max (ΔE < 0)",
          "T -> ∞ => Random Walk; T -> 0 => Hill Climbing",
          "GA TSP ordinal encoding guarantees valid 1-pt crossover",
          "ACO: τ^α · η^β with η=1/d, evaporation (1-ρ)τ"
        ]
      },
      {
        "mod": "M04",
        "title": "A*, Admissibility & BnB",
        "bullets": [
          "Admissible: h(n) <= h*(n) for ALL n",
          "Dominance: h2 >= h1 => h2 expands subset of nodes",
          "NEVER equate geometric radius h(n) with edge label k(x,y)!",
          "Course A* runs PropagateImprovement on CLOSED (never reopens)",
          "BnB uses g(n) only + upper-bound pruning"
        ]
      },
      {
        "mod": "M05",
        "title": "TSP Branch & Bound",
        "bullets": [
          "Root S0 has (n-1)!/2 tours; unequal bipartite = 0 tours!",
          "LB = 0.5 * Σ(2 cheapest allowed edges per city)",
          "Cyclic PI/PE closure until fixed point (AB,BC in PI => ~AC)",
          "Branch strictly in ASCENDING edge cost (alpha tie-break)",
          "LB(node) < C* => MUST refine; path omits repeated start city!"
        ]
      },
      {
        "mod": "M06",
        "title": "Week 6: Monotone, WA*, IDA*, RBFS, DFBB",
        "bullets": [
          "Monotone: h(m) <= k(m,n) + h(n) and h(G)=0 => Admissible + 0 CLOSED updates",
          "Path-max: f'(n) = max(f(parent), g(n)+h(n))",
          "WA* f=g+Wh: W=0 (BnB), W=1 (A*), W->∞ (Best-First)",
          "IDA*: next threshold = min pruned f > threshold; O(bd) space",
          "RBFS: tracks 2nd-best alternative f_limit; backs up forgotten f"
        ]
      },
      {
        "mod": "M07",
        "title": "Week 6: SMGS, DC-BFHS, DCBSS & SeqAlign",
        "bullets": [
          "SMGS: BOUNDARY (has neighbor outside CLOSED) vs KERNEL (all neighbors in CLOSED)",
          "Monotone h => safe to delete KERNEL!",
          "DC-BFHS / DCBSS: D/2 relay layer path reconstruction",
          "Sequence Alignment: (m+1)x(n+1) DAG shortest path (diag=match/mismatch, H/V=gap)"
        ]
      },
      {
        "mod": "M08",
        "title": "Minimax & Alpha-Beta",
        "bullets": [
          "MAX Strategy: 1 child at MAX, ALL at MIN (val = min leaf)",
          "Symbolic k-ply: ALWAYS compute k=1,2,3,4 on rough paper!",
          "Alpha-Beta cuts when α >= β (EQUALITY COUNTS!)",
          "Course checks α >= β AFTER EVERY CHILD incl. single/last child!",
          "Mid-flight: NEVER reset given (α,β) to (-∞,+∞)!"
        ]
      },
      {
        "mod": "M09",
        "title": "SSS* (Pure Iterative)",
        "bullets": [
          "Cluster: ALL children at MAX, 1 (LEFTMOST) at MIN",
          "OPEN sorted by descending h; ties broken by DFS (leftmost)",
          "Leaf eval: h_new = min(h_cur, eval(leaf))",
          "SOLVED node NEVER backs up/purges until POPPED from head!",
          "Popped SOLVED MIN => push MAX parent SOLVED & purge ALL its descendants!"
        ]
      },
      {
        "mod": "M10",
        "title": "STRIPS, FSSP, BSSP & GSP",
        "bullets": [
          "FSSP applicable: all preconditions hold in current state",
          "BSSP relevant: adds >=1 goal AND deletes ZERO goals!",
          "Course GSP repushes main compound goal => CAN solve Sussman!",
          "Count compound-goal pushes ONLY for main goal (not action preconds)"
        ]
      },
      {
        "mod": "M11",
        "title": "Partial Order Planning (POP)",
        "bullets": [
          "Causal link => Ordering link (TRUE); Ordering => Causal (FALSE!)",
          "Open goals: unlinked preconds (cannot be threatened!)",
          "Threat: T deletes p of Ai--p-->Aj (T!=Ai, T!=Aj, unordered)",
          "Resolve threats: Promotion (T < Ai, advance before producer — L8.7!) or Demotion (Aj < T, delay after consumer)",
          "Makespan: longest real-action path EXCLUDING A0 & A_inf!"
        ]
      },
      {
        "mod": "M12",
        "title": "GraphPlan, Multi-Arm & MEA",
        "bullets": [
          "Indexing: P0 -> A1 -> P1 -> A2 -> P2 (P0 has 0 mutexes)",
          "No-Ops ARE actions and participate in mutexes!",
          "3 Action Mutexes: Inconsistent Effects, Interference, Competing Needs",
          "2 Prop Mutexes: Negation, Inconsistent Support",
          "Level-Off: SAME props AND SAME mutex pairs!",
          "Multi-Arm: Pickup/Unstack MUST delete Clear(A) (no midair stack!)"
        ]
      },
      {
        "mod": "M13",
        "title": "AO* on AND-OR Graphs & DAGs",
        "bullets": [
          "AND-arc G->(A,B) adds 2*c (one c per edge!)",
          "Expand HIGHEST-cost unexpanded child of AND-node first (alpha tie)",
          "NEVER expand primitive (SOLVED) nodes",
          "DAG RULE: propagate ONLY to ALREADY-EXPANDED parents!",
          "S-value list EXCLUDES initial t=0 value!"
        ]
      },
      {
        "mod": "M14",
        "title": "Rule-Based Systems & Rete",
        "bullets": [
          "Within-cycle savings = shared alpha/beta paths; Across-cycle = token memory",
          "Refractoriness: same rule+WME tuple never fires twice",
          "Specificity: most LHS conditions; Recency: lexicographic max WME timestamps",
          "2 Archetypes: Multi-cycle math vs Cycle-1 industry SA",
          "ALWAYS cross-check Rete conflict set against raw IF-THEN rules!"
        ]
      },
      {
        "mod": "M15",
        "title": "CSP I: Consistency & MBD",
        "bullets": [
          "Pairwise binary relations for n vars = n(n-1)/2 (8-Queens = 28)",
          "2-consistent (AC-3 O(ed^3), AC-4 O(ed^2)): every a in Di has support in Dj",
          "3-consistent (Path): every consistent (a,b) extends to every 3rd var C",
          "Strong (w+1)-consistent => backtrack-free search!",
          "MBD: Minimal Diagnosis = Minimal Hitting Set of all Conflict Sets"
        ]
      },
      {
        "mod": "M16",
        "title": "CSP II: Waltz, Lookahead & CBJ",
        "bullets": [
          "Waltz: ZERO 3D intuition; T-junction is virtual (no dot); 4-type T catalog only!",
          "Waltz: 2D in-plane rotation ONLY (no mirror flip!); start at W or Y (3 choices)!",
          "FC: filter direct unassigned neighbors only; MAC: full AC-3 across all unassigned",
          "Variable order (fail-first): MRV + Degree; Value order (succeed-first): LCV",
          "CBJ: jump to deepest var Xh in conf(Xi) and merge conf sets!"
        ]
      }
    ]
  },
  "schedule_27d": [
    {
      "day": 1,
      "date": "Mon Dec 14",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "Baskaran 7PM GMeet + Verify W10 GA + POP Hard Fix (M11) + Quiz 2 Sec D",
      "mods": [
        "M11"
      ],
      "paper": "2026T3Q2"
    },
    {
      "day": 2,
      "date": "Tue Dec 15",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "GraphPlan, Multi-Arm & MEA (M12) + Seek W9 PA 1",
      "mods": [
        "M12"
      ],
      "paper": "2026T2AN"
    },
    {
      "day": 3,
      "date": "Wed Dec 16",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "AO* DAG Two-Parent Trap (M13) + Seek W9 PA 2",
      "mods": [
        "M13"
      ],
      "paper": "2026T2FN"
    },
    {
      "day": 4,
      "date": "Thu Dec 17",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "Rete Network Both Archetypes & Chaining (M14) + Seek W10 PA 1",
      "mods": [
        "M14"
      ],
      "paper": "2026T2AN"
    },
    {
      "day": 5,
      "date": "Fri Dec 18",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "CSP Consistency, AC-3/AC-4 & Model-Based Diagnosis (M15) + Seek W11 PA 1-2",
      "mods": [
        "M15"
      ],
      "paper": "2026T2FN"
    },
    {
      "day": 6,
      "date": "Sat Dec 19",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "Waltz Line Drawings 4-Type T Catalog (M16) + Seek W11 PA 3-4",
      "mods": [
        "M16"
      ],
      "paper": "2026T1AN"
    },
    {
      "day": 7,
      "date": "Sun Dec 20",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "Week 12 Lookahead, FC, MAC, CBJ (M16) + Complete GA11 early",
      "mods": [
        "M16"
      ],
      "paper": "2026T1FN"
    },
    {
      "day": 8,
      "date": "Mon Dec 21",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "WEEK 6 TICKING BOMB Part I: Monotone, WA*, IDA*, RBFS, DFBB (M06)",
      "mods": [
        "M06"
      ],
      "paper": ""
    },
    {
      "day": 9,
      "date": "Tue Dec 22",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "WEEK 6 TICKING BOMB Part II: SMGS, DC-BFHS, DCBSS, SeqAlign (M07)",
      "mods": [
        "M07"
      ],
      "paper": "2026T2FN"
    },
    {
      "day": 10,
      "date": "Wed Dec 23",
      "phase": "Phase 1: Deadlines & Missing Modules",
      "focus": "SUBMIT GA11 (100/100 DEADLINE 11:59 PM!) + Drill Week 6 Seek PAs",
      "mods": [
        "M06",
        "M07"
      ],
      "paper": ""
    },
    {
      "day": 11,
      "date": "Thu Dec 24",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "PA1 (+5 BONUS = 12.5 ET marks!) — Design & Core Code (100% Zero-LLM)",
      "mods": [],
      "paper": ""
    },
    {
      "day": 12,
      "date": "Fri Dec 25",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "PA1 Implementation + Edge Cases Testing (Zero-LLM)",
      "mods": [],
      "paper": ""
    },
    {
      "day": 13,
      "date": "Sat Dec 26",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "PA1 Stress Testing + Daily 10 Traps Review",
      "mods": [],
      "paper": ""
    },
    {
      "day": 14,
      "date": "Sun Dec 27",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "PA1 Final Polish & Dry-Run Submission",
      "mods": [],
      "paper": ""
    },
    {
      "day": 15,
      "date": "Mon Dec 28",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "Weeks 1–4 Reset: Haskell CLOSED, CS3003 DFS, Sep 2026 Tabu Swap, SA/GA/ACO (M01–M03)",
      "mods": [
        "M01",
        "M02",
        "M03"
      ],
      "paper": ""
    },
    {
      "day": 16,
      "date": "Tue Dec 29",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "Week 5 Reset: Symbolic A*, Geometry!=Cost, TSP BnB LBs (M04–M05) + Quiz 2 Q1-5, Q11-14",
      "mods": [
        "M04",
        "M05"
      ],
      "paper": "2026T3Q2"
    },
    {
      "day": 17,
      "date": "Wed Dec 30",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "Week 7 Games Anti-Twist: k-Ply Minimax, α-β Collapse, Pure Iterative SSS* (M08–M09)",
      "mods": [
        "M08",
        "M09"
      ],
      "paper": "2025T3AN"
    },
    {
      "day": 18,
      "date": "Thu Dec 31",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "Week 8 GSP Reverse-Engineering + POP Reuse Repair (M10–M11)",
      "mods": [
        "M10",
        "M11"
      ],
      "paper": "2025T3FN"
    },
    {
      "day": 19,
      "date": "Fri Jan 01",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "FINAL VERIFY PA1 + Timed Mock #3: Real 2026T2 FN (90 min)",
      "mods": [],
      "paper": "2026T2FN"
    },
    {
      "day": 20,
      "date": "Sat Jan 02",
      "phase": "Phase 2: PA1 +5 Bonus & Anti-Twist",
      "focus": "PA1 HARD DEADLINE (11:59 PM IST!) + Post-Mortem 2026T2 FN",
      "mods": [],
      "paper": "2026T2FN"
    },
    {
      "day": 21,
      "date": "Sun Jan 03",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "Timed Mock #2: Real 2026T2 AN (90 min) + Full Error Fix",
      "mods": [],
      "paper": "2026T2AN"
    },
    {
      "day": 22,
      "date": "Mon Jan 04",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "Real Paper Drill: 2026T1 FN (32 Qs) + Mistake Queue Clear",
      "mods": [],
      "paper": "2026T1FN"
    },
    {
      "day": 23,
      "date": "Tue Jan 05",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "Real Paper Drill: 2026T1 AN (32 Qs) + Waltz & Water-Jug Speed",
      "mods": [],
      "paper": "2026T1AN"
    },
    {
      "day": 24,
      "date": "Wed Jan 06",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "Real Paper Speed Benchmark: 2025T3 + 2025T2 Mechanical Traces",
      "mods": [],
      "paper": "2025T2AN"
    },
    {
      "day": 25,
      "date": "Thu Jan 07",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "TIMED MOCK #1: Predicted 2026T3 Bulletproof End Term (90 min)",
      "mods": [],
      "paper": ""
    },
    {
      "day": 26,
      "date": "Fri Jan 08",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "15× 64-Word Subjective Studio (Write all 15 from memory!) + 8 Divergences",
      "mods": [],
      "paper": ""
    },
    {
      "day": 27,
      "date": "Sat Jan 09",
      "phase": "Phase 3: Timed Mocks & Bulletproof Polish",
      "focus": "Light 32-Item Trap Vault Sweep + Clear Mistake Queue + 8 hrs Sleep!",
      "mods": [],
      "paper": ""
    }
  ],
  "seek_67": [
    {
      "id": "SEEK-01",
      "week": "Week 1",
      "name": "Practice Assignment 1 - Not Graded",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-02",
      "week": "Week 1",
      "name": "Week 1 - Graded Assignment 1",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-03",
      "week": "Week 2",
      "name": "Practice Assignment 1 - (Lists and Tuples)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-04",
      "week": "Week 2",
      "name": "Practice Assignment 2 - (Functions)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-05",
      "week": "Week 2",
      "name": "Practice Assignment 3 - (Assignment and Comparison)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-06",
      "week": "Week 2",
      "name": "Practice Assignment 4 - (State Space Example 1)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-07",
      "week": "Week 2",
      "name": "Practice Assignment 5 - (State Space Example 2)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-08",
      "week": "Week 2",
      "name": "Practice Assignment 6 - (State Space Example 3)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-09",
      "week": "Week 2",
      "name": "Practice Assignment 7 - (State Spaces and MoveGen)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-10",
      "week": "Week 2",
      "name": "Practice Assignment 8 - (OPEN LIST)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-11",
      "week": "Week 2",
      "name": "Practice Assignment 9 - (CLOSED LIST)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-12",
      "week": "Week 2",
      "name": "Practice Assignment 10 - (Search Tree)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-13",
      "week": "Week 2",
      "name": "Practice Assignment 11 - (Deterministic Search – DFS/BFS/DFID)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-14",
      "week": "Week 2",
      "name": "Practice Assignment 12 - (DFS Example)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-15",
      "week": "Week 2",
      "name": "Practice Assignment 13 - (BFS Example)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-16",
      "week": "Week 2",
      "name": "Practice Assignment 14 - (DFID-N Example)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-17",
      "week": "Week 2",
      "name": "Practice Assignment 15 - (DFID-C Example)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-18",
      "week": "Week 2",
      "name": "Week 2 - Graded Assignment 2",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-19",
      "week": "Week 3",
      "name": "Practice Assignment 1 (Algorithms)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-20",
      "week": "Week 3",
      "name": "Practice Assignment 2 (Heuristic Functions)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-21",
      "week": "Week 3",
      "name": "Practice Assignment 3 (Heuristic Function Example 1)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-22",
      "week": "Week 3",
      "name": "Practice Assignment 4 (Heuristic Function Example 2)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-23",
      "week": "Week 3",
      "name": "Practice Assignment 5 (TSP)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-24",
      "week": "Week 3",
      "name": "Practice Assignment 5B (TSP SAVINGS HEURISTIC)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-25",
      "week": "Week 3",
      "name": "Practice Assignment 6 (Boolean Formula)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-26",
      "week": "Week 3",
      "name": "Practice Assignment 7 (SAT Formula Evaluation)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-27",
      "week": "Week 3",
      "name": "Practice Assignment 8 (Hill Climbing and Best First Search)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-28",
      "week": "Week 3",
      "name": "Week 3 - Graded Assignment 3",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-29",
      "week": "Week 4",
      "name": "Practice Assignment 1 (Probability and Expected Values)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-30",
      "week": "Week 4",
      "name": "Practice Assignment 2 (TSP)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-31",
      "week": "Week 4",
      "name": "Week 4 - Graded Assignment 4",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-32",
      "week": "Week 5",
      "name": "Practice Assignment 1 (A*)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-33",
      "week": "Week 5",
      "name": "Practice Assignment 1B (A*)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-34",
      "week": "Week 5",
      "name": "Practice Assignment 2 (TSP BnB Part 1)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-35",
      "week": "Week 5",
      "name": "Practice Assignment 3 (TSP BnB Part 2)",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-36",
      "week": "Week 5",
      "name": "Week 5 - Graded Assignment 5",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-37",
      "week": "Week 6",
      "name": "Practice Assignment 1 (WA*)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-38",
      "week": "Week 6",
      "name": "Practice Assignment 1B (WA*)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-39",
      "week": "Week 6",
      "name": "Practice Assignment 2 (SMGS)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-40",
      "week": "Week 6",
      "name": "Practice Assignment 2B (SMGS)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-41",
      "week": "Week 6",
      "name": "Practice Assignment 3B (Beam Search)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-42",
      "week": "Week 6",
      "name": "Week 6 - Graded Assignment 6",
      "kind": "GA",
      "hot": true
    },
    {
      "id": "SEEK-43",
      "week": "Week 7",
      "name": "Week 7 - Practice Assignment",
      "kind": "PA",
      "hot": false
    },
    {
      "id": "SEEK-44",
      "week": "Week 7",
      "name": "Week 7 - Graded Assignment 7",
      "kind": "GA",
      "hot": false
    },
    {
      "id": "SEEK-45",
      "week": "Week 8",
      "name": "Practice Assignment 1A (Algorithm FSSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-46",
      "week": "Week 8",
      "name": "Practice Assignment 1B (Algorithm BSSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-47",
      "week": "Week 8",
      "name": "Practice Assignment 1C (Algorithm GSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-48",
      "week": "Week 8",
      "name": "Practice Assignment 1D (Algorithm PSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-49",
      "week": "Week 8",
      "name": "Practice Assignment 2 (Goal Stack Planning)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-50",
      "week": "Week 8",
      "name": "Practice Assignment 3 (Plan Space Planning)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-51",
      "week": "Week 8",
      "name": "Week 8 - Graded Assignment 8",
      "kind": "GA",
      "hot": true
    },
    {
      "id": "SEEK-52",
      "week": "Week 8",
      "name": "Week 8 - Pratice Assignment Example 2",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-53",
      "week": "Week 9",
      "name": "Practice Assignment 1 (GraphPlan)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-54",
      "week": "Week 9",
      "name": "Practice Assignment Problem Decomposition – Counting",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-55",
      "week": "Week 9",
      "name": "Practice Assignment 2 (AO*)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-56",
      "week": "Week 9",
      "name": "Practice Assignment AO* Example 2",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-57",
      "week": "Week 9",
      "name": "Practice Assignment AO* Example 3",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-58",
      "week": "Week 9",
      "name": "Week 9 - Graded Assignment 9",
      "kind": "GA",
      "hot": true
    },
    {
      "id": "SEEK-59",
      "week": "Week 9",
      "name": "Week 9 - Pratice Assignment Example 2",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-60",
      "week": "Programming Assessment",
      "name": "Programming Assignment 1",
      "kind": "BONUS",
      "hot": true
    },
    {
      "id": "SEEK-61",
      "week": "Week 10",
      "name": "Practice Assignment 1 (Rete Algorithm)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-62",
      "week": "Week 10",
      "name": "Graded Assignment 10",
      "kind": "GA",
      "hot": true
    },
    {
      "id": "SEEK-63",
      "week": "Week 11",
      "name": "Practice Assignment 1 (CSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-64",
      "week": "Week 11",
      "name": "Practice Assignment 2 (CSP)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-65",
      "week": "Week 11",
      "name": "Practice Assignment 3 (Line Drawings)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-66",
      "week": "Week 11",
      "name": "Practice Assignment 4 (Line Drawings)",
      "kind": "PA",
      "hot": true
    },
    {
      "id": "SEEK-67",
      "week": "Week 11",
      "name": "Graded Assignment 11",
      "kind": "GA",
      "hot": true
    }
  ],
  "trapsExam": [
    {
      "id": 1,
      "qid": "TRAP-01",
      "week": "W2",
      "module": "M01",
      "source": "[2026-10-19 @ 85:20]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "BFS CLOSED List — Haskell Head-to-Tail Order",
      "type": "SA",
      "prompt": "A CS3003 Breadth-First Search run pops and expands nodes from OPEN in the exact chronological order S, then A, then B, and finally pops goal G (terminating upon GoalTest(G)). Following the course's Haskell list convention where every newly popped node is prepended to the head of CLOSED, enter the final CLOSED list in head-to-tail order. Enter a comma-separated list of node labels. NO SPACES, TABS, OR BRACKETS. (Format: X,Y,Z)",
      "accept": [
        "G,B,A,S",
        "G, B, A, S"
      ],
      "placeholder": "e.g., G,B,A,S",
      "hints": [
        "In CS3003 pseudocode, CLOSED is updated via Haskell cons (`node : CLOSED`), prepending to the left.",
        "Reverse the chronological pop order S -> A -> B -> G to read CLOSED from head to tail."
      ],
      "steps": [
        "Step 1 — Trace CLOSED after each pop (prepend to head): after S -> [S]; after A -> [A, S]; after B -> [B, A, S]; after G -> [G, B, A, S].",
        "Step 2 — Reading head-to-tail gives G,B,A,S (exact reverse of the visit sequence S,A,B,G).",
        "Step 3 — Baskaran GMeet rule [2026-10-19 @ 85:20]: New popped nodes are prepended to the HEAD (left) of CLOSED, so CLOSED (head-to-tail) is always the reverse of expansion order."
      ],
      "trap": "Writing CLOSED in chronological expansion order (S,A,B,G) instead of Haskell head-to-tail prepend order (G,B,A,S).",
      "breakdown": [
        {
          "label": "Part (a) · CLOSED After Three Pops",
          "prompt": "After popping S, then A, then B (prepending each to the head), what is CLOSED from head to tail? (Format: X,Y,Z, no spaces)",
          "type": "SA",
          "accept": [
            "B,A,S",
            "B, A, S"
          ],
          "placeholder": "e.g., B,A,S",
          "takeaway": "Each pop pushes the new node onto the left (head) of CLOSED: S -> A,S -> B,A,S."
        },
        {
          "label": "Part (b) · Prepend Final Goal Pop",
          "prompt": "Now goal G is popped and prepended to the head of CLOSED. What is the final head-to-tail CLOSED list? (No spaces)",
          "type": "SA",
          "accept": [
            "G,B,A,S",
            "G, B, A, S"
          ],
          "placeholder": "e.g., G,B,A,S",
          "takeaway": "Prepending G to [B,A,S] yields G,B,A,S — always reverse the pop timeline for CS3003 CLOSED."
        }
      ]
    },
    {
      "id": 2,
      "qid": "TRAP-02",
      "week": "W2",
      "module": "M01",
      "source": "[2026-10-19 @ 11:16]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "CS3003 DFS Duplicate Filtering on OPEN",
      "type": "MCQ",
      "prompt": "During a CS3003 Depth-First Search trace, expanding S produced MoveGen(S) = [A, C], leaving OPEN = [A, C] and CLOSED = [S]. Next, DFS pops A and generates MoveGen(A) = [B, C], where node C is already waiting in OPEN. Does CS3003 DFS push a duplicate copy of C onto OPEN?",
      "options": [
        {
          "text": "NO — CS3003 DFS runs RemoveSeen(children, OPEN ∪ CLOSED) upon generation, filtering out C and leaving OPEN = [B, C].",
          "ok": true
        },
        {
          "text": "YES — RemoveSeen only checks CLOSED, so C (still in OPEN) is re-pushed ahead of the old copy.",
          "ok": false
        },
        {
          "text": "YES — like PDSA stack-based DFS, it pushes duplicate C onto the top of OPEN so OPEN becomes [B, C, C].",
          "ok": false
        },
        {
          "text": "NO — it deletes the older C from OPEN and inserts the new C at the head so OPEN becomes [C, B].",
          "ok": false
        }
      ],
      "hints": [
        "Distinguish CS3003's RemoveSeen step from PDSA's standard stack-DFS that only checks visited on pop.",
        "Check which union of lists RemoveSeen filters generated children against BEFORE prepending to OPEN."
      ],
      "steps": [
        "Step 1 — When A is popped, MoveGen(A) yields [B, C]. Before touching OPEN, CS3003 DFS executes RemoveSeen([B, C], OPEN ∪ CLOSED).",
        "Step 2 — Because C is already present in OPEN, C is discarded immediately; only [B] survives and is prepended in MoveGen order to give OPEN = [B, C].",
        "Step 3 — Baskaran GMeet rule [2026-10-19 @ 11:16]: CS3003 DFS ≠ PDSA DFS — RemoveSeen filters against OPEN ∪ CLOSED upon generation and NEVER re-pushes a node already waiting in OPEN (Answer: NO)."
      ],
      "trap": "Applying PDSA DFS behavior (pushing duplicate copies of nodes already in OPEN and skipping them only when popped).",
      "breakdown": [
        {
          "label": "Part (a) · RemoveSeen Membership Set",
          "prompt": "Upon generating children of a popped node, which set does CS3003 DFS filter them against?",
          "type": "MCQ",
          "options": [
            {
              "text": "OPEN ∪ CLOSED (both waiting and expanded nodes)",
              "ok": true
            },
            {
              "text": "CLOSED only (already expanded nodes)",
              "ok": false
            },
            {
              "text": "None — duplicates are removed only upon popping",
              "ok": false
            },
            {
              "text": "OPEN only (frontier nodes)",
              "ok": false
            }
          ],
          "takeaway": "Checking OPEN ∪ CLOSED at generation time prevents every duplicate from ever entering OPEN."
        },
        {
          "label": "Part (b) · Resulting OPEN List",
          "prompt": "After A is popped from OPEN = [A, C] and MoveGen(A) = [B, C] is filtered, enter the resulting OPEN list head-to-tail. (Format: X,Y, no spaces)",
          "type": "SA",
          "accept": [
            "B,C",
            "B, C"
          ],
          "placeholder": "e.g., B,C",
          "takeaway": "C is filtered out as seen in OPEN, so only B is prepended, giving OPEN = [B, C] with zero duplicates."
        }
      ]
    },
    {
      "id": 3,
      "qid": "TRAP-03",
      "week": "W2",
      "module": "M01",
      "source": "[2025-01-29 @ 55:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "SimpleSearch2 — Goal Detection vs Path Reconstruction",
      "type": "MCQ",
      "prompt": "Consider running the CS3003 SimpleSearch2 algorithm on a finite state-space graph containing cycles and a reachable goal node G. Once GoalTest(G) returns True, can SimpleSearch2 reconstruct the solution path from start S to goal G?",
      "options": [
        {
          "text": "NO — SimpleSearch2 has no CLOSED list and therefore loops infinitely on cyclic graphs without even finding G.",
          "ok": false
        },
        {
          "text": "NO — SimpleSearch2 adds CLOSED to guarantee termination on finite graphs, but stores bare nodes instead of (node, parent) pairs, so it finds only the goal, not the path.",
          "ok": true
        },
        {
          "text": "YES — reversing the CLOSED list from head to tail directly gives the solution path from S to G.",
          "ok": false
        },
        {
          "text": "YES — SimpleSearch2 stores (node, parent) pointers in CLOSED and invokes ReconstructPath(G).",
          "ok": false
        }
      ],
      "hints": [
        "Recall the exact progression: SimpleSearch1 (no CLOSED) -> SimpleSearch2 (adds CLOSED) -> SimpleSearch3 (adds parent pointers).",
        "Does CLOSED store parent links in SimpleSearch2, or only bare node identifiers?"
      ],
      "steps": [
        "Step 1 — SimpleSearch2 introduces a CLOSED list so repeated states are not re-expanded, ensuring termination on finite graphs.",
        "Step 2 — However, OPEN and CLOSED still store bare node labels rather than (node, parent) tuples; path reconstruction requires SimpleSearch3's parent pointers.",
        "Step 3 — Baskaran GMeet rule [2025-01-29 @ 55:00]: SimpleSearch2 finds a GOAL, not a PATH — it CANNOT reconstruct the solution path (Answer: NO)."
      ],
      "trap": "Assuming the presence of a CLOSED list automatically allows path reconstruction (which actually requires SimpleSearch3's (node, parent) pairs)."
    },
    {
      "id": 4,
      "qid": "TRAP-04",
      "week": "W2",
      "module": "M01",
      "source": "[2026-10-19 @ 18:48]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "8-Puzzle State Space Disjoint Connected Components",
      "type": "SA",
      "prompt": "The full 8-Puzzle state space contains all 9! = 362,880 arrangements of the 8 numbered tiles and the blank space, with undirected edges corresponding to legal single-tile slides. Because every legal slide preserves permutation-inversion parity, the full state space splits into mutually unreachable subspaces. How many disjoint connected components does the 8-Puzzle state space have? Enter a single integer.",
      "accept": [
        "2"
      ],
      "placeholder": "Enter an integer",
      "hints": [
        "A state space can be larger than the reachable subspace from a single start state.",
        "Even-parity states can only reach even-parity states, and odd-parity states can only reach odd-parity states."
      ],
      "steps": [
        "Step 1 — All 9! tile permutations partition cleanly by inversion parity into two equal-sized subspaces of 9!/2 = 181,440 states each.",
        "Step 2 — No sequence of legal moves crosses between even and odd parity components (contrast Rubik's Cube: 12 components; Chess/Tic-Tac-Toe: directed graphs because turns alternate).",
        "Step 3 — Baskaran GMeet rule [2026-10-19 @ 18:48]: The 8-Puzzle state space has exactly 2 disjoint connected components (Answer: 2)."
      ],
      "trap": "Confusing the full state space (all 9! configurations across 2 disjoint components) with the reachable subspace (1 component of 9!/2 states), or forgetting Rubik's Cube has 12.",
      "breakdown": [
        {
          "label": "Part (a) · Reachable Subspace Fraction",
          "prompt": "From a given valid start state of the 8-Puzzle, what fraction of all 9! tile configurations are reachable via legal slides?",
          "type": "MCQ",
          "options": [
            {
              "text": "1/12 (same parity structure as Rubik's Cube)",
              "ok": false
            },
            {
              "text": "1/2 (9!/2 = 181,440 states)",
              "ok": true
            },
            {
              "text": "All of them (9! = 362,880 states)",
              "ok": false
            },
            {
              "text": "1/9 (fixed blank position)",
              "ok": false
            }
          ],
          "takeaway": "Exactly half of all 9! permutations share the start state's parity, leaving the other half unreachable."
        },
        {
          "label": "Part (b) · Number of Disjoint Components",
          "prompt": "Hence, how many disjoint connected components make up the complete 8-Puzzle state space? (Enter an integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Two parity classes yield exactly 2 disjoint components (unlike Rubik's Cube with 12, or Chess/Tic-Tac-Toe which are directed)."
        }
      ]
    },
    {
      "id": 5,
      "qid": "TRAP-05",
      "week": "W2",
      "module": "M01",
      "source": "[2025-01-22 @ 33:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "CS3003 Space Complexity Convention (OPEN vs CLOSED)",
      "type": "SA",
      "prompt": "In CS3003 state-space search analysis, Time complexity is measured by |CLOSED| (the number of nodes expanded during search), and practical search algorithms are typically memory-bound rather than compute-bound. Under the CS3003 course convention, which list's size measures Space complexity? Enter either OPEN or CLOSED in uppercase. NO SPACES.",
      "accept": [
        "OPEN"
      ],
      "placeholder": "OPEN or CLOSED",
      "hints": [
        "Time tracks work already completed (expanded nodes in CLOSED); Space tracks the active frontier kept in RAM.",
        "Pick between the two core search lists: OPEN (frontier) vs CLOSED (expanded)."
      ],
      "steps": [
        "Step 1 — In CS3003, Time complexity = |CLOSED| (count of expanded/visited nodes) and Space complexity = |OPEN| (frontier stored simultaneously in memory).",
        "Step 2 — Because the frontier grows exponentially with depth in breadth-first/best-first search, search runs out of memory long before CPU time.",
        "Step 3 — Baskaran GMeet rule [2025-01-22 @ 33:00]: Time = |CLOSED|, Space = |OPEN| (Answer: OPEN)."
      ],
      "trap": "Reporting CLOSED (which measures Time in CS3003) or OPEN + CLOSED instead of the course's explicit Space = |OPEN| convention."
    },
    {
      "id": 6,
      "qid": "TRAP-06",
      "week": "W2",
      "module": "M01",
      "source": "[2026-10-26 @ 18:28]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Exam Answer Format Placeholder vs True Path Length",
      "type": "MCQ",
      "prompt": "A CS3003 End-Term short-answer question asks for the path returned by BFS and ends with the hint: \"Format: A,B,C (NO SPACES, TABS, OR BRACKETS)\". Your carefully verified BFS trace finds a 5-node optimal path S -> P -> Q -> R -> G. Should you enter all 5 nodes (`S,P,Q,R,G`)?",
      "options": [
        {
          "text": "NO — truncate to 3 nodes (`S,P,Q`) because the format example shows exactly 3 letters.",
          "ok": false
        },
        {
          "text": "NO — drop S and G and enter only the 3 intermediate nodes (`P,Q,R`) to match the 3-letter format.",
          "ok": false
        },
        {
          "text": "YES — enter all 5 nodes (`S,P,Q,R,G`); \"Format: A,B,C\" demonstrates comma-separated syntax ONLY, never the expected answer length.",
          "ok": true
        },
        {
          "text": "NO — your trace must be wrong because CS3003 format placeholders always match the exact length of the answer key.",
          "ok": false
        }
      ],
      "hints": [
        "Format strings like 'A,B,C' or 'X,17' intentionally avoid leaking the answer length to students.",
        "Match the punctuation (commas, no spaces) while reporting every node of your true solution."
      ],
      "steps": [
        "Step 1 — Format hints such as 'Format: A,B,C' or 'R9,201,202,203,204' specify delimiter and casing syntax without revealing how many items belong in the answer.",
        "Step 2 — Therefore a verified 5-node path MUST be entered in full as S,P,Q,R,G — never truncated to 3 symbols.",
        "Step 3 — Baskaran GMeet rule [2026-10-26 @ 18:28]: Format placeholder ≠ answer length; enter all 5 nodes (Answer: YES)."
      ],
      "trap": "Truncating a valid 4- or 5-node sequence to 3 items (or second-guessing a correct trace) because the format sample wrote 'A,B,C'."
    },
    {
      "id": 7,
      "qid": "TRAP-07",
      "week": "W3-4",
      "module": "M02",
      "source": "[2026-10-26 @ 66:44]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Sep 2026 Tabu Search Pseudocode — Line 8/10 Aspiration Swap",
      "type": "SA",
      "prompt": "In the revised September 2026 CS3003 Week 4 Tabu Search pseudocode PDF, Prof. Baskaran explicitly swapped the order of Line 8 (the `best_ever` aspiration check) and Line 10 (standard allowed-move selection / tabu update). In this updated Sep 2026 pseudocode, is `best_ever` checked BEFORE or AFTER Line 10? Enter BEFORE or AFTER in uppercase. NO SPACES.",
      "accept": [
        "BEFORE"
      ],
      "placeholder": "BEFORE or AFTER",
      "hints": [
        "Pre-Sep-2026 PYQ traces gave different results whenever a tabu neighbor beat best_ever.",
        "Aspiration override must be checked FIRST so a globally best tabu move is not skipped."
      ],
      "steps": [
        "Step 1 — In the Sep 2026 Week 4 PDF update, the aspiration check against `best_ever` (Line 8) was moved BEFORE Line 10.",
        "Step 2 — As a result, any neighbor improving upon `best_ever` overrides its tabu status immediately before standard non-tabu filtering runs.",
        "Step 3 — Baskaran GMeet rule [2026-10-26 @ 66:44]: Always check `best_ever` FIRST — BEFORE Line 10 (Answer: BEFORE)."
      ],
      "trap": "Tracing Sep-2026+ Tabu Search exams with pre-Sep-2026 PYQ notes where Line 10 ran before the `best_ever` aspiration check.",
      "breakdown": [
        {
          "label": "Part (a) · Role of the Aspiration Criterion",
          "prompt": "What does the `best_ever` aspiration check allow Tabu Search to do when a currently tabu move improves on `best_ever`?",
          "type": "MCQ",
          "options": [
            {
              "text": "Terminate Tabu Search immediately without updating current state",
              "ok": false
            },
            {
              "text": "Reset all tabu tenures to infinity",
              "ok": false
            },
            {
              "text": "Override the tabu restriction and accept that move immediately",
              "ok": true
            },
            {
              "text": "Keep the move forbidden until its tabu tenure reaches 0",
              "ok": false
            }
          ],
          "takeaway": "Aspiration lets a globally record-breaking state bypass the tabu lock — which only works cleanly when checked first."
        },
        {
          "label": "Part (b) · Sep 2026 Line Order",
          "prompt": "In the updated Sep 2026 CS3003 Tabu Search pseudocode, is `best_ever` checked BEFORE or AFTER Line 10? (Uppercase)",
          "type": "SA",
          "accept": [
            "BEFORE"
          ],
          "placeholder": "BEFORE or AFTER",
          "takeaway": "Check `best_ever` BEFORE Line 10; pre-Sep-2026 PYQ traces diverge whenever aspiration triggers."
        }
      ]
    },
    {
      "id": 8,
      "qid": "TRAP-08",
      "week": "W3-4",
      "module": "M02",
      "source": "[2026-10-26 @ 40:24]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Beam Search Voronoi Basin Eviction Trap",
      "type": "MCQ",
      "prompt": "A discrete optimization landscape is partitioned into k Voronoi basins of attraction around its local optima, including the unique global optimum G. Suppose we initialize Beam Search (beam width B = k) with exactly 1 start state inside EVERY Voronoi basin. Does this guarantee that Beam Search will find the global optimum G?",
      "options": [
        {
          "text": "NO — only because Beam Search cannot escape plateaus; on strictly sloped basins it would always find G.",
          "ok": false
        },
        {
          "text": "YES — because each of the B threads stays inside its own Voronoi basin and climbs independently to its local peak.",
          "ok": false
        },
        {
          "text": "YES — Beam Search guarantees global optimality whenever B equals or exceeds the number of local optima.",
          "ok": false
        },
        {
          "text": "NO — in Round 1, Beam Search pools all neighbors across the entire beam, so a rival basin with B better neighbors can evict G's basin immediately.",
          "ok": true
        }
      ],
      "hints": [
        "How does Beam Search differ from B independent runs of Hill Climbing?",
        "All generated neighbors from all B current states compete in a SINGLE global top-B ranking."
      ],
      "steps": [
        "Step 1 — Unlike B independent hill climbers, Beam Search merges the neighborhoods of all B current states and keeps only the globally best B states.",
        "Step 2 — Even if G's basin gets a seed state, another basin whose immediate Round-1 neighbors score higher can take all B beam slots, permanently evicting G's basin.",
        "Step 3 — Baskaran GMeet rule [2026-10-26 @ 40:24]: Placing 1 start state in every Voronoi basin does NOT guarantee Beam Search finds G — nothing guarantees the global optimum (Answer: NO)."
      ],
      "trap": "Confusing Beam Search with B isolated Hill-Climbing runs (forgetting global top-B pooling can evict the global optimum's basin on step 1).",
      "breakdown": [
        {
          "label": "Part (a) · Beam Selection Mechanism",
          "prompt": "After generating neighbors for all B states in the current beam, how does Beam Search form the next beam of size B?",
          "type": "MCQ",
          "options": [
            {
              "text": "Keep strictly 1 best neighbor from each of the B parent states",
              "ok": false
            },
            {
              "text": "Pick B neighbors uniformly at random",
              "ok": false
            },
            {
              "text": "Keep 1 state per Voronoi basin using a basin hash table",
              "ok": false
            },
            {
              "text": "Pool all generated neighbors together and keep the globally best B states",
              "ok": true
            }
          ],
          "takeaway": "Global pooling allows a single high-scoring rival neighborhood to capture all B slots."
        },
        {
          "label": "Part (b) · Global Optimum Guarantee",
          "prompt": "Therefore, if every Voronoi basin receives 1 seed state, can G's basin still be evicted in Round 1?",
          "type": "MCQ",
          "options": [
            {
              "text": "No — B = k prevents any basin from losing its slot.",
              "ok": false
            },
            {
              "text": "Yes — eviction happens if another basin yields B neighbors better than G-basin's neighbors, so finding G is NOT guaranteed.",
              "ok": true
            },
            {
              "text": "No — G's basin always produces the highest-scoring neighbor in Round 1.",
              "ok": false
            }
          ],
          "takeaway": "Beam Search offers no global-optimum guarantee even with full Voronoi coverage."
        }
      ]
    },
    {
      "id": 9,
      "qid": "TRAP-09",
      "week": "W3-4",
      "module": "M04",
      "source": "[2026-10-26 @ 25:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Non-Monotonicity of h(n) in Best-First Search",
      "type": "MCQ",
      "prompt": "During Greedy Best-First Search (minimization of heuristic h(n)), the algorithm pops node X with h(X) = 4, finds that X has no unseen neighbors (dead end), and then pops node Y from OPEN with h(Y) = 11. Can the h(n) values of popped nodes legitimately INCREASE during Best-First Search?",
      "options": [
        {
          "text": "YES — upon hitting a dead end, Best-First Search jumps to the best remaining node on OPEN, whose h(n) may be strictly higher than the dead end's h.",
          "ok": true
        },
        {
          "text": "YES — but only if the heuristic h(n) is inadmissible; admissible heuristics keep popped h(n) decreasing.",
          "ok": false
        },
        {
          "text": "NO — Best-First Search must backtrack along parent pointers one edge at a time like DFS.",
          "ok": false
        },
        {
          "text": "NO — because OPEN is a min-heap on h(n), popped h(n) values must form a monotonically non-increasing sequence.",
          "ok": false
        }
      ],
      "hints": [
        "Remember the contrast: DFS backtracks locally, whereas Best-First Search JUMPS globally across OPEN.",
        "If a child has smaller h than its siblings on OPEN and then hits a dead end, what is left on OPEN?"
      ],
      "steps": [
        "Step 1 — Best-First Search descends greedily into a promising branch (say h = 10 -> 6 -> 4) while leaving higher-h alternatives (e.g. h = 11) waiting on OPEN.",
        "Step 2 — When the h = 4 node is a dead end, OPEN's new minimum is h = 11, so the popped h-sequence rises (4 -> 11) as Best-First JUMPS across the search tree.",
        "Step 3 — Baskaran GMeet rule [2026-10-26 @ 25:00]: Popped h(n) in Best-First Search CAN rise (non-monotonic); Best-First jumps while DFS backtracks (Answer: YES)."
      ],
      "trap": "Mistaking a min-priority queue on OPEN for a monotonically decreasing sequence of popped h(n) values."
    },
    {
      "id": 10,
      "qid": "TRAP-10",
      "week": "W3-4",
      "module": "M02",
      "source": "[2026-10-30 @ 60:18]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "TSP Savings Constructive Algorithm — Exact Merge Count",
      "type": "SA",
      "prompt": "TSP is a Configuration problem (the state/tour itself is the solution, unlike Planning problems such as 8-Puzzle or Blocks World). In the constructive TSP Savings algorithm on n cities (n >= 3), we start with (n - 1) two-edge loops anchored at a base city and repeatedly merge pairs of loops (noting that negative savings can occur on non-metric graphs) until a single tour remains. How many merges does the TSP Savings algorithm perform on n cities? Express concisely in terms of n with NO SPACES. (Format: n-k)",
      "accept": [
        "n-2",
        "n - 2"
      ],
      "placeholder": "e.g., n-2",
      "hints": [
        "Count the initial petal loops anchored at the base city: one loop for each of the other (n - 1) cities.",
        "Every merge reduces the number of loops by 1, and we stop when 1 single Hamiltonian tour remains."
      ],
      "steps": [
        "Step 1 — Selecting 1 base city leaves (n - 1) other cities, forming (n - 1) initial 2-edge petal loops.",
        "Step 2 — Each merge combines two loops into one (reducing loop count by 1); going from (n - 1) loops down to 1 single tour takes (n - 1) - 1 = n - 2 merges.",
        "Step 3 — Baskaran GMeet rule [2026-10-30 @ 60:18]: TSP (configuration) Savings uses exact n-2 merges, and negative savings ARE possible (Answer: n-2)."
      ],
      "trap": "Answering n-1 (confusing number of initial loops with number of merges) or n (total edges in the final tour).",
      "breakdown": [
        {
          "label": "Part (a) · Initial Base-City Loops",
          "prompt": "With 1 base city fixed out of n total cities, how many initial 2-edge petal loops does TSP Savings start with? (Express in terms of n, no spaces)",
          "type": "SA",
          "accept": [
            "n-1",
            "n - 1"
          ],
          "placeholder": "e.g., n-1",
          "takeaway": "Each of the (n - 1) non-base cities forms its own initial petal loop to and from the base city."
        },
        {
          "label": "Part (b) · Total Merges to One Tour",
          "prompt": "Each merge reduces the number of loops by 1 until 1 complete tour remains. How many merges are performed? (No spaces)",
          "type": "SA",
          "accept": [
            "n-2",
            "n - 2"
          ],
          "placeholder": "e.g., n-2",
          "takeaway": "Reducing (n - 1) loops to 1 tour requires exactly (n - 1) - 1 = n - 2 merges (even if some savings are negative)."
        }
      ]
    },
    {
      "id": 11,
      "qid": "TRAP-11",
      "week": "W3-4",
      "module": "M02",
      "source": "[2026-10-26 @ 73:24]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Bipartite Parity in 1-Bit-Flip SAT & 8-Puzzle Graphs",
      "type": "MCQ",
      "prompt": "Consider the 1-bit-flip SAT state space (n Boolean variables; MoveGen flips exactly 1 bit) organized into BFS levels by Hamming distance d from start assignment S. Can an edge ever exist directly between two states that sit at the exact same Hamming distance d from S?",
      "options": [
        {
          "text": "YES — flipping a bit that disagrees with S leaves the Hamming distance unchanged.",
          "ok": false
        },
        {
          "text": "NO — every 1-bit flip changes Hamming distance from S by +1 or -1 (strictly flipping parity), so the graph is bipartite with zero same-level edges.",
          "ok": true
        },
        {
          "text": "YES — only 8-Puzzle is bipartite; SAT hypercubes contain triangles (odd cycles).",
          "ok": false
        },
        {
          "text": "YES — same-level cross-edges exist at all even levels d >= 2.",
          "ok": false
        }
      ],
      "hints": [
        "Track what happens to Hamming distance d(X, S) when you flip 1 bit of X.",
        "If a bit matched S, flipping it adds +1; if it differed from S, flipping it subtracts 1."
      ],
      "steps": [
        "Step 1 — Flipping any single bit in X either creates a new mismatch with S (distance d -> d+1) or removes an existing mismatch (distance d -> d-1); it NEVER keeps distance equal to d.",
        "Step 2 — Hence every edge connects opposite-parity levels (even <-> odd), making both 1-bit-flip SAT and 8-Puzzle bipartite (with back-edges skipping alternate levels, grandchild -> grandparent).",
        "Step 3 — Baskaran GMeet rule [2026-10-26 @ 73:24]: Two states at the exact same Hamming distance in 1-bit-flip SAT can NEVER share an edge (Answer: NO)."
      ],
      "trap": "Drawing horizontal same-level edges in a BFS level diagram of 1-bit-flip SAT or 8-Puzzle despite strict bipartite parity.",
      "breakdown": [
        {
          "label": "Part (a) · Effect of One Bit-Flip on Distance",
          "prompt": "If state X has Hamming distance d from S, what are the ONLY possible Hamming distances of a 1-bit-flip neighbor of X?",
          "type": "MCQ",
          "options": [
            {
              "text": "d or d + 2",
              "ok": false
            },
            {
              "text": "d - 1 or d + 1",
              "ok": true
            },
            {
              "text": "d - 1, d, or d + 1",
              "ok": false
            },
            {
              "text": "Only d + 1",
              "ok": false
            }
          ],
          "takeaway": "Every move changes distance parity by ±1, ruling out any d -> d transition."
        },
        {
          "label": "Part (b) · Same-Level Edge Possibility",
          "prompt": "Therefore, can two states at identical Hamming distance d from S ever have an edge between them?",
          "type": "MCQ",
          "options": [
            {
              "text": "No — the graph is bipartite, so no edges exist within the same level.",
              "ok": true
            },
            {
              "text": "Yes — whenever d >= 1 and n >= 3.",
              "ok": false
            },
            {
              "text": "Yes — only when n is odd.",
              "ok": false
            }
          ],
          "takeaway": "Both 1-bit-flip SAT and 8-Puzzle are bipartite with zero same-level cross-edges."
        }
      ]
    },
    {
      "id": 12,
      "qid": "TRAP-12",
      "week": "W4-5",
      "module": "M05",
      "source": "[2026-10-30 @ 08:44]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Canonical CS3003 TSP Tour Notation & Direction",
      "type": "SA",
      "prompt": "A symmetric 5-city TSP solver finds the closed cycle A - C - D - E - B - A. Using CS3003's mandatory canonical TSP tour format — start at base city A, do NOT repeat A at the end, and travel from A toward the alphabetically smaller adjacent city first — enter the canonical tour string. Comma-separated uppercase letters, NO SPACES. (Format: A,X,Y,Z,W)",
      "accept": [
        "A,B,E,D,C",
        "A, B, E, D, C"
      ],
      "placeholder": "e.g., A,B,E,D,C",
      "hints": [
        "Check the two cities immediately adjacent to A in the cycle A - C - D - E - B - A: they are C and B.",
        "Travel from A toward B (alphabetically smaller than C), and do NOT append a trailing A."
      ],
      "steps": [
        "Step 1 — In the undirected cycle A - C - D - E - B - A, the two neighbors of base city A are B and C. Since B < C alphabetically, traverse A -> B -> E -> D -> C.",
        "Step 2 — Omit the repeated start city A at the end (and write individual edges alphabetically, e.g., BC rather than CB).",
        "Step 3 — Baskaran GMeet rule [2026-10-30 @ 08:44]: Start at A, step to the alphabetically smaller neighbor first, and never repeat A at the end => A,B,E,D,C."
      ],
      "trap": "Entering A,C,D,E,B (wrong direction: C > B) or appending the start city again as A,B,E,D,C,A.",
      "breakdown": [
        {
          "label": "Part (a) · Alphabetically Smaller Neighbor of A",
          "prompt": "In the closed cycle A - C - D - E - B - A, A's two neighbors are C and B. Which city must immediately follow A in canonical notation?",
          "type": "SA",
          "accept": [
            "B"
          ],
          "placeholder": "Single letter",
          "takeaway": "Since B precedes C alphabetically, canonical traversal moves from A to B."
        },
        {
          "label": "Part (b) · Full Canonical Tour (No Trailing A)",
          "prompt": "Continuing around the cycle from A through B without repeating A at the end, enter the 5-city tour. (Format: A,X,Y,Z,W, no spaces)",
          "type": "SA",
          "accept": [
            "A,B,E,D,C",
            "A, B, E, D, C"
          ],
          "placeholder": "e.g., A,B,E,D,C",
          "takeaway": "Reversing A-C-D-E-B-A and dropping the closing A yields A,B,E,D,C."
        }
      ]
    },
    {
      "id": 13,
      "qid": "TRAP-13",
      "week": "W5",
      "module": "M05",
      "source": "[2026-07-27 @ 01:32]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "TSP Branch-and-Bound PI/PE Subtour-Exclusion Closure",
      "type": "SA",
      "prompt": "During CS3003 TSP Branch-and-Bound on a 5-city graph {A, B, C, D, E}, a search node has permanently included edges PI = {AB, BC}. Applying PI/PE fixed-point inference to prevent any premature subtour of length less than 5, which edge closing the 3-city cycle on {A, B, C} becomes permanently excluded (PE)? Enter the 2-letter edge label in alphabetical order. NO SPACES OR TILDE.",
      "accept": [
        "AC",
        "~AC"
      ],
      "placeholder": "e.g., AC",
      "hints": [
        "A valid 5-city TSP tour cannot contain a closed 3-city cycle.",
        "With AB and BC already forced into the tour, adding the chord between A and C closes a 3-cycle."
      ],
      "steps": [
        "Step 1 — Because AB and BC are both in PI, A-B-C is a forced 2-edge path inside the partial tour (and city B already has degree 2, also forcing BD, BE into PE).",
        "Step 2 — Including edge AC would close the 3-city subtour A-B-C-A (length 3 < 5), which is illegal in a 5-city Hamiltonian cycle, so AC MUST enter PE (~AC).",
        "Step 3 — Baskaran GMeet rule [2026-07-27 @ 01:32]: Repeat PI/PE closure to fixed point (AB,BC in PI => ~AC in PE), branch strictly in ascending edge cost, and stop on the first singleton popped (Answer: AC)."
      ],
      "trap": "Forgetting subtour-elimination closure (~AC) during PI/PE fixed-point propagation — or writing CA instead of alphabetical AC.",
      "breakdown": [
        {
          "label": "Part (a) · Premature Subtour Violation",
          "prompt": "Why does including a third edge among {A, B, C} violate a 5-city TSP tour when PI = {AB, BC}?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because edge AC is always the most expensive edge in a triangle.",
              "ok": false
            },
            {
              "text": "Because A and C cannot have degree 2 in any tour.",
              "ok": false
            },
            {
              "text": "No edge is excluded until 4 edges are in PI.",
              "ok": false
            },
            {
              "text": "Adding AC closes a 3-city subtour A-B-C-A of length 3 < 5, disconnecting D and E.",
              "ok": true
            }
          ],
          "takeaway": "Subtour elimination immediately forbids any edge that closes a cycle shorter than n cities."
        },
        {
          "label": "Part (b) · Canonical PE Edge Label",
          "prompt": "Write that permanently excluded subtour-closing edge in CS3003 alphabetical edge notation (2 letters, no spaces).",
          "type": "SA",
          "accept": [
            "AC",
            "~AC"
          ],
          "placeholder": "e.g., AC",
          "takeaway": "Write edges alphabetically as AC (never CA); repeat PI/PE inference until fixed point before recomputing LB."
        }
      ]
    },
    {
      "id": 14,
      "qid": "TRAP-14",
      "week": "W5-6",
      "module": "M06",
      "source": "[2025-02-12 @ 31:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "SMGS Safe Deletion Under a Monotone Heuristic",
      "type": "SA",
      "prompt": "Course A* never reopens CLOSED nodes (instead running DFS PropagateImprovement when a better path reaches CLOSED). Under a monotone (consistent) heuristic satisfying h(m) <= c(m, n) + h(n), search never leaks improved paths back into CLOSED. Consequently, Sparse Memory Graph Search (SMGS) splits CLOSED into BOUNDARY nodes (adjacent to unexpanded nodes) and interior KERNEL nodes (all neighbors already in CLOSED). Which class of CLOSED nodes can SMGS safely delete? Enter BOUNDARY or KERNEL (uppercase, NO SPACES).",
      "accept": [
        "KERNEL"
      ],
      "placeholder": "BOUNDARY or KERNEL",
      "hints": [
        "Deleted nodes must NEVER be reachable directly from OPEN, or search might re-generate them and loop.",
        "BOUNDARY acts as a protective wall shielding interior CLOSED nodes from OPEN."
      ],
      "steps": [
        "Step 1 — Under a monotone heuristic, every node popped from OPEN already has its optimal g*(n), so PropagateImprovement into CLOSED is never needed.",
        "Step 2 — Keeping BOUNDARY prevents OPEN from leaking back into CLOSED, while interior KERNEL nodes have no neighbors outside CLOSED and can be safely deleted from RAM.",
        "Step 3 — Baskaran GMeet rule [2025-02-12 @ 31:00]: Under monotone h, SMGS safely deletes KERNEL nodes while retaining BOUNDARY (Answer: KERNEL)."
      ],
      "trap": "Deleting BOUNDARY instead of KERNEL — deleting BOUNDARY destroys the barrier against OPEN, causing re-expansion and potential loops.",
      "breakdown": [
        {
          "label": "Part (a) · Role of BOUNDARY in SMGS",
          "prompt": "Why MUST SMGS retain BOUNDARY nodes in CLOSED even under a monotone heuristic?",
          "type": "MCQ",
          "options": [
            {
              "text": "BOUNDARY nodes have neighbors still in OPEN/unseen; retaining them stops search from leaking back into deleted interior states.",
              "ok": true
            },
            {
              "text": "BOUNDARY nodes always contain the goal state.",
              "ok": false
            },
            {
              "text": "BOUNDARY nodes have higher f-values than KERNEL nodes.",
              "ok": false
            },
            {
              "text": "SMGS actually deletes BOUNDARY and keeps KERNEL.",
              "ok": false
            }
          ],
          "takeaway": "BOUNDARY forms the protective shell separating the frontier from the interior of CLOSED."
        },
        {
          "label": "Part (b) · Safely Deletable Node Class",
          "prompt": "Which interior CLOSED node class can SMGS safely delete to save memory? (Enter BOUNDARY or KERNEL)",
          "type": "SA",
          "accept": [
            "KERNEL"
          ],
          "placeholder": "BOUNDARY or KERNEL",
          "takeaway": "KERNEL nodes have all neighbors in CLOSED, so deleting them frees RAM without losing completeness or optimality."
        }
      ]
    },
    {
      "id": 15,
      "qid": "TRAP-15",
      "week": "W7",
      "module": "M08",
      "source": "[2026-04-06 @ 12:31]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "SSS* Cluster vs MAX Strategy Dual Selection Rule",
      "type": "SA",
      "prompt": "In CS3003 game-tree theory, a MAX Strategy selects 1 child at every MAX node and ALL children at every MIN node (its value is the minimum of its leaves). An SSS* Cluster is the exact dual, holding an upper bound h on all strategies inside it by selecting ALL children at every MAX node. How many children are picked at each MIN node in an SSS* cluster? Enter a single integer.",
      "accept": [
        "1"
      ],
      "placeholder": "Enter an integer",
      "hints": [
        "Strategy = (1 at MAX, ALL at MIN). Flip both quantifiers for the dual Cluster.",
        "When SSS* expands a LIVE MIN node, it queues ONLY its single leftmost child."
      ],
      "steps": [
        "Step 1 — Recall the exact duality: MAX Strategy = (1 child at MAX, ALL children at MIN); SSS* Cluster = (ALL children at MAX, 1 leftmost child at MIN).",
        "Step 2 — Keeping 1 child at MIN fixes one opponent response while leaving all MAX choices open, guaranteeing the cluster's h is an upper bound on every strategy inside.",
        "Step 3 — Baskaran GMeet rule [2026-04-06 @ 12:31]: In an SSS* cluster, exactly 1 (the leftmost) child is picked at each MIN node (Answer: 1)."
      ],
      "trap": "Swapping Strategy and Cluster rules — queuing all children of a MIN node instead of only 1 (leftmost) child.",
      "breakdown": [
        {
          "label": "Part (a) · Strategy vs Cluster Duality",
          "prompt": "At a LIVE MAX node vs a LIVE MIN node, what does SSS* push onto OPEN?",
          "type": "MCQ",
          "options": [
            {
              "text": "ALL children at both MAX and MIN nodes",
              "ok": false
            },
            {
              "text": "MAX -> ALL children; MIN -> 1 (leftmost) child only",
              "ok": true
            },
            {
              "text": "1 child at both MAX and MIN nodes",
              "ok": false
            },
            {
              "text": "MAX -> 1 (leftmost) child only; MIN -> ALL children",
              "ok": false
            }
          ],
          "takeaway": "A cluster bundles many MAX strategies together (ALL at MAX) against a single MIN branch (1 at MIN)."
        },
        {
          "label": "Part (b) · Exact MIN Child Count",
          "prompt": "Enter the exact number of children picked at each MIN node in an SSS* cluster. (Single integer)",
          "type": "SA",
          "accept": [
            "1"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Exactly 1 (leftmost) child is queued when expanding a LIVE MIN node; siblings enter only after it returns SOLVED."
        }
      ]
    },
    {
      "id": 16,
      "qid": "TRAP-16",
      "week": "W7",
      "module": "M09",
      "source": "[2026-04-06 @ 43:20]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Pure Iterative SSS* — When SOLVED Nodes Trigger Backup & Purge",
      "type": "MCQ",
      "prompt": "In CS3003's PURE ITERATIVE SSS* algorithm (correcting the 1-node recursive glitch in older lecture slides), suppose popping a LIVE leaf pushes (L, SOLVED, 12) onto OPEN while higher-h nodes remain ahead of it. When does a SOLVED node trigger parent backup and descendant purging?",
      "options": [
        {
          "text": "IMMEDIATELY — the instant a leaf is evaluated as SOLVED, it recursively backs up to its parent and purges siblings.",
          "ok": false
        },
        {
          "text": "ONLY when OPEN contains zero LIVE nodes left anywhere in the tree.",
          "ok": false
        },
        {
          "text": "WHEN POPPED — only after the SOLVED node reaches the head of OPEN and is popped (never immediately upon creation).",
          "ok": true
        },
        {
          "text": "IMMEDIATELY if its parent is a MAX node, and WHEN POPPED if its parent is a MIN node.",
          "ok": false
        }
      ],
      "hints": [
        "Prof. Baskaran flagged a 1-node recursive shortcut on the old slides — exam grading uses pure iterative SSS* ONLY.",
        "Every transition in pure iterative SSS* happens strictly on the single tuple popped from the head of OPEN."
      ],
      "steps": [
        "Step 1 — When a LIVE leaf is popped, pure iterative SSS* ONLY computes h' = min(h, eval(leaf)) and inserts (leaf, SOLVED, h') into OPEN sorted by descending h.",
        "Step 2 — Backup and purging happen ONLY when that SOLVED entry eventually rises to the head of OPEN and is popped (e.g., popping a SOLVED MIN child of MAX unconditionally pushes the MAX parent SOLVED and purges ALL descendants of that MAX parent).",
        "Step 3 — Baskaran GMeet rule [2026-04-06 @ 43:20]: Never use the buggy recursive shortcut — in pure iterative SSS*, a SOLVED node triggers backup/pruning ONLY WHEN POPPED (Answer: WHEN POPPED)."
      ],
      "trap": "Immediately backing up or purging a SOLVED leaf before it reaches the head of OPEN, which corrupts both the pruned-leaf list and pop sequence.",
      "breakdown": [
        {
          "label": "Part (a) · Transition on Popping a LIVE Leaf",
          "prompt": "If (A, LIVE, 20) is popped and leaf A has eval(A) = 12, what h-value is pushed with (A, SOLVED, h')?",
          "type": "SA",
          "accept": [
            "12"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "A LIVE leaf transitions to (A, SOLVED, min(20, 12)) = (A, SOLVED, 12) and sits in OPEN behind higher-h entries."
        },
        {
          "label": "Part (b) · Trigger Timing for Backup/Purge",
          "prompt": "Does (A, SOLVED, 12) back up to its parent immediately, or only when popped from the head of OPEN?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only after all sibling leaves become SOLVED",
              "ok": false
            },
            {
              "text": "WHEN POPPED from the head of OPEN",
              "ok": true
            },
            {
              "text": "IMMEDIATELY upon creation",
              "ok": false
            }
          ],
          "takeaway": "Pure iterative SSS* defers all backups and purges until the SOLVED tuple itself is popped — lower-h SOLVED nodes may even get purged first!"
        }
      ]
    },
    {
      "id": 17,
      "qid": "TRAP-17",
      "week": "W7",
      "module": "M08",
      "source": "[215428 #24]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "CS3003 Alpha-Beta Interval Collapse — Equality & Single/Last Child",
      "type": "MCQ",
      "prompt": "During a CS3003 Alpha-Beta trace, a MAX node M enters with [alpha, beta] = [0, 2] and has ONLY ONE child leaf H with value 2. After evaluating H, M updates alpha = max(0, 2) = 2, making alpha = 2 and beta = 2. Under CS3003's course Alpha-Beta pseudocode (counting interval collapses), does this count as an interval collapse?",
      "options": [
        {
          "text": "NO — a collapse requires strict inequality `alpha > beta`, so alpha = 2, beta = 2 does not count.",
          "ok": false
        },
        {
          "text": "NO — because H is the only child of M, no sibling leaf is physically pruned, so no collapse is counted.",
          "ok": false
        },
        {
          "text": "NO — equality `alpha == beta` counts as a collapse only at MIN nodes, not at MAX nodes.",
          "ok": false
        },
        {
          "text": "YES — CS3003 Alpha-Beta checks `alpha >= beta` (equality counts!) immediately after EVERY child, including single and last children.",
          "ok": true
        }
      ],
      "hints": [
        "CS3003 Alpha-Beta differs from Russell & Norvig's pruning count on TWO crucial details: equality and child position.",
        "Check the exact loop body: update alpha/beta, THEN immediately test `if alpha >= beta: break` after every child."
      ],
      "steps": [
        "Step 1 — After evaluating M's sole child H = 2, alpha updates from 0 to max(0, 2) = 2 while beta remains 2.",
        "Step 2 — The course loop immediately evaluates `alpha >= beta` (2 >= 2 is TRUE) and triggers a collapse/break even though no right sibling exists to skip.",
        "Step 3 — Baskaran GMeet rule [215428 #24]: CS3003 Alpha-Beta tests `alpha >= beta` (equality counts!) after EVERY child — including single and last children (Answer: YES)."
      ],
      "trap": "Counting only collapses that visibly skip a right sibling (or using strict `>`), which undercounts interval collapses on CS3003 exams (e.g., 2026T3Q2 Q9).",
      "breakdown": [
        {
          "label": "Part (a) · Updated Interval at MAX Node M",
          "prompt": "Starting with alpha = 0, beta = 2, MAX node M evaluates its only child H = 2. What is M's updated alpha value?",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "MAX updates alpha = max(0, 2) = 2, giving alpha = 2 and beta = 2."
        },
        {
          "label": "Part (b) · Course Collapse Condition Check",
          "prompt": "With alpha = 2 and beta = 2 after the ONLY child, does CS3003 count an interval collapse?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO — no sibling was pruned, so it does not count.",
              "ok": false
            },
            {
              "text": "NO — equality never triggers a cutoff.",
              "ok": false
            },
            {
              "text": "YES — `alpha >= beta` (2 >= 2) fires inside the loop after every child, even single/last ones.",
              "ok": true
            }
          ],
          "takeaway": "Always count every `alpha >= beta` hit after EVERY child — regardless of whether unvisited siblings remain."
        }
      ]
    },
    {
      "id": 18,
      "qid": "TRAP-18",
      "week": "W8",
      "module": "M11",
      "source": "[2024-07-31 @ 09:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "POP Makespan — Excluding Dummy Sentinels A0 and A_inf",
      "type": "SA",
      "prompt": "A completed single-arm Partial Order Plan (POP) has the strict causal/ordering chain A0 -> U -> P -> K -> S -> A_inf, where A0 encodes the start state, A_inf encodes the goal state, and U, P, K, S are 4 real STRIPS actions. (Recall also: POP monotonically adds links/orderings, an action never threatens its own incoming link, and open goals cannot be threatened.) What is the makespan of this plan? Enter a single integer.",
      "accept": [
        "4"
      ],
      "placeholder": "Enter an integer",
      "hints": [
        "Dummy sentinel actions A0 (initial state) and A_inf (goal test) take zero execution steps.",
        "Count ONLY real STRIPS actions along the longest sequential chain."
      ],
      "steps": [
        "Step 1 — Identify the longest execution chain of real actions: U -> P -> K -> S, which contains 4 sequential real actions.",
        "Step 2 — Exclude dummy sentinels A0 and A_inf (they represent start/goal bookkeeping and have 0 duration).",
        "Step 3 — Baskaran GMeet rule [2024-07-31 @ 09:00]: POP adds monotonically, has no self-threats or open-goal threats, and EXCLUDES A0 and A_inf from makespan => 4."
      ],
      "trap": "Answering 6 by mistakenly counting dummy sentinel actions A0 and A_inf as real plan steps.",
      "breakdown": [
        {
          "label": "Part (a) · Dummy Actions in Makespan",
          "prompt": "Do the POP dummy actions A0 (start) and A_inf (goal) contribute to plan length or makespan?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO — both A0 and A_inf have 0 cost and are strictly excluded from makespan.",
              "ok": true
            },
            {
              "text": "YES — include A0 only, exclude A_inf.",
              "ok": false
            },
            {
              "text": "YES — add +2 to count A0 and A_inf.",
              "ok": false
            }
          ],
          "takeaway": "A0 and A_inf are planning sentinels, never real domain actions."
        },
        {
          "label": "Part (b) · Plan Makespan",
          "prompt": "For A0 -> U -> P -> K -> S -> A_inf, enter the makespan. (Single integer)",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Excluding A0 and A_inf leaves the 4 real actions U, P, K, S => makespan = 4."
        }
      ]
    },
    {
      "id": 19,
      "qid": "TRAP-19",
      "week": "W8",
      "module": "M10",
      "source": "[213123 #35]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "CS3003 Goal Stack Planning vs Sussman's Anomaly",
      "type": "MCQ",
      "prompt": "In CS3003's course version of Goal Stack Planning (GSP), the main compound goal stays on the stack beneath its individual subgoals and re-pushes any subgoal that was clobbered while solving another subgoal. Can CS3003's course GSP solve Sussman's Anomaly?",
      "options": [
        {
          "text": "YES — retaining the main compound goal on the stack lets GSP re-push clobbered subgoals and solve Sussman's Anomaly (suboptimally, without looping).",
          "ok": true
        },
        {
          "text": "YES — and it always finds the shortest optimal 6-action interleaved plan.",
          "ok": false
        },
        {
          "text": "NO — Sussman's Anomaly proves Goal Stack Planning is incomplete and can never reach the goal state.",
          "ok": false
        },
        {
          "text": "NO — GSP can only solve Sussman's Anomaly if action precondition sets are also counted as main compound goals.",
          "ok": false
        }
      ],
      "hints": [
        "Sussman's Anomaly defeats optimality of linear planning — does it defeat completeness of CS3003 GSP?",
        "Because the full compound goal sits below the subgoals, GSP verifies all conjuncts before terminating and repushes any broken one."
      ],
      "steps": [
        "Step 1 — In CS3003 GSP, once individual subgoals pop, the main compound goal re-surfaces at the top of the stack; any clobbered conjunct (e.g., on(A,B) or on(B,C)) is repushed and repaired.",
        "Step 2 — Thus CS3003 GSP DOES solve Sussman's Anomaly (producing a valid, albeit non-optimal, plan). Also remember: when counting compound-goal pushes, count ONLY the main compound goal, NOT action preconditions.",
        "Step 3 — Baskaran GMeet rule [213123 #35]: Course GSP keeps the main compound goal and repushes unsatisfied subgoals, so it CAN solve Sussman's Anomaly (Answer: YES)."
      ],
      "trap": "Reciting from outside summaries that 'GSP cannot solve Sussman's Anomaly' (confusing non-optimality with unsolvability) or miscounting action preconditions as compound goals."
    },
    {
      "id": 20,
      "qid": "TRAP-20",
      "week": "W9",
      "module": "M12",
      "source": "[2026-08-24 @ 03:28]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Multi-Arm Blocks World — Mandatory Delete of Clear(A)",
      "type": "MCQ",
      "prompt": "When generalizing single-arm Blocks World STRIPS operators to a 2-arm domain with arm parameter r (e.g., Pickup(r1, A) and Unstack(r1, A, Y)), must Pickup(r1, A) explicitly include clear(A) in its Delete List?",
      "options": [
        {
          "text": "NO — only Unstack(r1, A, Y) needs to delete clear(A); Pickup(r1, A) does not.",
          "ok": false
        },
        {
          "text": "YES — if clear(A) remained true while arm r1 holds A, arm r2 could concurrently execute Stack(r2, C, A) and stack block C onto A in midair.",
          "ok": true
        },
        {
          "text": "NO — single-arm Blocks World omits clear(A) from Pickup's delete list, and armEmpty(r1) already prevents illegal stacking.",
          "ok": false
        },
        {
          "text": "YES — because deleting clear(A) is required to prevent arm r1 from putting A back on the table.",
          "ok": false
        }
      ],
      "hints": [
        "In single-arm Blocks World, why couldn't anything be stacked onto A while the arm held A?",
        "With 2 arms, arm r2 can hold block C at the exact same time arm r1 holds block A!"
      ],
      "steps": [
        "Step 1 — With 1 arm, holding(A) means no other arm exists to hold C and invoke Stack(C, A), so leaving clear(A) true is harmless.",
        "Step 2 — With >= 2 arms, arm r2 can hold C simultaneously; if Pickup(r1, A) or Unstack(r1, A, Y) fails to delete clear(A), Stack(r2, C, A) has all preconditions satisfied and stacks C onto A in midair! (Correspondingly, Putdown and Stack add clear(A) back.)",
        "Step 3 — Baskaran GMeet rule [2026-08-24 @ 03:28]: In >=2-arm Blocks World, Pickup(r, A) and Unstack(r, A, Y) MUST explicitly delete clear(A) (Answer: YES)."
      ],
      "trap": "Copying single-arm STRIPS operators verbatim into multi-arm Blocks World without adding `clear(A)` to Pickup/Unstack Delete lists (and to Putdown/Stack Add lists).",
      "breakdown": [
        {
          "label": "Part (a) · Why Single-Arm Didn't Fail",
          "prompt": "Why could single-arm Blocks World safely omit deleting clear(A) inside Pickup(A)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because clear(A) is automatically deleted by the STRIPS frame rule.",
              "ok": false
            },
            {
              "text": "With only 1 arm, once it holds A no second block C can be held to execute Stack(C, A).",
              "ok": true
            },
            {
              "text": "Because Pickup(A) already deletes onTable(A), which Stack(C, A) requires.",
              "ok": false
            }
          ],
          "takeaway": "Single-arm exclusivity hid the missing delete effect — a second arm breaks that assumption."
        },
        {
          "label": "Part (b) · Multi-Arm Fix",
          "prompt": "In 2-arm Blocks World, must Pickup(r1, A) and Unstack(r1, A, Y) delete clear(A) to prevent midair stacking?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO — clear(A) should stay true while A is held.",
              "ok": false
            },
            {
              "text": "NO — only Putdown(r1, A) should delete clear(A).",
              "ok": false
            },
            {
              "text": "YES — deleting clear(A) blocks arm r2 from executing Stack(r2, C, A) while r1 holds A.",
              "ok": true
            }
          ],
          "takeaway": "Always delete clear(X) on Pickup/Unstack and re-add clear(X) on Putdown/Stack in multi-arm domains."
        }
      ]
    },
    {
      "id": 21,
      "qid": "TRAP-21",
      "week": "W9",
      "module": "M13",
      "source": "[2026-08-31 @ 90:04]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "AO* DAG Propagation — Already-Expanded Parents ONLY",
      "type": "MCQ",
      "prompt": "In an AO* AND-OR DAG, shared child node J has two parents in the underlying problem graph: node B (NOT YET expanded) and node C (ALREADY expanded). AO* expands J, updating J's cost from 10 to 18. During AO*'s backward cost-propagation step, does parent B's cost get updated?",
      "options": [
        {
          "text": "NO — neither B nor C is updated unless J is marked SOLVED.",
          "ok": false
        },
        {
          "text": "YES — AO* propagates J's new cost to every parent of J in the full underlying problem DAG, including unexpanded B.",
          "ok": false
        },
        {
          "text": "NO — AO* propagates only through its explicit partial graph of ALREADY-EXPANDED parents; since B is unexpanded, J does not yet know B exists (only C is updated).",
          "ok": true
        },
        {
          "text": "YES — B is updated, and B is automatically marked expanded in the same step.",
          "ok": false
        }
      ],
      "hints": [
        "AO* builds the explicit search graph lazily as it expands nodes — edges from B to J do not exist in the search graph until B is expanded.",
        "Maintain an explicit 'expanded' checkmark on every node during an AO* exam trace."
      ],
      "steps": [
        "Step 1 — In AO*, a node only gains outgoing edges (and its children only gain back-pointers to it) AFTER that parent node is expanded.",
        "Step 2 — Because B is unexpanded, J has no back-pointer to B, so J's update propagates ONLY to C. (Once BOTH B and C are expanded, updates propagate to BOTH — even to an unmarked expanded parent!)",
        "Step 3 — Baskaran GMeet rule [2026-08-31 @ 90:04]: In an AO* DAG, propagate cost updates ONLY to ALREADY-EXPANDED parents (Answer: NO)."
      ],
      "trap": "Updating an unexpanded parent B because you can see edge B -> J printed on the exam sheet — OR later failing to update an unmarked parent that WAS already expanded.",
      "breakdown": [
        {
          "label": "Part (a) · Explicit Graph Back-Pointers",
          "prompt": "When only C has been expanded (and B has not), which parent(s) exist in AO*'s explicit search graph as parents of J?",
          "type": "MCQ",
          "options": [
            {
              "text": "Both B and C",
              "ok": false
            },
            {
              "text": "Neither B nor C",
              "ok": false
            },
            {
              "text": "Only B",
              "ok": false
            },
            {
              "text": "Only C",
              "ok": true
            }
          ],
          "takeaway": "Unexpanded node B hasn't generated its outgoing edges yet, so J cannot propagate to B."
        },
        {
          "label": "Part (b) · Once Both Parents Are Expanded",
          "prompt": "Later, suppose BOTH B and C have been expanded (with C marked best and B currently unmarked). When J updates now, which parent(s) receive the propagation?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only the currently marked parent C",
              "ok": false
            },
            {
              "text": "BOTH B and C (every already-expanded parent, marked or unmarked)",
              "ok": true
            },
            {
              "text": "Neither — updates stop once a node has two parents",
              "ok": false
            }
          ],
          "takeaway": "Track an 'expanded' checkmark on every node: propagate to ALL expanded parents, NEVER to unexpanded ones."
        }
      ]
    },
    {
      "id": 22,
      "qid": "TRAP-22",
      "week": "W9",
      "module": "M13",
      "source": "[2026-08-31 @ 78:40]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "AO* AND-Connector Cost — Adding 2c (One c Per Edge)",
      "type": "SA",
      "prompt": "In a CS3003 AO* AND-OR graph where every directed edge has uniform cost c = 2, non-primitive node G has a 2-child AND-connector G -> {A, B} with current heuristic values h(A) = 5 and h(B) = 8. Compute the exact cost of this AND-connector. Enter a single integer.",
      "accept": [
        "17"
      ],
      "placeholder": "Enter an integer",
      "hints": [
        "An AND-connector to k children uses k separate edges, each costing c (NOT a single +c for the whole hyperarc).",
        "Compute (h(A) + c) + (h(B) + c)."
      ],
      "steps": [
        "Step 1 — A 2-child AND-connector G -> {A, B} traverses two edges (G->A and G->B), adding 2 * c = 2 * 2 = 4 in edge cost.",
        "Step 2 — Connector cost = (h(A) + c) + (h(B) + c) = (5 + 2) + (8 + 2) = 17. (Also remember: expand the HIGHEST-cost unexpanded AND-child first, never expand primitives, and exclude t=0 from S's update list!)",
        "Step 3 — Baskaran GMeet rule [2026-08-31 @ 78:40]: An AND-hyperedge G -> {A, B} adds 2*c (one c per edge) => 5 + 8 + 4 = 17."
      ],
      "trap": "Adding only a single +c (5 + 8 + 2 = 15) instead of +c per edge (+2c = 4, giving 17).",
      "breakdown": [
        {
          "label": "Part (a) · Total Edge Cost of the AND-Connector",
          "prompt": "With edge cost c = 2 per directed edge, what is the total edge cost contributed by the 2-child AND-connector G -> {A, B}? (Single integer)",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Two edges (G->A and G->B) contribute 2 * c = 4, not 2."
        },
        {
          "label": "Part (b) · Full Connector Cost",
          "prompt": "Now add h(A) = 5 and h(B) = 8 to that edge cost to get the exact AND-connector cost. (Single integer)",
          "type": "SA",
          "accept": [
            "17"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "(5 + 2) + (8 + 2) = 17; also remember AO* expands highest-cost unexpanded AND-child B(8) first and omits t=0 from S's sequence."
        }
      ]
    },
    {
      "id": 23,
      "qid": "TRAP-23",
      "week": "W9",
      "module": "M12",
      "source": "[2026-04-27 @ 09:04]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "GraphPlan IITM Layer Indexing & Zero Mutexes in P0",
      "type": "MCQ",
      "prompt": "CS3003 indexes GraphPlan layers as P0 -> A1 -> P1 -> A2 -> P2 -> ... (differing from Blum & Furst's 1-based convention). Under this course convention, can initial proposition layer P0 ever contain any mutex proposition pairs?",
      "options": [
        {
          "text": "YES — P0 contains competing-needs mutexes inherited from A0.",
          "ok": false
        },
        {
          "text": "YES — whenever the start state has two or more blocks on the table.",
          "ok": false
        },
        {
          "text": "YES — negated propositions (like holding(A) and armEmpty) form inconsistent-effects mutexes in P0.",
          "ok": false
        },
        {
          "text": "NO — P0 represents the exact start state where every proposition holds simultaneously, so P0 NEVER contains any mutex pairs.",
          "ok": true
        }
      ],
      "hints": [
        "What does P0 represent in a valid STRIPS planning problem?",
        "Two propositions are mutex only if they cannot hold simultaneously — can two facts both true in the start state conflict?"
      ],
      "steps": [
        "Step 1 — In CS3003 indexing (P0 -> A1 -> P1 -> A2 -> P2), P0 is the start state itself (there is no A0 action layer before P0).",
        "Step 2 — Since all propositions in a valid start state hold simultaneously, zero pairs in P0 are mutually exclusive.",
        "Step 3 — Baskaran GMeet rule [2026-04-27 @ 09:04]: CS3003 uses P0 -> A1 -> P1... and layer P0 NEVER contains any mutex proposition pairs (Answer: NO)."
      ],
      "trap": "Applying Blum & Furst's 1-1/2-2 numbering or hallucinating mutexes inside P0."
    },
    {
      "id": 24,
      "qid": "TRAP-24",
      "week": "W9",
      "module": "M12",
      "source": "[2026-04-27 @ 11:04]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "GraphPlan Exact Level-Off Condition & No-Op Mutexes",
      "type": "MCQ",
      "prompt": "While constructing a CS3003 Planning Graph (where every p ∈ P_{k-1} spawns a No-Op action in A_k that participates in action mutexes, and action preconditions must be pairwise mutex-free), you find that P_k = P_{k+1} (identical proposition sets), yet the number of proposition mutex pairs drops from 7 in P_k to 4 in P_{k+1}. Has the planning graph leveled off at layer k?",
      "options": [
        {
          "text": "NO — level-off strictly requires BOTH identical proposition sets (P_k = P_{k+1}) AND identical proposition mutex pairs (Mutex(P_k) = Mutex(P_{k+1})).",
          "ok": true
        },
        {
          "text": "YES — provided all No-Op actions are excluded from mutex checking.",
          "ok": false
        },
        {
          "text": "NO — level-off requires Mutex(P_k) to become completely empty (zero mutex pairs).",
          "ok": false
        },
        {
          "text": "YES — once no new propositions appear (P_k = P_{k+1}), the graph has leveled off even if mutexes continue to shrink.",
          "ok": false
        }
      ],
      "hints": [
        "Remember how actions enter A_{k+2}: their preconditions must be present AND pairwise mutex-free in P_{k+1}.",
        "If a mutex disappears between P_k and P_{k+1}, could a previously blocked action become applicable in A_{k+2}?"
      ],
      "steps": [
        "Step 1 — Even when P_k = P_{k+1}, losing a mutex pair in P_{k+1} can unblock a new action in A_{k+2} (whose preconditions were previously mutex), potentially adding new propositions in P_{k+2}!",
        "Step 2 — Therefore the graph only reaches a fixed point when BOTH the proposition set AND the proposition mutex set remain unchanged between consecutive layers.",
        "Step 3 — Baskaran GMeet rule [2026-04-27 @ 11:04]: Level-off requires SAME propositions AND SAME mutex pairs — P_k = P_{k+1} alone is NOT sufficient (Answer: NO)."
      ],
      "trap": "Declaring GraphPlan level-off as soon as P_k = P_{k+1} while mutex pairs are still shrinking (or ignoring No-Op mutexes).",
      "breakdown": [
        {
          "label": "Part (a) · Why Shrinking Mutexes Still Matter",
          "prompt": "If P_k = P_{k+1} but a mutex pair (p, q) vanishes in P_{k+1}, what can happen in the very next layer A_{k+2}?",
          "type": "MCQ",
          "options": [
            {
              "text": "Nothing can change because P_{k+1} has no new propositions.",
              "ok": false
            },
            {
              "text": "No-Op actions stop being generated.",
              "ok": false
            },
            {
              "text": "An action requiring both p and q becomes applicable in A_{k+2}, possibly adding brand-new propositions to P_{k+2}.",
              "ok": true
            }
          ],
          "takeaway": "Because applicability requires pairwise mutex-free preconditions, shrinking mutexes can unlock new actions!"
        },
        {
          "label": "Part (b) · Complete Level-Off Criterion",
          "prompt": "Does GraphPlan level off at layer k when P_k = P_{k+1} while mutex pairs still decrease?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO — both P_k = P_{k+1} AND Mutex(P_k) = Mutex(P_{k+1}) are required.",
              "ok": true
            },
            {
              "text": "YES — as soon as the mutex count drops below 5.",
              "ok": false
            },
            {
              "text": "YES — P_k = P_{k+1} is the sole condition.",
              "ok": false
            }
          ],
          "takeaway": "Always check BOTH identical propositions AND identical mutex pairs for GraphPlan level-off."
        }
      ]
    },
    {
      "id": 25,
      "qid": "TRAP-25",
      "week": "W10",
      "module": "M14",
      "source": "[2026-08-24 @ 27:24]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Rete Recency Conflict Resolution — Tie-Breaking Rule",
      "type": "MCQ",
      "prompt": "In CS3003 Rete exams (Archetype 1: full Match-Resolve-Act cycles on a 2–3 rule math system; Archetype 2: Cycle-1 Conflict-Set, Specificity, and Recency on an industry Rete net), suppose two conflict-set tuples share the EXACT same highest WME timestamp — e.g., (R1, 201, 204, 206) and (R2, 202, 205, 206). How does Recency break the tie?",
      "options": [
        {
          "text": "Compare their lowest (oldest) timestamp immediately.",
          "ok": false
        },
        {
          "text": "Compare their 2nd highest timestamp (continuing lexicographically down the descending-sorted timestamps: 205 > 204, so R2 wins).",
          "ok": true
        },
        {
          "text": "Recency cannot break the tie and always falls back to alphabetical rule name (R1 before R2).",
          "ok": false
        },
        {
          "text": "Sum all WME timestamps in each tuple and pick the larger total.",
          "ok": false
        }
      ],
      "hints": [
        "Sort each tuple's WME timestamps in descending order (newest to oldest) before comparing.",
        "When the 1st (highest) timestamps tie, move to the next position in the sorted list."
      ],
      "steps": [
        "Step 1 — Sort each tuple's timestamps descending: R1 -> [206, 204, 201] and R2 -> [206, 205, 202].",
        "Step 2 — The highest timestamp ties at 206, so Recency compares the 2nd highest timestamp (205 > 204 => R2 wins; if still tied, compare 3rd highest, etc.).",
        "Step 3 — Baskaran GMeet rule [2026-08-24 @ 27:24]: Recency tie-breaks identical highest WME timestamps by comparing the 2nd highest timestamp (Answer: 2nd highest timestamp)."
      ],
      "trap": "Stopping at the highest timestamp and declaring a tie (or summing timestamps) instead of comparing the 2nd highest timestamp.",
      "breakdown": [
        {
          "label": "Part (a) · Descending Timestamp Comparison",
          "prompt": "Sorting (R1, 201, 204, 206) and (R2, 202, 205, 206) newest-first ties at 206. What is R2's 2nd highest timestamp? (Single integer)",
          "type": "SA",
          "accept": [
            "205"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "R2's descending list is [206, 205, 202], giving 2nd highest = 205 vs R1's 204."
        },
        {
          "label": "Part (b) · Recency Winner",
          "prompt": "Comparing the 2nd highest timestamps (205 vs 204), which rule wins Recency? (Enter R1 or R2)",
          "type": "SA",
          "accept": [
            "R2"
          ],
          "placeholder": "R1 or R2",
          "takeaway": "205 > 204 breaks the tie in favor of R2; remember to output timestamps in ASCENDING order if asked for the full tuple."
        }
      ]
    },
    {
      "id": 26,
      "qid": "TRAP-26",
      "week": "W10",
      "module": "M14",
      "source": "[215428 #60]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Rete Network vs Raw IF-THEN Equivalence Cross-Check",
      "type": "MCQ",
      "prompt": "Given a fixed production rule base and Working Memory WM, you compile the rules into a Rete network with shared Alpha tests and Beta join nodes. Can the Rete network ever produce a different Conflict Set than directly evaluating the raw IF-THEN rules on WM?",
      "options": [
        {
          "text": "YES — Rete Beta nodes automatically apply Recency filtering before populating the conflict set.",
          "ok": false
        },
        {
          "text": "YES — sharing Alpha nodes prevents a single WME from participating in two different rules simultaneously.",
          "ok": false
        },
        {
          "text": "NO — a Rete network MUST produce the exact same conflict set as direct IF-THEN rule evaluation (making raw IF-THEN checking a 100% reliable exam cross-check).",
          "ok": true
        },
        {
          "text": "YES — if a WME contains extra attributes not tested by a rule, Rete rejects it while raw IF-THEN accepts it.",
          "ok": false
        }
      ],
      "hints": [
        "Rete is purely an efficiency/caching data structure for the Match phase — it never changes rule semantics.",
        "If your Rete trace disagrees with raw IF-THEN matching, one of your token routes has a bug!"
      ],
      "steps": [
        "Step 1 — Rete accelerates the Match phase by sharing common condition tests and caching partial Beta joins, without altering which WME tuples satisfy each rule's LHS.",
        "Step 2 — Therefore the Rete conflict set MUST equal the raw IF-THEN conflict set; cross-checking against raw rules catches dropped fan-out branches or missed joins immediately.",
        "Step 3 — Baskaran GMeet rule [215428 #60]: A Rete network can NEVER produce a different conflict set from direct IF-THEN evaluation (Answer: NO)."
      ],
      "trap": "Getting lost in Alpha/Beta wiring on an exam diagram without verifying the final conflict-set tuples directly against the raw IF-THEN rule conditions."
    },
    {
      "id": 27,
      "qid": "TRAP-27",
      "week": "W11-12",
      "module": "M16",
      "source": "[2026-08-31 @ 49:44]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Waltz Trap #1 — Pure Mechanical CSP Over 3D Physics Intuition",
      "type": "MCQ",
      "prompt": "While labeling a CS3003 Waltz exam line drawing, you find a valid labeling (for instance, assigning an all-minus concave Y2 fork) that satisfies EVERY junction constraint in the printed catalog, yet the isolated figure looks physically 'floating' or 'stuck to an invisible wall' in 3D. Should you reject this catalog-consistent labeling?",
      "options": [
        {
          "text": "YES — reject any labeling that cannot exist as a freestanding solid resting on a table.",
          "ok": false
        },
        {
          "text": "YES — all-minus concave Y-junctions are forbidden unless a visible wall is drawn around the figure.",
          "ok": false
        },
        {
          "text": "YES — outer boundary edges of every Waltz exam figure must always be occluding arrows.",
          "ok": false
        },
        {
          "text": "NO — exam drawings are fragments of larger scenes; any labeling consistent with the printed junction catalog is 100% VALID under pure mechanical CSP.",
          "ok": true
        }
      ],
      "hints": [
        "Does the Waltz algorithm know about gravity, tables, or invisible walls outside the cropped figure?",
        "Treat Waltz strictly as a finite-domain binary CSP defined by the printed junction catalog."
      ],
      "steps": [
        "Step 1 — Waltz exam drawings are deliberately cropped fragments of larger scenes, so concave wall-attached edges (like Y2 all-minus) are completely legal when supported by the catalog.",
        "Step 2 — Relying on 3D 'floating object' intuition causes students to wrongly discard valid solutions or miss multiple solutions.",
        "Step 3 — Baskaran GMeet rule [2026-08-31 @ 49:44]: Apply ZERO 3D physics intuition on exam fragments — never reject a catalog-consistent labeling because it looks floating (Answer: NO)."
      ],
      "trap": "Using 3D real-world intuition ('a floating block can't have concave edges!') to discard a perfectly valid CSP solution."
    },
    {
      "id": 28,
      "qid": "TRAP-28",
      "week": "W11-12",
      "module": "M16",
      "source": "[2026-09-07 @ 25:32]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Waltz Trap #2 — Virtual Dotless T-Junctions Are Mandatory Constraints",
      "type": "MCQ",
      "prompt": "In a CS3003 Waltz exam figure, every L, W, and Y vertex is drawn with a solid black dot, whereas a T-junction where one edge terminates against a continuous edge has NO black dot drawn at the intersection. Must you still enforce T-junction catalog constraints on that dotless intersection?",
      "options": [
        {
          "text": "YES — Prof. Baskaran omits the vertex dot because the two surfaces do not physically touch in 3D, yet the virtual T-junction is a mandatory CSP constraint whose top bar must be an occluding arrow (solid on right).",
          "ok": true
        },
        {
          "text": "YES — but only if the vertical stem edge is already labeled `+` or `-`.",
          "ok": false
        },
        {
          "text": "NO — only vertices marked with a black dot are CSP variables; dotless intersections are ignored.",
          "ok": false
        },
        {
          "text": "NO — a missing dot means the two lines merely cross as a shadow boundary, not an occlusion.",
          "ok": false
        }
      ],
      "hints": [
        "Why is a T-junction called 'virtual' in 3D vision?",
        "The foreground surface occludes the background surface from the viewer's angle — creating a hard arrow constraint on the top bar!"
      ],
      "steps": [
        "Step 1 — A T-junction is geometrically virtual (an edge in front visually crosses an edge behind without physical contact), which is why Prof. Baskaran intentionally omits the black vertex dot.",
        "Step 2 — In the CSP, that T-junction STILL enforces the T-catalog constraint: its continuous top bar MUST be an occluding arrow pointing so the foreground solid lies on its right.",
        "Step 3 — Baskaran GMeet rule [2026-09-07 @ 25:32]: Always enforce T-junction catalog constraints even when no black dot is drawn on the T-junction (Answer: YES)."
      ],
      "trap": "Skipping a dotless T-junction during CSP propagation and accepting an invalid labeling whose top bar is `+` or `-` instead of an occluding arrow.",
      "breakdown": [
        {
          "label": "Part (a) · Why the Vertex Dot Is Omitted",
          "prompt": "Why does a CS3003 Waltz figure omit the black dot on T-junctions?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because T-junctions are optional and unconstrained.",
              "ok": false
            },
            {
              "text": "Because the occluding and occluded surfaces do not physically touch in 3D (virtual junction).",
              "ok": true
            },
            {
              "text": "Because T-junctions only appear in shadow-free drawings.",
              "ok": false
            }
          ],
          "takeaway": "No physical contact means no vertex dot, yet occlusion still imposes an ironclad CSP constraint."
        },
        {
          "label": "Part (b) · Required Label on the T-Junction Top Bar",
          "prompt": "In every valid CS3003 T-junction labeling, what edge type MUST the continuous top bar carry?",
          "type": "MCQ",
          "options": [
            {
              "text": "An occluding boundary arrow (with the occluding solid surface on its right)",
              "ok": true
            },
            {
              "text": "A convex `+` edge",
              "ok": false
            },
            {
              "text": "A concave `-` edge",
              "ok": false
            },
            {
              "text": "Any of the 4 edge labels freely",
              "ok": false
            }
          ],
          "takeaway": "Forcing the top bar to be an occluding arrow immediately prunes invalid `+`/`-` assignments at neighboring junctions."
        }
      ]
    },
    {
      "id": 29,
      "qid": "TRAP-29",
      "week": "W11-12",
      "module": "M16",
      "source": "[2026-04-27 @ 28:40]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Waltz Trap #3 — Restricted 4-Type T Catalog & Paper-Specific L Indices",
      "type": "SA",
      "prompt": "In CS3003 End-Term Waltz problems, L1–L6 catalog indices shift from paper to paper (never memorize indices — always read the printed sheet), and if a T-junction cannot match the restricted exam T catalog you must declare NO SOLUTION (NIL). Exactly how many T-junction labelings are in the restricted CS3003 exam catalog? Enter a single integer.",
      "accept": [
        "4"
      ],
      "placeholder": "Enter an integer",
      "hints": [
        "In a T-junction, the continuous top bar is locked as one fixed occluding arrow (solid on the right, covering the stem).",
        "Only the occluded stem edge varies across the 4 Huffman–Clowes edge labels (`+`, `-`, `->`, `<-`)."
      ],
      "steps": [
        "Step 1 — In the restricted CS3003 trihedral catalog, a T-junction's top bar is fixed as the occluding arrow with the occluding face on the right (away from the stem).",
        "Step 2 — The occluded stem edge can take any of the 4 basic labels (`+`, `-`, inward arrow, outward arrow), yielding exactly 4 T-junction types (vs 6 L, 3 W, 3 Y). Any T-junction failing all 4 means NO SOLUTION (NIL)!",
        "Step 3 — Baskaran GMeet rule [2026-04-27 @ 28:40]: The restricted CS3003 exam catalog contains ONLY 4 T-junction labelings (Answer: 4)."
      ],
      "trap": "Inventing reversed-top-bar T-junctions beyond the 4 printed types instead of declaring NO SOLUTION (NIL), or relying on memorized L1–L6 numbers.",
      "breakdown": [
        {
          "label": "Part (a) · Stem Choices on a Fixed Top Bar",
          "prompt": "With the T-junction top bar fixed as one occluding arrow (solid on right), how many labels (`+`, `-`, `->`, `<-`) can the stem take?",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "1 fixed top-bar orientation × 4 stem labels = exactly 4 valid T-junction catalog entries."
        },
        {
          "label": "Part (b) · When None of the 4 T Types Match",
          "prompt": "If CSP propagation forces a T-junction's top bar opposite to all 4 printed T types, what should you conclude?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO SOLUTION (NIL) — never invent extra T-junction types outside the 4 printed on the exam.",
              "ok": true
            },
            {
              "text": "Ignore the T-junction because it has no vertex dot.",
              "ok": false
            },
            {
              "text": "Flip the top bar arrow direction to create a 5th T-junction type.",
              "ok": false
            }
          ],
          "takeaway": "Restricted 4-type T catalog + paper-specific L1–L6 numbering: strictly obey the catalog printed on THAT paper."
        }
      ]
    },
    {
      "id": 30,
      "qid": "TRAP-30",
      "week": "W11-12",
      "module": "M16",
      "source": "[2026-08-31 @ 42:00]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Waltz Trap #4 — In-Plane 2D Rotation ONLY (Never Mirror-Flip!)",
      "type": "MCQ",
      "prompt": "While matching an L-junction in a CS3003 Waltz exam drawing against the printed catalog, you notice that catalog entry L1 matches your drawing ONLY if you reflect it like a mirror (flipping it out of the page). Can you mirror-flip a Waltz L-junction catalog entry out of the page to match a drawing?",
      "options": [
        {
          "text": "YES — reflection preserves angle geometry and therefore preserves valid 3D edge labels.",
          "ok": false
        },
        {
          "text": "NO — only in-plane 2D rotations (0°–360°) are valid; mirror-flipping reverses the solid-on-right handedness of occluding arrows (so L1 can NEVER become L4).",
          "ok": true
        },
        {
          "text": "YES — as long as you keep `+` and `-` labels unchanged.",
          "ok": false
        },
        {
          "text": "YES — mirror-flipping is allowed for L-junctions (2 edges) though forbidden for Y and W junctions.",
          "ok": false
        }
      ],
      "hints": [
        "Occluding boundary arrows obey the right-hand rule: the solid object lies to the RIGHT of the arrow.",
        "What happens to left vs right when you reflect an arrow in a mirror?"
      ],
      "steps": [
        "Step 1 — An occluding arrow encodes orientation: looking along the arrow, the solid surface is ALWAYS on the RIGHT and background is on the LEFT.",
        "Step 2 — Rotating a junction 0°–360° inside the 2D plane preserves left/right handedness, whereas mirror-flipping out of the page swaps solid and background (turning a valid L-type into a completely different or impossible configuration — L1 can NEVER become L4!).",
        "Step 3 — Baskaran GMeet rule [2026-08-31 @ 42:00]: In-plane 2D rotation ONLY — NEVER mirror-flip a Waltz catalog entry (Answer: NO)."
      ],
      "trap": "Mirror-reflecting an L-junction entry (confusing e.g. L1 with L4) and silently flipping which side of the occluding boundary is solid.",
      "breakdown": [
        {
          "label": "Part (a) · Handedness of Occluding Arrows",
          "prompt": "What geometric invariant breaks if you mirror-flip a Waltz catalog junction out of the page?",
          "type": "MCQ",
          "options": [
            {
              "text": "Convex `+` edges turn into concave `-` edges.",
              "ok": false
            },
            {
              "text": "Solid-on-right orientation of occluding arrows swaps to solid-on-left.",
              "ok": true
            },
            {
              "text": "The number of incident edges changes from 2 to 3.",
              "ok": false
            }
          ],
          "takeaway": "Mirror reflection swaps left and right, inverting solid vs background on every occluding arrow."
        },
        {
          "label": "Part (b) · Permitted Catalog Transformations",
          "prompt": "Which transformation(s) of a printed Waltz catalog junction ARE legally allowed?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only 90° multiples (0°, 90°, 180°, 270°).",
              "ok": false
            },
            {
              "text": "Both 2D rotation and out-of-plane mirror reflection.",
              "ok": false
            },
            {
              "text": "In-plane 2D rotation (0°–360°) ONLY — never mirror reflection.",
              "ok": true
            }
          ],
          "takeaway": "Rotate the exam sheet in 2D if needed, but NEVER flip a junction out of the plane (L1 ≠ L4)."
        }
      ]
    },
    {
      "id": 31,
      "qid": "TRAP-31",
      "week": "W11-12",
      "module": "M16",
      "source": "[2026-04-27 @ 45:16]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "Waltz Speed-Run — MRV Start at W (Arrow) or Y (Fork) Junctions",
      "type": "SA",
      "prompt": "To solve a CS3003 Waltz labeling problem (or prove NO SOLUTION in 60 seconds) without wasting time branching on 6-choice L-junctions, apply the Minimum Remaining Values (MRV) heuristic. Which two junction types have ONLY 3 catalog choices each and should ALWAYS be tried first? Enter both uppercase letters separated by a comma in alphabetical order. NO SPACES. (Format: W,Y)",
      "accept": [
        "W,Y",
        "W, Y",
        "Y,W",
        "Y, W"
      ],
      "placeholder": "e.g., W,Y",
      "hints": [
        "Compare catalog sizes across the 4 trihedral junction types: L = 6, T = 4, W = 3, Y = 3.",
        "MRV picks variables with the fewest legal values (3) first."
      ],
      "steps": [
        "Step 1 — List the restricted CS3003 catalog domain sizes: L has 6 labelings, T has 4, W (arrow) has 3, and Y (fork) has 3.",
        "Step 2 — Starting at a W or Y junction cuts the root branching factor in half (3 vs 6) and immediately constrains 3 incident edges at once; exhausting all 3 choices of ONE W/Y junction proves NO SOLUTION rapidly.",
        "Step 3 — Baskaran GMeet rule [2026-04-27 @ 45:16]: NEVER start at L-junctions — ALWAYS start at W or Y junctions (Answer: W,Y)."
      ],
      "trap": "Starting Waltz search at an L-junction (6 choices, only 2 edges constrained) and burning 10 exam minutes before discovering NO SOLUTION.",
      "breakdown": [
        {
          "label": "Part (a) · Catalog Sizes (L vs W/Y)",
          "prompt": "In the standard CS3003 trihedral catalog, enter the number of choices for an L-junction followed by a W (or Y) junction. (Format: INT,INT, no spaces)",
          "type": "SA",
          "accept": [
            "6,3",
            "6, 3"
          ],
          "placeholder": "e.g., 6,3",
          "takeaway": "L has 6 entries constraining 2 edges, whereas W and Y have just 3 entries constraining 3 edges!"
        },
        {
          "label": "Part (b) · Optimal MRV Starting Junctions",
          "prompt": "Which two junction types have only 3 catalog choices and should ALWAYS be branched on first? (Format: W,Y, no spaces)",
          "type": "SA",
          "accept": [
            "W,Y",
            "W, Y",
            "Y,W",
            "Y, W"
          ],
          "placeholder": "e.g., W,Y",
          "takeaway": "Start at W or Y: only 3 cases to check, and failing all 3 proves NO SOLUTION in under a minute."
        }
      ]
    },
    {
      "id": 32,
      "qid": "TRAP-32",
      "week": "W11",
      "module": "M15",
      "source": "[2026-04-27 @ 55:28]",
      "examOrigin": "BASKARAN TRAP",
      "marks": 2,
      "difficulty": "L2",
      "title": "CSP Matching Diagram — Visual Criterion for 3-Consistency",
      "type": "MCQ",
      "prompt": "Consider verifying local consistency of a binary CSP using Prof. Baskaran's Matching Diagram (variables with expanded domain nodes and relation edges R_AB, R_AC, R_BC). Evaluate the statement: \"In a Matching Diagram, 3-consistency (path consistency) holds if and only if every valid pair edge (a, b) in R_AB extends to a closed triangle (a, b, c) through some c ∈ D_C for every third variable C.\" Is this statement True or False?",
      "options": [
        {
          "text": "False — only ONE edge in R_AB needs to form a triangle with C, not every edge in R_AB.",
          "ok": false
        },
        {
          "text": "False — 3-consistency requires extending a consistent 3-variable triangle to a 4th variable D.",
          "ok": false
        },
        {
          "text": "True — 3-consistency means every consistent 2-variable assignment (edge (a, b) ∈ R_AB) extends to a valid 3-variable triangle via some c ∈ D_C for every third variable C.",
          "ok": true
        },
        {
          "text": "False — 3-consistency only requires every single domain node a ∈ D_A to have at least one edge into every other variable.",
          "ok": false
        }
      ],
      "hints": [
        "Recall the hierarchy: 1-consistency = node, 2-consistency = arc (1 -> 2nd var), 3-consistency = path (2 -> 3rd var).",
        "In a Matching Diagram, a consistent pair (a, b) is an edge in R_AB; extending it to C adds edges (a, c) ∈ R_AC and (b, c) ∈ R_BC — forming a triangle!"
      ],
      "steps": [
        "Step 1 — By definition, i-consistency requires ANY consistent assignment to (i - 1) variables to extend to ANY i-th variable. Setting i = 3 means every consistent pair (a, b) ∈ R_AB extends to every third variable C.",
        "Step 2 — Visually in the Matching Diagram, (a, b) ∈ R_AB together with (a, c) ∈ R_AC and (b, c) ∈ R_BC forms a valid triangle through C; even a SINGLE pair edge lacking a triangle breaks 3-consistency.",
        "Step 3 — Baskaran GMeet rule [2026-04-27 @ 55:28]: Draw the Matching Diagram — 3-consistency (path consistency) holds iff every edge (a, b) in R_AB extends to a triangle via every third variable C (Answer: True)."
      ],
      "trap": "Confusing 3-consistency (extending 2 variables to a 3rd — triangles) with 2-consistency (every node has an outgoing edge) or wrongly thinking 3-consistency needs 4 variables.",
      "breakdown": [
        {
          "label": "Part (a) · 2-Consistency (Arc) Visual Check",
          "prompt": "In a Matching Diagram, what visual condition verifies 2-consistency (arc consistency) for domain value a ∈ D_A toward variable B?",
          "type": "MCQ",
          "options": [
            {
              "text": "Node a has at least one edge in R_AB to some value b ∈ D_B.",
              "ok": true
            },
            {
              "text": "Node a connects to EVERY value in D_B.",
              "ok": false
            },
            {
              "text": "Node a forms a 4-clique across all variables.",
              "ok": false
            }
          ],
          "takeaway": "2-consistency checks 1 variable -> 2nd variable (at least one supporting edge per domain node)."
        },
        {
          "label": "Part (b) · 3-Consistency (Path) Visual Check",
          "prompt": "Extending to 3-consistency (path consistency): what must hold for EVERY valid pair edge (a, b) ∈ R_AB and EVERY third variable C?",
          "type": "MCQ",
          "options": [
            {
              "text": "False — a 4th variable D is required to test 3-consistency.",
              "ok": false
            },
            {
              "text": "True — edge (a, b) must close into a valid triangle (a, b, c) with some c ∈ D_C.",
              "ok": true
            },
            {
              "text": "False — at least one edge in R_AB must close into a triangle, not every edge.",
              "ok": false
            }
          ],
          "takeaway": "Every pair edge in R_AB must extend to a triangle through every third variable C — one unsupported edge breaks 3-consistency."
        }
      ]
    }
  ]
};
