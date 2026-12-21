window.PAST_PAPERS = {
  "2026T1AN": [
    {
      "qid": "ai-2026T1AN-3",
      "term": "2026T1AN",
      "qnum": 3,
      "type": "SA",
      "marks": "1 mark",
      "topic": "State space: water-jug shortest path / moves",
      "module": "M01",
      "difficulty": "L0",
      "twistTag": "Water-jug BFS shortest path",
      "comp_img": "assets/img/2026T1AN/C003_004.jpg",
      "q_img": "assets/img/2026T1AN/Q003.jpg",
      "comp_txt": "SEARCH Consider a water-jug puzzle with three jugs a, b and c of capacities 5L, 3L and 2L, respectively. A state, encoded as a digit string ABC, denotes volume of water in jugs a, b and c, respectively. For example, state 122 denotes that jugs a, b and c contain 1L, 2L and 2L of water, respectively. MoveGen takes a state ABC and returns a set of neighbours that are one move away from ABC. For example, MoveGen(122) = { 032, 302, 320, 131 }.",
      "q_txt": "Let 212 be the start state and 131 be the goal state, find the shortest path from start to goal. Enter the path starting with 212 as a comma separated list of states. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 212,230,500",
      "accept": [
        "212,410,401,131"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "212,410,401,131",
      "hints": [
        "All valid jug pours preserve total water (2+1+2 = 5L) and have unit step cost, so run Breadth-First Search (BFS) from 212.",
        "Generate all 4 neighbours of 212 (032, 302, 410, 230), track visited states so you never revisit, and expand depth by depth until 131 appears."
      ],
      "steps": [
        "Step 1 — Capacities are (a=5, b=3, c=2) and start state is 212 (total 5L). Expand Depth 0 (212): pour a→b gives 032, b→a gives 302, c→a gives 410, c→b gives 230. Depth 1 = {032, 302, 410, 230}.",
        "Step 2 — Expand Depth 1 (skipping already-seen states): 032 yields only {302, 212} (seen); 302 yields 500 (c→a) and 320 (c→b); 410 yields 401 (b→c); 230 yields only {500, 032, 212} (seen). Depth 2 = {500, 320, 401}.",
        "Step 3 — Expand Depth 2: 500 yields only seen states; 320 yields 122 (a→c); 401 yields 131 (a→b, pouring 3L from a into empty b). Goal 131 is first reached at Depth 3.",
        "Step 4 — Trace parent pointers back from 131: 212 → 410 → 401 → 131 => Official answer: 212,410,401,131."
      ],
      "trap": "Pouring directly between jugs never uses a tap or drain, and you cannot stop a pour midway—each pour must either empty the source jug or top up the destination jug; also avoid writing spaces after commas.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Depth-1 pours from 212",
          "prompt": "With jug capacities (a=5, b=3, c=2) and start state 212, which set contains all valid Depth-1 BFS states?",
          "type": "MCQ",
          "options": [
            {
              "text": "{032, 302, 410, 230}",
              "ok": true
            },
            {
              "text": "{032, 410, 401, 230}",
              "ok": false
            },
            {
              "text": "{032, 302, 500, 230}",
              "ok": false
            },
            {
              "text": "{122, 302, 410, 230}",
              "ok": false
            }
          ],
          "takeaway": "Pouring a->b, b->a, c->a, and c->b from 212 produces Depth 1 = {032, 302, 410, 230}."
        },
        {
          "label": "Part (b) · Depth-2 state leading to 131",
          "prompt": "Expanding 410 at Depth 1 via pour b->c creates which new Depth-2 state?",
          "type": "SA",
          "accept": [
            "401"
          ],
          "placeholder": "e.g. 401",
          "takeaway": "Pouring 1L from b into empty c moves 410 -> 401, putting 4L in jug a and emptying b."
        },
        {
          "label": "Part (c) · Shortest path to 131",
          "prompt": "From 401, pouring a->b fills b to 3L and reaches 131 at Depth 3. Write the full shortest path from 212 to 131.",
          "type": "SA",
          "accept": [
            "212,410,401,131"
          ],
          "placeholder": "212,410,401,131",
          "takeaway": "Tracing parent pointers gives the optimal 3-move path 212,410,401,131."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-4",
      "term": "2026T1AN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "State space: water-jug shortest path / moves",
      "module": "M01",
      "difficulty": "L0",
      "twistTag": "Water-jug xEy/xTy/xETy move notation",
      "comp_img": "assets/img/2026T1AN/C003_004.jpg",
      "q_img": "assets/img/2026T1AN/Q004.jpg",
      "comp_txt": "SEARCH Consider a water-jug puzzle with three jugs a, b and c of capacities 5L, 3L and 2L, respectively. A state, encoded as a digit string ABC, denotes volume of water in jugs a, b and c, respectively. For example, state 122 denotes that jugs a, b and c contain 1L, 2L and 2L of water, respectively. MoveGen takes a state ABC and returns a set of neighbours that are one move away from ABC. For example, MoveGen(122) = { 032, 302, 320, 131 }.",
      "q_txt": "Let 212 be the start state and 131 be the goal state, find the sequence of moves that produce the shortest path from start to goal. Enter the sequence of moves as a comma separated list. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: aEb,aTc,bETa,cETb",
      "accept": [
        "cEa,bEc,aTb"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "cEa,bEc,aTb",
      "hints": [
        "Take the exact 3-move shortest state path from Q3: 212 → 410 → 401 → 131.",
        "Check both source and destination after each pour: xETy = source empties AND target fills; xEy = source empties, target NOT full; xTy = target fills, source NOT empty."
      ],
      "steps": [
        "Step 1 — Move 1 (212 → 410): Pour 2L from c (has 2L) into a (cap 5L, has 2L → becomes 4L < 5L). Jug c is emptied while jug a is still not topped up ⇒ move is cEa.",
        "Step 2 — Move 2 (410 → 401): Pour 1L from b (has 1L) into c (cap 2L, has 0L → becomes 1L < 2L). Jug b is emptied while jug c is still not topped up ⇒ move is bEc.",
        "Step 3 — Move 3 (401 → 131): Pour 3L from a (has 4L → 1L remains) into b (cap 3L, has 0L → becomes 3L full). Jug b is topped up while jug a is still not empty ⇒ move is aTb.",
        "Step 4 — Combine the three moves in order without spaces => Official answer: cEa,bEc,aTb."
      ],
      "trap": "Confusing xEy, xTy, and xETy—especially writing aETb for 401→131 (wrong because 1L stays in jug a) or cETa for 212→410 (wrong because jug a reaches 4L, not its 5L capacity).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Move 1 encoding (212 -> 410)",
          "prompt": "Pouring 2L from c (has 2L) into a (cap 5L, becomes 4L) empties c without topping up a. Which move code applies?",
          "type": "MCQ",
          "options": [
            {
              "text": "cEa",
              "ok": true
            },
            {
              "text": "aEc",
              "ok": false
            },
            {
              "text": "cETa",
              "ok": false
            },
            {
              "text": "cTa",
              "ok": false
            }
          ],
          "takeaway": "Since c empties and a stops at 4L < 5L, Move 1 is strictly cEa."
        },
        {
          "label": "Part (b) · Move 2 and Move 3 encodings",
          "prompt": "For 410 -> 401 (1L from b to c, cap 2) and 401 -> 131 (3L from a to b, cap 3), what are Moves 2 and 3?",
          "type": "MCQ",
          "options": [
            {
              "text": "bTc then aEb",
              "ok": false
            },
            {
              "text": "bEc then aTb",
              "ok": true
            },
            {
              "text": "bEc then aETb",
              "ok": false
            },
            {
              "text": "bETc then aTb",
              "ok": false
            }
          ],
          "takeaway": "410->401 empties b into non-full c (bEc), and 401->131 tops up b leaving 1L in a (aTb)."
        },
        {
          "label": "Part (c) · Full move sequence",
          "prompt": "Combine all three moves for 212 -> 410 -> 401 -> 131 as a comma-separated list (no spaces).",
          "type": "SA",
          "accept": [
            "cEa,bEc,aTb"
          ],
          "placeholder": "cEa,bEc,aTb",
          "takeaway": "The verified move sequence is cEa,bEc,aTb."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-5",
      "term": "2026T1AN",
      "qnum": 5,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M01",
      "difficulty": "L1",
      "twistTag": "DFID CLOSED-node reopening rule",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q005.jpg",
      "comp_txt": "",
      "q_txt": "Under what cases does Depth First Iterative Deepening (DFID) guarantee to find the shortest path if one exists?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Think about what happens when depth-bounded DFS (DBDFS) inside DFID runs on a graph with cycles and multiple paths of different lengths to the same node.",
        "If DBDFS skips a node already in CLOSED, can a shorter path discovered later in the same depth-limited pass still update that node?"
      ],
      "steps": [
        "Step 1 — DFID finds the shortest path (fewest edges) by running Depth-Bounded DFS (DBDFS) for increasing depth limits d = 0, 1, 2, ...",
        "Step 2 — In a general graph, a node v can first be reached via a deeper path (say depth 4) and placed into CLOSED; later in the same iteration, a shorter path to v (say depth 2) may be found, through which the goal lies within the depth bound.",
        "Step 3 — If DFID inspects only new nodes (Option A) or only new + OPEN nodes (Option B), it refuses to re-expand v from CLOSED at the smaller depth and can miss the shortest path, returning a deeper goal on a later iteration.",
        "Step 4 — Inspecting new as well as CLOSED nodes (reopening a CLOSED node whenever reached at a strictly smaller depth) guarantees every node is explored at its minimum depth ⇒ Option C is correct."
      ],
      "trap": "Assuming DFID automatically guarantees shortest paths on graphs without reopening CLOSED nodes—that only holds on trees or when CLOSED nodes are re-inspected on shorter paths.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-6",
      "term": "2026T1AN",
      "qnum": 6,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Unit-cost optimal algorithms without h",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q006.jpg",
      "comp_txt": "",
      "q_txt": "Given a finite state space with unit edge costs, and a heuristic function whose properties are not known, which of the following algorithms are suitable for finding the optimal path?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        },
        {
          "ok": false,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C, D",
      "hints": [
        "Because the heuristic h has UNKNOWN properties (it could be inadmissible/overestimating), eliminate every algorithm that relies on h for optimality.",
        "Since edge costs are UNIT (all = 1), check which uninformed/cost-based algorithms guarantee minimum-cost paths."
      ],
      "steps": [
        "Step 1 — Check uninformed algorithms: DFS (A) is not optimal because it returns the first deep path found. BFS (B) expands nodes in non-decreasing depth order, which equals path cost under UNIT edge costs ⇒ BFS (B) is optimal.",
        "Step 2 — Check cost-ordered algorithms that ignore h: Dijkstra's algorithm (C) and Branch and Bound Search (D) expand in order of true path cost g(n) and guarantee an optimal path on any finite graph with non-negative (here unit) edge costs ⇒ C and D are optimal.",
        "Step 3 — Check heuristic/memory-bounded algorithms: A* (E) requires an admissible heuristic (unknown here, so it may overestimate h* and return a suboptimal path); WA* (F) relies on h and breaks admissibility for w > 1; SMGS (G) prunes nodes under memory bounds and uses heuristics, giving no optimality guarantee.",
        "Step 4 — Therefore the suitable algorithms are Breadth First Search (B), Dijkstra's algorithm (C), and Branch and Bound Search (D) => Official answer: B, C, D."
      ],
      "trap": "Forgetting that BFS IS optimal when edge costs are unit (unlike the FN paper where edge costs are arbitrary), or mistakenly selecting A* / WA* even though h's admissibility is explicitly unknown.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-7",
      "term": "2026T1AN",
      "qnum": 7,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M06",
      "difficulty": "L0",
      "twistTag": "Weighted A* limit w→∞",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q007.jpg",
      "comp_txt": "",
      "q_txt": "If w is set to a large value (tending to infinity) then wA* algorithm will __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, D",
      "hints": [
        "Write the evaluation function of Weighted A*: f(n) = g(n) + w·h(n), and divide by w as w → ∞.",
        "Once g(n) becomes negligible compared to w·h(n), what classical algorithm does WA* reduce to, and is it optimal?"
      ],
      "steps": [
        "Step 1 — In wA*, nodes are prioritized by f(n) = g(n) + w·h(n). Dividing by w > 0 preserves the exact priority order: f(n)/w = g(n)/w + h(n).",
        "Step 2 — As w → ∞, the term g(n)/w → 0, so node selection depends purely on h(n) — this is identically greedy Best-First Search ⇒ Option A is correct and Option B (Dijkstra, which is w = 0) is false.",
        "Step 3 — Even when h is admissible (h ≤ h*), scaling h by w > 1 violates admissibility (w·h can exceed h*) and ignoring g(n) lets an expensive edge to a low-h node beat a cheap optimal path ⇒ optimality is NOT guaranteed.",
        "Step 4 — Thus Option D is correct and Option C is false => Official answer: A, D."
      ],
      "trap": "Mixing up the two endpoints of wA*: w = 0 gives Dijkstra (optimal), w = 1 gives A* (optimal if h admissible), and w → ∞ gives Best-First Search (not optimal even for admissible h).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-8",
      "term": "2026T1AN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Reverse Alpha-Beta leaf assignment",
      "comp_img": "assets/img/2026T1AN/C008_011.jpg",
      "q_img": "assets/img/2026T1AN/Q008.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=1 and beta=3; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the optimal eval assignment (evals of nodes A to D) in the text box. Enter a comma separated list of evals. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3,4",
      "accept": [
        "3,1,4,2",
        "3,2,4,1",
        "4,1,3,2",
        "4,2,3,1"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "3,1,4,2 or 3,2,4,1 or 4,1,3,2 or 4,2,3,1",
      "hints": [
        "Read the diagram carefully: the dotted path enters a MIN node (circle) with α=1, β=3, whose two children are MAX nodes (squares): MAX_L has leaves (A, B) and MAX_R has leaves (C, D).",
        "First check if MIN itself can alpha-cut MAX_R (needs MAX_L ≤ α=1). Since {A,B} are distinct from {1,2,3,4}, max(A,B) ≥ 2 > 1, so MIN can NEVER cut MAX_R! Instead trigger beta-cuts at BOTH MAX_L and MAX_R."
      ],
      "steps": [
        "Step 1 — From the diagram, subtree root is MIN entering with (α=1, β=3), with left child MAX_L(A, B) and right child MAX_R(C, D). Each of A, B, C, D gets a unique value from {1, 2, 3, 4}.",
        "Step 2 — Check if an alpha-cut at MIN (pruning all of MAX_R = 2 leaves) is possible: that needs MAX_L to return ≤ α = 1. Because MAX_L = max(A, B) and A ≠ B ∈ {1,2,3,4}, max(A, B) ≥ 2 > 1, so MIN can NEVER alpha-cut.",
        "Step 3 — Check beta-cuts inside MAX_L and MAX_R: MAX_L inherits (α=1, β=3) and visits A first. It triggers a beta-cut (pruning B) iff max(1, A) ≥ β = 3, i.e., A ∈ {3, 4}. Then MAX_L returns A to MIN, which updates β = min(3, A) = 3 (unchanged, still 1 < 3).",
        "Step 4 — Next MAX_R inherits (α=1, β=3) and visits C first. It triggers a beta-cut (pruning D) iff C ≥ 3, so C must take the other value from {3, 4}, leaving {B, D} = {1, 2} in either order. This prunes the maximum possible 2 leaves (B and D).",
        "Step 5 — The 4 optimal (A,B,C,D) assignments are 3,1,4,2; 3,2,4,1; 4,1,3,2; and 4,2,3,1 => Official answer: 3,1,4,2 or 3,2,4,1 or 4,1,3,2 or 4,2,3,1."
      ],
      "trap": "Misreading the top node of the subtree as MAX instead of MIN (circle = MIN, square = MAX), or forgetting that cut triggers on α ≥ β (inclusive equality, so A = 3 ALREADY causes a beta-cut against β = 3!).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Can MIN alpha-cut MAX_R?",
          "prompt": "The subtree root is MIN with (alpha=1, beta=3) over MAX_L(A,B) and MAX_R(C,D) using unique values {1,2,3,4}. Why can MIN never alpha-cut?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because alpha-cuts only occur at MAX nodes",
              "ok": false
            },
            {
              "text": "Because MIN always updates alpha instead of beta",
              "ok": false
            },
            {
              "text": "Because MAX_L = max(A,B) >= 2 > alpha = 1 for all distinct A,B in {1,2,3,4}",
              "ok": true
            },
            {
              "text": "Because beta = 3 prevents any cut at MIN",
              "ok": false
            }
          ],
          "takeaway": "Since MAX_L can never return <= 1, all pruning must come from beta-cuts inside MAX_L and MAX_R."
        },
        {
          "label": "Part (b) · Values of A and C for maximum pruning",
          "prompt": "MAX_L and MAX_R each inherit (alpha=1, beta=3). Which set must {A, C} take so both trigger beta-cuts (alpha >= beta) and prune B and D?",
          "type": "MCQ",
          "options": [
            {
              "text": "{3, 4}",
              "ok": true
            },
            {
              "text": "{4} only (3 does not cut against beta=3)",
              "ok": false
            },
            {
              "text": "{1, 2}",
              "ok": false
            },
            {
              "text": "{2, 3}",
              "ok": false
            }
          ],
          "takeaway": "Inclusive pruning (alpha >= beta) fires whenever A >= 3 and C >= 3, pruning 2 leaves (B and D)."
        },
        {
          "label": "Part (c) · Optimal (A,B,C,D) assignment",
          "prompt": "With {A, C} = {3, 4} and {B, D} = {1, 2}, enter one valid optimal eval assignment A,B,C,D.",
          "type": "SA",
          "accept": [
            "3,1,4,2",
            "3,2,4,1",
            "4,1,3,2",
            "4,2,3,1"
          ],
          "placeholder": "e.g. 3,1,4,2",
          "takeaway": "Any of 3,1,4,2; 3,2,4,1; 4,1,3,2; or 4,2,3,1 prunes the maximum 2 leaves."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-9",
      "term": "2026T1AN",
      "qnum": 9,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Subtree minimax under optimal assignment",
      "comp_img": "assets/img/2026T1AN/C008_011.jpg",
      "q_img": "assets/img/2026T1AN/Q009.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=1 and beta=3; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "The minimax value of the subtree for the optimal eval assignment is __________ . Enter an integer. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "3",
      "hints": [
        "Use any one of the four optimal assignments from Q8, e.g., (A, B, C, D) = (3, 1, 4, 2).",
        "Remember the subtree structure from C008_011.jpg: top is MIN, middle two nodes are MAX."
      ],
      "steps": [
        "Step 1 — In every optimal assignment from Q8, {A, C} = {3, 4} and {B, D} = {1, 2}. Take (A, B, C, D) = (3, 1, 4, 2) without loss of generality.",
        "Step 2 — Evaluate the two MAX children: MAX_L = max(A, B) = max(3, 1) = 3, and MAX_R = max(C, D) = max(4, 2) = 4. (If A=4, C=3, the pair is simply 4 and 3.)",
        "Step 3 — Evaluate the top MIN node: MIN = min(MAX_L, MAX_R) = min(3, 4) = 3. The result is invariant across all four optimal assignments => Official answer: 3."
      ],
      "trap": "Computing max(min(A,B), min(C,D)) instead of min(max(A,B), max(C,D)) by flipping the MIN/MAX shapes from the diagram.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Evaluate MAX_L and MAX_R",
          "prompt": "For any optimal assignment from Q8 ({A,C}={3,4}, {B,D}={1,2}), what unordered pair of values do MAX_L = max(A,B) and MAX_R = max(C,D) return?",
          "type": "MCQ",
          "options": [
            {
              "text": "{1, 2}",
              "ok": false
            },
            {
              "text": "{1, 4}",
              "ok": false
            },
            {
              "text": "{2, 3}",
              "ok": false
            },
            {
              "text": "{3, 4}",
              "ok": true
            }
          ],
          "takeaway": "One MAX child evaluates to 3 and the other to 4 across all four optimal assignments."
        },
        {
          "label": "Part (b) · Root MIN minimax value",
          "prompt": "Compute the root MIN value min(MAX_L, MAX_R) for the optimal eval assignment.",
          "type": "SA",
          "accept": [
            "3"
          ],
          "placeholder": "e.g. 3",
          "takeaway": "min(3, 4) = 3 is invariant across every optimal assignment."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-10",
      "term": "2026T1AN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Alpha-cut vs Beta-cut classification",
      "comp_img": "assets/img/2026T1AN/C008_011.jpg",
      "q_img": "assets/img/2026T1AN/Q010.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=1 and beta=3; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the number of alpha-cuts followed by the number of beta-cuts as a comma separated list. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2",
      "accept": [
        "0,2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "0,2",
      "hints": [
        "Recall the cut-type rule: a prune occurring at a MAX node (comparing updated α against inherited β) is a BETA-cut; a prune at a MIN node (comparing updated β against inherited α) is an ALPHA-cut.",
        "Check where each of the two cuts occurs in the Q8 trace: both happen at the two middle MAX nodes."
      ],
      "steps": [
        "Step 1 — At MIN (α=1, β=3): after MAX_L returns 3 (or 4), MIN updates β = min(3, 3) = 3. Since α=1 < β=3, NO alpha-cut occurs at MIN (0 alpha-cuts).",
        "Step 2 — Inside MAX_L (α=1, β=3): visiting A ∈ {3, 4} raises α to A ≥ β = 3, pruning B at a MAX node ⇒ 1st beta-cut.",
        "Step 3 — Inside MAX_R (α=1, β=3): visiting C ∈ {3, 4} raises α to C ≥ β = 3, pruning D at a MAX node ⇒ 2nd beta-cut.",
        "Step 4 — Format as (number of alpha-cuts, number of beta-cuts) => Official answer: 0,2."
      ],
      "trap": "Swapping alpha-cuts and beta-cuts (entering 2,0 instead of 0,2): remember a cut at a MAX node is caused by an ancestor MIN's β bound, so it is a BETA-cut!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Cut type at MAX_L and MAX_R",
          "prompt": "When A in {3,4} and C in {3,4} satisfy alpha >= beta = 3 inside MAX_L and MAX_R, what kind of cuts occur?",
          "type": "MCQ",
          "options": [
            {
              "text": "Two beta-cuts (cuts at MAX nodes caused by ancestor MIN's beta bound)",
              "ok": true
            },
            {
              "text": "Two alpha-cuts (because alpha was raised)",
              "ok": false
            },
            {
              "text": "No cuts occur because beta stays 3",
              "ok": false
            },
            {
              "text": "One alpha-cut and one beta-cut",
              "ok": false
            }
          ],
          "takeaway": "Pruning at a MAX node is always a beta-cut, while MIN itself has alpha=1 < beta=3 (0 alpha-cuts)."
        },
        {
          "label": "Part (b) · Alpha-cuts, Beta-cuts count",
          "prompt": "Enter the counts as alpha-cuts,beta-cuts (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "0,2"
          ],
          "placeholder": "0,2",
          "takeaway": "The optimal trace executes 0 alpha-cuts and 2 beta-cuts => 0,2."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-11",
      "term": "2026T1AN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "Pruned leaf labels trace",
      "comp_img": "assets/img/2026T1AN/C008_011.jpg",
      "q_img": "assets/img/2026T1AN/Q011.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=1 and beta=3; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the label of leaf nodes pruned by Alpha-Beta algorithm, or enter NIL if no leaves were pruned. Enter a comma separated list of labels (A to D), or enter NIL. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: W,X,Y,Z",
      "accept": [
        "B,D",
        "D,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "B,D or D,B",
      "hints": [
        "Follow left-to-right DFS in the Q8 optimal assignment (e.g., A=3, B=1, C=4, D=2) with α=1, β=3.",
        "Identify which leaves are skipped immediately after each beta-cut."
      ],
      "steps": [
        "Step 1 — Enter MIN(1, 3) → enter MAX_L(1, 3) → evaluate left leaf A ∈ {3, 4}. Now α = A ≥ β = 3 ⇒ beta-cut immediately skips right sibling B.",
        "Step 2 — Return A to MIN → β = min(3, A) = 3 (α=1 < β=3, continue) → enter MAX_R(1, 3) → evaluate left leaf C ∈ {3, 4}. Now α = C ≥ β = 3 ⇒ beta-cut immediately skips right sibling D.",
        "Step 3 — Leaves evaluated are {A, C}; leaves pruned are B and D => Official answer: B,D (or D,B)."
      ],
      "trap": "Listing C and D as pruned by falsely assuming MIN pruned the entire right subtree MAX_R after MAX_L returned 3.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Which leaves are actually evaluated?",
          "prompt": "Under the optimal assignment ({A,C}={3,4}), which leaves are inspected before the beta-cuts fire?",
          "type": "MCQ",
          "options": [
            {
              "text": "A and B",
              "ok": false
            },
            {
              "text": "A and C",
              "ok": true
            },
            {
              "text": "Only A",
              "ok": false
            },
            {
              "text": "A, B, and C",
              "ok": false
            }
          ],
          "takeaway": "MAX_L inspects A then prunes B; MIN continues to MAX_R, which inspects C then prunes D."
        },
        {
          "label": "Part (b) · Pruned leaf labels",
          "prompt": "Enter the labels of the pruned leaf nodes (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "B,D",
            "D,B"
          ],
          "placeholder": "B,D",
          "takeaway": "Leaves B and D are skipped by the two beta-cuts => B,D."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-12",
      "term": "2026T1AN",
      "qnum": 12,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "Depth-4 SSS* SOLVED horizon trace",
      "comp_img": "assets/img/2026T1AN/C012_013.jpg",
      "q_img": "assets/img/2026T1AN/Q012.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to J. Where applicable, use these labels in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "Find the horizon nodes that are assigned SOLVED status by SSS* algorithm. Enter the labels of those nodes in the textbox, or enter NIL if no nodes are assigned SOLVED status. Enter node labels as a comma separated list in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,C,E,G,H,I,J",
        "A,C,E,G,I,J,H"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,C,E,G,H,I,J or A,C,E,G,I,J,H",
      "hints": [
        "Carefully count all 5 levels in C012_013.jpg: Depth 0 Root R(MAX) → Depth 1 M1,M2,M3(MIN) → Depth 2 X1,X2,X3(MAX) → Depth 3 Y1..Y6(MIN) → Depth 4 leaves A(5), B(0), C(4), D(9), E(3), F(8), G(6), H(7), I(2), J(1).",
        "At h=∞, every MAX pushes ALL children while every MIN pushes ONLY its leftmost child, so all 6 first-children A,C,E,G,I,J are evaluated first before the highest-h SOLVED leaf (G=6) triggers its sibling H=7."
      ],
      "steps": [
        "Step 1 — Read the exact depth-4 tree from C012_013.jpg: R(MAX) has MIN children M1→X1(MAX)→{Y1(A=5,B=0), Y2(C=4,D=9)}; M2→X2(MAX)→{Y3(E=3,F=8), Y4(G=6,H=7)}; M3→X3(MAX)→{Y5(I=2), Y6(J=1)}.",
        "Step 2 — Phase 1 (all h = ∞ pops, deepest then leftmost): R pushes M1,M2,M3. M1→X1 pushes Y1,Y2: Y1→A pushes (A,S,5); Y2→C pushes (C,S,4). M2→X2 pushes Y3,Y4: Y3→E pushes (E,S,3); Y4→G pushes (G,S,6). M3→X3 pushes Y5,Y6: Y5→I pushes (I,S,2); Y6→J pushes (J,S,1). Horizon nodes SOLVED so far: A, C, E, G, I, J.",
        "Step 3 — Queue is now [(G,S,6), (A,S,5), (C,S,4), (E,S,3), (I,S,2), (J,S,1)]. Pop highest h: (G,S,6). Its parent Y4 is MIN and G has right sibling H, so push (H,L,6).",
        "Step 4 — Pop (H,L,6) (highest h=6, deepest): evaluate H=7 → push (H,S,min(6,7)=6). Now H is SOLVED! Pop (H,S,6) (last child of Y4) → push (Y4,S,6) → pop (Y4,S,6) (parent X2=MAX) → push (X2,S,6) & purge (E,S,3) → pop (X2,S,6) → push (M2,S,6) → pop (M2,S,6) (parent R=MAX) → push (R,S,6) & purge rest → pop (R,S,6) DONE (minimax=6).",
        "Step 5 — B, D, F were never queued. Horizon nodes assigned SOLVED status are A, C, E, G, I, J, H ⇒ Alphabetical order => Official answer: A,C,E,G,H,I,J (key also accepts A,C,E,G,I,J,H)."
      ],
      "trap": "Missing the extra depth-3 MIN layer (Y1..Y6) in the diagram and treating X1..X3 as direct parents of the leaves—or forgetting that H is evaluated via min(6, 7) = 6 when (G, S, 6) pops.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Phase 1 (h = infinity) SOLVED leaves",
          "prompt": "In the depth-4 tree (R MAX -> M1,M2,M3 MIN -> X1,X2,X3 MAX -> Y1..Y6 MIN -> A..J), which leaves get SOLVED during Phase 1 before any finite-h node is popped?",
          "type": "MCQ",
          "options": [
            {
              "text": "A(5), C(4), E(3), G(6), I(2), J(1)",
              "ok": true
            },
            {
              "text": "All 10 leaves A through J",
              "ok": false
            },
            {
              "text": "A(5), E(3), I(2) only",
              "ok": false
            },
            {
              "text": "A(5), B(0), C(4), D(9)",
              "ok": false
            }
          ],
          "takeaway": "Every MAX layer pushes all children and every MIN layer pushes its leftmost child, solving A, C, E, G, I, J."
        },
        {
          "label": "Part (b) · First finite pop and next leaf queued",
          "prompt": "From OPEN = [(G,S,6), (A,S,5), (C,S,4), (E,S,3), (I,S,2), (J,S,1)], popping (G,S,6) pushes which right-sibling leaf under MIN node Y4?",
          "type": "SA",
          "accept": [
            "H"
          ],
          "placeholder": "e.g. H",
          "takeaway": "Popping (G,S,6) queues (H,L,6), which evaluates to (H,S,min(6,7)=6) and solves Y4->X2->M2->R at h=6."
        },
        {
          "label": "Part (c) · All SOLVED horizon nodes",
          "prompt": "List all horizon nodes assigned SOLVED status by SSS* in alphabetical order (no spaces).",
          "type": "SA",
          "accept": [
            "A,C,E,G,H,I,J",
            "A,C,E,G,I,J,H"
          ],
          "placeholder": "A,C,E,G,H,I,J",
          "takeaway": "B, D, and F are never queued; the SOLVED leaves are A,C,E,G,H,I,J."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-13",
      "term": "2026T1AN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "SSS* purged SOLVED leaves",
      "comp_img": "assets/img/2026T1AN/C012_013.jpg",
      "q_img": "assets/img/2026T1AN/Q013.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to J. Where applicable, use these labels in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "Find the SOLVED horizon nodes that are pruned from the queue by SSS* algorithm, i.e., SOLVED horizon nodes removed from the queue when a MAX-ancestor is SOLVED. Enter the labels of those nodes in the textbox, or enter NIL if SOLVED nodes were never pruned. Enter node labels as a comma separated list in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,E,I,J"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,E,I,J",
      "hints": [
        "Continue directly from the Q12 SSS* queue state right before (Y4, S, 6) and (M2, S, 6) solve their MAX parents X2 and R.",
        "A SOLVED horizon node is pruned (purged) when it is still sitting in OPEN and a MAX-ancestor becomes SOLVED (as opposed to being popped normally like G and H)."
      ],
      "steps": [
        "Step 1 — Right after H(7) solves Y4 at h = 6 (Step 4 of Q12), OPEN holds [(Y4,S,6), (A,S,5), (C,S,4), (E,S,3), (I,S,2), (J,S,1)]. Note G and H were popped (not purged).",
        "Step 2 — Pop (Y4, S, 6): its parent X2 is a MAX node, so push (X2, S, 6) and purge all descendants of X2 in OPEN ⇒ (E, S, 3) is pruned!",
        "Step 3 — Pop (X2, S, 6) (sole child of MIN node M2) → push (M2, S, 6). Pop (M2, S, 6): its parent is root R (MAX), so push (R, S, 6) and purge all remaining descendants of R in OPEN: (A, S, 5), (C, S, 4), (I, S, 2), and (J, S, 1).",
        "Step 4 — Forensic key note: By strict Stockman SSS*, all five leaves {A, C, E, I, J} are still in OPEN as SOLVED when X2 and R solve (since C=4 < 6 was never popped and D=9 was never queued); however, the published IITM official key omits C and grades A,E,I,J => Official answer: A,E,I,J."
      ],
      "trap": "Confusing 'popped' leaves (G, H) with 'pruned' leaves (removed while still in OPEN when a MAX ancestor solves), AND beware the published IITM key quirk on this specific paper which omits C from {A,C,E,I,J}.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Leaf purged when MAX node X2 solves",
          "prompt": "When (Y4,S,6) pops and solves its MAX parent X2 at h=6, which SOLVED leaf descendant of X2 is purged from OPEN?",
          "type": "SA",
          "accept": [
            "E"
          ],
          "placeholder": "e.g. E",
          "takeaway": "Solving X2 purges (E,S,3), whereas G and H were already popped normally."
        },
        {
          "label": "Part (b) · Remaining SOLVED leaves purged at root R",
          "prompt": "Next (M2,S,6) solves MAX root R and purges remaining SOLVED leaves in OPEN. Which leaves are in the published IITM official key for Q13?",
          "type": "MCQ",
          "options": [
            {
              "text": "NIL (nothing is purged)",
              "ok": false
            },
            {
              "text": "G, H (the popped winning leaves)",
              "ok": false
            },
            {
              "text": "A, E, I, J (published key omits C from {A,C,E,I,J})",
              "ok": true
            },
            {
              "text": "B, D, F (the never-queued leaves)",
              "ok": false
            }
          ],
          "takeaway": "Strict SSS* purges {A,C,E,I,J}, and the published IITM official key grades A,E,I,J (omitting C)."
        },
        {
          "label": "Part (c) · Official key answer for pruned SOLVED leaves",
          "prompt": "Enter the published official-key list of pruned SOLVED horizon nodes (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "A,E,I,J"
          ],
          "placeholder": "A,E,I,J",
          "takeaway": "Matching the verified official key gives A,E,I,J."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-14",
      "term": "2026T1AN",
      "qnum": 14,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* 3-way AND-arc switching trace",
      "comp_img": "assets/img/2026T1AN/C014_016.jpg",
      "q_img": "assets/img/2026T1AN/Q014.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "List the nodes expanded by AO* algorithm. List the nodes in the order they are expanded. Observe that primitive nodes are not expanded. Enter a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,C,A,B,F",
        "C,A,B,F"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,C,A,B,F or C,A,B,F",
      "hints": [
        "Read C014_016.jpg carefully: edge cost = 2; initial h: S=10, A=16, B=20, C=14, D=14, E=10, F=8, primitives G=20, H=10 (double-line circles, never expanded).",
        "Check every AND-arc: S→OR(A,B,C); A→AND(D,E); B→AND(E,H,F) (3-way AND!); C→AND(F,H); D→G; E→OR(G,H); F→H."
      ],
      "steps": [
        "Step 1 — Expand S: children are OR(A=16, B=20, C=14) with edge cost 2 each ⇒ costs S→A = 18, S→B = 22, S→C = 16. Mark S→C, update h(S) = 16. Next tip on marked graph: C.",
        "Step 2 — Expand C (AND(F, H)): H=10 is primitive (marked SOLVED immediately, never expanded). Revised h(C) = (h(F)+2) + (h(H)+2) = (8+2) + (10+2) = 22. Back at S: A=18, B=22, C=24 ⇒ best switches to S→A (h(S) = 18). Next tip: A.",
        "Step 3 — Expand A (AND(D, E)): revised h(A) = (14+2) + (10+2) = 28. Back at S: A=30, B=22, C=24 ⇒ best switches to S→B (h(S) = 22). Next tip: B.",
        "Step 4 — Expand B (3-way AND(E, H, F)): revised h(B) = (10+2) + (10+2) + (8+2) = 34. Back at S: A=30, B=36, C=24 ⇒ best switches back to S→C (h(S) = 24). Along marked C→AND(F,H), H is already SOLVED so the only unsolved tip is F.",
        "Step 5 — Expand F (F→H): revised h(F) = 10+2 = 12 (SOLVED since H is SOLVED) ⇒ h(C) = (12+2)+(10+2) = 26 (SOLVED since both F,H SOLVED) ⇒ S→C = 28 < min(30, 36), so S becomes SOLVED at 28! Order of expanded nodes => Official answer: S,C,A,B,F (key also accepts C,A,B,F)."
      ],
      "trap": "Forgetting that edge cost is 2 per edge (so a 2-child AND adds +4 and B's 3-child AND adds +6), or expanding primitive node H (primitives are added SOLVED and never expanded).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial expansion of S",
          "prompt": "With edge cost 2 per edge and OR-children A(16), B(20), C(14), which child does S mark first and what is h(S)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Mark S->C with h(S) = 16",
              "ok": true
            },
            {
              "text": "Mark S->A with h(S) = 18",
              "ok": false
            },
            {
              "text": "Mark S->C with h(S) = 14",
              "ok": false
            },
            {
              "text": "Mark S->B with h(S) = 22",
              "ok": false
            }
          ],
          "takeaway": "S->C = 14+2 = 16 is minimum, so AO* expands C next."
        },
        {
          "label": "Part (b) · Re-marking cascade across C, A, B",
          "prompt": "After expanding C (AND(F=8, H=10) -> h(C)=22, S->C=24), A (AND(D=14, E=10) -> h(A)=28, S->A=30), and B (3-way AND(E,H,F) -> h(B)=34, S->B=36), which tip is expanded next?",
          "type": "MCQ",
          "options": [
            {
              "text": "F (S switches back to C at 24, and primitive H is already SOLVED)",
              "ok": true
            },
            {
              "text": "D (under A)",
              "ok": false
            },
            {
              "text": "E (under B)",
              "ok": false
            },
            {
              "text": "H (because H is a child of C)",
              "ok": false
            }
          ],
          "takeaway": "Primitive node H is never expanded, so once S re-marks C (cost 24), F is the sole unsolved tip."
        },
        {
          "label": "Part (c) · Complete AO* expansion order",
          "prompt": "Expanding F (F->H gives h(F)=12 SOLVED -> h(C)=26 -> S=28 SOLVED) finishes AO*. Enter the expanded nodes in order.",
          "type": "SA",
          "accept": [
            "S,C,A,B,F",
            "C,A,B,F"
          ],
          "placeholder": "S,C,A,B,F",
          "takeaway": "The verified expansion sequence is S,C,A,B,F (key also accepts C,A,B,F)."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-15",
      "term": "2026T1AN",
      "qnum": 15,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* propagated h(S) sequence",
      "comp_img": "assets/img/2026T1AN/C014_016.jpg",
      "q_img": "assets/img/2026T1AN/Q015.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "For each node expanded by AO* algorithm, determine the value propagated to the start node S. Enter the values of S as a list. Enter a comma separated list of numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12,42,17",
      "accept": [
        "16,18,22,24,28",
        "18,22,24,28"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "16,18,22,24,28 or 18,22,24,28",
      "hints": [
        "Record h(S) immediately after the bottom-up revision pass following EACH expansion in Q14: S, C, A, B, F.",
        "Remember to add +2 for the edge from S to its currently marked child (A, B, or C)!"
      ],
      "steps": [
        "Step 1 — After expanding S: OR options from S are A (16+2=18), B (20+2=22), C (14+2=16) ⇒ h(S) = 16 (marking C).",
        "Step 2 — After expanding C: h(C) becomes (8+2)+(10+2) = 22, so S→C = 24; now min(A:18, B:22, C:24) = 18 ⇒ h(S) = 18 (marking A).",
        "Step 3 — After expanding A: h(A) becomes (14+2)+(10+2) = 28, so S→A = 30; now min(A:30, B:22, C:24) = 22 ⇒ h(S) = 22 (marking B).",
        "Step 4 — After expanding B: h(B) becomes (10+2)+(10+2)+(8+2) = 34, so S→B = 36; now min(A:30, B:36, C:24) = 24 ⇒ h(S) = 24 (marking C).",
        "Step 5 — After expanding F: h(F) = 10+2 = 12 (SOLVED), h(C) = (12+2)+(10+2) = 26 (SOLVED), S→C = 28 = min(30, 36, 28) ⇒ h(S) = 28 (SOLVED). Sequence of h(S) values => Official answer: 16,18,22,24,28 (key also accepts 18,22,24,28)."
      ],
      "trap": "Omitting the +2 cost of the S→child edge when updating h(S), or reporting S's initial heuristic 10 before the first expansion instead of the propagated value 16 after expanding S.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Value of S after expanding S and C",
          "prompt": "After expanding S, h(S)=16 (via C). After expanding C (h(C)=22, S->C=24), what is the new propagated h(S)?",
          "type": "SA",
          "accept": [
            "18"
          ],
          "placeholder": "e.g. 18",
          "takeaway": "Once S->C rises to 24, min(A:18, B:22, C:24) = 18."
        },
        {
          "label": "Part (b) · Values of S after expanding A and B",
          "prompt": "With S->A rising to 30 and S->B rising to 36 (while S->C=24), what two values propagate to S after expanding A then B?",
          "type": "MCQ",
          "options": [
            {
              "text": "28 then 34",
              "ok": false
            },
            {
              "text": "20 then 22",
              "ok": false
            },
            {
              "text": "24 then 28",
              "ok": false
            },
            {
              "text": "22 then 24",
              "ok": true
            }
          ],
          "takeaway": "After A: min(30,22,24)=22; after B: min(30,36,24)=24."
        },
        {
          "label": "Part (c) · Full propagated S-value sequence",
          "prompt": "After expanding F, h(F)=12 -> h(C)=26 -> S->C=28 (SOLVED). Enter the full comma-separated list of propagated S values.",
          "type": "SA",
          "accept": [
            "16,18,22,24,28",
            "18,22,24,28"
          ],
          "placeholder": "16,18,22,24,28",
          "takeaway": "The propagated values at S are 16,18,22,24,28 (or 18,22,24,28)."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-16",
      "term": "2026T1AN",
      "qnum": 16,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AO* h vs h* admissibility",
      "comp_img": "assets/img/2026T1AN/C014_016.jpg",
      "q_img": "assets/img/2026T1AN/Q016.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "What can you conclude about the given AND-OR decomposition?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "A heuristic in an AND-OR graph is admissible iff h(u) ≤ h*(u) for EVERY node u in the entire graph (not just the expanded nodes!).",
        "Compute exact optimal costs h*(u) bottom-up from primitives G=20 and H=10 with edge cost 2, and compare every node's given h(u) against h*(u)."
      ],
      "steps": [
        "Step 1 — Compute exact optimal costs h*(u) bottom-up (edge cost = 2): primitives h*(G) = 20, h*(H) = 10.",
        "Step 2 — Depth-2 nodes: h*(D) = h*(G)+2 = 22 (given h=14 ≤ 22); h*(E) = min(20+2, 10+2) = 12 (given h=10 ≤ 12); h*(F) = h*(H)+2 = 12 (given h=8 ≤ 12).",
        "Step 3 — Depth-1 nodes: h*(A) = (22+2)+(12+2) = 38 (given h=16 ≤ 38); h*(B) = (12+2)+(10+2)+(12+2) = 40 (given h=20 ≤ 40); h*(C) = (12+2)+(10+2) = 26 (given h=14 ≤ 26).",
        "Step 4 — Root S: h*(S) = min(38+2, 40+2, 26+2) = 28 (given h=10 ≤ 28). Because h(u) ≤ h*(u) holds for EVERY node u ∈ {S,A,B,C,D,E,F,G,H}, the heuristic is admissible ⇒ Option A."
      ],
      "trap": "Checking only the expanded path or forgetting that admissibility requires h(u) ≤ h*(u) across ALL nodes (including unexpanded D and E); also note 'sometimes admissible' is a classic distractor because admissibility is a fixed global property of h on the graph.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-17",
      "term": "2026T1AN",
      "qnum": 17,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Rete Beta join & <>",
      "comp_img": "assets/img/2026T1AN/C017_019.jpg",
      "q_img": "assets/img/2026T1AN/Q017.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "Which of the following rule-data tuples are in the conflict-set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C, D",
      "hints": [
        "Route each of WMEs 101–109 through Alpha nodes A1–A16 in C017_019.jpg; remember 'attr <> x' is TRUE only if attr EXISTS in the WME and its value ≠ x.",
        "Join Alpha outputs at Beta nodes B1 (A9⋈A12→R2), B2 (A8⋈A15→R3), and B3 (A11⋈A16→R4) ONLY when both WMEs share the exact same specimen ID."
      ],
      "steps": [
        "Step 1 — Filter WMEs 101–109 into leaf Alpha nodes: A14 (Mushroom, odour=NONE, sp-colour<>GREEN) = {107 (C36)} — note 103 & 104 lack sp-colour so they fail A14, and 108 has odour=ALMOND. A8 (Mushroom, odour=NONE) = {103(X16), 104(A25), 107(C36)}. A9 (Mushroom, habitat=LEAVES) = {103(X16), 104(A25)}.",
        "Step 2 — Stalk & Cap Alpha nodes: A15 (Stalk, br-surface=SCALY, ar-colour<>BROWN) = {106(X16)} (109 has SMOOTH, 105 lacks br-surface). A11 (Stalk, root=BULBOUS) = {105(C36)}. A12 (Cap, colour=WHITE) = {102(A25)}. A16 (Cap, surface=SMOOTH, colour=RED) = {101(C36)}.",
        "Step 3 — Compute Beta joins on identical specimen IDs: R1 ← A14 gives (R1, 107) [A]. B1 = A9 ⋈ A12 matches specimen A25 → (R2, 102, 104) [B]. B2 = A8 ⋈ A15 matches specimen X16 → (R3, 103, 106) [C]. B3 = A11 ⋈ A16 matches specimen C36 → (R4, 101, 105) [D].",
        "Step 4 — Reject distractors: E (R2,102,103) fails specimen join (A25 ≠ X16); F (R3,104,106) fails specimen join (A25 ≠ X16) => Official answer: A, B, C, D."
      ],
      "trap": "Treating 'sp-colour <> GREEN' as true when sp-colour is absent (which would falsely add 103 and 104 to A14 / R1), or forgetting to check equal specimen IDs across Beta joins (which would falsely accept E or F).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-18",
      "term": "2026T1AN",
      "qnum": 18,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Rete Specificity test-count tie",
      "comp_img": "assets/img/2026T1AN/C017_019.jpg",
      "q_img": "assets/img/2026T1AN/Q018.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity as the conflict resolution strategy then which of the following rule-data tuples will qualify?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "Only tuples actually IN the conflict set from Q17 ({A, B, C, D}) can qualify.",
        "Count the total number of condition tests (all Alpha node tests along the rule's branches + Beta join tests) for each matched rule R1, R2, R3, R4."
      ],
      "steps": [
        "Step 1 — Start from the Q17 conflict set: (R1, 107) [A], (R2, 102, 104) [B], (R3, 103, 106) [C], and (R4, 101, 105) [D]. (E and F are not in the conflict set.)",
        "Step 2 — Count Alpha + Beta tests for each rule in C017_019.jpg: R1 uses {A1, A4, A7, A14} = 4 tests. R2 uses {A1, A4, A9} + {A3, A6, A12} + {B1} = 3 + 3 + 1 = 7 tests.",
        "Step 3 — Count R3 and R4: R3 uses {A1, A4, A8} + {A2, A5, A10, A15} + {B2} = 3 + 4 + 1 = 8 tests. R4 uses {A2, A5, A11} + {A3, A6, A13, A16} + {B3} = 3 + 4 + 1 = 8 tests.",
        "Step 4 — Maximum specificity is 8 tests, tied between R3 and R4 ⇒ both C (R3,103,106) and D (R4,101,105) qualify => Official answer: C, D."
      ],
      "trap": "Counting only the number of WMEs (which would make R2, R3, R4 all tie at 2 WMEs!) instead of counting total Alpha + Beta condition tests (where R2 has only 7 tests while R3 and R4 each have 8).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-19",
      "term": "2026T1AN",
      "qnum": 19,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Rete Recency max-timestamp winner",
      "comp_img": "assets/img/2026T1AN/C017_019.jpg",
      "q_img": "assets/img/2026T1AN/Q019.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Recency as the conflict resolution strategy then which of the following rule-data tuples will qualify?.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Recency compares conflict-set tuples by their largest (most recent) WME timestamp first.",
        "Check the highest timestamp in each of the 4 valid conflict-set tuples from Q17: 107, 104, 106, 105."
      ],
      "steps": [
        "Step 1 — List the valid conflict-set tuples from Q17 with their timestamps sorted descending: A = (R1: [107]), B = (R2: [104, 102]), C = (R3: [106, 103]), D = (R4: [105, 101]).",
        "Step 2 — Compare the most recent (largest) timestamp in each tuple: 107 (A) > 106 (C) > 105 (D) > 104 (B).",
        "Step 3 — Tuple A (R1, 107) has the unique strictly highest timestamp (107) and wins Recency outright => Official answer: A."
      ],
      "trap": "Summing timestamps of multi-WME tuples (e.g., 103+106=209 > 107) instead of comparing tuples lexicographically by their single newest timestamp first.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-20",
      "term": "2026T1AN",
      "qnum": 20,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Action ordering feasibility conditions",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "Consider actions a and b and the two orderings (a then b) and (b then a). Which of the following conditions (each taken independently) will make both of the orderings feasible?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "For BOTH (a then b) and (b then a) to be feasible from a state where pre(a) and pre(b) hold, executing one action must NOT delete any precondition of the other.",
        "Test Options A and B independently: does a shared precondition (A) or a shared delete effect (B) block either ordering?"
      ],
      "steps": [
        "Step 1 — Test Option A ('P is in pre(a) and also in pre(b)'): sharing a precondition P (with no deletion stated) leaves P true after a and after b, so both (a then b) and (b then a) remain completely feasible ⇒ A is correct.",
        "Step 2 — Test Option B ('P is in del-effects(a) and also in del-effects(b)'): deleting the same proposition P in both actions (without P being a precondition of either) does not falsify any precondition of the second action—deleting an already-false fact is a valid STRIPS no-op on that fact—so both orderings are feasible ⇒ B is correct.",
        "Step 3 — Since both A and B independently keep both orderings feasible, Option C ('None of these') is false => Official answer: A, B."
      ],
      "trap": "Mistakenly thinking two actions that both delete P cannot both execute (confusing shared deletes with GraphPlan interference, which only happens when one deletes the OTHER's precondition).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-21",
      "term": "2026T1AN",
      "qnum": 21,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "GraphPlan action-mutex sufficient rules",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q021.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, actions a and b in layer n are mutex __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "Recall the 3 GraphPlan action-mutex conditions (ANY ONE suffices): Competing Needs (∃ P∈pre(a), Q∈pre(b) mutex), Interference (∃ P∈pre(a)∩del(b) or pre(b)∩del(a)), and Inconsistent Effects (∃ P∈add(a)∩del(b) or add(b)∩del(a)).",
        "Watch the quantifiers: 'if' gives a valid sufficient condition, whereas 'only if every...' is doubly false!"
      ],
      "steps": [
        "Step 1 — Option A ('if P in pre(a) and Q in pre(b) are mutex'): this is the exact Competing Needs rule—a single mutex precondition pair makes actions a and b mutex ⇒ A is correct.",
        "Step 2 — Option B ('if P is in pre(a), del(a), pre(b), and del(b)'): here P ∈ pre(a) ∩ del(b) (and P ∈ pre(b) ∩ del(a)), which satisfies Interference (e.g., two blocks actions both consuming armEmpty) ⇒ B is correct.",
        "Step 3 — Options C and D say 'only if EVERY P in pre(a)/add(a) is in del(b)': both are false because a SINGLE conflicting proposition suffices (not every), and mutex can also arise from the other two rules (so 'only if' fails) ⇒ C and D are false => Official answer: A, B."
      ],
      "trap": "Missing Option B because it looks verbose—it actually describes the most common real-world Interference case in Blocks World (two actions both requiring and deleting a shared resource like armEmpty or holding(X)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-22",
      "term": "2026T1AN",
      "qnum": 22,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Planning-graph proposition mutex monotonicity",
      "comp_img": null,
      "q_img": "assets/img/2026T1AN/Q022.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, which of the following are true?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "If propositions P and Q are non-mutex in layer P_n, what two maintenance actions exist in action layer A_{n+1}?",
        "Because nop(P) and nop(Q) have empty delete lists and non-mutex preconditions, check whether P and Q can ever become mutex in P_{n+1} or later."
      ],
      "steps": [
        "Step 1 — Suppose P and Q are non-mutex in proposition layer P_n. Then layer A_{n+1} contains nop(P) (pre={P}, add={P}, del=∅) and nop(Q) (pre={Q}, add={Q}, del=∅).",
        "Step 2 — Check if nop(P) and nop(Q) are mutex in A_{n+1}: no delete effects (so no interference or inconsistent effects), and their preconditions P, Q are non-mutex in P_n (so no competing needs). Thus nop(P) and nop(Q) are NON-MUTEX, proving P and Q remain non-mutex in P_{n+1} and by induction in all future layers ⇒ Option B is true.",
        "Step 3 — Option A is the n = 0 special case of Option B (since P_0 has no mutex propositions, every pair in P_0 stays non-mutex forever) ⇒ Option A is also true! Option C directly contradicts monotonicity ⇒ false => Official answer: A, B."
      ],
      "trap": "Checking only B and forgetting that MSQ allows selecting BOTH A (the n=0 special case) and B (the general layer-n monotonicity theorem).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-23",
      "term": "2026T1AN",
      "qnum": 23,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: applicable actions (FSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "Blocks World FSSP applicability check",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q023.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are applicable actions for FSSP?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A, C, D",
      "hints": [
        "Read Start State in C023_029.jpg carefully: {onTable(A), onTable(B), on(C,A), on(E,B), clear(C), clear(E), clear(D), holding(D)}. Notice armEmpty is FALSE!",
        "An action is applicable in FSSP iff ALL of its preconditions are in Start State (with X ≠ Y)."
      ],
      "steps": [
        "Step 1 — Start State S0 = {onTable(A), onTable(B), on(C,A), on(E,B), clear(C), clear(E), clear(D), holding(D)}. Since the arm holds D, armEmpty ∉ S0, immediately ruling out any Unstack (E, F) or Pickup action.",
        "Step 2 — Check Putdown and Stack options: A: Putdown(D) needs {holding(D)} ⊆ S0 ⇒ APPLICABLE. B: Stack(A,D) needs {holding(A), clear(D)}, but holding(A) ∉ S0 ⇒ NOT applicable.",
        "Step 3 — C: Stack(D,E) needs {holding(D), clear(E)} ⊆ S0 ⇒ APPLICABLE. D: Stack(D,C) needs {holding(D), clear(C)} ⊆ S0 ⇒ APPLICABLE.",
        "Step 4 — E: Unstack(E,B) and F: Unstack(C,A) both require armEmpty ∉ S0 ⇒ NOT applicable => Official answer: A, C, D."
      ],
      "trap": "Overlooking that armEmpty is absent in S0 (because the robot starts holding D) and accidentally ticking Unstack(E,B) or Unstack(C,A).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-24",
      "term": "2026T1AN",
      "qnum": 24,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: relevant actions (BSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "Blocks World BSSP relevance check",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q024.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are relevant actions for BSSP?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C",
      "hints": [
        "Read Goal Description in C023_029.jpg: G = {on(D,E), on(A,D)}.",
        "In Backward State-Space Planning (BSSP), an action a is relevant to goal G iff (1) add(a) ∩ G ≠ ∅ (adds at least one goal literal) AND (2) del(a) ∩ G = ∅ (deletes NO goal literal)."
      ],
      "steps": [
        "Step 1 — Goal G = {on(D,E), on(A,D)}. Check add(a) ∩ G for each option A–F.",
        "Step 2 — A: Putdown(D) adds {armEmpty, onTable(D)} → adds no goal fact. D: Stack(D,C) adds {armEmpty, on(D,C)} → adds no goal fact. E: Unstack(E,B) and F: Unstack(C,A) add {clear(Y), holding(X)} → neither adds any on(·,·) goal fact.",
        "Step 3 — B: Stack(A,D) adds {armEmpty, on(A,D)} (hits on(A,D) ∈ G!) and deletes {holding(A), clear(D)} (disjoint from G!) ⇒ RELEVANT. C: Stack(D,E) adds {armEmpty, on(D,E)} (hits on(D,E) ∈ G!) and deletes {holding(D), clear(E)} (disjoint from G!) ⇒ RELEVANT.",
        "Step 4 — Exactly B and C satisfy both BSSP relevance criteria => Official answer: B, C."
      ],
      "trap": "Confusing FSSP applicability with BSSP relevance: Stack(A,D) is NOT applicable in S0, yet it IS relevant to G in BSSP (regression checks goal effects, not start-state preconditions).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-25",
      "term": "2026T1AN",
      "qnum": 25,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex action pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 mutex & absent-nop trap",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q025.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex action pairs in layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "First check whether BOTH actions in each pair even EXIST in Layer 1 (A1)! A nop(p) exists in A1 iff p ∈ P0 (Start State).",
        "Then test the 3 action-mutex rules (inconsistent effects, interference, competing needs—note P0 has zero prop mutexes)."
      ],
      "steps": [
        "Step 1 — Layer 0 P0 = {onTable(A), onTable(B), on(C,A), on(E,B), clear(C), clear(E), clear(D), holding(D)}. Applicable real actions in A1 are Putdown(D), Stack(D,E), Stack(D,C), plus nop(p) for every p ∈ P0.",
        "Step 2 — Check Option A ('Stack(D,E) and nop for armEmpty'): armEmpty ∉ P0, so nop(armEmpty) DOES NOT EVEN EXIST in A1! Therefore Option A is NOT a valid mutex pair in layer 1 ⇒ A is false.",
        "Step 3 — Check Option B ('Stack(D,E) and nop for clear(C)'): Stack(D,E) has pre={holding(D), clear(E)}, add={armEmpty, on(D,E)}, del={holding(D), clear(E)}; nop(clear(C)) touches only clear(C). Disjoint effects/preconditions ⇒ NOT mutex (B is false).",
        "Step 4 — Check C & D: C ('Stack(D,E) and nop for holding(D)') — Stack(D,E) deletes holding(D) which is both pre and add of nop(holding(D)) (interference + inconsistent effects) ⇒ MUTEX! D ('Stack(D,E) and Putdown(D)') — both require and delete holding(D) (interference) ⇒ MUTEX! => Official answer: C, D."
      ],
      "trap": "Falling for Option A: armEmpty is NOT in Start State P0, so nop(armEmpty) does not exist in Layer 1 at all!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-26",
      "term": "2026T1AN",
      "qnum": 26,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 proposition mutex via all-producers",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q026.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex proposition pairs in layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B, D",
      "hints": [
        "Two propositions p, q in P1 are mutex iff EVERY pair (a1, a2) with a1 ∈ producers(p) and a2 ∈ producers(q) is mutex in A1 (and no single action produces both).",
        "List all producers in A1 for armEmpty, clear(C), holding(D), on(D,E), and onTable(D)."
      ],
      "steps": [
        "Step 1 — Producers in A1: prod(armEmpty) = {Putdown(D), Stack(D,E), Stack(D,C)}; prod(clear(C)) = {nop(clear(C))}; prod(holding(D)) = {nop(holding(D))}; prod(on(D,E)) = {Stack(D,E)}; prod(onTable(D)) = {Putdown(D)}.",
        "Step 2 — Test A (armEmpty, clear(C)): Putdown(D) ∈ prod(armEmpty) and nop(clear(C)) ∈ prod(clear(C)) are NON-MUTEX (disjoint predicates) ⇒ NOT mutex. Test C (on(D,E), clear(C)): Stack(D,E) and nop(clear(C)) are NON-MUTEX ⇒ NOT mutex.",
        "Step 3 — Test B (armEmpty, holding(D)): EVERY producer of armEmpty (Putdown(D), Stack(D,E), Stack(D,C)) deletes holding(D), so every one of them is mutex with nop(holding(D)) ⇒ MUTEX!",
        "Step 4 — Test D (on(D,E), onTable(D)): sole producers are Stack(D,E) and Putdown(D), which are mutex in A1 (both require and delete holding(D)) ⇒ MUTEX! => Official answer: B, D."
      ],
      "trap": "Marking (armEmpty, clear(C)) mutex just because Stack(D,C) deletes clear(C)—you only need ONE non-mutex producer pair (e.g., Putdown(D) + nop(clear(C))) to make two propositions non-mutex!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-27",
      "term": "2026T1AN",
      "qnum": 27,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-2 applicability & clear(D) persistence",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q027.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are applicable actions in layer 2?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, C, D",
      "hints": [
        "An action is applicable in Layer 2 (A2) iff ALL its preconditions appear in P1 AND no two of its preconditions are mutex in P1.",
        "Compute P1 = P0 ∪ {armEmpty, onTable(D), on(D,E), on(D,C)} — crucially notice clear(D) IS in P0 (and therefore in P1 via nop(clear(D)))!"
      ],
      "steps": [
        "Step 1 — Layer 1 propositions P1 = {onTable(A), onTable(B), on(C,A), on(E,B), clear(C), clear(E), clear(D), holding(D), armEmpty, onTable(D), on(D,E), on(D,C)}.",
        "Step 2 — Check A: Pickup(D) needs {armEmpty, clear(D), onTable(D)}. Putdown(D) produces BOTH armEmpty and onTable(D) simultaneously, while nop(clear(D)) (non-mutex with Putdown(D)) preserves clear(D). All 3 are in P1 and pairwise non-mutex ⇒ APPLICABLE (A).",
        "Step 3 — Check B: Putdown(C) needs {holding(C)}. No action in A1 adds holding(C) (only holding(D) is in P1) ⇒ NOT applicable (B false).",
        "Step 4 — Check C & D: Unstack(E,B) needs {armEmpty, clear(E), on(E,B)} — supported non-mutexly by Putdown(D), nop(clear(E)), nop(on(E,B)) ⇒ APPLICABLE (C). Unstack(C,A) needs {armEmpty, clear(C), on(C,A)} — supported non-mutexly by Putdown(D), nop(clear(C)), nop(on(C,A)) ⇒ APPLICABLE (D) => Official answer: A, C, D."
      ],
      "trap": "Assuming Pickup(D) is inapplicable because Putdown(D) doesn't add clear(D)—in AN, clear(D) is ALREADY in Start State P0 and persists cleanly via nop(clear(D))! (Contrast with FN where clear(C) is missing from P0.)",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-28",
      "term": "2026T1AN",
      "qnum": 28,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Hidden clear(D) invariant enables plan",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q028.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "For the given planning problem, does a plan exist?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Check the subtle operator definitions in C023_029.jpg: Stack(X,Y) deletes {holding(X), clear(Y)} — does it delete clear(X)? NO!",
        "Since clear(D) IS in Start State S0, check whether you can stack D on E, uncover A, pick up A, and stack A on D."
      ],
      "steps": [
        "Step 1 — Goal is {on(D,E), on(A,D)}. To achieve on(A,D), we need Stack(A,D) whose preconditions are {holding(A), clear(D)}.",
        "Step 2 — Crucial domain check in C023_029.jpg: clear(D) IS present in Start State S0, and Stack(D,E) deletes only {holding(D), clear(E)} — it NEVER deletes clear(D)! So clear(D) remains true after Stack(D,E).",
        "Step 3 — Construct the explicit valid plan from S0: (1) Stack(D,E) [gives on(D,E), armEmpty; keeps clear(D)] → (2) Unstack(C,A) [gives clear(A), holding(C)] → (3) Putdown(C) [gives armEmpty] → (4) Pickup(A) [gives holding(A)] → (5) Stack(A,D) [gives on(A,D)].",
        "Step 4 — Since a valid plan reaches both goal literals, a plan DOES exist ⇒ Option A (Yes)."
      ],
      "trap": "Seeing that Stack(X,Y) omits clear(X) from Add Effects and jumping to 'No plan exists' without checking whether clear(D) was ALREADY present in Start State S0 (it is in AN, unlike FN!).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-29",
      "term": "2026T1AN",
      "qnum": 29,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "GraphPlan serial bottleneck length 5",
      "comp_img": "assets/img/2026T1AN/C023_029.jpg",
      "q_img": "assets/img/2026T1AN/Q029.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "For the given planning problem, the length of the plan found by GraphPlan is __________ . Enter an integer or enter NIL if GraphPlan cannot find a plan. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12",
      "accept": [
        "5"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "5",
      "hints": [
        "Because this is a single one-armed robot, can any two real Blocks World actions execute in parallel in the same GraphPlan layer?",
        "Count the minimum sequential actions required from S0 (holding D, C on A, E on B) to reach {on(D,E), on(A,D)}."
      ],
      "steps": [
        "Step 1 — In a one-armed Blocks World, every real action either consumes or produces armEmpty / holding(X), so no two distinct real actions are non-mutex in the same layer; hence GraphPlan plan length (number of parallel steps/layers) equals the minimum sequential action count.",
        "Step 2 — We start with holding(D) (so arm is busy), C sitting on A, and E clear. We must: (1) free the arm by stacking D onto E directly (Stack(D,E) achieves on(D,E) immediately without wasting a Putdown+Pickup), (2) Unstack(C,A) to make A clear, (3) Putdown(C) to free the arm, (4) Pickup(A) from the table, and (5) Stack(A,D) (valid because clear(D) persisted from S0).",
        "Step 3 — Can any step be skipped? No: A starts under C (needs Unstack(C,A) + Putdown(C) before Pickup(A) + Stack(A,D) = 4 actions), and the arm starts holding D (needs at least 1 action Stack(D,E) first to free the arm and place D on E). Thus 1 + 4 = 5 layers is strictly optimal.",
        "Step 4 — GraphPlan extracts the 5-step plan [Stack(D,E), Unstack(C,A), Putdown(C), Pickup(A), Stack(A,D)] at layer 5 => Official answer: 5."
      ],
      "trap": "Putting D down on the table first (Putdown(D) → Unstack(C,A) → Putdown(C) → Pickup(D) → Stack(D,E) → Pickup(A) → Stack(A,D) = 7 steps) instead of stacking D directly on E in step 1!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Parallelism in one-armed Blocks World",
          "prompt": "Why does GraphPlan's plan length (layers) equal the minimum sequential action count in a one-armed Blocks World?",
          "type": "MCQ",
          "options": [
            {
              "text": "Blocks World actions have no add effects",
              "ok": false
            },
            {
              "text": "Every real action touches armEmpty or holding(X), making any two distinct real actions mutex in the same layer",
              "ok": true
            },
            {
              "text": "GraphPlan forbids parallel actions in all domains",
              "ok": false
            },
            {
              "text": "No-op actions are mutex with every real action",
              "ok": false
            }
          ],
          "takeaway": "Because only one real action can execute per layer, we just need the shortest valid action sequence."
        },
        {
          "label": "Part (b) · Optimal first move from holding(D)",
          "prompt": "Starting with holding(D), on(C,A), and clear(E), what first action avoids wasting a Putdown+Pickup cycle?",
          "type": "MCQ",
          "options": [
            {
              "text": "Pickup(A) immediately while C is on A",
              "ok": false
            },
            {
              "text": "Stack(D,E) immediately, then Unstack(C,A), Putdown(C), Pickup(A), Stack(A,D)",
              "ok": true
            },
            {
              "text": "Unstack(C,A) immediately while holding(D)",
              "ok": false
            },
            {
              "text": "Putdown(D) first, then Unstack(C,A), Putdown(C), Pickup(D), Stack(D,E), Pickup(A), Stack(A,D)",
              "ok": false
            }
          ],
          "takeaway": "Stacking D directly onto E takes 1 step instead of 3, followed by 4 mandatory steps to move A onto D."
        },
        {
          "label": "Part (c) · GraphPlan optimal plan length",
          "prompt": "Enter the integer length of the optimal plan found by GraphPlan.",
          "type": "SA",
          "accept": [
            "5"
          ],
          "placeholder": "e.g. 5",
          "takeaway": "1 + 4 = 5 layers is strictly optimal => 5."
        }
      ]
    },
    {
      "qid": "ai-2026T1AN-31",
      "term": "2026T1AN",
      "qnum": 31,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "CSP: compute the relations",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "CSP mod-relation R_BA evaluation",
      "comp_img": "assets/img/2026T1AN/C030_034.jpg",
      "q_img": "assets/img/2026T1AN/Q031.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(6,7)=6, mod(8,7)=1. Compute the three relations to match the domain constraints,then draw the constraint graph and matching-diagram,and then answer the sub-questions.",
      "q_txt": "Which of the following tuples occur in R_BA?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, D",
      "hints": [
        "Read C030_034.jpg: R_BA is B = mod(2A, 7), with tuples ordered as (B, A).",
        "Substitute each A ∈ {1, 2, 3, 4} and discard any B ∉ {1, 2, 3, 4}!"
      ],
      "steps": [
        "Step 1 — From C030_034.jpg, D_A = D_B = {1, 2, 3, 4} and R_BA: B = mod(2A, 7), storing tuples (B, A).",
        "Step 2 — Evaluate for every A ∈ {1, 2, 3, 4}: A=1 ⇒ B=mod(2,7)=2 → (2,1); A=2 ⇒ B=mod(4,7)=4 → (4,2); A=3 ⇒ B=mod(6,7)=6 ∉ D_B (discard); A=4 ⇒ B=mod(8,7)=1 → (1,4).",
        "Step 3 — Thus R_BA = {(1,4), (2,1), (4,2)}. Compare with options: A=(1,4) ✓, B=(2,1) ✓, C=(3,1) ✗ (mod(2,7)=2≠3), D=(4,2) ✓ => Official answer: A, B, D."
      ],
      "trap": "Forgetting to check domain bounds (e.g., keeping B=6 for A=3) or swapping (A, B) vs (B, A) order.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-32",
      "term": "2026T1AN",
      "qnum": 32,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "CSP initial arc-consistency check",
      "comp_img": "assets/img/2026T1AN/C030_034.jpg",
      "q_img": "assets/img/2026T1AN/Q032.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(6,7)=6, mod(8,7)=1. Compute the three relations to match the domain constraints,then draw the constraint graph and matching-diagram,and then answer the sub-questions.",
      "q_txt": "Is the given CSP arc-consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "A CSP is arc-consistent iff for EVERY variable X, EVERY value v ∈ D_X has at least one supporting value in EVERY neighbouring variable Y.",
        "Look at R_AC = {(1,2), (2,1), (2,4)} from Q30: do A=3 or A=4 have ANY supporter in D_C?"
      ],
      "steps": [
        "Step 1 — Compute all three relations on D = {1,2,3,4}: R_AC = {(1,2),(2,1),(2,4)}; R_BA = {(1,4),(2,1),(4,2)}; R_CB (C = mod(2B,7)) = {(1,4),(2,1),(4,2)}.",
        "Step 2 — Check arc A→C: values A=3 and A=4 never appear as the first element of any tuple in R_AC, so neither has any support in D_C! (Similarly C=3 has no support in A, and B=3 has no support in A or C.)",
        "Step 3 — Since multiple domain values lack support across arcs, the given CSP is NOT arc-consistent ⇒ Option B (No)."
      ],
      "trap": "Thinking 'there exists a valid solution (2,4,1), so the CSP must be arc-consistent'—arc consistency requires EVERY value in EVERY domain to have support, not merely one surviving solution.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-33",
      "term": "2026T1AN",
      "qnum": 33,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "AC-3 singleton & path consistency",
      "comp_img": "assets/img/2026T1AN/C030_034.jpg",
      "q_img": "assets/img/2026T1AN/Q033.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(6,7)=6, mod(8,7)=1. Compute the three relations to match the domain constraints,then draw the constraint graph and matching-diagram,and then answer the sub-questions.",
      "q_txt": "If the given CSP is not already arc-consistent, then make it arc-consistent, and then check if the resulting network is path consistent.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Run AC-3 iteratively until no more domain values can be pruned from D_A, D_B, D_C.",
        "Once AC-3 finishes, check if every remaining pair (vx, vy) in R_XY can be extended to a consistent value vz in the third variable Z."
      ],
      "steps": [
        "Step 1 — Start with D_A=D_B=D_C={1,2,3,4} and R_AC={(1,2),(2,1),(2,4)}, R_BA={(1,4),(2,1),(4,2)}, R_CB={(1,4),(2,1),(4,2)}.",
        "Step 2 — Run AC-3: arc A→C prunes A=3,4 ⇒ D_A={1,2}. Arc C→A prunes C=3 ⇒ D_C={1,2,4}. Arc B→A (with D_A={1,2}) prunes B=1,3 ⇒ D_B={2,4}.",
        "Step 3 — Continue AC-3 cascade: arc C→B (with D_B={2,4}) keeps only C∈{1,4} (prunes C=2) ⇒ D_C={1,4}. Arc A→C (with D_C={1,4}) prunes A=1 ⇒ D_A={2}. Arc B→A (with D_A={2}) prunes B=2 ⇒ D_B={4}. Arc C→B (with D_B={4}) prunes C=4 ⇒ D_C={1}.",
        "Step 4 — Post-AC domains are singletons D_A={2}, D_B={4}, D_C={1}, with surviving relations R_AC={(2,1)}, R_BA={(4,2)}, R_CB={(1,4)}. Every allowed pair in every relation extends to the unique value of the third variable (forming triangle A=2, B=4, C=1) ⇒ the resulting network IS path consistent ⇒ Option A."
      ],
      "trap": "Stopping AC-3 after just ONE pass (leaving unsupported values and getting a false 'not path consistent'), or falling for Option C ('Path consistency does not apply because the constraint graph has a cycle'—false, path consistency is specifically defined on triangles/cycles of 3 variables!).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1AN-34",
      "term": "2026T1AN",
      "qnum": 34,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Unique CSP assignment from AC-3",
      "comp_img": "assets/img/2026T1AN/C030_034.jpg",
      "q_img": "assets/img/2026T1AN/Q034.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(6,7)=6, mod(8,7)=1. Compute the three relations to match the domain constraints,then draw the constraint graph and matching-diagram,and then answer the sub-questions.",
      "q_txt": "Does the given CSP have a solution? Enter the solution for the variables A,B,C as a comma separated list. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3",
      "accept": [
        "2,4,1"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2,4,1",
      "hints": [
        "Read the singleton post-AC domains directly from Q33: D_A={2}, D_B={4}, D_C={1}.",
        "Verify all three mod equations on (A, B, C) = (2, 4, 1) and enter in A,B,C order."
      ],
      "steps": [
        "Step 1 — From the AC-3 fixed point in Q33, only a single candidate assignment survives: A = 2, B = 4, C = 1.",
        "Step 2 — Verify every constraint in C030_034.jpg: R_AC: mod(2·1, 3) = 2 = A ✓; R_BA: mod(2·2, 7) = 4 = B ✓; R_CB: mod(2·4, 7) = mod(8, 7) = 1 = C ✓.",
        "Step 3 — All three constraints and domain memberships hold uniquely. Format as A,B,C => Official answer: 2,4,1."
      ],
      "trap": "Entering values in relation order (e.g., B,A,C) instead of the requested A,B,C order.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Check AC-3 surviving tuple against constraints",
          "prompt": "From Q33's AC-3 fixed point, the candidate (A,B,C) = (2,4,1) survives. Which check confirms all three constraints R_AC: mod(2C,3)=A, R_BA: mod(2A,7)=B, R_CB: mod(2B,7)=C?",
          "type": "MCQ",
          "options": [
            {
              "text": "mod(8,7)=2 != C, so no solution (NIL)",
              "ok": false
            },
            {
              "text": "mod(2,3)=2=A, mod(4,7)=4=B, mod(8,7)=1=C (all hold)",
              "ok": true
            },
            {
              "text": "mod(4,7)=1 != B, so A and B must swap",
              "ok": false
            },
            {
              "text": "Only R_AC holds; R_BA and R_CB fail",
              "ok": false
            }
          ],
          "takeaway": "All three modular constraints hold uniquely for A=2, B=4, C=1."
        },
        {
          "label": "Part (b) · CSP solution in A,B,C order",
          "prompt": "Enter the unique CSP solution for A,B,C (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "2,4,1"
          ],
          "placeholder": "2,4,1",
          "takeaway": "Formatting in A,B,C order gives 2,4,1."
        }
      ]
    }
  ],
  "2026T1FN": [
    {
      "qid": "ai-2026T1FN-3",
      "term": "2026T1FN",
      "qnum": 3,
      "type": "SA",
      "marks": "1 mark",
      "topic": "State space: water-jug shortest path / moves",
      "module": "M01",
      "difficulty": "L0",
      "twistTag": "Water-jug BFS shortest path",
      "comp_img": "assets/img/2026T1FN/C003_004.jpg",
      "q_img": "assets/img/2026T1FN/Q003.jpg",
      "comp_txt": "SEARCH Consider a water-jug puzzle with three jugs a, b and c of capacities 5L, 3L and 2L, respectively. A state, encoded as a digit string ABC, denotes volume of water in jugs a, b and c, respectively. For example, state 212 denotes that jugs a, b and c contain 2L, 1L and 2L of water, respectively. MoveGen takes a state ABC and returns a set of neighbours that are one move away from ABC. For example, MoveGen(212) = { 032, 302, 410, 230 }.",
      "q_txt": "Let 320 be the start state and 401 be the goal state, find the shortest path from start to goal. Enter the path starting with 320 as a comma separated list of states. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 320,302,500",
      "accept": [
        "320,122,131,401"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "320,122,131,401",
      "hints": [
        "Capacities are (a=5, b=3, c=2), start state is 320 (total 5L), goal is 401; run BFS layer by layer.",
        "Generate all 4 neighbours of 320 (230, 122, 500, 302) and expand Depth 1 → Depth 2 → Depth 3 without revisiting seen states."
      ],
      "steps": [
        "Step 1 — Start at Depth 0: 320. Expand all valid pours (caps 5,3,2): a→b gives 230, a→c gives 122, b→a gives 500, b→c gives 302. Depth 1 = {230, 122, 500, 302}.",
        "Step 2 — Expand Depth 1 (skipping visited): 230 yields 032 (a→c) and 212 (b→c); 122 yields 131 (c→b) (others 032, 302, 320 already seen); 500 and 302 yield only already-seen states. Depth 2 = {032, 212, 131}.",
        "Step 3 — Expand Depth 2: 032 yields only seen states; 212 yields 410 (c→a); 131 yields 401 (b→a, pouring 3L from b into a: 1+3=4L). Goal 401 is reached at Depth 3.",
        "Step 4 — Backtrack parent pointers: 320 → 122 → 131 → 401 => Official answer: 320,122,131,401."
      ],
      "trap": "Taking a longer 4-step path via 230→212→410→401 instead of checking 122→131→401 first in strict BFS order!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Depth-1 pours from 320",
          "prompt": "With capacities (a=5, b=3, c=2) and start state 320, what is Depth 1 in BFS?",
          "type": "MCQ",
          "options": [
            {
              "text": "{230, 131, 500, 302}",
              "ok": false
            },
            {
              "text": "{032, 122, 500, 302}",
              "ok": false
            },
            {
              "text": "{230, 122, 500, 302}",
              "ok": true
            },
            {
              "text": "{230, 122, 410, 302}",
              "ok": false
            }
          ],
          "takeaway": "From 320, pours a->b, a->c, b->a, and b->c produce Depth 1 = {230, 122, 500, 302}."
        },
        {
          "label": "Part (b) · Depth-2 state generated from 122",
          "prompt": "At Depth 1, pouring c->b from 122 tops up b (cap 3) and yields which new Depth-2 state?",
          "type": "SA",
          "accept": [
            "131"
          ],
          "placeholder": "e.g. 131",
          "takeaway": "122 -> 131 leaves 1L in a, 3L in b, and 1L in c, one pour away from goal 401."
        },
        {
          "label": "Part (c) · Shortest path from 320 to 401",
          "prompt": "Pouring b->a from 131 reaches 401 at Depth 3. Enter the shortest path starting with 320.",
          "type": "SA",
          "accept": [
            "320,122,131,401"
          ],
          "placeholder": "320,122,131,401",
          "takeaway": "BFS finds the 3-step path 320,122,131,401 (shorter than the 4-step route via 230->212->410)."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-4",
      "term": "2026T1FN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "State space: water-jug shortest path / moves",
      "module": "M01",
      "difficulty": "L0",
      "twistTag": "Water-jug xEy/xTy/xETy move notation",
      "comp_img": "assets/img/2026T1FN/C003_004.jpg",
      "q_img": "assets/img/2026T1FN/Q004.jpg",
      "comp_txt": "SEARCH Consider a water-jug puzzle with three jugs a, b and c of capacities 5L, 3L and 2L, respectively. A state, encoded as a digit string ABC, denotes volume of water in jugs a, b and c, respectively. For example, state 212 denotes that jugs a, b and c contain 2L, 1L and 2L of water, respectively. MoveGen takes a state ABC and returns a set of neighbours that are one move away from ABC. For example, MoveGen(212) = { 032, 302, 410, 230 }.",
      "q_txt": "Let 320 be the start state and 401 be the goal state, find the sequence of moves that produce the shortest path from start to goal. Enter the sequence of moves as a comma separated list. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: aEb,aTc,bETa,cETb",
      "accept": [
        "aTc,cTb,bEa"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "aTc,cTb,bEa",
      "hints": [
        "Take the exact 3-step shortest path from Q3: 320 → 122 → 131 → 401.",
        "Apply the C003_004.jpg definitions: xETy = empty x AND top up y; xEy = empty x, y still NOT full; xTy = top up y, x still NOT empty."
      ],
      "steps": [
        "Step 1 — Move 1 (320 → 122): Pour 2L from a (has 3L → 1L remains, NOT empty) into c (cap 2L, has 0L → 2L, topped up) ⇒ move is aTc.",
        "Step 2 — Move 2 (122 → 131): Pour 1L from c (has 2L → 1L remains, NOT empty) into b (cap 3L, has 2L → 3L, topped up) ⇒ move is cTb.",
        "Step 3 — Move 3 (131 → 401): Pour 3L from b (has 3L → 0L, emptied) into a (cap 5L, has 1L → 4L < 5L, NOT topped up) ⇒ move is bEa.",
        "Step 4 — Concatenate without spaces => Official answer: aTc,cTb,bEa."
      ],
      "trap": "Writing bETa for 131→401 (wrong because jug a reaches 4L out of 5L, so it is NOT topped up) or aETc for 320→122 (wrong because 1L stays in jug a).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Moves 1 and 2 (320 -> 122 -> 131)",
          "prompt": "In 320->122 (2L from a into empty c, cap 2) and 122->131 (1L from c into b, cap 3), neither source empties while both destinations fill. What are Moves 1 and 2?",
          "type": "MCQ",
          "options": [
            {
              "text": "aTc then cTb",
              "ok": true
            },
            {
              "text": "aEc then cEb",
              "ok": false
            },
            {
              "text": "aTc then cETb",
              "ok": false
            },
            {
              "text": "aETc then cTb",
              "ok": false
            }
          ],
          "takeaway": "Since 1L remains in a after Move 1 and 1L remains in c after Move 2, both are pure top-ups: aTc, cTb."
        },
        {
          "label": "Part (b) · Move 3 (131 -> 401)",
          "prompt": "Pouring 3L from b (has 3L) into a (has 1L, cap 5L -> reaches 4L) empties b without topping up a. Which move code is correct?",
          "type": "MCQ",
          "options": [
            {
              "text": "aEb",
              "ok": false
            },
            {
              "text": "bTa",
              "ok": false
            },
            {
              "text": "bETa",
              "ok": false
            },
            {
              "text": "bEa",
              "ok": true
            }
          ],
          "takeaway": "Because jug a stops at 4L < 5L, Move 3 is bEa (not bETa)."
        },
        {
          "label": "Part (c) · Full move sequence",
          "prompt": "Enter the three-move sequence for 320 -> 122 -> 131 -> 401 (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "aTc,cTb,bEa"
          ],
          "placeholder": "aTc,cTb,bEa",
          "takeaway": "Concatenating Moves 1-3 gives aTc,cTb,bEa."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-5",
      "term": "2026T1FN",
      "qnum": 5,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M01",
      "difficulty": "L1",
      "twistTag": "DFID CLOSED-node reopening rule",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q005.jpg",
      "comp_txt": "",
      "q_txt": "Which of the following variants of Depth First Iterative Deepening (DFID) is guaranteed to find the shortest path if one exists?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "On a graph with cycles/alternate paths, depth-bounded DFS inside DFID can reach a node first via a longer path and close it.",
        "Which variant allows a later, shorter path in the same iteration to improve that node and reach the goal at minimum depth?"
      ],
      "steps": [
        "Step 1 — DFID runs repeated depth-bounded DFS (DBDFS) with limits d = 0, 1, 2, ... to mimic BFS's shortest-path guarantee using linear memory.",
        "Step 2 — In graphs (non-trees), DBDFS may first visit and close a node v along a deeper branch before discovering a shallower path to v in the same iteration.",
        "Step 3 — Variants that inspect only new nodes (A) or only new + OPEN nodes (B) skip v once it is in CLOSED, so they can miss the shortest path through v.",
        "Step 4 — Only DFID that inspects new as well as CLOSED nodes (reopening a CLOSED node whenever found at a strictly lower depth) guarantees finding the shortest path ⇒ Option C."
      ],
      "trap": "Choosing Option B ('new as well as open nodes') — updating OPEN alone fails as soon as a node has already been expanded into CLOSED along a suboptimal branch.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-6",
      "term": "2026T1FN",
      "qnum": 6,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Arbitrary-cost optimal algorithms without h",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q006.jpg",
      "comp_txt": "",
      "q_txt": "Given a finite state space with edge costs that may or may not be Euclidean and a heuristic function whose properties are not known, which of the following algorithms are suitable for finding the optimal path?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        },
        {
          "ok": false,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "Notice the crucial difference from the AN paper: edge costs are ARBITRARY ('may or may not be Euclidean'), NOT unit! What happens to BFS when edge costs vary?",
        "Also, the heuristic h has UNKNOWN properties, so rule out every algorithm whose optimality depends on h."
      ],
      "steps": [
        "Step 1 — Uninformed algorithms: DFS (A) is never optimal. BFS (B) minimizes number of edges, NOT total edge weight, so under arbitrary (non-unit) edge costs BFS is NOT optimal!",
        "Step 2 — Cost-based optimal algorithms ignoring h: Dijkstra's algorithm (C) and Branch and Bound Search (D) expand by true cumulative cost g(n) and guarantee an optimal path for any finite graph with non-negative edge costs (Euclidean or not) ⇒ C and D are correct.",
        "Step 3 — Heuristic/memory-bounded algorithms: A* (E) needs an admissible h (unknown here); WA* (F) uses h without guaranteed admissibility; SMGS (G) bounds memory and uses h, giving no optimality guarantee.",
        "Step 4 — Only Dijkstra's algorithm (C) and Branch and Bound Search (D) are safe => Official answer: C, D."
      ],
      "trap": "Automatically ticking Breadth First Search (B) out of habit from unit-cost questions—BFS fails as soon as edge costs are non-unit!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-7",
      "term": "2026T1FN",
      "qnum": 7,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Algorithm properties (DFID, WA*, optimality)",
      "module": "M06",
      "difficulty": "L0",
      "twistTag": "Weighted A* limit w=0",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q007.jpg",
      "comp_txt": "",
      "q_txt": "If w is set to zero then wA* algorithm will __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C",
      "hints": [
        "Substitute w = 0 directly into wA*'s evaluation function f(n) = g(n) + w·h(n).",
        "When h(n) vanishes completely, which algorithm do you get and what is its optimality guarantee?"
      ],
      "steps": [
        "Step 1 — In wA*, f(n) = g(n) + w·h(n). Setting w = 0 collapses this to f(n) = g(n), completely ignoring the heuristic h(n).",
        "Step 2 — Expanding OPEN in increasing order of true path cost g(n) is identically Dijkstra's algorithm (uniform-cost search) ⇒ Option B is correct and Option A (Best-First, which is w → ∞) is false.",
        "Step 3 — Because Dijkstra's algorithm guarantees an optimal path regardless of h (for non-negative edge costs), Option C ('always find the optimal path') is true and Option D is false => Official answer: B, C."
      ],
      "trap": "Thinking 'what if h is inadmissible?'—when w = 0, h is multiplied by zero so even an arbitrary/inadmissible heuristic has ZERO effect, and optimality always holds!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-8",
      "term": "2026T1FN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Reverse Alpha-Beta at MAX subtree",
      "comp_img": "assets/img/2026T1FN/C008_011.jpg",
      "q_img": "assets/img/2026T1FN/Q008.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=2 and beta=4; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the optimal eval assignment (evals of nodes A to D) in the text box. Enter a comma separated list of evals. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3,4",
      "accept": [
        "1,3,2,4",
        "1,4,2,3",
        "2,3,1,4",
        "2,4,1,3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "1,3,2,4 or 1,4,2,3 or 2,3,1,4 or 2,4,1,3",
      "hints": [
        "Check C008_011.jpg carefully: UNLIKE AN, here the dotted path enters a MAX node (square) with α=2, β=4, whose two children are MIN nodes (circles): MIN_L(A, B) and MIN_R(C, D).",
        "First verify whether MAX can beta-cut MIN_R (needs MIN_L ≥ β=4). Since A≠B ∈ {1,2,3,4}, min(A,B) ≤ 3 < 4, so MAX can NEVER cut MIN_R! Instead trigger alpha-cuts inside BOTH MIN_L and MIN_R."
      ],
      "steps": [
        "Step 1 — From C008_011.jpg, subtree root is MAX entering with (α=2, β=4), with left child MIN_L(A, B) and right child MIN_R(C, D). Leaves A, B, C, D take unique values from {1, 2, 3, 4}.",
        "Step 2 — Can MAX beta-cut MIN_R (pruning 2 leaves)? That needs MIN_L ≥ β = 4. Since MIN_L = min(A, B) and A ≠ B ∈ {1,2,3,4}, min(A, B) ≤ 3 < 4, so MAX can NEVER beta-cut.",
        "Step 3 — Check alpha-cuts inside MIN_L and MIN_R: MIN_L inherits (α=2, β=4) and visits A first. It triggers an alpha-cut (pruning B) iff min(4, A) ≤ α = 2, i.e., A ∈ {1, 2}. MIN_L returns A to MAX, which updates α = max(2, A) = 2 (unchanged, still 2 < 4).",
        "Step 4 — Next MIN_R inherits (α=2, β=4) and visits C first. It triggers an alpha-cut (pruning D) iff C ≤ 2, so C must take the remaining value from {1, 2}, while {B, D} = {3, 4} in either order. This achieves the maximum 2 pruned leaves (B and D).",
        "Step 5 — The 4 optimal (A,B,C,D) assignments are 1,3,2,4; 1,4,2,3; 2,3,1,4; and 2,4,1,3 => Official answer: 1,3,2,4 or 1,4,2,3 or 2,3,1,4 or 2,4,1,3."
      ],
      "trap": "Requiring strict inequality A < α instead of A ≤ α: Alpha-Beta prunes whenever α ≥ β, so A = 2 ALREADY triggers an alpha-cut against α = 2!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Can MAX beta-cut MIN_R?",
          "prompt": "The subtree root is MAX with (alpha=2, beta=4) over MIN_L(A,B) and MIN_R(C,D) with unique values {1,2,3,4}. Why is a beta-cut at MAX impossible?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because alpha = 2 is too small",
              "ok": false
            },
            {
              "text": "Because MIN_L = min(A,B) <= 3 < beta = 4 for any distinct A,B in {1,2,3,4}",
              "ok": true
            },
            {
              "text": "Because beta-cuts can only happen at MIN nodes",
              "ok": false
            },
            {
              "text": "Because MIN_L can return 4 when A=4",
              "ok": false
            }
          ],
          "takeaway": "MAX can never reach beta=4, so optimal pruning must occur via alpha-cuts inside MIN_L and MIN_R."
        },
        {
          "label": "Part (b) · Values of A and C for two alpha-cuts",
          "prompt": "MIN_L and MIN_R inherit (alpha=2, beta=4). Which values must {A, C} take so both trigger alpha-cuts (beta <= alpha = 2) and prune B and D?",
          "type": "MCQ",
          "options": [
            {
              "text": "{1, 2}",
              "ok": true
            },
            {
              "text": "{1} only (2 does not cut against alpha=2)",
              "ok": false
            },
            {
              "text": "{3, 4}",
              "ok": false
            },
            {
              "text": "{2, 3}",
              "ok": false
            }
          ],
          "takeaway": "Alpha-Beta cuts on alpha >= beta (inclusive), so A in {1,2} and C in {1,2} both trigger alpha-cuts."
        },
        {
          "label": "Part (c) · Optimal (A,B,C,D) assignment",
          "prompt": "With {A,C}={1,2} and {B,D}={3,4}, enter one optimal eval assignment A,B,C,D.",
          "type": "SA",
          "accept": [
            "1,3,2,4",
            "1,4,2,3",
            "2,3,1,4",
            "2,4,1,3"
          ],
          "placeholder": "e.g. 1,3,2,4",
          "takeaway": "All four permutations (1,3,2,4; 1,4,2,3; 2,3,1,4; 2,4,1,3) prune the maximum 2 leaves."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-9",
      "term": "2026T1FN",
      "qnum": 9,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Subtree minimax under optimal assignment",
      "comp_img": "assets/img/2026T1FN/C008_011.jpg",
      "q_img": "assets/img/2026T1FN/Q009.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=2 and beta=4; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "The minimax value of the subtree for the optimal eval assignment is __________ . Enter an integer. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2",
      "hints": [
        "Pick any optimal assignment from Q8, e.g., (A, B, C, D) = (1, 3, 2, 4).",
        "Evaluate bottom-up using the FN diagram polarity: top is MAX, middle two nodes are MIN."
      ],
      "steps": [
        "Step 1 — In every optimal assignment from Q8, {A, C} = {1, 2} and {B, D} = {3, 4}. Take (A, B, C, D) = (1, 3, 2, 4).",
        "Step 2 — Evaluate the two MIN children: MIN_L = min(A, B) = min(1, 3) = 1, and MIN_R = min(C, D) = min(2, 4) = 2. (If A=2, C=1, the values are 2 and 1.)",
        "Step 3 — Evaluate the top MAX node: MAX = max(MIN_L, MIN_R) = max(1, 2) = 2 across all four optimal assignments => Official answer: 2."
      ],
      "trap": "Using the AN polarity min(max(A,B), max(C,D)) instead of reading the FN diagram where the top node is a square (MAX) and children are circles (MIN).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Values of MIN_L and MIN_R",
          "prompt": "With {A,C}={1,2} and {B,D}={3,4}, what unordered pair of values do MIN_L = min(A,B) and MIN_R = min(C,D) return?",
          "type": "MCQ",
          "options": [
            {
              "text": "{1, 2}",
              "ok": true
            },
            {
              "text": "{3, 4}",
              "ok": false
            },
            {
              "text": "{2, 3}",
              "ok": false
            },
            {
              "text": "{1, 4}",
              "ok": false
            }
          ],
          "takeaway": "One MIN child returns 1 and the other returns 2 across all four optimal assignments."
        },
        {
          "label": "Part (b) · Root MAX minimax value",
          "prompt": "Compute the root MAX value max(MIN_L, MIN_R).",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "e.g. 2",
          "takeaway": "max(1, 2) = 2 for every optimal assignment."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-10",
      "term": "2026T1FN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Alpha-cut vs Beta-cut classification",
      "comp_img": "assets/img/2026T1FN/C008_011.jpg",
      "q_img": "assets/img/2026T1FN/Q010.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=2 and beta=4; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the number of alpha-cuts followed by the number of beta-cuts as a comma separated list. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2",
      "accept": [
        "2,0"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2,0",
      "hints": [
        "Recall: a prune at a MIN node (because its β drops to ≤ ancestor MAX's α) is an ALPHA-cut; a prune at a MAX node is a BETA-cut.",
        "Check where both prunes occur in the Q8 trace: at MIN_L and MIN_R."
      ],
      "steps": [
        "Step 1 — Inside MIN_L (α=2, β=4): after inspecting A ∈ {1, 2}, β updates to A ≤ α = 2 ⇒ pruning B at a MIN node is the 1st alpha-cut.",
        "Step 2 — Back at MAX (α=2, β=4): α updates to max(2, A) = 2 < 4, so NO beta-cut occurs at MAX (0 beta-cuts).",
        "Step 3 — Inside MIN_R (α=2, β=4): after inspecting C ∈ {1, 2}, β updates to C ≤ α = 2 ⇒ pruning D at a MIN node is the 2nd alpha-cut.",
        "Step 4 — Format as (number of alpha-cuts, number of beta-cuts) => Official answer: 2,0."
      ],
      "trap": "Swapping the cut type (writing 0,2 instead of 2,0)—cuts at MIN nodes are ALPHA-cuts because they are triggered by the α lower bound inherited from MAX.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Cut type inside MIN_L and MIN_R",
          "prompt": "When A in {1,2} and C in {1,2} reduce beta <= alpha = 2 inside MIN_L and MIN_R (while MAX keeps alpha=2 < beta=4), what cuts occur?",
          "type": "MCQ",
          "options": [
            {
              "text": "Zero alpha-cuts and two beta-cuts",
              "ok": false
            },
            {
              "text": "Two alpha-cuts and zero beta-cuts",
              "ok": true
            },
            {
              "text": "One alpha-cut and one beta-cut",
              "ok": false
            },
            {
              "text": "Zero cuts of either type",
              "ok": false
            }
          ],
          "takeaway": "Cuts inside MIN nodes caused by ancestor MAX's alpha bound are alpha-cuts."
        },
        {
          "label": "Part (b) · Alpha-cuts, Beta-cuts count",
          "prompt": "Enter the counts as alpha-cuts,beta-cuts (no spaces).",
          "type": "SA",
          "accept": [
            "2,0"
          ],
          "placeholder": "2,0",
          "takeaway": "The optimal trace executes 2 alpha-cuts and 0 beta-cuts => 2,0."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-11",
      "term": "2026T1FN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "Pruned leaf labels trace",
      "comp_img": "assets/img/2026T1FN/C008_011.jpg",
      "q_img": "assets/img/2026T1FN/Q011.jpg",
      "comp_txt": "GAMES: ALPHA-BETA Consider a game tree with the root node as MAX, where an arbitrary path from the root reaches the subtree shown in the figure. Each leaf node A to D takes a UNIQUE EVAL VALUE from the set {1, 2, 3, 4}. Alpha-Beta algorithm is entering the subtree with alpha=2 and beta=4; find an optimal eval assignment (for nodes A to D) that maximizes the number of leaves pruned; find the minimax value, the type of cuts and the leaves pruned for that assignment.",
      "q_txt": "Enter the label of leaf nodes pruned by Alpha-Beta algorithm, or enter NIL if no leaves were pruned. Enter a comma separated list of labels (A to D), or enter NIL. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: W,X,Y,Z",
      "accept": [
        "B,D",
        "D,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "B,D or D,B",
      "hints": [
        "Trace left-to-right DFS on an optimal assignment such as (1, 3, 2, 4) with α=2, β=4.",
        "Note which leaf is skipped after each alpha-cut."
      ],
      "steps": [
        "Step 1 — Enter MAX(2, 4) → enter MIN_L(2, 4) → inspect A ∈ {1, 2}. Since β = A ≤ α = 2, alpha-cut immediately skips right child B.",
        "Step 2 — Return A to MAX → α = max(2, A) = 2 < 4 (continue) → enter MIN_R(2, 4) → inspect C ∈ {1, 2}. Since β = C ≤ α = 2, alpha-cut immediately skips right child D.",
        "Step 3 — Evaluated leaves = {A, C}; pruned leaves = {B, D} => Official answer: B,D (or D,B)."
      ],
      "trap": "Writing NIL or including C—remember C must be inspected to trigger the second alpha-cut at MIN_R.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Evaluated vs skipped leaves",
          "prompt": "Under MAX(2,4) -> MIN_L(A,B) and MIN_R(C,D) with {A,C}={1,2}, which leaves are skipped?",
          "type": "MCQ",
          "options": [
            {
              "text": "B (pruned at MIN_L after A) and D (pruned at MIN_R after C)",
              "ok": true
            },
            {
              "text": "A and C",
              "ok": false
            },
            {
              "text": "C and D (entire right subtree pruned at MAX)",
              "ok": false
            },
            {
              "text": "NIL (no leaves pruned)",
              "ok": false
            }
          ],
          "takeaway": "A and C are evaluated to trigger the two alpha-cuts, leaving B and D pruned."
        },
        {
          "label": "Part (b) · Pruned leaf labels",
          "prompt": "Enter the labels of the pruned leaves (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "B,D",
            "D,B"
          ],
          "placeholder": "B,D",
          "takeaway": "Leaves B and D are pruned => B,D."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-12",
      "term": "2026T1FN",
      "qnum": 12,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "Depth-4 SSS* SOLVED horizon trace",
      "comp_img": "assets/img/2026T1FN/C012_013.jpg",
      "q_img": "assets/img/2026T1FN/Q012.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to J. Where applicable, use these labels in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "Find the horizon nodes that are assigned SOLVED status by SSS* algorithm. Enter the labels of those nodes in the textbox, or enter NIL if no nodes are assigned SOLVED status. Enter node labels as a comma separated list in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,E,F,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,E,F,G",
      "hints": [
        "Read all 5 levels in C012_013.jpg: Depth 0 R(MAX) → Depth 1 M1,M2,M3(MIN) → Depth 2 X1,X2 (under M1), X3 (under M2), X4,X5 (under M3)(MAX) → Depth 3 Y1..Y6(MIN) → Depth 4 leaves A(4),B(0),C(9),D(8),E(5),F(7),G(2),H(6),I(3),J(1).",
        "At h=∞, MIN nodes M1, M2, M3 push ONLY their first children (X1, X3, X4—so X2 and X5 are untouched!), and only X3 has two MIN children (Y3→E, Y4→F)."
      ],
      "steps": [
        "Step 1 — Exact depth-4 tree from C012_013.jpg: R(MAX) has 3 MIN children: M1→{X1→Y1(A=4,B=0), X2→Y2(C=9,D=8)}; M2→{X3→{Y3(E=5), Y4(F=7)}}; M3→{X4→Y5(G=2,H=6), X5→Y6(I=3,J=1)}.",
        "Step 2 — Phase 1 (h = ∞ pops, deepest then leftmost): R pushes M1,M2,M3. M1(MIN) pushes ONLY X1 → Y1 → A(4) ⇒ push (A,S,4). M2(MIN) pushes ONLY X3(MAX) → pushes BOTH Y3 and Y4: Y3→E(5) ⇒ push (E,S,5); Y4→F(7) ⇒ push (F,S,7). M3(MIN) pushes ONLY X4 → Y5 → G(2) ⇒ push (G,S,2).",
        "Step 3 — Now OPEN = [(F,S,7), (E,S,5), (A,S,4), (G,S,2)]. Pop highest h: (F,S,7). Since F is the ONLY (last) child of MIN node Y4, push (Y4,S,7).",
        "Step 4 — Pop (Y4,S,7) (parent X3=MAX) → push (X3,S,7) & purge (E,S,5) → pop (X3,S,7) (sole child of M2=MIN) → push (M2,S,7) → pop (M2,S,7) (parent R=MAX) → push (R,S,7) & purge (A,S,4), (G,S,2) → pop (R,S,7) DONE (minimax = 7).",
        "Step 5 — B, C, D, H, I, J were never queued. Horizon nodes assigned SOLVED status are A, E, F, G => Official answer: A,E,F,G."
      ],
      "trap": "Expanding X2 (and evaluating C=9) or X5 (I=3) during Phase 1—because M1 and M3 are MIN nodes, they push ONLY their leftmost child (X1 and X4) when LIVE!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Phase 1 leftmost descent at MIN nodes",
          "prompt": "In the FN depth-4 tree, M1->(X1,X2), M2->(X3->(Y3,Y4)), M3->(X4,X5). Why are X2 (C=9,D=8) and X5 (I=3,J=1) NOT queued in Phase 1?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because X2 and X5 are at depth 3",
              "ok": false
            },
            {
              "text": "Because MAX nodes only push their leftmost child",
              "ok": false
            },
            {
              "text": "M1 and M3 are MIN nodes, so when LIVE they push ONLY their leftmost child (X1 and X4)",
              "ok": true
            },
            {
              "text": "Because C=9 is larger than F=7",
              "ok": false
            }
          ],
          "takeaway": "Phase 1 solves only A(4), E(5), F(7), and G(2) in OPEN."
        },
        {
          "label": "Part (b) · Popping the highest-h SOLVED leaf",
          "prompt": "With OPEN = [(F,S,7), (E,S,5), (A,S,4), (G,S,2)], what happens when (F,S,7) pops?",
          "type": "MCQ",
          "options": [
            {
              "text": "F is the sole child of Y4, so Y4->X3->M2->R all solve at h=7 and terminate immediately",
              "ok": true
            },
            {
              "text": "E(5) is popped before X3 can solve",
              "ok": false
            },
            {
              "text": "X2 is queued next to check C=9",
              "ok": false
            },
            {
              "text": "F queues right sibling G before solving Y4",
              "ok": false
            }
          ],
          "takeaway": "Because F is the only child of Y4 and X3 is the only child of M2, h=7 backs straight up to root R."
        },
        {
          "label": "Part (c) · All SOLVED horizon nodes",
          "prompt": "Enter the horizon nodes assigned SOLVED status by SSS* in alphabetical order.",
          "type": "SA",
          "accept": [
            "A,E,F,G"
          ],
          "placeholder": "A,E,F,G",
          "takeaway": "No other leaves are ever queued; the SOLVED leaves are A,E,F,G."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-13",
      "term": "2026T1FN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L1",
      "twistTag": "SSS* purged vs popped leaves",
      "comp_img": "assets/img/2026T1FN/C012_013.jpg",
      "q_img": "assets/img/2026T1FN/Q013.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to J. Where applicable, use these labels in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "Find the SOLVED horizon nodes that are pruned from the queue by SSS* algorithm, i.e., SOLVED horizon nodes removed from the queue when a MAX-ancestor is SOLVED. Enter the labels of those nodes in the textbox, or enter NIL if SOLVED nodes were never pruned. Enter node labels as a comma separated list in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,E,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,E,G",
      "hints": [
        "Look at OPEN right before (Y4, S, 7) and (M2, S, 7) solve their MAX parents X3 and R in Q12.",
        "Distinguish carefully between F (which was POPPED normally to drive the solution) vs leaves still in OPEN that get REMOVED when a MAX-ancestor solves!"
      ],
      "steps": [
        "Step 1 — After Phase 1 of Q12, OPEN = [(F,S,7), (E,S,5), (A,S,4), (G,S,2)]. Pop (F,S,7) → push (Y4,S,7). Note F was popped normally, NOT pruned.",
        "Step 2 — Pop (Y4, S, 7): its parent X3 is MAX, so push (X3, S, 7) and purge all descendants of X3 in OPEN ⇒ (E, S, 5) is pruned!",
        "Step 3 — Pop (X3, S, 7) → push (M2, S, 7). Pop (M2, S, 7): its parent is root R (MAX), so push (R, S, 7) and purge all remaining descendants of R in OPEN ⇒ (A, S, 4) and (G, S, 2) are pruned!",
        "Step 4 — Collect all pruned SOLVED horizon nodes in alphabetical order => Official answer: A,E,G."
      ],
      "trap": "Writing F (the popped/winning leaf!) or including B, C, D, H, I, J (which were never queued/assigned SOLVED status in the first place).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Leaf purged at MAX node X3",
          "prompt": "When (Y4,S,7) pops and solves MAX parent X3, which SOLVED leaf in OPEN is purged?",
          "type": "SA",
          "accept": [
            "E"
          ],
          "placeholder": "e.g. E",
          "takeaway": "Solving X3 purges its other descendant (E,S,5); F was popped, not pruned."
        },
        {
          "label": "Part (b) · Leaves purged at MAX root R",
          "prompt": "When (M2,S,7) then solves MAX root R, which remaining SOLVED leaves in OPEN are purged?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only G",
              "ok": false
            },
            {
              "text": "A, F, and G",
              "ok": false
            },
            {
              "text": "B, C, D, H, I, J",
              "ok": false
            },
            {
              "text": "A and G",
              "ok": true
            }
          ],
          "takeaway": "Root R purges the remaining OPEN entries (A,S,4) and (G,S,2)."
        },
        {
          "label": "Part (c) · All pruned SOLVED horizon nodes",
          "prompt": "Combine all SOLVED horizon nodes purged by MAX ancestors in alphabetical order.",
          "type": "SA",
          "accept": [
            "A,E,G"
          ],
          "placeholder": "A,E,G",
          "takeaway": "Purging E at X3 and A, G at R yields A,E,G."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-14",
      "term": "2026T1FN",
      "qnum": 14,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* 3-way AND-arc switching trace",
      "comp_img": "assets/img/2026T1FN/C014_016.jpg",
      "q_img": "assets/img/2026T1FN/Q014.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "List the nodes expanded by AO* algorithm. List the nodes in the order they are expanded. Observe that primitive nodes are not expanded. Enter a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,B,A,C,F",
        "B,A,C,F"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,A,C,F or B,A,C,F",
      "hints": [
        "Read C014_016.jpg carefully: edge cost = 2; initial h: S=10, A=16, B=14, C=18, D=14, E=10, F=8, primitives G=20, H=10 (never expanded).",
        "Notice B=14 is the cheapest child of S initially (unlike AN where C=14 was cheapest!), and B decomposes into the 3-way AND(E, H, F)."
      ],
      "steps": [
        "Step 1 — Expand S: OR children A(16+2=18), B(14+2=16), C(18+2=20). Mark S→B, update h(S) = 16. Next tip: B.",
        "Step 2 — Expand B (3-way AND(E, H, F)): primitive H=10 is added SOLVED. Revised h(B) = (10+2)+(10+2)+(8+2) = 34. Back at S: A=18, B=36, C=20 ⇒ best switches to S→A (h(S) = 18). Next tip: A.",
        "Step 3 — Expand A (AND(D, E)): revised h(A) = (14+2)+(10+2) = 28. Back at S: A=30, B=36, C=20 ⇒ best switches to S→C (h(S) = 20). Next tip: C.",
        "Step 4 — Expand C (AND(F, H)): revised h(C) = (8+2)+(10+2) = 22. Back at S: A=30, B=36, C=24 ⇒ S→C remains best (h(S) = 24). Along C→AND(F,H), H is already SOLVED so next tip is F.",
        "Step 5 — Expand F (F→H): h(F) = 10+2 = 12 (SOLVED) ⇒ h(C) = (12+2)+(10+2) = 26 (SOLVED) ⇒ S→C = 28 < min(30, 36), so S becomes SOLVED at 28! Order of expansions => Official answer: S,B,A,C,F (key also accepts B,A,C,F)."
      ],
      "trap": "Breaking away from B only partially (forgetting B has a 3-way AND(E,H,F) costing 34, not 22) or trying to expand primitive node H.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial choice from S",
          "prompt": "With edge cost 2 and OR-children A(16), B(14), C(18), which branch does S mark first?",
          "type": "MCQ",
          "options": [
            {
              "text": "S->B (cost 14+2 = 16)",
              "ok": true
            },
            {
              "text": "S->A (cost 16+2 = 18)",
              "ok": false
            },
            {
              "text": "S->B (cost 14)",
              "ok": false
            },
            {
              "text": "S->C (cost 18+2 = 20)",
              "ok": false
            }
          ],
          "takeaway": "B gives the minimum 16, so AO* expands S then B."
        },
        {
          "label": "Part (b) · Switching across B -> A -> C -> F",
          "prompt": "Expanding B (3-way AND(E=10,H=10,F=8) -> h(B)=34, S->B=36) switches S to A (18). Expanding A (AND(D=14,E=10) -> h(A)=28, S->A=30) switches S to C (20). After expanding C (AND(F,H) -> S->C=24), what is expanded next?",
          "type": "MCQ",
          "options": [
            {
              "text": "D (under A)",
              "ok": false
            },
            {
              "text": "H (primitive child of C)",
              "ok": false
            },
            {
              "text": "F (since primitive H is SOLVED and S->C=24 still beats 30 and 36)",
              "ok": true
            },
            {
              "text": "E (under B)",
              "ok": false
            }
          ],
          "takeaway": "Expanding F solves F(12) -> C(26) -> S(28 < 30), terminating AO*."
        },
        {
          "label": "Part (c) · Complete AO* expansion order",
          "prompt": "Enter the nodes expanded by AO* in order (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,A,C,F",
            "B,A,C,F"
          ],
          "placeholder": "S,B,A,C,F",
          "takeaway": "The verified expansion order is S,B,A,C,F (key also accepts B,A,C,F)."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-15",
      "term": "2026T1FN",
      "qnum": 15,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* propagated h(S) sequence",
      "comp_img": "assets/img/2026T1FN/C014_016.jpg",
      "q_img": "assets/img/2026T1FN/Q015.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "For each node expanded by AO* algorithm, determine the value propagated to the start node S. Enter the values of S as a list. Enter a comma separated list of numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12,42,17",
      "accept": [
        "16,18,20,24,28",
        "18,20,24,28"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "16,18,20,24,28 or 18,20,24,28",
      "hints": [
        "Track h(S) right after each of the 5 expansions in Q14: S, B, A, C, F.",
        "Don't forget edge cost = 2 on EVERY edge, including S→A, S→B, S→C!"
      ],
      "steps": [
        "Step 1 — After expanding S: min(A:16+2=18, B:14+2=16, C:18+2=20) = 16 ⇒ h(S) = 16 (marked: B).",
        "Step 2 — After expanding B: h(B) = (10+2)+(10+2)+(8+2) = 34 ⇒ S→B = 36; now min(A:18, B:36, C:20) = 18 ⇒ h(S) = 18 (marked: A).",
        "Step 3 — After expanding A: h(A) = (14+2)+(10+2) = 28 ⇒ S→A = 30; now min(A:30, B:36, C:20) = 20 ⇒ h(S) = 20 (marked: C).",
        "Step 4 — After expanding C: h(C) = (8+2)+(10+2) = 22 ⇒ S→C = 24; now min(A:30, B:36, C:24) = 24 ⇒ h(S) = 24 (marked: C).",
        "Step 5 — After expanding F: h(F) = 12 (SOLVED) ⇒ h(C) = 26 (SOLVED) ⇒ S→C = 28 = min(30, 36, 28) ⇒ h(S) = 28 (SOLVED). Propagated sequence => Official answer: 16,18,20,24,28 (key also accepts 18,20,24,28)."
      ],
      "trap": "Forgetting to include the value 16 propagated when S itself is expanded (though the key accepts both with and without 16), or miscalculating h(B) without all three +2 edge costs.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · S value after expanding B",
          "prompt": "After expanding S, h(S)=16. Expanding B raises S->B to 36 while S->A=18 and S->C=20. What is h(S) now?",
          "type": "SA",
          "accept": [
            "18"
          ],
          "placeholder": "e.g. 18",
          "takeaway": "min(18, 36, 20) = 18 (S switches to A)."
        },
        {
          "label": "Part (b) · S values after expanding A and C",
          "prompt": "Expanding A raises S->A to 30 (while S->C=20), then expanding C raises S->C to 24. What two values propagate to S?",
          "type": "MCQ",
          "options": [
            {
              "text": "20 then 22",
              "ok": false
            },
            {
              "text": "24 then 28",
              "ok": false
            },
            {
              "text": "22 then 24",
              "ok": false
            },
            {
              "text": "20 then 24",
              "ok": true
            }
          ],
          "takeaway": "After A: min(30,36,20)=20; after C: min(30,36,24)=24."
        },
        {
          "label": "Part (c) · Full propagated S-value sequence",
          "prompt": "After expanding F, S solves at 28. Enter the full sequence of propagated S values.",
          "type": "SA",
          "accept": [
            "16,18,20,24,28",
            "18,20,24,28"
          ],
          "placeholder": "16,18,20,24,28",
          "takeaway": "The propagated S sequence is 16,18,20,24,28 (or 18,20,24,28)."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-16",
      "term": "2026T1FN",
      "qnum": 16,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AO* h vs h* admissibility",
      "comp_img": "assets/img/2026T1FN/C014_016.jpg",
      "q_img": "assets/img/2026T1FN/Q016.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "What can you conclude about the given AND-OR decomposition?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Compute the exact true optimal cost h*(u) for every node bottom-up from primitives G=20 and H=10 with edge cost 2.",
        "Check whether h(u) ≤ h*(u) holds for ALL 9 nodes {S, A, B, C, D, E, F, G, H}."
      ],
      "steps": [
        "Step 1 — Primitives: h*(G) = 20, h*(H) = 10. Depth-2: h*(D) = 20+2 = 22 (h=14 ≤ 22); h*(E) = min(20+2, 10+2) = 12 (h=10 ≤ 12); h*(F) = 10+2 = 12 (h=8 ≤ 12).",
        "Step 2 — Depth-1: h*(A) = (22+2)+(12+2) = 38 (h=16 ≤ 38); h*(B) = (12+2)+(10+2)+(12+2) = 40 (h=14 ≤ 40); h*(C) = (12+2)+(10+2) = 26 (h=18 ≤ 26).",
        "Step 3 — Root S: h*(S) = min(38+2, 40+2, 26+2) = 28 (h=10 ≤ 28). Every single node satisfies h(u) ≤ h*(u), so the heuristic is globally admissible ⇒ Option A."
      ],
      "trap": "Confusing a rising h(S) sequence (16→18→20→24→28) with inadmissibility—an admissible heuristic is EXPECTED to rise monotonically toward h*(S) as lower bounds tighten!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-17",
      "term": "2026T1FN",
      "qnum": 17,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Rete Beta join & <>",
      "comp_img": "assets/img/2026T1FN/C017_019.jpg",
      "q_img": "assets/img/2026T1FN/Q017.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given subquestions.",
      "q_txt": "Which of the following rule-data tuples are in the conflict-set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C, D",
      "hints": [
        "Note the column layout in FN C017_019.jpg is mirrored from AN: A1=Cap, A2=Stalk, A3=Mushroom; B1→R1, A16→R2, B2→R3, B3→R4.",
        "Route WMEs 201–209 through A1–A16 (checking attribute existence for <> tests!) and join on matching specimen IDs at B1, B2, B3."
      ],
      "steps": [
        "Step 1 — Filter WMEs 201–209 into Cap & Stalk Alpha nodes: A14 (Cap, surface=SMOOTH, colour=RED) = {204(A23)}; A8 (Cap, colour=WHITE) = {206(B37)}; A9 (Stalk, root=BULBOUS) = {207(A23)}; A15 (Stalk, br-surface=SCALY, ar-colour<>BROWN) = {208(K13)} (202 has SMOOTH, 207 lacks br-surface).",
        "Step 2 — Filter Mushroom Alpha nodes: A11 (Mushroom, habitat=LEAVES) = {203(K13), 205(B37)}; A12 = A13 (Mushroom, odour=NONE) = {203(K13), 205(B37), 209(A23)} (201 has ALMOND); A16 (A13 + sp-colour<>GREEN) = {209(A23)} (203 & 205 lack sp-colour, so they fail <>).",
        "Step 3 — Evaluate Rules & Beta joins on equal specimen ID: B1 = A8 ⋈ A11 matches B37 → (R1, 205, 206) [A]. R2 ← A16 → (R2, 209) [B]. B2 = A9 ⋈ A14 matches A23 → (R3, 204, 207) [C]. B3 = A12 ⋈ A15 matches K13 → (R4, 203, 208) [D].",
        "Step 4 — Eliminate distractors: E (R1,203,206) mismatches specimen (K13 ≠ B37); F (R4,205,208) mismatches specimen (B37 ≠ K13) => Official answer: A, B, C, D."
      ],
      "trap": "Letting WMEs 203 or 205 pass A16 (sp-colour <> GREEN) when they have NO sp-colour attribute, or forgetting to verify identical specimen IDs at B1/B3.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-18",
      "term": "2026T1FN",
      "qnum": 18,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Rete Specificity test-count tie",
      "comp_img": "assets/img/2026T1FN/C017_019.jpg",
      "q_img": "assets/img/2026T1FN/Q018.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given subquestions.",
      "q_txt": "If the Inference Engine uses Specificity as the conflict resolution strategy then which of the following rule-data tuples will qualify?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "Consider only valid conflict-set tuples from Q17: A (R1), B (R2), C (R3), D (R4).",
        "Count total Alpha tests + Beta join tests feeding each rule in FN C017_019.jpg."
      ],
      "steps": [
        "Step 1 — Valid conflict-set tuples from Q17 are A=(R1,205,206), B=(R2,209), C=(R3,204,207), D=(R4,203,208). (E and F are invalid.)",
        "Step 2 — Count Alpha + Beta condition tests per rule: R1 = {A1,A4,A8} + {A3,A6,A11} + {B1} = 3 + 3 + 1 = 7 tests. R2 = {A3,A6,A13,A16} = 4 tests.",
        "Step 3 — Count R3 and R4: R3 = {A1,A4,A7,A14} + {A2,A5,A9} + {B2} = 4 + 3 + 1 = 8 tests. R4 = {A2,A5,A10,A15} + {A3,A6,A12} + {B3} = 4 + 3 + 1 = 8 tests.",
        "Step 4 — Highest specificity is 8 tests, tied between R3 and R4 ⇒ C (R3,204,207) and D (R4,203,208) qualify => Official answer: C, D."
      ],
      "trap": "Thinking R1 ties with R3 and R4 because all three match 2 WMEs—R1 has only 7 condition tests (no 4th-row Alpha node!), whereas R3 (via A14) and R4 (via A15) each have 8.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-19",
      "term": "2026T1FN",
      "qnum": 19,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Rete Recency max-timestamp winner",
      "comp_img": "assets/img/2026T1FN/C017_019.jpg",
      "q_img": "assets/img/2026T1FN/Q019.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A part of the Rete Net that classifies mushrooms (as edible or poisonous) is shown in the figure. The labels A1, A2, ..., A10, A16, ..., B1, B2, B3, R1, …, R4 uniquely identify the nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Note: \"attribute <> x\" is true when that attribute exists and its value is not equal to x. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given subquestions.",
      "q_txt": "If the Inference Engine uses Recency as the conflict resolution strategy then which of the following rule-data tuples will qualify?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Recency selects the conflict-set tuple containing the largest (most recent) WME timestamp.",
        "Compare the maximum timestamp of each valid tuple from Q17: 206, 209, 207, 208."
      ],
      "steps": [
        "Step 1 — List the 4 conflict-set tuples from Q17 sorted by descending timestamps: A=(R1: [206,205]), B=(R2: [209]), C=(R3: [207,204]), D=(R4: [208,203]).",
        "Step 2 — Compare newest timestamps: 209 (B) > 208 (D) > 207 (C) > 206 (A).",
        "Step 3 — Tuple B (R2, 209) uniquely wins Recency => Official answer: B."
      ],
      "trap": "Preferring a 2-WME tuple like (R4,203,208) over single-WME (R2,209)—Recency compares strictly by newest single timestamp first, regardless of rule length.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-20",
      "term": "2026T1FN",
      "qnum": 20,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Action-ordering non-commutativity & key note",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "Consider actions a and b and two feasible orderings (a then b) and (b then a). Which of the following conditions (each taken independently) will produce different outcomes for each ordering?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "Compare the final state after executing (a then b) vs (b then a) when an effect of one action directly opposes an effect of the other.",
        "Check Option B (inconsistent effects: P ∈ add(a) and P ∈ del(b)), and also examine Option A carefully against GraphPlan's interference condition."
      ],
      "steps": [
        "Step 1 — Test Option B ('P is in add-effects(a) and also in del-effects(b)'): running (a then b) adds P then deletes P (final state has ¬P), whereas running (b then a) deletes P then adds P (final state has P). This is GraphPlan's Inconsistent Effects condition and strictly produces different outcomes ⇒ B is correct.",
        "Step 2 — Examine Option A ('P is in pre(a) and Q is in del-effects(b)'): formally, if Q ≠ P, deleting an unrelated fact Q commutes with pre(a); if Q = P, b deleting a's precondition P creates GraphPlan Interference (breaking feasibility of 'b then a' rather than yielding two feasible distinct outcomes).",
        "Step 3 — Official key note: IITM's published answer key grades BOTH A and B as correct (treating A as the GraphPlan interference counterpart alongside B's inconsistent effects, with Q/P slip in option wording) => Official answer: A, B."
      ],
      "trap": "Under strict logic only B guarantees two feasible orderings with distinct outcomes, while the official IITM key also accepts A—remember both Inconsistent Effects (B) and Interference (A's intended rule) for GraphPlan exam keys.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-21",
      "term": "2026T1FN",
      "qnum": 21,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "GraphPlan Interference & Inconsistent Effects",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q021.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, actions a and b in layer n are mutex __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "Recall the 3 sufficient GraphPlan action-mutex conditions: Competing Needs, Interference, and Inconsistent Effects.",
        "Reject options with 'only if every...' because a SINGLE proposition conflict is sufficient, and none of the 3 rules is individually necessary."
      ],
      "steps": [
        "Step 1 — Check Options A and B: both assert 'only if EVERY P in pre(a) ...', which fails on two counts — a SINGLE conflicting proposition suffices (not every), and mutex can occur via other rules (so 'only if' is false) ⇒ A and B are false.",
        "Step 2 — Check Option C ('if P is in pre(a) and also in del-effects(b)'): this is the exact definition of Interference (executing b destroys a's precondition P) ⇒ C is correct.",
        "Step 3 — Check Option D ('if P is in add-effects(a) and also in del-effects(b)'): this is the exact definition of Inconsistent Effects (a asserts P while b negates P) ⇒ D is correct => Official answer: C, D."
      ],
      "trap": "Skimming past the words 'only if every' in A and B—they look like textbook mutex definitions at a quick glance, but the universal quantifier 'every' and necessity phrase 'only if' make both completely false.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-22",
      "term": "2026T1FN",
      "qnum": 22,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Planning-graph action mutex monotonicity",
      "comp_img": null,
      "q_img": "assets/img/2026T1FN/Q022.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, which of the following are true?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Action mutexes have two static causes (interference, inconsistent effects — independent of layer) and one dynamic cause (competing needs — based on proposition mutexes).",
        "Since proposition mutexes can only disappear (never reappear) in later layers, what happens to a pair of non-mutex actions in future layers?"
      ],
      "steps": [
        "Step 1 — If actions A and B are non-mutex in layer n, then: (i) they have no static interference or inconsistent effects (which never changes in any layer), and (ii) no P ∈ pre(A) is mutex with any Q ∈ pre(B) in layer P_{n-1}.",
        "Step 2 — By planning-graph monotonicity, every non-mutex proposition pair in P_{n-1} stays non-mutex in all future layers P_k (k ≥ n-1) via non-mutex nop actions. Therefore A and B can never acquire competing needs in any later layer ⇒ they remain non-mutex in ALL future layers ⇒ Option A is true (and B is false).",
        "Step 3 — Option C ('must be mutex in a past layer') is false because two actions can be non-mutex on the very first layer they appear (e.g., layer 1) => Official answer: A."
      ],
      "trap": "Confusing 'mutexes can disappear over time' with 'every non-mutex pair must have been mutex earlier' (Option C)—many pairs are non-mutex from layer 1 onward.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-23",
      "term": "2026T1FN",
      "qnum": 23,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: applicable actions (FSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "Blocks World FSSP applicability check",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q023.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are applicable actions for FSSP?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A, C, D",
      "hints": [
        "Read Start State in FN C023_029.jpg: {onTable(A), onTable(B), on(D,A), on(E,B), clear(D), clear(E), holding(C)}. Note armEmpty is FALSE and clear(C) is ABSENT!",
        "Check pre(a) ⊆ S0 for each of the 6 candidate actions."
      ],
      "steps": [
        "Step 1 — Start State S0 = {onTable(A), onTable(B), on(D,A), on(E,B), clear(D), clear(E), holding(C)}. Because the arm is holding C, armEmpty ∉ S0, ruling out E: Unstack(D,A) and F: Unstack(E,B).",
        "Step 2 — Check A & B: A: Putdown(C) requires {holding(C)} ⊆ S0 ⇒ APPLICABLE. B: Stack(B,C) requires {holding(B), clear(C)}, NEITHER of which is in S0 ⇒ NOT applicable.",
        "Step 3 — Check C & D: C: Stack(C,D) requires {holding(C), clear(D)} ⊆ S0 ⇒ APPLICABLE. D: Stack(C,E) requires {holding(C), clear(E)} ⊆ S0 ⇒ APPLICABLE.",
        "Step 4 — Applicable FSSP actions are A, C, and D => Official answer: A, C, D."
      ],
      "trap": "Selecting Unstack(D,A) or Unstack(E,B) while forgetting that holding(C) means armEmpty is FALSE in S0.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-24",
      "term": "2026T1FN",
      "qnum": 24,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: relevant actions (BSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "Blocks World BSSP relevance check",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q024.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are relevant actions for BSSP?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C",
      "hints": [
        "Read Goal Description in FN C023_029.jpg: G = {on(C,D), on(B,C)}.",
        "An action is relevant for BSSP iff it adds at least one goal literal AND deletes NO goal literal."
      ],
      "steps": [
        "Step 1 — Goal G = {on(C,D), on(B,C)}. Check add(a) ∩ G and del(a) ∩ G for A–F.",
        "Step 2 — A: Putdown(C) adds {armEmpty, onTable(C)} (no goal hit). D: Stack(C,E) adds {armEmpty, on(C,E)} (no goal hit). E: Unstack(D,A) and F: Unstack(E,B) add only clear/holding literals (no goal hit).",
        "Step 3 — B: Stack(B,C) adds {armEmpty, on(B,C)} (hits on(B,C) ∈ G) and deletes {holding(B), clear(C)} (disjoint from G) ⇒ RELEVANT. C: Stack(C,D) adds {armEmpty, on(C,D)} (hits on(C,D) ∈ G) and deletes {holding(C), clear(D)} (disjoint from G) ⇒ RELEVANT.",
        "Step 4 — Therefore exactly B and C are BSSP-relevant => Official answer: B, C."
      ],
      "trap": "Rejecting Stack(B,C) because clear(C) can never be reached—BSSP relevance is a purely local syntactic check on add(a) and del(a) against G, independent of reachability from S0!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-25",
      "term": "2026T1FN",
      "qnum": 25,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex action pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 mutex & absent-nop trap",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q025.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex action pairs in layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "First verify whether both actions actually exist in Layer 1 (A1): does armEmpty exist in Start State P0?",
        "Then apply interference and inconsistent-effects checks to the remaining valid pairs."
      ],
      "steps": [
        "Step 1 — P0 = {onTable(A), onTable(B), on(D,A), on(E,B), clear(D), clear(E), holding(C)}. Layer 1 A1 has Putdown(C), Stack(C,D), Stack(C,E), plus nop(p) for p ∈ P0.",
        "Step 2 — Option A ('Stack(C,D) and nop for armEmpty'): armEmpty ∉ P0, so nop(armEmpty) DOES NOT EXIST in A1 ⇒ A is false.",
        "Step 3 — Option B ('Stack(C,D) and nop for clear(E)'): Stack(C,D) has pre={holding(C), clear(D)}, add={armEmpty, on(C,D)}, del={holding(C), clear(D)}, completely disjoint from clear(E) ⇒ NOT mutex (B is false).",
        "Step 4 — Option C ('Stack(C,D) and nop for holding(C)'): Stack(C,D) deletes holding(C) which is pre & add of nop(holding(C)) (interference + inconsistent effects) ⇒ MUTEX! Option D ('Stack(C,D) and Putdown(C)'): both require and delete holding(C) (interference) ⇒ MUTEX! => Official answer: C, D."
      ],
      "trap": "Picking Option A without checking P0—because the robot starts holding C, armEmpty is NOT in P0, so nop(armEmpty) is absent from Layer 1!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-26",
      "term": "2026T1FN",
      "qnum": 26,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 proposition mutex via all-producers",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q026.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex proposition pairs in layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B, D",
      "hints": [
        "List every Layer-1 producer of armEmpty, clear(E), holding(C), on(C,D), and onTable(C).",
        "Two propositions in P1 are mutex iff EVERY pair of their producers is mutex in A1."
      ],
      "steps": [
        "Step 1 — Layer-1 producers: prod(armEmpty) = {Putdown(C), Stack(C,D), Stack(C,E)}; prod(clear(E)) = {nop(clear(E))}; prod(holding(C)) = {nop(holding(C))}; prod(on(C,D)) = {Stack(C,D)}; prod(onTable(C)) = {Putdown(C)}.",
        "Step 2 — Check A (armEmpty, clear(E)): Putdown(C) and nop(clear(E)) are NON-MUTEX ⇒ NOT mutex. Check C (on(C,D), clear(E)): Stack(C,D) and nop(clear(E)) are NON-MUTEX ⇒ NOT mutex.",
        "Step 3 — Check B (armEmpty, holding(C)): every producer of armEmpty deletes holding(C), so all 3 are mutex with nop(holding(C)) ⇒ MUTEX!",
        "Step 4 — Check D (on(C,D), onTable(C)): their unique producers Stack(C,D) and Putdown(C) are mutex in A1 (both consume holding(C)) ⇒ MUTEX! => Official answer: B, D."
      ],
      "trap": "Marking (armEmpty, clear(E)) mutex just because one producer Stack(C,E) deletes clear(E)—Putdown(C) produces armEmpty without touching clear(E), breaking mutex.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-27",
      "term": "2026T1FN",
      "qnum": 27,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Missing clear(C) blocks L2 Pickup(C)",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q027.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are applicable actions in layer 2?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C, D",
      "hints": [
        "Check P1 carefully! Does clear(C) appear in P0? Does Putdown(C) add clear(C) in the operator table of C023_029.jpg?",
        "An action is applicable in Layer 2 (A2) iff all its preconditions are in P1 and pairwise non-mutex."
      ],
      "steps": [
        "Step 1 — Compute P1 = P0 ∪ {armEmpty, onTable(C), on(C,D), on(C,E)}. Crucially, clear(C) is NOT in P0, and Putdown(C) adds ONLY {armEmpty, onTable(C)} (NOT clear(C)!) ⇒ clear(C) ∉ P1!",
        "Step 2 — Check A: Pickup(C) requires {armEmpty, clear(C), onTable(C)}. Since clear(C) ∉ P1, Pickup(C) is NOT applicable in Layer 2 ⇒ A is false!",
        "Step 3 — Check B: Putdown(C) requires {holding(C)} ∈ P1 (persisted via nop(holding(C))) ⇒ APPLICABLE (B).",
        "Step 4 — Check C & D: Unstack(D,A) needs {armEmpty, clear(D), on(D,A)} — jointly achieved non-mutexly by Putdown(C), nop(clear(D)), nop(on(D,A)) ⇒ APPLICABLE (C). Unstack(E,B) needs {armEmpty, clear(E), on(E,B)} — jointly achieved by Putdown(C), nop(clear(E)), nop(on(E,B)) ⇒ APPLICABLE (D) => Official answer: B, C, D."
      ],
      "trap": "Assuming Pickup(C) is applicable in Layer 2 after Putdown(C)—in the given Blocks World domain, Putdown(X) does NOT add clear(X), and Start State S0 omits clear(C)!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Critical missing literal in P1",
          "prompt": "In this exam's Blocks World table, Putdown(C) adds ONLY {armEmpty, onTable(C)}, and S0 lacks clear(C). Is clear(C) in P1?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — Stack(C,D) adds clear(C)",
              "ok": false
            },
            {
              "text": "Yes — clear(C) persists via nop from P0",
              "ok": false
            },
            {
              "text": "Yes — Putdown(C) always adds clear(C)",
              "ok": false
            },
            {
              "text": "No — clear(C) is absent from P0 and not added by any Layer-1 action",
              "ok": true
            }
          ],
          "takeaway": "Because clear(C) is not in P1, Pickup(C) (Option A) cannot be applicable in Layer 2."
        },
        {
          "label": "Part (b) · Checking Options B, C, and D in Layer 2",
          "prompt": "Which of Putdown(C) [B], Unstack(D,A) [C], and Unstack(E,B) [D] have all preconditions present and pairwise non-mutex in P1?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only C and D",
              "ok": false
            },
            {
              "text": "Only B and C",
              "ok": false
            },
            {
              "text": "All three: B, C, and D",
              "ok": true
            },
            {
              "text": "Only B (Putdown(C))",
              "ok": false
            }
          ],
          "takeaway": "Putdown(C) uses nop(holding(C)), while Unstack(D,A) and Unstack(E,B) combine Putdown(C) with non-mutex nops => B, C, D."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-28",
      "term": "2026T1FN",
      "qnum": 28,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Unreachable clear(C) makes problem unsolvable",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q028.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "For the given planning problem, does a plan exist?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Goal requires on(B,C), whose ONLY producer is Stack(B,C) with precondition clear(C).",
        "Check every operator's Add Effects in C023_029.jpg: WHICH operator can EVER add clear(C)?"
      ],
      "steps": [
        "Step 1 — Goal is {on(C,D), on(B,C)}. The ONLY operator that adds on(B,C) is Stack(B,C), which requires precondition clear(C).",
        "Step 2 — Inspect Start State S0 = {onTable(A), onTable(B), on(D,A), on(E,B), clear(D), clear(E), holding(C)}: clear(C) is NOT in S0.",
        "Step 3 — Inspect ALL four operators' Add Effects in C023_029.jpg: Pickup adds {holding(X)}; Putdown adds {armEmpty, onTable(X)}; Stack adds {armEmpty, on(X,Y)}; ONLY Unstack(X,C) adds clear(C)! But Unstack(X,C) requires on(X,C), which can only be added by Stack(X,C), which itself already requires clear(C)!",
        "Step 4 — By this circular deadlock, clear(C) can NEVER become true in any reachable state or any planning-graph layer ⇒ on(B,C) is impossible, so NO plan exists ⇒ Option B (No)."
      ],
      "trap": "Using textbook STRIPS Blocks World from memory (where Putdown/Stack add clear(X)) instead of reading the EXACT exam operator table in C023_029.jpg where clear(X) is omitted from Add Effects!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Precondition needed for goal on(B,C)",
          "prompt": "Goal literal on(B,C) can only be added by Stack(B,C). Which missing precondition blocks Stack(B,C) from S0?",
          "type": "MCQ",
          "options": [
            {
              "text": "armEmpty",
              "ok": false
            },
            {
              "text": "onTable(B)",
              "ok": false
            },
            {
              "text": "clear(C)",
              "ok": true
            },
            {
              "text": "clear(D)",
              "ok": false
            }
          ],
          "takeaway": "clear(C) is missing from S0 and omitted from Putdown/Stack Add Effects in the exam table."
        },
        {
          "label": "Part (b) · Circular deadlock on clear(C)",
          "prompt": "In the given operator table, ONLY Unstack(X,C) adds clear(C), which requires on(X,C), which only Stack(X,C) adds, which requires clear(C). Does a plan exist?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes (Option A) — Stack(C,D) makes clear(C) true first",
              "ok": false
            },
            {
              "text": "No (Option B) — clear(C) can never become true in any reachable state",
              "ok": true
            },
            {
              "text": "Cannot be determined without building 10 layers",
              "ok": false
            },
            {
              "text": "Yes (Option A) — Putdown(C) makes clear(C) true",
              "ok": false
            }
          ],
          "takeaway": "Because clear(C) is deadlocked, on(B,C) is unreachable => Option B (No)."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-29",
      "term": "2026T1FN",
      "qnum": 29,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "GraphPlan NIL on unsolvable goal",
      "comp_img": "assets/img/2026T1FN/C023_029.jpg",
      "q_img": "assets/img/2026T1FN/Q029.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "For the given planning problem, the length of the plan found by GraphPlan is __________ . Enter an integer or enter NIL if GraphPlan cannot find a plan. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12",
      "accept": [
        "NIL"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "NIL",
      "hints": [
        "Use the unsolvability proof from Q28: clear(C) never appears in any proposition layer P_k.",
        "Read the prompt instructions carefully: 'Enter an integer or enter NIL if GraphPlan cannot find a plan.'"
      ],
      "steps": [
        "Step 1 — As proved in Q28, clear(C) ∉ P0 and the only operator adding clear(C) is Unstack(X,C), whose precondition on(X,C) requires Stack(X,C), which itself requires clear(C).",
        "Step 2 — Therefore clear(C) ∉ P_k for every k ≥ 0, so Stack(B,C) never enters any action layer A_k, and goal literal on(B,C) never enters any proposition layer P_k.",
        "Step 3 — The planning graph levels off (fixed point) without ever containing on(B,C), so GraphPlan terminates and reports failure (no plan exists) => Official answer: NIL."
      ],
      "trap": "Entering 5 (by assuming standard Blocks World where clear(C) is added by Stack(C,D)) or entering 0 instead of NIL.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Planning-graph behavior when on(B,C) is unreachable",
          "prompt": "Since clear(C) never enters any proposition layer P_k, how does GraphPlan terminate?",
          "type": "MCQ",
          "options": [
            {
              "text": "The planning graph levels off without containing on(B,C) and reports failure",
              "ok": true
            },
            {
              "text": "It extracts a 5-step plan assuming textbook clear(C)",
              "ok": false
            },
            {
              "text": "It returns plan length 0",
              "ok": false
            },
            {
              "text": "It loops forever without leveling off",
              "ok": false
            }
          ],
          "takeaway": "GraphPlan detects a fixed point missing goal literal on(B,C) and fails."
        },
        {
          "label": "Part (b) · Exam answer when GraphPlan finds no plan",
          "prompt": "What exact token must be entered when GraphPlan cannot find a plan?",
          "type": "SA",
          "accept": [
            "NIL"
          ],
          "placeholder": "NIL",
          "takeaway": "Per the prompt instructions, no plan => NIL."
        }
      ]
    },
    {
      "qid": "ai-2026T1FN-30",
      "term": "2026T1FN",
      "qnum": 30,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "CSP: compute the relations",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "CSP mod-relation R_AC tuple order",
      "comp_img": "assets/img/2026T1FN/C030_034.jpg",
      "q_img": "assets/img/2026T1FN/Q030.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(12,4)=0, mod(9,4)=1. Compute the three relations to match the domain constraints, then draw the constraint graph and matching-diagram, and then answer the sub-questions.",
      "q_txt": "Which of the following tuples occur in R_AC?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Read FN C030_034.jpg: D_A = D_B = D_C = {1, 2, 3, 4} and R_AC is A = mod(2C, 3).",
        "Evaluate A for each C ∈ {1,2,3,4}, keep A ∈ {1,2,3,4}, and write tuples in (A, C) order."
      ],
      "steps": [
        "Step 1 — From C030_034.jpg, domains are D_A = D_B = D_C = {1, 2, 3, 4} and R_AC: A = mod(2C, 3), ordered as (A, C).",
        "Step 2 — Substitute C = 1, 2, 3, 4: C=1 ⇒ A=mod(2,3)=2 → (2,1); C=2 ⇒ A=mod(4,3)=1 → (1,2); C=3 ⇒ A=mod(6,3)=0 ∉ D_A (discard); C=4 ⇒ A=mod(8,3)=2 → (2,4).",
        "Step 3 — Hence R_AC = {(1,2), (2,1), (2,4)}. Options: A=(1,2) ✓, B=(2,1) ✓, C=(2,4) ✓, D=(4,2) ✗ => Official answer: A, B, C."
      ],
      "trap": "Swapping tuple coordinates to (C, A), which falsely puts (4, 2) in R_AC instead of (2, 4).",
      "modelAnswer": "",
      "keywords": [],
      "alsoIn": "2026T1AN · Q30",
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-31",
      "term": "2026T1FN",
      "qnum": 31,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "CSP: compute the relations",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "CSP mod-relation R_BA evaluation",
      "comp_img": "assets/img/2026T1FN/C030_034.jpg",
      "q_img": "assets/img/2026T1FN/Q031.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(12,4)=0, mod(9,4)=1. Compute the three relations to match the domain constraints, then draw the constraint graph and matching-diagram, and then answer the sub-questions.",
      "q_txt": "Which of the following tuples occur in R_BA?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Read FN C030_034.jpg: R_BA is B = mod(3A, 4) (different from AN's mod(2A, 7)!), ordered as (B, A).",
        "Compute B = mod(3A, 4) for A = 1, 2, 3, 4 and filter by B ∈ {1, 2, 3, 4}."
      ],
      "steps": [
        "Step 1 — From C030_034.jpg, D_A = D_B = {1, 2, 3, 4} and R_BA: B = mod(3A, 4), with tuples ordered as (B, A).",
        "Step 2 — Evaluate for A ∈ {1, 2, 3, 4}: A=1 ⇒ B=mod(3,4)=3 → (3,1); A=2 ⇒ B=mod(6,4)=2 → (2,2); A=3 ⇒ B=mod(9,4)=1 → (1,3); A=4 ⇒ B=mod(12,4)=0 ∉ D_B (discard).",
        "Step 3 — Hence R_BA = {(1,3), (2,2), (3,1)}. Options: A=(1,3) ✓, B=(2,2) ✓, C=(3,1) ✓, D=(4,2) ✗ (mod(6,4)=2≠4) => Official answer: A, B, C."
      ],
      "trap": "Forgetting that mod(12, 4) = 0 is OUTSIDE the domain {1,2,3,4}, or misreading R_BA's modulus.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-32",
      "term": "2026T1FN",
      "qnum": 32,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "CSP initial arc-consistency check",
      "comp_img": "assets/img/2026T1FN/C030_034.jpg",
      "q_img": "assets/img/2026T1FN/Q032.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(12,4)=0, mod(9,4)=1. Compute the three relations to match the domain constraints, then draw the constraint graph and matching-diagram, and then answer the sub-questions.",
      "q_txt": "Is the given CSP arc-consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compute R_CB: C = mod(2B, 3) alongside R_AC and R_BA, then check whether every value in {1,2,3,4} has support on every arc.",
        "Look at D_A = {1,2,3,4} on arc A→C: do A=3 or A=4 appear in R_AC?"
      ],
      "steps": [
        "Step 1 — Compute all three relations on {1,2,3,4}: R_AC = {(1,2),(2,1),(2,4)}; R_BA = {(1,3),(2,2),(3,1)}; R_CB (C = mod(2B,3)) = {(1,2),(2,1),(2,4)}.",
        "Step 2 — Test arc A→C: neither A=3 nor A=4 has any supporting C value in R_AC! (Also C=3 has no support in A; B=4 and A=4 have no support in R_BA; B=3, C=3, C=4 have no support in R_CB.)",
        "Step 3 — Because unsupported domain values exist, the given CSP is NOT arc-consistent ⇒ Option B (No)."
      ],
      "trap": "Confusing 'satisfiable' with 'arc-consistent'—even one unsupported value in one domain makes the CSP NOT arc-consistent.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-33",
      "term": "2026T1FN",
      "qnum": 33,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "AC-3 singleton & path consistency",
      "comp_img": "assets/img/2026T1FN/C030_034.jpg",
      "q_img": "assets/img/2026T1FN/Q033.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(12,4)=0, mod(9,4)=1. Compute the three relations to match the domain constraints, then draw the constraint graph and matching-diagram, and then answer the sub-questions.",
      "q_txt": "If the given CSP is not already arc-consistent, then make it arc-consistent, and then check if the resulting network is path consistent.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Run AC-3 repeatedly until all 6 directed arcs are simultaneously consistent.",
        "Check whether every surviving pair in each reduced relation extends consistently to the third variable."
      ],
      "steps": [
        "Step 1 — Start with D_A=D_B=D_C={1,2,3,4} and R_AC={(1,2),(2,1),(2,4)}, R_BA={(1,3),(2,2),(3,1)}, R_CB={(1,2),(2,1),(2,4)}.",
        "Step 2 — Run AC-3: arc A→C prunes A=3,4 ⇒ D_A={1,2}. Arc C→A prunes C=3 ⇒ D_C={1,2,4}. Arc B→A (with D_A={1,2}) prunes B=1,4 ⇒ D_B={2,3}.",
        "Step 3 — Continue AC-3 cascade: arc C→B (with D_B={2,3}) has only (1,2) valid (since B=3 has no C in R_CB!) ⇒ prunes C=2,4 leaving D_C={1}. Arc B→C (with D_C={1}) prunes B=3 ⇒ D_B={2}. Arc A→C (with D_C={1}) prunes A=1 ⇒ D_A={2}.",
        "Step 4 — Post-AC domains collapse to singletons D_A={2}, D_B={2}, D_C={1}, with surviving relations R_AC={(2,1)}, R_BA={(2,2)}, R_CB={(1,2)}. Every surviving binary tuple extends consistently to the third variable (A=2, B=2, C=1) ⇒ the resulting network IS path consistent ⇒ Option A."
      ],
      "trap": "Falling for distractor C ('Path consistency does not apply because the constraint graph has a cycle')—path consistency (3-consistency) is explicitly tested over 3-variable cycles!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T1FN-34",
      "term": "2026T1FN",
      "qnum": 34,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Unique CSP assignment from AC-3",
      "comp_img": "assets/img/2026T1FN/C030_034.jpg",
      "q_img": "assets/img/2026T1FN/Q034.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C where the domains and constraints are: where, mod(n,d) returns the remainder after dividing n by d, for example, mod(8,3)=2, mod(12,4)=0, mod(9,4)=1. Compute the three relations to match the domain constraints, then draw the constraint graph and matching-diagram, and then answer the sub-questions.",
      "q_txt": "Does the given CSP have a solution? Enter the solution for the variables A,B,C as a comma separated list. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3",
      "accept": [
        "2,2,1"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2,2,1",
      "hints": [
        "Read the singleton post-AC domains directly from Q33: D_A={2}, D_B={2}, D_C={1}.",
        "Verify all three constraints on A=2, B=2, C=1 (variables do NOT need distinct values—there is no all-different constraint!)."
      ],
      "steps": [
        "Step 1 — From the AC-3 fixed point in Q33, the unique surviving assignment is A = 2, B = 2, C = 1.",
        "Step 2 — Verify all three constraints in C030_034.jpg: R_AC: mod(2·1, 3) = 2 = A ✓; R_BA: mod(3·2, 4) = mod(6, 4) = 2 = B ✓; R_CB: mod(2·2, 3) = mod(4, 3) = 1 = C ✓.",
        "Step 3 — All domain and binary constraints hold uniquely. Enter in A,B,C order => Official answer: 2,2,1."
      ],
      "trap": "Rejecting (2,2,1) under a false assumption that A and B must take different values—there is no A ≠ B constraint in this CSP!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Verify surviving AC-3 assignment (2,2,1)",
          "prompt": "Check R_AC: mod(2C,3)=A, R_BA: mod(3A,4)=B, R_CB: mod(2B,3)=C on (A=2, B=2, C=1). Is A=B=2 allowed?",
          "type": "MCQ",
          "options": [
            {
              "text": "No — CSP variables must always take distinct values, so NIL",
              "ok": false
            },
            {
              "text": "No — mod(6,4)=1 != B",
              "ok": false
            },
            {
              "text": "No — mod(4,3)=2 != C",
              "ok": false
            },
            {
              "text": "Yes — mod(2,3)=2, mod(6,4)=2, mod(4,3)=1 all hold, and there is no A != B constraint",
              "ok": true
            }
          ],
          "takeaway": "All three constraints are satisfied uniquely by A=2, B=2, C=1."
        },
        {
          "label": "Part (b) · CSP solution in A,B,C order",
          "prompt": "Enter the solution for A,B,C (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "2,2,1"
          ],
          "placeholder": "2,2,1",
          "takeaway": "Formatting in A,B,C order gives 2,2,1."
        }
      ]
    }
  ],
  "2026T2AN": [
    {
      "qid": "ai-2026T2AN-3",
      "term": "2026T2AN",
      "qnum": 3,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M01",
      "difficulty": "L1",
      "twistTag": "Grid Parity Hamiltonian Tour",
      "comp_img": "assets/img/2026T2AN/C003_007.jpg",
      "q_img": "assets/img/2026T2AN/Q003.jpg",
      "comp_txt": "Answer the given sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "Is it possible to construct a TSP tour by traversing only along the edges in the graph?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "A TSP tour traversing only grid edges is a Hamiltonian cycle visiting every intersection point exactly once and returning to the start.",
        "Count the number of grid nodes (not unit squares!) when side length D is ODD: an m×n grid graph (m, n ≥ 2) has a Hamiltonian cycle iff m·n is even."
      ],
      "steps": [
        "Step 1 — Side length D (in meters) is an ODD integer, and the D×D plane is tiled end-to-end by 1m×1m unit squares, creating (D+1) rows and (D+1) columns of intersection points (nodes).",
        "Step 2 — Because D is ODD, (D+1) is EVEN, so the total number of nodes N = (D+1)² is EVEN (with equal numbers of black and white vertices in the bipartite checkerboard coloring).",
        "Step 3 — For any even side count m = D+1 ≥ 2, construct an explicit Hamiltonian cycle: traverse column 0 straight down from (0, D) to (0, 0), move East to (1, 0), snake horizontally back and forth across columns 1..D through all even number of rows y = 0, 1, ..., D, ending at (1, D), then step West back to (0, D).",
        "Step 4 — Since this closed tour visits every node exactly once using only grid edges, a TSP tour IS possible => Official answer: A (Yes.)."
      ],
      "trap": "Confusing side length D (number of unit squares, which is ODD) with the number of grid nodes per side (D+1, which is EVEN), leading students to wrongly conclude no Hamiltonian cycle exists.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Parity of Grid Node Count",
          "prompt": "A D×D plane with ODD integer side length D is tiled by 1m×1m unit squares, producing (D+1) nodes per side and N = (D+1)^2 total nodes. Is N EVEN or ODD?",
          "type": "MCQ",
          "options": [
            {
              "text": "Depends on whether D mod 4 is 1 or 3.",
              "ok": false
            },
            {
              "text": "ODD — because D is odd, D^2 nodes are odd.",
              "ok": false
            },
            {
              "text": "EVEN — because D is odd, (D+1) is even, so N = (D+1)^2 is even (equal black and white checkerboard nodes).",
              "ok": true
            }
          ],
          "takeaway": "Fencepost rule: D unit edges create (D+1) grid nodes per side, making N = (D+1)^2 even whenever D is odd."
        },
        {
          "label": "Part (b) · Hamiltonian Snake Cycle Verdict",
          "prompt": "For an m×m grid with even m = D+1 >= 2, traversing column 0 down and snaking horizontally across columns 1..D through all even rows returns to (0, D). Is a grid-edge TSP tour possible?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes (Official Key: A) — the explicit snake cycle visits all (D+1)^2 nodes once using only grid edges.",
              "ok": true
            },
            {
              "text": "No — grid graphs are bipartite and never contain Hamiltonian cycles.",
              "ok": false
            },
            {
              "text": "No — only grids with even side length D admit a TSP tour.",
              "ok": false
            }
          ],
          "takeaway": "An even number of rows lets the horizontal snake end adjacent to column 0, closing a valid TSP tour (Option A)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-4",
      "term": "2026T2AN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M01",
      "difficulty": "L2",
      "twistTag": "Unique Farthest Corner BFS OPEN",
      "comp_img": "assets/img/2026T2AN/C003_007.jpg",
      "q_img": "assets/img/2026T2AN/Q004.jpg",
      "comp_txt": "Answer the given sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "What will be the size of the OPEN list when GoalTest returns true during Breadth First search? (Note: nodes already seen are not reopened.)",
      "accept": [
        "1",
        "0"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "1 or 0",
      "hints": [
        "Write the exact grid coordinates of S (south-west corner of the central unit square, with D odd) and G (north-east corner of the plane).",
        "Compute the Manhattan distance from S to all four corners of the D×D grid to see when BFS dequeues G relative to every other node."
      ],
      "steps": [
        "Step 1 — Label grid nodes (x, y) with x, y ∈ {0, 1, ..., D}. Because D is ODD, the unique central unit square spans [(D−1)/2, (D+1)/2] × [(D−1)/2, (D+1)/2], so its south-west corner is S = ((D−1)/2, (D−1)/2) and the goal is G = (D, D).",
        "Step 2 — On an unweighted 4-neighbor grid with no reopening, BFS depth equals Manhattan distance |x − (D−1)/2| + |y − (D−1)/2|. Check all four corners: SW (0,0) has depth D−1; SE (D,0) and NW (0,D) each have depth D; NE corner G = (D,D) has depth (D+1)/2 + (D+1)/2 = D+1.",
        "Step 3 — For every node (x, y) ≠ (D, D), either |x − (D−1)/2| ≤ (D−1)/2 or |y − (D−1)/2| ≤ (D−1)/2, so its depth is strictly ≤ D. Thus G is the UNIQUE node in the entire graph at maximum BFS depth D+1, and is the very last node dequeued by BFS.",
        "Step 4 — When GoalTest(G) returns true, no other nodes remain in OPEN: OPEN size is 0 (if measured right after popping G, per lecture pseudocode) or 1 (if measured just before removing G) => Official answer: 1 or 0."
      ],
      "trap": "Assuming S is at the exact symmetric center (as in the FN paper with even D, where all 4 corners tie at depth D) instead of noticing that with odd D, S sits shifted 0.5m south-west, making G uniquely farthest.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Start & Goal Grid Coordinates",
          "prompt": "With odd D on {0,...,D}^2, the central unit square spans [(D-1)/2, (D+1)/2]^2, so its SW corner is S = ((D-1)/2, (D-1)/2) and G = (D, D). What is the Manhattan distance (BFS depth) from S to G?",
          "type": "SA",
          "accept": [
            "D+1",
            "D + 1"
          ],
          "placeholder": "e.g., D+1",
          "takeaway": "Each coordinate differs by (D+1)/2, giving BFS depth (D+1)/2 + (D+1)/2 = D+1."
        },
        {
          "label": "Part (b) · Uniqueness of Maximum BFS Depth",
          "prompt": "Compare the BFS depths of all four corners from S = ((D-1)/2, (D-1)/2): SW(0,0) = D-1, SE(D,0) = D, NW(0,D) = D, NE G=(D,D) = D+1. How many nodes in the entire grid lie at depth D+1?",
          "type": "SA",
          "accept": [
            "1"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Every node != (D,D) has depth <= D, so G is the UNIQUE farthest node and the very last node dequeued by BFS."
        },
        {
          "label": "Part (c) · Size of OPEN at GoalTest(G)",
          "prompt": "Since G is the final node in the entire graph with no reopening, what is |OPEN| when GoalTest(G) returns true? (Enter 0 or 1)",
          "type": "SA",
          "accept": [
            "0",
            "1",
            "1 or 0",
            "0 or 1"
          ],
          "placeholder": "0 or 1",
          "takeaway": "Zero other nodes remain on OPEN: |OPEN| = 0 right after popping G (or 1 just before removal) => Official key: 1 or 0."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-5",
      "term": "2026T2AN",
      "qnum": 5,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M04",
      "difficulty": "L2",
      "twistTag": "Decaying Exponential Edge Cost A*",
      "comp_img": "assets/img/2026T2AN/C003_007.jpg",
      "q_img": "assets/img/2026T2AN/Q005.jpg",
      "comp_txt": "Answer the given sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "What will be the cost of the path found by the A* algorithm? Use Big-O notation.",
      "accept": [
        "0(1)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "0(1)",
      "hints": [
        "Shift coordinates to (u, v) = (D−x, D−y) relative to G = (0, 0), so h(u, v) = u² + v², and compute |h(X) − h(Y)| for a single 1m step.",
        "Sum the edge costs k(X, Y) = e^(−|h(X)−h(Y)|) along the monotonic path from S = ((D+1)/2, (D+1)/2) to G = (0, 0) using the geometric series formula printed in the passage."
      ],
      "steps": [
        "Step 1 — Let (u, v) = (D−x, D−y) be the offset from G = (D, D), so G = (0, 0), S = ((D+1)/2, (D+1)/2), and h(u, v) = u² + v². Moving 1m East from (u, v) to (u−1, v) changes h by |u² − (u−1)²| = 2u − 1, giving edge cost k(X, Y) = e^(−(2u−1)); moving 1m North from (u, v) to (u, v−1) costs e^(−(2v−1)).",
        "Step 2 — Because h(X) decreases by at least 1 on any East/North step while edge costs sum to < 1 total, f(n) = g(n) + h(n) is completely dominated by h(n): every East/North neighbor has strictly smaller f than its parent (and strictly smaller than any West/South neighbor, which increases h by ≥ 1). Hence A* advances monotonically from S to G without backtracking.",
        "Step 3 — Along any monotonic path from ((D+1)/2, (D+1)/2) to (0, 0), the (D+1)/2 East steps traverse u = (D+1)/2, ..., 1 and the (D+1)/2 North steps traverse v = (D+1)/2, ..., 1. Using a(1−r^n)/(1−r) with a = e^(−1), r = e^(−2), n = (D+1)/2, the total path cost is 2·e^(−1)·(1 − e^(−(D+1)))/(1 − e^(−2)) < 2e/(e² − 1) ≈ 0.851.",
        "Step 4 — This cost is bounded above (and below by e^(−1)) by positive constants independent of D, so the path cost is O(1) (note: the published answer key string writes digit '0(1)' for Big-O O(1)) => Official answer: O(1) (key: 0(1))."
      ],
      "trap": "Seeing D = 100 trillion⁴ lightyears and assuming the path cost must scale with D or D², or forgetting that |u² − (u−1)²| = 2u − 1 turns the exponential edge costs into a convergent geometric series bounded by O(1).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Step Cost in Shifted Coordinates",
          "prompt": "Set (u, v) = (D-x, D-y) so G=(0,0), S=((D+1)/2, (D+1)/2), and h(u,v) = u^2 + v^2. Moving 1m East from u to u-1 changes h by |u^2 - (u-1)^2|. Simplify this positive difference.",
          "type": "SA",
          "accept": [
            "2u-1",
            "2u - 1",
            "2*u-1"
          ],
          "placeholder": "e.g., 2u-1",
          "takeaway": "Since |Δh| = 2u - 1, each East step costs e^(-(2u-1)) and each North step costs e^(-(2v-1))."
        },
        {
          "label": "Part (b) · Geometric Series Upper Bound",
          "prompt": "Because Δh >= 1 dominates edge costs (sum < 1), A* steps monotonically East and North from ((D+1)/2, (D+1)/2) to (0,0). What is the common ratio r of the geometric series Σ e^(-(2m-1))?",
          "type": "SA",
          "accept": [
            "e^-2",
            "e^(-2)",
            "1/e^2",
            "e**(-2)"
          ],
          "placeholder": "e.g., e^(-2)",
          "takeaway": "With a = e^(-1) and r = e^(-2), total path cost is 2*e^(-1)*(1 - e^(-(D+1)))/(1 - e^(-2)) < 2e/(e^2 - 1) ≈ 0.851."
        },
        {
          "label": "Part (c) · Big-O Path Cost Complexity",
          "prompt": "Because the total path cost stays strictly between e^(-1) and 0.851 for ANY odd D (independent of D), what is the Big-O cost of A*'s path?",
          "type": "MCQ",
          "options": [
            {
              "text": "O(1) — bounded by a positive constant independent of D (published portal key string: 0(1)).",
              "ok": true
            },
            {
              "text": "O(D^2) — scales with initial heuristic h(S).",
              "ok": false
            },
            {
              "text": "O(D) — scales linearly with the number of grid steps.",
              "ok": false
            },
            {
              "text": "O(e^(-D)) — decays exponentially to zero as D grows.",
              "ok": false
            }
          ],
          "takeaway": "Convergent exponential edge costs sum to a constant (< 0.851), giving O(1) (portal key: 0(1))."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-6",
      "term": "2026T2AN",
      "qnum": 6,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Squared Euclidean vs O(1) True Cost",
      "comp_img": "assets/img/2026T2AN/C003_007.jpg",
      "q_img": "assets/img/2026T2AN/Q006.jpg",
      "comp_txt": "Answer the given sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "The heuristic is __________ .",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Recall the definition of admissibility: h(X) ≤ h*(X) must hold for EVERY node X in the state space.",
        "Test h(X) versus the exact single-edge true cost h*(X) at a node just 1m away from the goal G, such as (D−1, D)."
      ],
      "steps": [
        "Step 1 — A heuristic h is admissible iff h(X) ≤ h*(X) for every state X, where h*(X) is the true minimum path cost from X to G.",
        "Step 2 — Evaluate at X = (D−1, D), directly 1m West of G = (D, D): h(X) = 1² + 0² = 1, while the direct edge to G has cost k(X, G) = e^(−|h(X) − h(G)|) = e^(−1) ≈ 0.368, so h*(X) ≤ 0.368.",
        "Step 3 — Since h(X) = 1 > 0.368 ≥ h*(X) (and even more dramatically at S, h(S) = (D+1)²/2 ≫ 0.851 ≥ h*(S)), h severely overestimates the true remaining cost.",
        "Step 4 — Overestimating h* anywhere makes the heuristic inadmissible => Official answer: B (inadmissible)."
      ],
      "trap": "Reflexively assuming Euclidean/squared-Euclidean distance is always admissible without checking it against the passage's non-Euclidean edge-cost function k(X, Y) = e^(−|h(X)−h(Y)|).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Counterexample One Step From Goal",
          "prompt": "Test node X = (D-1, D), 1m West of G = (D, D). Here h(X) = 1^2 + 0^2 = 1, while the direct edge costs k(X, G) = e^(-|h(X)-h(G)|) = e^(-1) ≈ 0.368. How does h(X) compare to h*(X)?",
          "type": "MCQ",
          "options": [
            {
              "text": "h(X) = h*(X) — exact match at distance 1.",
              "ok": false
            },
            {
              "text": "h(X) <= h*(X) — because squared Euclidean distance is always admissible.",
              "ok": false
            },
            {
              "text": "h(X) = 1 > 0.368 >= h*(X) — h strictly overestimates the true remaining cost.",
              "ok": true
            }
          ],
          "takeaway": "Even one step from G, h(X) = 1 exceeds actual edge cost e^(-1) ≈ 0.368."
        },
        {
          "label": "Part (b) · Admissibility Verdict",
          "prompt": "Since h(X) > h*(X) at X = (D-1, D) (and dramatically at S), what is the classification of this heuristic?",
          "type": "MCQ",
          "options": [
            {
              "text": "Inadmissible (Official Key: B)",
              "ok": true
            },
            {
              "text": "Monotone (consistent)",
              "ok": false
            },
            {
              "text": "Admissible",
              "ok": false
            }
          ],
          "takeaway": "Overestimating h* at even a single state renders h inadmissible => Official answer: B."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-7",
      "term": "2026T2AN",
      "qnum": 7,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M07",
      "difficulty": "L0",
      "twistTag": "Memory-Bounded Search Acronym Recall",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q007.jpg",
      "comp_txt": "",
      "q_txt": "What is the full form of DC BFHS?",
      "accept": [
        "Divide and Conquer Breadth First Heuristic Search"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "Divide and Conquer Breadth First Heuristic Search",
      "hints": [
        "This algorithm comes from Week 6 (Memory-Bounded Heuristic Search / Frontier Search, Zhou & Hansen) alongside SMGS and DCBSS.",
        "Break down the two parts: 'DC' stands for the path-reconstruction strategy, and 'BFHS' stands for the layer-by-layer heuristic search."
      ],
      "steps": [
        "Step 1 — In Week 6 memory-bounded search (reducing A*'s exponential CLOSED-list memory on huge graphs), 'DC' stands for Divide and Conquer, which reconstructs the optimal path using a saved relay layer without storing full parent pointers.",
        "Step 2 — 'BFHS' stands for Breadth First Heuristic Search, which expands the graph level-by-level like BFS while pruning nodes whose f(n) = g(n) + h(n) exceeds an upper bound U, keeping only adjacent frontier layers in memory.",
        "Step 3 — Combining both parts gives the exact full form => Official answer: Divide and Conquer Breadth First Heuristic Search."
      ],
      "trap": "Writing 'Best First Heuristic Search' instead of 'Breadth First Heuristic Search'—BFHS uses Breadth-First frontier layers with f-bound pruning, not Best-First priority ordering.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T2AN-8",
      "term": "2026T2AN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Minimax value of a k-ply tree (formula)",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Odd k-Ply Binary Minimax GP",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q008.jpg",
      "comp_txt": "",
      "q_txt": "GAMES Consider any k-ply game tree having MAX as root, where k is an ODD number, and each player having exactly 2 moves at all levels except the leaf level, and the evals of the leaf nodes (from left to right) form a sequence starting from zero, incremented by 1. The minimax value is __________ . Give a precise and concise answer.",
      "accept": [
        "(2^(k+1)-1)/3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "(2^(k+1)-1)/3",
      "hints": [
        "Compute small odd cases first: k = 1 (leaves 0,1) gives 1; k = 3 (leaves 0..7) gives 5; k = 5 gives 21. Look at those values in binary!",
        "Show that MAX always chooses the right half (+2^(k−1)) while MIN always chooses the left half (+0), yielding the recurrence V(k) = 2^(k−1) + V(k−2)."
      ],
      "steps": [
        "Step 1 — Let V_max(k) be the minimax value of a k-ply binary tree with MAX at root and leaves 0, 1, ..., 2^k − 1 from left to right. Shifting every leaf by +L shifts the minimax value by +L.",
        "Step 2 — At the MAX root (height k), the left MIN subtree spans [0, 2^(k−1)−1] with value V_min(k−1), and the right MIN subtree spans [2^(k−1), 2^k−1] with value 2^(k−1) + V_min(k−1). Thus MAX always picks right: V_max(k) = 2^(k−1) + V_min(k−1).",
        "Step 3 — At a MIN node (height k−1), its left MAX child has value V_max(k−2) and its right MAX child has value 2^(k−2) + V_max(k−2), so MIN always picks left: V_min(k−1) = V_max(k−2). Combining yields the 2-ply recurrence V_max(k) = 2^(k−1) + V_max(k−2).",
        "Step 4 — For ODD k, the base case is V_max(1) = max(0, 1) = 1 = 2^0. Unrolling gives the geometric progression 2^0 + 2^2 + 2^4 + ... + 2^(k−1) = Σ_{j=0}^{(k−1)/2} 4^j = (4^((k+1)/2) − 1)/(4 − 1) = (2^(k+1) − 1)/3. Verification: k=1 → 1, k=3 → 5, k=5 → 21 (binary 10101₂) => Official answer: (2^(k+1)-1)/3."
      ],
      "trap": "Swapping the odd-k formula (2^(k+1)−1)/3 with the even-k formula 2(2^k−1)/3, or miscounting the number of terms in the GP as k instead of (k+1)/2.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Two-Ply Recurrence",
          "prompt": "On leaves 0, 1, ..., 2^k - 1 left-to-right, MAX (height k) always picks its right child (+2^(k-1)) and MIN (height k-1) always picks its left child (+0). Which recurrence holds for V_max(k)?",
          "type": "MCQ",
          "options": [
            {
              "text": "V_max(k) = 2^(k-2) + V_max(k-2)",
              "ok": false
            },
            {
              "text": "V_max(k) = 2^(k-1) + V_max(k-2)",
              "ok": true
            },
            {
              "text": "V_max(k) = 2^k + V_max(k-1)",
              "ok": false
            }
          ],
          "takeaway": "MAX adds 2^(k-1) by choosing right; MIN adds 0 by choosing left, giving V_max(k) = 2^(k-1) + V_max(k-2)."
        },
        {
          "label": "Part (b) · Odd Base Cases Verification",
          "prompt": "Using V_max(1) = max(0, 1) = 1 and the recurrence V_max(k) = 2^(k-1) + V_max(k-2), compute V_max(3) for odd k = 3. (Single integer)",
          "type": "SA",
          "accept": [
            "5"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "V_max(3) = 2^2 + V_max(1) = 4 + 1 = 5 (binary 101_2), and V_max(5) = 16 + 5 = 21 (10101_2)."
        },
        {
          "label": "Part (c) · Closed-Form GP Sum for Odd k",
          "prompt": "Unrolling gives 4^0 + 4^1 + ... + 4^((k-1)/2) = (4^((k+1)/2) - 1)/(4 - 1). Simplify this closed form in terms of 2^k. (No spaces)",
          "type": "SA",
          "accept": [
            "(2^(k+1)-1)/3",
            "(2**(k+1)-1)/3"
          ],
          "placeholder": "e.g., (2^(k+1)-1)/3",
          "takeaway": "Since 4^((k+1)/2) = 2^(k+1), the exact minimax value for odd k is (2^(k+1)-1)/3 (check: k=1->1, k=3->5)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-9",
      "term": "2026T2AN",
      "qnum": 9,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Mid-Tree Alpha-Beta + Key Erratum",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q009.jpg",
      "comp_txt": "",
      "q_txt": "Alpha-Beta: pruned / inspected leaves, cut type",
      "accept": [
        "B,D,E"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "B,D,E",
      "hints": [
        "In Baskaran's convention, SQUARES are MAX nodes and CIRCLES are MIN nodes. Start at the root SQUARE (MAX) with α = 30, β = 40.",
        "Trace left-to-right DFS: at each MAX node update α = max(α, v) and beta-cut when α ≥ β; at each MIN node update β = min(β, v) and alpha-cut when α ≥ β."
      ],
      "steps": [
        "Step 1 — Read the exact diagram tree (SQUARE = MAX, CIRCLE = MIN): Root R (MAX, enters α=30, β=40) has two MIN children L (left) and Ri (right). L has two MAX children: L1 with circle leaves A(60), B(66) and L2 with circle leaves C(72), D(48), E(78). Ri has three square leaves: F(42), G(36), H(54).",
        "Step 2 — Enter L (MIN, α=30, β=40) → enter L1 (MAX, α=30, β=40): inspect A = 60 → α = max(30, 60) = 60 ≥ β = 40 ⇒ BETA-CUTOFF at L1, pruning leaf B(66). L1 returns 40 (fail-hard) / 60 (fail-soft) to L. At L (MIN), β = min(40, 40) = 40; since α=30 < β=40, L continues to L2.",
        "Step 3 — Enter L2 (MAX, α=30, β=40): inspect C = 72 → α = max(30, 72) = 72 ≥ β = 40 ⇒ BETA-CUTOFF at L2, pruning leaves D(48) and E(78). L2 returns 40 (or 72) to L, so L finishes and returns 40 (fail-hard) / 60 (fail-soft) to Root R (MAX).",
        "Step 4 — Back at Root R (MAX, α=30, β=40): α updates to max(30, 40) = 40 (or 60), triggering α ≥ β (40 ≥ 40), which under faithful Alpha-Beta ALSO prunes the entire right branch F, G, H (giving B,D,E,F,G,H — which Prof. Baskaran explicitly confirmed as an official answer-key erratum on Discourse post #15!). The originally printed portal key only listed the inner-subtree cuts => Official key in portal: B,D,E (Discourse-corrected faithful answer: B,D,E,F,G,H)."
      ],
      "trap": "The printed key 'B,D,E' omitted the root-level cutoff on F,G,H when L returned β=40 to R(MAX, α=30, β=40); Prof. Baskaran confirmed on Discourse (#15) that faithful Alpha-Beta prunes B,D,E,F,G,H. Always check α ≥ β at the subtree root too!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Beta-Cutoff Inside Left-Left MAX Node L1",
          "prompt": "Root R (MAX, α=30, β=40) enters L (MIN) -> L1 (MAX, α=30, β=40) with leaves A(60), B(66). Inspecting A=60 raises α to 60 >= β=40. Which leaf of L1 is pruned?",
          "type": "SA",
          "accept": [
            "B"
          ],
          "placeholder": "Single letter",
          "takeaway": "Beta-cutoff at L1 prunes B(66); L1 returns 40 (fail-hard) to MIN L, keeping L's [α,β] = [30,40] open."
        },
        {
          "label": "Part (b) · Beta-Cutoff Inside Left-Right MAX Node L2",
          "prompt": "MIN L continues to L2 (MAX, α=30, β=40) with leaves C(72), D(48), E(78). Inspecting C=72 raises α to 72 >= β=40. Which leaves of L2 are pruned? (Format: X,Y, no spaces)",
          "type": "SA",
          "accept": [
            "D,E",
            "D, E"
          ],
          "placeholder": "e.g., D,E",
          "takeaway": "Beta-cutoff at L2 prunes both remaining siblings D(48) and E(78)."
        },
        {
          "label": "Part (c) · Portal Key Pruned Leaves & Root Cutoff Note",
          "prompt": "Combining the inner-subtree cuts at L1 and L2 gives which comma-separated list matching the published portal key? (Format: X,Y,Z, no spaces)",
          "type": "SA",
          "accept": [
            "B,D,E",
            "B, D, E"
          ],
          "placeholder": "e.g., B,D,E",
          "takeaway": "Portal key is B,D,E (note Prof. Baskaran's Discourse #15 erratum: faithful root-level 40>=40 at R also prunes F,G,H)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-10",
      "term": "2026T2AN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "SSS* Sub-Cluster Expansion (h=30)",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q010.jpg",
      "comp_txt": "",
      "q_txt": "Let the SSS* algorithm process the subtree with h=30, identify the leaf node(s) solved by the algorithm, and enter those nodes in the text box. (Note: when nodes have the same h-value break ties in Depth-First search order.) Enter a comma separated list of node labels. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "A,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B",
      "hints": [
        "Because SSS* is processing a subtree mid-flight with given h = 30 (sub-cluster expansion), initialize the queue with ONLY (Root, LIVE, 30) — do NOT build an initial cluster from +∞.",
        "Apply the 5 SSS* rules with DFS tie-breaking on equal h: LIVE MAX pushes ALL children; LIVE MIN pushes ONLY its first child; a leaf turns SOLVED with min(h, eval); a SOLVED child of MAX solves MAX and purges all its descendants."
      ],
      "steps": [
        "Step 1 — Read the exact diagram (SQUARE = MAX, CIRCLE = MIN): Root R (MAX) has MIN children L and Ri. L has square leaves A(63), B(70). Ri has three children: M1 (MAX) → [N1 (MIN) → C(49), D(35), E(56); and leaf F(42)], plus square leaves G(21) and H(14).",
        "Step 2 — Initialize Q = [(R, L, 30)]. Pop (R, L, 30) (MAX) → push all children: Q = [(L, L, 30), (Ri, L, 30)]. By DFS tie-breaking, pop (L, L, 30) (MIN) → push first child A: Q = [(A, L, 30), (Ri, L, 30)].",
        "Step 3 — Pop (A, L, 30) (leaf, eval=63) → becomes SOLVED with h = min(30, 63) = 30: push (A, S, 30). Pop (A, S, 30) (child of MIN L, right sibling B exists) → push (B, L, 30). Pop (B, L, 30) (leaf, eval=70) → becomes SOLVED with h = min(30, 70) = 30: push (B, S, 30).",
        "Step 4 — Pop (B, S, 30) (last child of MIN L) → push (L, S, 30). Pop (L, S, 30) (child of MAX R) → push (R, S, 30) and purge all descendants of R (removing (Ri, L, 30)). Pop (R, S, 30) → terminate! Only leaves A and B were solved; C..H were never queued => Official answer: A,B."
      ],
      "trap": "Mistakenly pre-loading an 'initial cluster' of leaves (which would include C and F!) instead of starting sub-cluster expansion with (Root, LIVE, 30) alone—a trap Prof. Baskaran explicitly clarified on Discourse (#62).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Sub-Cluster Initialization & First Leaf",
          "prompt": "Starting pure iterative SSS* at Q = [(R, L, 30)], popping MAX R pushes (L, L, 30) and (Ri, L, 30). DFS tie-breaking pops MIN L next, which pushes ONLY its first child. Which leaf is pushed?",
          "type": "SA",
          "accept": [
            "A"
          ],
          "placeholder": "Single letter",
          "takeaway": "Never pre-load an initial cluster from Ri: MIN L queues only its leftmost child (A, L, 30)."
        },
        {
          "label": "Part (b) · Solving Leaves A and B Under MIN L",
          "prompt": "Popping (A, L, 30) with eval(A)=63 pushes (A, S, min(30,63)=30). When (A, S, 30) pops (child of MIN L), it pushes right sibling (B, L, 30) with eval(B)=70. What h-value does (B, S, h) get?",
          "type": "SA",
          "accept": [
            "30"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "min(30, 70) = 30, so both A and B become SOLVED at h = 30 while (Ri, L, 30) still waits behind them."
        },
        {
          "label": "Part (c) · Purge of Right Subtree & Final Solved Leaves",
          "prompt": "Popping (B, S, 30) solves MIN L -> popping (L, S, 30) solves MAX R and purges (Ri, L, 30), terminating SSS*. Enter the comma-separated leaves solved. (No spaces)",
          "type": "SA",
          "accept": [
            "A,B",
            "A, B"
          ],
          "placeholder": "e.g., A,B",
          "takeaway": "C..H were never even queued; only leaves A and B were solved => Official key: A,B."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-11",
      "term": "2026T2AN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AO* Time-Ordered S Propagation",
      "comp_img": "assets/img/2026T2AN/C011_012.jpg",
      "q_img": "assets/img/2026T2AN/Q011.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into subproblems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node displays its heuristic cost, but primitive nodes (double border) display the actual cost. Primitive nodes attain SOLVED status when their parent is expanded, so primitive nodes are never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the given sub-questions.",
      "q_txt": "For each node expanded by AO* algorithm, determine the value assigned/propagated to the start node S. Enter the values of S in the time order, in the order it was updated. Enter a comma separated list of integers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "40,36,40,42",
        "40,36,38,42"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "40,36,40,42 or 40,36,38,42",
      "hints": [
        "Every edge costs 2 units, so an AND hyperarc to (X, Y) costs (v(X)+2) + (v(Y)+2) = v(X) + v(Y) + 4, while an OR edge to X costs v(X) + 2.",
        "List ONLY the values assigned/propagated to S after EACH node expansion (do NOT include S's initial t=0 heuristic value 20!)."
      ],
      "steps": [
        "Step 1 — Read the exact DAG (edge cost = 2; primitives double-bordered: H=10, I=10, J=6; non-primitives: S=20, A=38, B=20, C=22, D=10, E=20, F=10, G=16): S → A OR (B AND C); A → (D AND E); B → E OR I OR F; C → F OR G; D → H; E → (H AND I); F → I OR J; G → J.",
        "Step 2 — Expansion 1 (expand S): OR branch A costs 38 + 2 = 40; AND branch (B, C) costs (20+2) + (22+2) = 46. Best branch is A ⇒ S updated to 40.",
        "Step 3 — Expansion 2 (expand A): AND branch (D, E) costs (10+2) + (20+2) = 34 ⇒ A = 34 ⇒ S updated to 34 + 2 = 36 (still < 46, so best branch stays A). Unsolved AND children of A are D(10) and E(20); Tie-breaker 2 picks the highest-cost branch: E(20).",
        "Step 4 — Expansion 3 (expand E): AND branch (H, I) has primitives H=10, I=10 ⇒ E = (10+2) + (10+2) = 24 (SOLVED) ⇒ A = (10+2) + (24+2) = 38 ⇒ S updated to 38 + 2 = 40 (still < 46).",
        "Step 5 — Expansion 4 (expand D): primitive H=10 ⇒ D = 10 + 2 = 12 (SOLVED) ⇒ A = (12+2) + (24+2) = 40 (SOLVED) ⇒ S updated to 40 + 2 = 42 (SOLVED, terminates!). (Note: expanding D before E gives S = 38 then 42, also accepted.) => Official answer: 40,36,40,42 (or 40,36,38,42)."
      ],
      "trap": "Prepending S's initial heuristic value 20 (writing '20,40,36,40,42')—the question asks for one value per expansion! Also forgetting to add +2 for EACH edge in an AND hyperarc (+4 total for a 2-child AND arc).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Expansion 1 (Root S)",
          "prompt": "With edge cost c = 2, S has OR-child A(38) and AND-branch (B=20, C=22). Compute cost(A) = 38+2 vs cost(B,C) = (20+2)+(22+2). What value is assigned to S after Expansion 1? (Integer)",
          "type": "SA",
          "accept": [
            "40"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "A costs 40 < 46 = (B,C), so S updates to 40 (remember: do NOT prepend initial h(S)=20!)."
        },
        {
          "label": "Part (b) · Expansion 2 (Node A) & Tie-Breaker",
          "prompt": "Expanding A yields AND-branch (D=10, E=20) with cost (10+2)+(20+2) = 34, propagating S = 34+2 = 36 (< 46). By Tie-breaker 2 (highest-cost unexpanded AND-child), which child of A expands next?",
          "type": "SA",
          "accept": [
            "E"
          ],
          "placeholder": "D or E",
          "takeaway": "S updates to 36, and E(20) > D(10) is chosen for Expansion 3."
        },
        {
          "label": "Part (c) · Expansions 3 & 4 — Full S-Update Sequence",
          "prompt": "Exp 3 on E -> (H=10, I=10) gives E=24 (SOLVED) -> A=38 -> S=40. Exp 4 on D -> H=10 gives D=12 (SOLVED) -> A=40 (SOLVED) -> S=42 (SOLVED). Enter S's 4 updated values in time order. (No spaces)",
          "type": "SA",
          "accept": [
            "40,36,40,42",
            "40,36,38,42"
          ],
          "placeholder": "e.g., 40,36,40,42",
          "takeaway": "The 4 expansion updates are 40,36,40,42 (expanding D before E gives 40,36,38,42, also officially accepted)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-12",
      "term": "2026T2AN",
      "qnum": 12,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Inadmissible h Hides Cheaper AND Branch",
      "comp_img": "assets/img/2026T2AN/C011_012.jpg",
      "q_img": "assets/img/2026T2AN/Q012.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into subproblems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node displays its heuristic cost, but primitive nodes (double border) display the actual cost. Primitive nodes attain SOLVED status when their parent is expanded, so primitive nodes are never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the given sub-questions.",
      "q_txt": "Did AO* return the optimal solution for the given problem?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compare the cost returned by AO* in Q11 (42, along S → A) against the TRUE actual cost of the unexpanded branch S → (B AND C).",
        "Compute true costs bottom-up from primitives H=10, I=10, J=6 for F, G, B, and C, remembering each edge costs 2."
      ],
      "steps": [
        "Step 1 — In Q11, AO* solved S via branch A → (D → H, E → (H, I)) and terminated with cost 42, never expanding B or C because their heuristic estimate was (20+2) + (22+2) = 46 > 42.",
        "Step 2 — Compute the true optimal costs of the right-side nodes bottom-up from primitives I=10, J=6 (edge cost = 2): F = min(I+2, J+2) = min(12, 8) = 8; G = J+2 = 8.",
        "Step 3 — Therefore B = min(E+2, I+2, F+2) = min(26, 12, 10) = 10 (whereas h(B) = 20 > 10, inadmissible!) and C = min(F+2, G+2) = min(10, 10) = 10 (whereas h(C) = 22 > 10, inadmissible!).",
        "Step 4 — Thus the true cost of S → (B AND C) is (10+2) + (10+2) = 24, which is strictly cheaper than AO*'s returned solution of 42. Hence AO* did NOT return the optimal solution => Official answer: B (No)."
      ],
      "trap": "Assuming AO* always returns an optimal solution without verifying admissibility: here h(B)=20, h(C)=22, h(F)=10, h(G)=16 all overestimate h*, masking the true cost-24 branch.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · True Bottom-Up Costs of F and G",
          "prompt": "From primitives I=10 and J=6 (edge cost c = 2), F -> I OR J and G -> J. Compute the true optimal cost of F (and identically G). (Single integer)",
          "type": "SA",
          "accept": [
            "8"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "F = min(10+2, 6+2) = 8 and G = 6+2 = 8 (whereas h(F)=10, h(G)=16 overestimated both!)."
        },
        {
          "label": "Part (b) · True Cost of Unexplored Branch S -> (B AND C)",
          "prompt": "With F=8 and G=8, B = min(E+2, I+2, F+2) = 10 and C = min(F+2, G+2) = 10. Compute the true cost of S -> (B AND C) including +2 per edge. (Single integer)",
          "type": "SA",
          "accept": [
            "24"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "True cost of (B AND C) is (10+2) + (10+2) = 24, masked by inadmissible h(B)=20, h(C)=22 (which gave 46)."
        },
        {
          "label": "Part (c) · Optimality Verdict",
          "prompt": "AO* terminated along branch A with cost 42, while the true optimal solution via (B AND C) costs 24. Did AO* return the optimal solution?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — because 42 < 46 along the marked graph.",
              "ok": false
            },
            {
              "text": "Yes — AO* always returns the optimal solution regardless of admissibility.",
              "ok": false
            },
            {
              "text": "No (Official Key: B) — inadmissible heuristics on B, C, F, G hid the strictly cheaper cost-24 branch.",
              "ok": true
            }
          ],
          "takeaway": "Inadmissible overestimates on unexplored nodes made AO* stop at 42 instead of 24 => Official key: B."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-13",
      "term": "2026T2AN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Option-less Rete Net Conflict Set",
      "comp_img": "assets/img/2026T2AN/C013_015.jpg",
      "q_img": "assets/img/2026T2AN/Q013.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given sub-questions.",
      "q_txt": "Identify the rule-data tuples in the conflict-set. Enter one rule data tuple from the conflict-set as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R3,203,205,206",
        "R4,202,204"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R3,203,205,206 or R4,202,204",
      "hints": [
        "Route each of the 6 WMEs (201..206) down the Alpha tree A1..A17, remembering a WME stays in EVERY matching Alpha node along its branches (e.g., 202 matches BOTH A11 and A12).",
        "Check each Beta join node B1..B4 for matching ^pno values across ALL of its incoming Alpha inputs: B1=(A7,A8,A16), B2=(A13,A15,A17), B3=(A14,A9,A16), B4=(A8,A12)."
      ],
      "steps": [
        "Step 1 — Route all 6 WMEs through the Alpha network: 201 (Amenity, pno=2Y, parking=YES, lift=YES, gym=YES) → A1,A4,A7,A13,A14; 202 (Locality, pno=2Y, class=HIG, college=YES) → A3,A6,A11,A12; 203 (Locality, pno=1X, class=MIG, bus-stop=YES) → A3,A6,A10,A16; 204 (Property, pno=2Y, layout=3BHK, floor=44) → A2,A5,A8; 205 (Property, pno=1X, layout=2BHK, floor=20) → A2,A5,A9,A15; 206 (Amenity, pno=1X, parking=YES, gym=YES) → A1,A4,A7,A14.",
        "Step 2 — Check Beta joins (equal ^pno): B1→R1 needs (A7, A8, A16): A7={201(2Y),206(1X)}, A8={204(2Y)}, A16={203(1X)} → no common pno ⇒ no match. B2→R2 needs (A13, A15, A17): A17 (school=YES) is empty ⇒ no match.",
        "Step 3 — B3→R3 needs (A14, A9, A16): A14={201(2Y),206(1X)}, A9={205(1X)}, A16={203(1X)} → all three match on pno=1X ⇒ tuple (R3, 203, 205, 206) in ascending timestamp order.",
        "Step 4 — B4→R4 needs (A8, A12): A8={204(2Y)}, A12={202(2Y)} → both match on pno=2Y ⇒ tuple (R4, 202, 204). Conflict set = {R3,203,205,206 ; R4,202,204} => Official answer: R3,203,205,206 or R4,202,204."
      ],
      "trap": "Thinking WME 204 (floor=44) or 202 (class=HIG, college=YES) cannot fire R4 because they have extra attributes not tested by A8/A12—in production systems, extra WME attributes are ignored and WMEs match EVERY satisfied branch!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Why B1 (R1) and B2 (R2) Fail to Match",
          "prompt": "After routing WMEs 201–206 through the Alpha net: A7={201(2Y),206(1X)}, A8={204(2Y)}, A16={203(1X)}, and A17 (school=YES) is empty. Why do neither R1 nor R2 enter the conflict set?",
          "type": "MCQ",
          "options": [
            {
              "text": "B1(R1) has no common pno across A7, A8(2Y), A16(1X); B2(R2) has empty A17.",
              "ok": true
            },
            {
              "text": "WME 204 has extra attribute floor=44 that invalidates A8.",
              "ok": false
            },
            {
              "text": "WME 201 can only match one Alpha leaf at a time.",
              "ok": false
            }
          ],
          "takeaway": "Extra WME attributes never block matching — R1 fails strictly on pno join mismatch and R2 fails because A17 is empty."
        },
        {
          "label": "Part (b) · Beta Join B3 (Rule R3) on pno = 1X",
          "prompt": "B3 joins A14={201(2Y), 206(1X)}, A9={205(1X)}, and A16={203(1X)} on equal ^pno. Write the matching R3 tuple with timestamps in ASCENDING order. (No spaces)",
          "type": "SA",
          "accept": [
            "R3,203,205,206"
          ],
          "placeholder": "e.g., R3,203,205,206",
          "takeaway": "All three Alpha leaves share pno = 1X via WMEs 203, 205, 206 => R3,203,205,206."
        },
        {
          "label": "Part (c) · Beta Join B4 (Rule R4) on pno = 2Y",
          "prompt": "B4 joins A8={204(2Y)} and A12={202(2Y)} on pno = 2Y. Enter either valid conflict-set tuple from {R3, R4} in ascending timestamp order. (No spaces)",
          "type": "SA",
          "accept": [
            "R3,203,205,206",
            "R4,202,204"
          ],
          "placeholder": "e.g., R4,202,204",
          "takeaway": "Conflict set = {R3,203,205,206 ; R4,202,204} — either tuple matches the official key."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-14",
      "term": "2026T2AN",
      "qnum": 14,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Rete Specificity Conflict Resolution",
      "comp_img": "assets/img/2026T2AN/C013_015.jpg",
      "q_img": "assets/img/2026T2AN/Q014.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity as the conflict resolution strategy then which rule-data tuple(s) will qualify? Enter one rule data tuple as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R3,203,205,206"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R3,203,205,206",
      "hints": [
        "Take the exact first-cycle conflict set from Q13: {R3,203,205,206 ; R4,202,204}.",
        "Specificity picks the rule instantiation with the largest number of LHS condition elements / Alpha tests."
      ],
      "steps": [
        "Step 1 — From Q13, the conflict set contains exactly two rule-data tuples: R3,203,205,206 and R4,202,204.",
        "Step 2 — Count the conditions/tests in R3 (B3 joins A14, A9, A16): 3 WME patterns totaling 11 Alpha-node tests along its three root-to-leaf paths (A1→A4→A7→A14 [4], A2→A5→A9 [3], A3→A6→A10→A16 [4]; i.e., 5 attribute value tests plus 3 CLASS tests and 3 pno bindings).",
        "Step 3 — Count the conditions/tests in R4 (B4 joins A8, A12): only 2 WME patterns totaling 6 Alpha-node tests (A2→A5→A8 [3], A3→A6→A12 [3]; i.e., 2 attribute value tests).",
        "Step 4 — R3 is strictly more specific than R4 (11 > 6 tests; 3 > 2 WMEs) => Official answer: R3,203,205,206."
      ],
      "trap": "Entering only the rule name 'R3' instead of the full comma-separated rule-data tuple with timestamps in ascending order ('R3,203,205,206').",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Alpha-Node Test Counts (R3 vs R4)",
          "prompt": "Compare LHS condition counts for the two Q13 conflict-set rules: R3 joins A14 (4 tests), A9 (3 tests), A16 (4 tests), while R4 joins A8 (3 tests), A12 (3 tests). Enter the total Alpha tests as R3,R4. (Format: INT,INT)",
          "type": "SA",
          "accept": [
            "11,6",
            "11, 6"
          ],
          "placeholder": "e.g., 11,6",
          "takeaway": "R3 tests 11 Alpha conditions across 3 WMEs vs R4's 6 conditions across 2 WMEs."
        },
        {
          "label": "Part (b) · Specificity Winner Tuple",
          "prompt": "Since 11 > 6, enter the FULL qualifying rule-data tuple under Specificity (rule name + ascending timestamps, no spaces).",
          "type": "SA",
          "accept": [
            "R3,203,205,206"
          ],
          "placeholder": "e.g., R3,203,205,206",
          "takeaway": "Always output the full comma-separated tuple R3,203,205,206, not just 'R3'."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-15",
      "term": "2026T2AN",
      "qnum": 15,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Rete Recency Conflict Resolution",
      "comp_img": "assets/img/2026T2AN/C013_015.jpg",
      "q_img": "assets/img/2026T2AN/Q015.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the given sub-questions.",
      "q_txt": "If the Inference Engine uses Recency as the conflict resolution strategy then which rule-data tuple(s) will qualify? Enter one rule data tuple as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R3,203,205,206"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R3,203,205,206",
      "hints": [
        "Compare the timestamps of the two tuples in the conflict set from Q13: {R3,203,205,206 ; R4,202,204}.",
        "Under Recency, compare the largest (most recent) timestamp of each tuple first, then the second largest if tied."
      ],
      "steps": [
        "Step 1 — From Q13, the conflict set tuples are R3,203,205,206 and R4,202,204.",
        "Step 2 — Sort each tuple's timestamps in descending order for Recency comparison: R3 has [206, 205, 203], while R4 has [204, 202].",
        "Step 3 — Comparing the most recent timestamp first: 206 > 204, so R3,203,205,206 wins unambiguously under Recency.",
        "Step 4 — Format as rule name followed by timestamps in ASCENDING order without spaces => Official answer: R3,203,205,206."
      ],
      "trap": "Listing the timestamps in descending order ('R3,206,205,203') because Recency compares newest first—the prompt strictly requires timestamps in ASCENDING order!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Highest Timestamp Comparison",
          "prompt": "Sort each Q13 tuple's timestamps newest-first: R3 -> [206, 205, 203] vs R4 -> [204, 202]. What is the winning highest WME timestamp? (Single integer)",
          "type": "SA",
          "accept": [
            "206"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "206 > 204 immediately selects R3,203,205,206 under Recency."
        },
        {
          "label": "Part (b) · Formatted Recency Winner (Ascending Timestamps)",
          "prompt": "Enter the qualifying rule-data tuple with timestamps formatted in ASCENDING order (NOT descending!). No spaces.",
          "type": "SA",
          "accept": [
            "R3,203,205,206"
          ],
          "placeholder": "e.g., R3,203,205,206",
          "takeaway": "Recency compares newest-first, yet the prompt requires ascending output: R3,203,205,206."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-16",
      "term": "2026T2AN",
      "qnum": 16,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Goal Stack Planning: stack analysis",
      "module": "M10",
      "difficulty": "L2",
      "twistTag": "Mid-Flight GSP Stack Reverse-Eng",
      "comp_img": "assets/img/2026T2AN/C016_017.jpg",
      "q_img": "assets/img/2026T2AN/Q016.jpg",
      "comp_txt": "GOAL STACK PLANNING The domain description of Blocks World with a single one-armed robot is given below. Tie-breaker 1: Treat the goal description, preconditions and effects as lists that are accessed from left to right. Tie-breaker 2: When list elements are pushed one by one to a stack, the last element in the list will be at the top of the stack. The GSP stack shown below grows downwards, so the last line is the top of the stack, it shows the first three actions pushed and no other action has been pushed/popped yet, and the plan is currently empty. Analyze the stack, determine the three actions and then answer the sub-questions.",
      "q_txt": "After ACTION-2 is pushed to the stack, determine the propositions in the current state that caused ACTION-3 to be pushed to the stack. Enter those propositions (in sorted order) in the text box. Enter NIL or enter a comma separated list of propositions in alphabetical order. NO SPACES, TABS OR EXTRANEOUS CHARACTERS. Answer format: armEmpty,clear(X),holding(X),on(X,Y),onTable(X)",
      "accept": [
        "clear(B),on(B,D)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "clear(B),on(B,D)",
      "hints": [
        "Remember Tie-breakers 1 & 2: when a precondition list {armEmpty, clear(B), on(B,D)} is pushed element-by-element left to right, on(B,D) lands at the TOP of the stack, then clear(B), then armEmpty.",
        "Look at what is missing between {armEmpty, clear(B), on(B,D)} and ACTION-3 on the stack: which subgoals popped cleanly as TRUE in the current state before armEmpty failed and triggered ACTION-3?"
      ],
      "steps": [
        "Step 1 — Read the 9-line GSP stack from bottom to top: (1) {holding(A), on(B,C), onTable(C)}, (2) holding(A), (3) ACTION-1, (4) {holding(B), clear(C)}, (5) ACTION-2, (6) {armEmpty, clear(B), on(B,D)}, (7) ACTION-3, (8) {holding(A)}, (9) holding(A). Since no action has popped yet, the current state equals the initial state.",
        "Step 2 — Identify the three actions from their pushed precondition sets: ACTION-1 = Stack(B,C) (achieving on(B,C)), ACTION-2 = Unstack(B,D) (achieving holding(B), preconditions {armEmpty, clear(B), on(B,D)}), and ACTION-3 = Putdown(A) (achieving armEmpty, precondition {holding(A)}).",
        "Step 3 — Right after ACTION-2 = Unstack(B,D) was pushed, GSP pushed its compound precondition {armEmpty, clear(B), on(B,D)} and then its elements left-to-right: armEmpty, then clear(B), then on(B,D) at the top. Because neither on(B,D) nor clear(B) remains on the stack (and no sub-action was pushed for them), BOTH on(B,D) and clear(B) MUST be TRUE in the current state and popped cleanly.",
        "Step 4 — Their popping exposed armEmpty, which was FALSE in the current state (so armEmpty is NOT in the current state), causing GSP to pop armEmpty and push ACTION-3 = Putdown(A). Sorting alphabetically => Official answer: clear(B),on(B,D)."
      ],
      "trap": "Including 'armEmpty' (wrong: armEmpty is FALSE in the current state, not present in it!) or writing 'holding(A)' (wrong: per Baskaran Discourse #82, GSP chooses Putdown(A) nondeterministically by backtracking even before verifying holding(A)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T12",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Decode ACTION-2 and ACTION-3 From Stack Preconditions",
          "prompt": "Reading the stack bottom-to-top: ACTION-2 pushes preconditions {armEmpty, clear(B), on(B,D)} (to achieve holding(B)), and ACTION-3 pushes {holding(A)} (to achieve armEmpty). What are ACTION-2 and ACTION-3?",
          "type": "MCQ",
          "options": [
            {
              "text": "ACTION-2 = Pickup(B) and ACTION-3 = Stack(A,B)",
              "ok": false
            },
            {
              "text": "ACTION-2 = Unstack(B,D) and ACTION-3 = Putdown(A)",
              "ok": true
            },
            {
              "text": "ACTION-2 = Stack(B,D) and ACTION-3 = Pickup(A)",
              "ok": false
            }
          ],
          "takeaway": "Preconditions uniquely identify ACTION-1=Stack(B,C), ACTION-2=Unstack(B,D), ACTION-3=Putdown(A)."
        },
        {
          "label": "Part (b) · Which Precondition Was FALSE (Triggered ACTION-3)?",
          "prompt": "GSP pushed armEmpty, then clear(B), then on(B,D) at the top. Both on(B,D) and clear(B) disappeared without spawning sub-actions, exposing the FALSE subgoal that triggered ACTION-3 = Putdown(A). Which precondition was FALSE?",
          "type": "SA",
          "accept": [
            "armEmpty"
          ],
          "placeholder": "e.g., armEmpty",
          "takeaway": "armEmpty is FALSE (NOT in the current state!) — never include it in current-state propositions."
        },
        {
          "label": "Part (c) · Current-State Propositions That Exposed armEmpty",
          "prompt": "Enter the two propositions TRUE in the current state whose clean popping exposed armEmpty and caused ACTION-3 to be pushed (alphabetical, comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "clear(B),on(B,D)"
          ],
          "placeholder": "e.g., clear(B),on(B,D)",
          "takeaway": "on(B,D) and clear(B) popped cleanly as TRUE in the current state => alphabetical key: clear(B),on(B,D)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-17",
      "term": "2026T2AN",
      "qnum": 17,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Goal Stack Planning: stack analysis",
      "module": "M10",
      "difficulty": "L2",
      "twistTag": "GSP Three-Action Popping Cascade",
      "comp_img": "assets/img/2026T2AN/C016_017.jpg",
      "q_img": "assets/img/2026T2AN/Q017.jpg",
      "comp_txt": "GOAL STACK PLANNING The domain description of Blocks World with a single one-armed robot is given below. Tie-breaker 1: Treat the goal description, preconditions and effects as lists that are accessed from left to right. Tie-breaker 2: When list elements are pushed one by one to a stack, the last element in the list will be at the top of the stack. The GSP stack shown below grows downwards, so the last line is the top of the stack, it shows the first three actions pushed and no other action has been pushed/popped yet, and the plan is currently empty. Analyze the stack, determine the three actions and then answer the sub-questions.",
      "q_txt": "Determine the proposition(s) in the current state that will trigger the popping of ACTION-3, ACTION-2 and ACTION-1 in that order. Enter those propositions (in sorted order) in the text box. Enter NIL or enter a comma separated list of propositions in alphabetical order. NO SPACES, TABS OR EXTRANEOUS CHARACTERS. Answer format: armEmpty,clear(X),holding(X),on(X,Y),onTable(X)",
      "accept": [
        "holding(A)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "holding(A)",
      "hints": [
        "Look at the very top of the current GSP stack: holding(A) sits above {holding(A)} and ACTION-3 = Putdown(A).",
        "Check what happens step-by-step if holding(A) is true in the current state: once Putdown(A) executes, which preconditions of ACTION-2 and ACTION-1 are ALREADY known to be true?"
      ],
      "steps": [
        "Step 1 — From Q16's stack analysis, the three pending actions (top to bottom) are ACTION-3 = Putdown(A), ACTION-2 = Unstack(B,D), and ACTION-1 = Stack(B,C), and we already deduced from earlier clean pops that clear(C), clear(B), and on(B,D) are TRUE in the current state.",
        "Step 2 — The current top of the stack is the atomic subgoal holding(A). If holding(A) is TRUE in the current state, holding(A) pops and then {holding(A)} pops, triggering ACTION-3 = Putdown(A) to pop and execute (deleting holding(A), adding armEmpty and onTable(A)).",
        "Step 3 — Next on the stack is {armEmpty, clear(B), on(B,D)}: armEmpty was just added by Putdown(A), while clear(B) and on(B,D) are already true, so the compound goal pops and triggers ACTION-2 = Unstack(B,D) to pop and execute (deleting armEmpty, on(B,D), adding clear(D) and holding(B)).",
        "Step 4 — Next on the stack is {holding(B), clear(C)}: holding(B) was just added by Unstack(B,D), while clear(C) is already true, so it pops and triggers ACTION-1 = Stack(B,C) to pop and execute. Thus the single current-state proposition that triggers the entire ACTION-3 → ACTION-2 → ACTION-1 cascade is holding(A) => Official answer: holding(A)."
      ],
      "trap": "Listing all preconditions of all three actions ('armEmpty,clear(B),clear(C),holding(A),on(B,D)')—armEmpty isn't even true in the current state, and clear(B), on(B,D), clear(C) were already satisfied before holding(A) acts as the trigger!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T12",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Top-of-Stack Trigger for ACTION-3",
          "prompt": "At the top of the stack sits atomic subgoal holding(A) above {holding(A)} and ACTION-3 = Putdown(A). Which single proposition must be TRUE in the current state to pop ACTION-3?",
          "type": "SA",
          "accept": [
            "holding(A)"
          ],
          "placeholder": "e.g., holding(A)",
          "takeaway": "When holding(A) is true, Putdown(A) pops and executes, adding armEmpty and onTable(A)."
        },
        {
          "label": "Part (b) · Verify Full Cascade Through ACTION-2 and ACTION-1",
          "prompt": "Once Putdown(A) adds armEmpty, do {armEmpty, clear(B), on(B,D)} (ACTION-2 = Unstack(B,D)) and {holding(B), clear(C)} (ACTION-1 = Stack(B,C)) automatically pop without needing any other new current-state proposition?",
          "type": "MCQ",
          "options": [
            {
              "text": "No — armEmpty must also be true in the current state.",
              "ok": false
            },
            {
              "text": "No — holding(B) must also be true in the current state.",
              "ok": false
            },
            {
              "text": "Yes — clear(B), on(B,D), and clear(C) are already true, Putdown(A) adds armEmpty, and Unstack(B,D) adds holding(B), so holding(A) alone triggers all three!",
              "ok": true
            }
          ],
          "takeaway": "Only holding(A) triggers the entire ACTION-3 -> ACTION-2 -> ACTION-1 cascade => Official key: holding(A)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-18",
      "term": "2026T2AN",
      "qnum": 18,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Mid-Flight GraphPlan Pk→Ak+1 Mutex Filter",
      "comp_img": "assets/img/2026T2AN/C018_019.jpg",
      "q_img": "assets/img/2026T2AN/Q018.jpg",
      "comp_txt": "GRAPH-PLAN The domain description of Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in flight constructing the planning graph (P0, A1, P1, A2, P2, ...); the propositions and mutex pairs in k-th propositional layer (Pk) are provided.",
      "q_txt": "Find the applicable actions in layer k+1? Enter one of the applicable actions in the text box.",
      "accept": [
        "Putdown(A)",
        "Putdown(D)",
        "Pickup(D)",
        "Stack(A,B)",
        "Stack(A,D)",
        "Stack(D,A)",
        "Unstack(A,B)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "Putdown(A) or Putdown(D) or Pickup(D) or Stack(A,B) or Stack(A,D) or Stack(D,A) or Unstack(A,B)",
      "hints": [
        "An action is applicable in layer A_(k+1) iff ALL of its preconditions are in P_k AND NO two of its preconditions are mutually exclusive (mutex) in P_k.",
        "Check all candidate Blocks World actions (X ≠ Y) against the 8 dotted mutex edges in the P_k mutex diagram — watch clear(B) closely!"
      ],
      "steps": [
        "Step 1 — Read P_k (10 props): {armEmpty, holding(A), holding(D), clear(A), clear(B), clear(D), on(A,B), on(B,C), onTable(C), onTable(D)}. Read the 8 mutex edges in the P_k mutex graph: (clear(B), holding(D)), (clear(B), on(A,B)), (clear(B), armEmpty), (holding(D), armEmpty), (holding(D), holding(A)), (holding(D), onTable(D)), (armEmpty, holding(A)), (on(A,B), holding(A)).",
        "Step 2 — Enumerate all operators whose precondition sets are subsets of P_k (with X ≠ Y): Pickup(D) {armEmpty,clear(D),onTable(D)}; Putdown(A) {holding(A)}; Putdown(D) {holding(D)}; Unstack(A,B) {armEmpty,clear(A),on(A,B)}; Unstack(B,C) {armEmpty,clear(B),on(B,C)}; Stack(A,B) {holding(A),clear(B)}; Stack(A,D) {holding(A),clear(D)}; Stack(D,A) {holding(D),clear(A)}; Stack(D,B) {holding(D),clear(B)}.",
        "Step 3 — Filter out any candidate with a mutex precondition pair in P_k: Unstack(B,C) is BLOCKED because (armEmpty, clear(B)) is mutex; Stack(D,B) is BLOCKED because (clear(B), holding(D)) is mutex. All remaining 7 candidates have zero mutex pairs among their preconditions.",
        "Step 4 — Therefore the 7 applicable actions in A_(k+1) are Putdown(A), Putdown(D), Pickup(D), Stack(A,B), Stack(A,D), Stack(D,A), Unstack(A,B) (any one accepted) => Official answer: Putdown(A) or Putdown(D) or Pickup(D) or Stack(A,B) or Stack(A,D) or Stack(D,A) or Unstack(A,B)."
      ],
      "trap": "Forgetting to check pairwise mutexes among preconditions and wrongly including Unstack(B,C) (blocked by mutex armEmpty–clear(B)) or Stack(D,B) (blocked by mutex clear(B)–holding(D)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Precondition-Subset Candidates Before Mutex Check",
          "prompt": "From P_k = {armEmpty, holding(A), holding(D), clear(A), clear(B), clear(D), on(A,B), on(B,C), onTable(C), onTable(D)}, enumerating all operators (X != Y) whose preconditions are subsets of P_k gives Pickup(D), Putdown(A), Putdown(D), Unstack(A,B), Unstack(B,C), Stack(A,B), Stack(A,D), Stack(D,A), Stack(D,B). How many candidates is that?",
          "type": "SA",
          "accept": [
            "9"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "9 candidates satisfy subset inclusion, but GraphPlan ALSO requires pairwise mutex-free preconditions!"
        },
        {
          "label": "Part (b) · Filter Out Mutex-Blocked Actions",
          "prompt": "In P_k's mutex graph, (armEmpty, clear(B)) and (clear(B), holding(D)) are both mutex edges. Which two candidates are BLOCKED?",
          "type": "MCQ",
          "options": [
            {
              "text": "Unstack(B,C) [needs armEmpty & clear(B)] and Stack(D,B) [needs holding(D) & clear(B)]",
              "ok": true
            },
            {
              "text": "Unstack(A,B) and Stack(A,B)",
              "ok": false
            },
            {
              "text": "Pickup(D) and Putdown(D)",
              "ok": false
            },
            {
              "text": "None — all 9 candidates are applicable.",
              "ok": false
            }
          ],
          "takeaway": "Removing those 2 mutex-blocked candidates leaves exactly 7 applicable actions in A_(k+1)."
        },
        {
          "label": "Part (c) · Enter One Valid Applicable Action",
          "prompt": "Enter any ONE of the 7 surviving applicable actions in A_(k+1) (exact format e.g. Putdown(A)).",
          "type": "SA",
          "accept": [
            "Putdown(A)",
            "Putdown(D)",
            "Pickup(D)",
            "Stack(A,B)",
            "Stack(A,D)",
            "Stack(D,A)",
            "Unstack(A,B)"
          ],
          "placeholder": "e.g., Putdown(A)",
          "takeaway": "Any of Putdown(A), Putdown(D), Pickup(D), Stack(A,B), Stack(A,D), Stack(D,A), Unstack(A,B) matches the official key."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-19",
      "term": "2026T2AN",
      "qnum": 19,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Mid-Flight GraphPlan New Props Pk+1",
      "comp_img": "assets/img/2026T2AN/C018_019.jpg",
      "q_img": "assets/img/2026T2AN/Q019.jpg",
      "comp_txt": "GRAPH-PLAN The domain description of Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in flight constructing the planning graph (P0, A1, P1, A2, P2, ...); the propositions and mutex pairs in k-th propositional layer (Pk) are provided.",
      "q_txt": "Find the new propositions that will be added to layer k+1? Enter one of the new propositions in the text box.",
      "accept": [
        "on(A,D)",
        "on(D,A)",
        "onTable(A)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "on(A,D) or on(D,A) or onTable(A)",
      "hints": [
        "Collect the Add-Effects of ONLY the 7 valid applicable actions in A_(k+1) from Q18 (do NOT include blocked actions Unstack(B,C) or Stack(D,B)!).",
        "Subtract P_k from the union of those Add-Effects to keep ONLY propositions that are genuinely NEW in P_(k+1)."
      ],
      "steps": [
        "Step 1 — List the Add-Effects of each of the 7 applicable actions in A_(k+1) (from Q18): Pickup(D) → {holding(D)}; Putdown(A) → {armEmpty, onTable(A)}; Putdown(D) → {armEmpty, onTable(D)}; Stack(A,B) → {armEmpty, on(A,B)}; Stack(A,D) → {armEmpty, on(A,D)}; Stack(D,A) → {armEmpty, on(D,A)}; Unstack(A,B) → {clear(B), holding(A)}.",
        "Step 2 — Check each Add-Effect against P_k = {armEmpty, holding(A), holding(D), clear(A), clear(B), clear(D), on(A,B), on(B,C), onTable(C), onTable(D)}: armEmpty, holding(A), holding(D), clear(B), on(A,B), onTable(D) are ALREADY present in P_k.",
        "Step 3 — The propositions strictly in P_(k+1) \\ P_k are: onTable(A) (from Putdown(A)), on(A,D) (from Stack(A,D)), and on(D,A) (from Stack(D,A)). Note that holding(B)/clear(C) are NOT added (Unstack(B,C) was mutex-blocked) and on(D,B) is NOT added (Stack(D,B) was mutex-blocked).",
        "Step 4 — Enter any one of the three new propositions => Official answer: on(A,D) or on(D,A) or onTable(A)."
      ],
      "trap": "Submitting holding(B), clear(C), or on(D,B) from mutex-blocked actions Unstack(B,C) / Stack(D,B), or entering an already-existing proposition like onTable(D) or on(A,B) instead of a NEW proposition.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Exclude Blocked Actions and Existing P_k Propositions",
          "prompt": "Why are holding(B), clear(C), on(D,B), and on(A,B) ALL invalid answers for NEW propositions in P_(k+1) \\ P_k?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because P_(k+1) deletes propositions present in P_k.",
              "ok": false
            },
            {
              "text": "holding(B), clear(C), on(D,B) come from mutex-blocked Unstack(B,C)/Stack(D,B), while on(A,B) is ALREADY in P_k.",
              "ok": true
            },
            {
              "text": "Because Stack and Unstack never add new propositions to P_(k+1).",
              "ok": false
            }
          ],
          "takeaway": "Only Add-Effects of the 7 applicable actions that are NOT already in P_k qualify as new propositions."
        },
        {
          "label": "Part (b) · Enter One Genuinely New Proposition",
          "prompt": "Putdown(A) adds onTable(A), Stack(A,D) adds on(A,D), and Stack(D,A) adds on(D,A) — none of which were in P_k. Enter any ONE of these 3 new propositions.",
          "type": "SA",
          "accept": [
            "on(A,D)",
            "on(D,A)",
            "onTable(A)"
          ],
          "placeholder": "e.g., onTable(A)",
          "takeaway": "P_(k+1) \\ P_k = {on(A,D), on(D,A), onTable(A)} — entering any one earns full marks."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-20",
      "term": "2026T2AN",
      "qnum": 20,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan / planning theory (descriptive)",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Multi-Arm Single-Tower Serial Bottleneck",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "AUTOMATED PLANNING Consider a planning problem in the multiarm blocks-world domain, with 2^(k^2) blocks and k^2 arms, for k greater than 5, where multiple empty arms cannot simultaneously pick up (respectively, unstack) the same block, and multiple arms holding different blocks cannot simultaneously stack on the same block, but multiple arms can simultaneously perform independent tasks. Extend the operators in single-arm case to multiarm case by adding an arm parameter. In the multiarm case, Pickup(n,X) and Unstack(n,X,Y) actions will delete clear(X), and Putdown(n,X) and Stack(n,X,Y) actions will add clear(X). The start state which is a valid state is not given to us. The goal state has all the blocks as a single tower resting on the table. Compute the worst case makespan. Give a precise and concise answer.",
      "accept": [
        "2^((k^2)+1)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2^((k^2)+1)",
      "hints": [
        "Let N = 2^(k²) blocks and M = k² arms (k > 5 ⇒ N ≫ M). Even with M arms, how many blocks can be unstacked from a single tower or stacked onto a single tower in ONE time step?",
        "Because Pickup/Unstack delete clear(X) and Putdown/Stack add clear(X), both dismantling a single start tower and building the single goal tower are strictly serial: compute the combined time steps for N blocks."
      ],
      "steps": [
        "Step 1 — Let N = 2^(k²) be the number of blocks and M = k² be the number of arms (k > 5 ⇒ M ≥ 36 and N ≥ 2^36 ≫ M). The goal state is a single tower of all N blocks resting on the table: B_N on B_(N−1) on ... on B_2 on B_1 (onTable).",
        "Step 2 — Consider a worst-case valid start state where all N blocks start in a single tower with the goal's base block B_1 buried near the bottom (e.g., resting on another block). At each time step only the single top block is clear, so unstacking the tower is strictly sequential: N−1 serial Unstack steps (idle arms pipeline Putdown in parallel) plus the final Putdown(B_1) onto the table requires N time steps.",
        "Step 3 — Assembling the single goal tower is likewise strictly sequential: Stack(arm, B_i, B_(i−1)) requires clear(B_(i−1)), which is deleted when B_i is placed and clear(B_i) is only added upon completion of that step. Picking up B_2 and stacking B_2, ..., B_N one per time step (with Pickup(B_(i+1)) pipelined in parallel on another arm during Stack(B_i, B_(i−1))) requires N time steps.",
        "Step 4 — Combining the two serial phases (dismantling + assembling) gives worst-case makespan N + N = 2N = 2 · 2^(k²) = 2^((k²) + 1) => Official answer: 2^((k^2)+1)."
      ],
      "trap": "Dividing N by the number of arms k² (ignoring that a single tower has only one clear top block at a time), omitting the factor of 2 (counting only N stacking steps), or writing 2N−1 (by overlapping Pickup(B_2) with Putdown(B_1), whereas the official key counts both serial N-step phases: 2N = 2^((k²)+1)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Phase 1 — Dismantling a Worst-Case Single Tower",
          "prompt": "Let N = 2^(k^2) blocks and M = k^2 arms (k > 5 => N >> M). In a worst-case start state where all N blocks sit in one tower with the goal base B_1 near the bottom, only 1 top block is clear per step. How many serial time steps are needed to unstack N-1 blocks (pipelining Putdowns on idle arms) plus Putdown(B_1)?",
          "type": "SA",
          "accept": [
            "N",
            "2^(k^2)"
          ],
          "placeholder": "e.g., N",
          "takeaway": "Despite k^2 arms, single-tower serialization enforces N steps to dismantle and place B_1 on the table."
        },
        {
          "label": "Part (b) · Phase 2 — Assembling the Single Goal Tower",
          "prompt": "Building the goal tower B_N on ... on B_1 is also strictly serial (clear(B_(i-1)) unlocks only after placing B_(i-1); Pickups pipeline on idle arms), taking another N steps. What is the combined makespan in terms of N?",
          "type": "SA",
          "accept": [
            "2N",
            "2*N"
          ],
          "placeholder": "e.g., 2N",
          "takeaway": "Two serial N-step phases (dismantle + assemble) give worst-case makespan N + N = 2N."
        },
        {
          "label": "Part (c) · Substitute N = 2^(k^2)",
          "prompt": "Simplify 2N = 2 * 2^(k^2) into a single power of 2. (Format: 2^((k^2)+1), no spaces)",
          "type": "SA",
          "accept": [
            "2^((k^2)+1)",
            "2^(k^2+1)"
          ],
          "placeholder": "e.g., 2^((k^2)+1)",
          "takeaway": "Multiplying 2^(k^2) by 2 adds +1 to the exponent: 2^((k^2)+1) => Official key: 2^((k^2)+1)."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-21",
      "term": "2026T2AN",
      "qnum": 21,
      "type": "SUBJ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "64-Word GraphPlan Validity Condition",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q021.jpg",
      "comp_txt": "",
      "q_txt": "Given a valid planning problem, under what conditions will GraphPlan return a valid plan? Give a precise and concise answer. NOTE: Your answer should not exceed 64 words.",
      "accept": [],
      "multi": false,
      "options": [],
      "has_textarea": true,
      "official_key": "No official key: descriptive answers are graded by evaluators. Use the model answer and the scoring checklist below.",
      "hints": [
        "GraphPlan has TWO distinct phases: forward planning-graph expansion (P_0, A_1, P_1, ...) and backward solution extraction.",
        "Both a necessary condition on the proposition layer P_k (presence + non-mutex) AND success of the backward search down to P_0 are required."
      ],
      "steps": [
        "Step 1 — Forward phase necessary condition: GraphPlan expands the planning graph (P_0, A_1, P_1, ...) until it reaches a proposition layer P_k in which ALL goal propositions are present AND no two goal propositions are mutually exclusive (pairwise non-mutex).",
        "Step 2 — Backward phase sufficient condition: Reaching such a layer P_k is NOT alone sufficient (pairwise non-mutex does not guarantee 3-way or global compatibility). GraphPlan must then run backward solution extraction from P_k down to P_0.",
        "Step 3 — Valid plan return condition: Extraction succeeds when, at every level i = k, k−1, ..., 1, it finds a set of pairwise non-mutex actions (including No-Ops) in A_i whose Add-Effects cover the active subgoals at P_i and whose combined preconditions form a non-mutex subgoal set at P_(i−1), ultimately satisfied by P_0.",
        "Step 4 — Condense both phases precisely within the 64-word ceiling => See Model Answer below."
      ],
      "trap": "Stating only 'when all goals appear non-mutex in layer P_k' and forgetting the backward solution-extraction search—goals can be pairwise non-mutex in P_k yet still fail extraction due to higher-order conflicts!",
      "modelAnswer": "GraphPlan returns a valid plan when the forward planning graph reaches a proposition layer Pk containing all goal propositions with no two goal propositions mutually exclusive (mutex), and the subsequent backward solution-extraction search from Pk down to P0 succeeds in selecting a sequence of pairwise non-mutex action sets at every layer A1..Ak that achieve the subgoals.",
      "keywords": [
        "all goal propositions present",
        "pairwise non-mutex",
        "proposition layer Pk",
        "backward solution extraction",
        "non-mutex action sets",
        "initial layer P0"
      ],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Forward-Phase Necessary Condition",
          "prompt": "Before GraphPlan even attempts solution extraction at layer P_k, what MUST hold for the goal propositions in P_k?",
          "type": "MCQ",
          "options": [
            {
              "text": "The planning graph has already leveled off at P_k.",
              "ok": false
            },
            {
              "text": "All goal propositions appear in P_k, even if some pairs are still mutex.",
              "ok": false
            },
            {
              "text": "All goal propositions are present in P_k AND no two goal propositions are mutually exclusive (pairwise non-mutex).",
              "ok": true
            }
          ],
          "takeaway": "Goals present and pairwise non-mutex in P_k is necessary, yet NOT alone sufficient (3-way conflicts can still exist)."
        },
        {
          "label": "Part (b) · Backward-Phase Sufficient Condition",
          "prompt": "What must succeed during backward extraction from P_k down to P_0 for GraphPlan to return a valid plan?",
          "type": "MCQ",
          "options": [
            {
              "text": "At every level i = k..1, find a pairwise non-mutex set of actions (including No-Ops) in A_i whose Add-Effects cover the active subgoals at P_i and whose preconditions form a non-mutex subgoal set at P_(i-1), ending in P_0.",
              "ok": true
            },
            {
              "text": "Select exactly one real action per level i = k..1 with no No-Op actions allowed.",
              "ok": false
            },
            {
              "text": "Verify that Mutex(P_k) is completely empty.",
              "ok": false
            }
          ],
          "takeaway": "Combining both forward (all goals present & pairwise non-mutex in P_k) and backward extraction yields the full 64-word model answer."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-23",
      "term": "2026T2AN",
      "qnum": 23,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Mod-Arithmetic CSP 3-Consistency Check",
      "comp_img": "assets/img/2026T2AN/C023_027.jpg",
      "q_img": "assets/img/2026T2AN/Q023.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C, where the domains and constraints are: where, mod(n,d) returns the remainder after dividing integer n by integer d, for example, mod(8,3)=2, mod(12,3)=0, mod(16,3)=1. Compute the three constraints such that the values are from respective domains, draw the constraint graph and matching-diagram, then answer the given sub-questions.",
      "q_txt": "Is the given CSP network 3-consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "First enumerate all valid pairs in R_AB, R_CA, and R_CB restricted to D_A = D_B = {0, 2, 4, 6} and D_C = {2, 4, 6}.",
        "A 3-variable CSP is 3-consistent (path-consistent) iff EVERY consistent pair (x, y) in every binary relation can be extended to a valid value z for the 3rd variable satisfying both remaining relations."
      ],
      "steps": [
        "Step 1 — Read the exact domains and constraints from the passage: D_A = D_B = {0, 2, 4, 6}, D_C = {2, 4, 6}; R_AB: B = mod(3A, 4); R_CA: A = mod(2C, 3); R_CB: B = mod(2C, 3).",
        "Step 2 — Compute each relation over the domains: For R_AB: A=0 → B=0; A=2 → mod(6,4)=2; A=4 → mod(12,4)=0; A=6 → mod(18,4)=2 ⇒ R_AB = {(0,0), (2,2), (4,0), (6,2)}. For R_CA: C=2 → mod(4,3)=1 ∉ D_A; C=4 → mod(8,3)=2 ∈ D_A; C=6 → mod(12,3)=0 ∈ D_A ⇒ R_CA = {(4,2), (6,0)}. By the identical formula, R_CB = {(4,2), (6,0)}.",
        "Step 3 — Test 3-consistency: pick the consistent pair (A, B) = (4, 0) ∈ R_AB. We need some C ∈ D_C with (C, 4) ∈ R_CA and (C, 0) ∈ R_CB. However, R_CA only allows A ∈ {0, 2}, so NO value of C supports A = 4 (likewise (A, B) = (6, 2) ∈ R_AB has no supporting C).",
        "Step 4 — One failing consistent pair suffices to violate 3-consistency (and Option C is false: 3-consistency requires only 3 variables, extending 2-variable assignments to a 3rd) => Official answer: B (No)."
      ],
      "trap": "Choosing Option C ('requires a 4th variable') by confusing i-consistency (extending i−1 variables to the i-th variable, so 3-consistency uses 3 variables!) with (i+1)-consistency, or thinking having solutions implies 3-consistency.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Enumerate Relations Over the Domains",
          "prompt": "Given D_A = D_B = {0,2,4,6}, D_C = {2,4,6}, R_AB: B = mod(3A,4), and R_CA: A = mod(2C,3). Notice C=2 gives mod(4,3)=1 (not in D_A!). What is the allowed set of A values appearing in R_CA?",
          "type": "MCQ",
          "options": [
            {
              "text": "{0, 1, 2} — from C=2, 4, 6",
              "ok": false
            },
            {
              "text": "{0, 2} — from (C=4, A=2) and (C=6, A=0)",
              "ok": true
            },
            {
              "text": "{0, 2, 4, 6} — all values in D_A",
              "ok": false
            }
          ],
          "takeaway": "Domain membership filters out C=2, leaving R_CA = R_CB = {(4,2), (6,0)}, while R_AB = {(0,0),(2,2),(4,0),(6,2)}."
        },
        {
          "label": "Part (b) · Test a Consistent Pair in R_AB Against C",
          "prompt": "Take consistent pair (A, B) = (4, 0) ∈ R_AB. How many values c ∈ D_C satisfy both (c, 4) ∈ R_CA and (c, 0) ∈ R_CB?",
          "type": "SA",
          "accept": [
            "0"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "R_CA never allows A = 4 (nor A = 6), so 0 values of C extend (4, 0) to a triangle."
        },
        {
          "label": "Part (c) · 3-Consistency Verdict",
          "prompt": "Since consistent pair (4, 0) ∈ R_AB fails to extend to the 3rd variable C (and 3-consistency requires exactly 3 variables, not 4), is the CSP 3-consistent?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — because solutions exist",
              "ok": false
            },
            {
              "text": "Cannot be determined — 3-consistency requires a 4th variable",
              "ok": false
            },
            {
              "text": "No (Official Key: B)",
              "ok": true
            }
          ],
          "takeaway": "One unextendable pair breaks 3-consistency (3-consistency extends 2 vars -> 3rd var) => Official key: B."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-24",
      "term": "2026T2AN",
      "qnum": 24,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Mod-Arithmetic CSP Solution Count",
      "comp_img": "assets/img/2026T2AN/C023_027.jpg",
      "q_img": "assets/img/2026T2AN/Q024.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C, where the domains and constraints are: where, mod(n,d) returns the remainder after dividing integer n by integer d, for example, mod(8,3)=2, mod(12,3)=0, mod(16,3)=1. Compute the three constraints such that the values are from respective domains, draw the constraint graph and matching-diagram, then answer the given sub-questions.",
      "q_txt": "Count the number of solutions to the given CSP. Enter the count in the text box. Enter an integer.",
      "accept": [
        "2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2",
      "hints": [
        "Use the exact relations computed in Q23: R_AB = {(0,0), (2,2), (4,0), (6,2)} and R_CA = R_CB = {(4,2), (6,0)}.",
        "Start from C ∈ {2, 4, 6}, since R_CA and R_CB uniquely determine both A and B for each valid C."
      ],
      "steps": [
        "Step 1 — Recall the exact relations from Q23: D_A = D_B = {0, 2, 4, 6}, D_C = {2, 4, 6}; R_AB = {(0,0), (2,2), (4,0), (6,2)}; R_CA = {(4,2), (6,0)}; R_CB = {(4,2), (6,0)}.",
        "Step 2 — Enumerate over C ∈ D_C: • C = 2: mod(4, 3) = 1 ∉ D_A ⇒ 0 solutions. • C = 4: R_CA forces A = 2 and R_CB forces B = 2; check R_AB: mod(3·2, 4) = mod(6, 4) = 2 = B ✓ ⇒ solution (A, B, C) = (2, 2, 4).",
        "Step 3 — • C = 6: R_CA forces A = 0 and R_CB forces B = 0; check R_AB: mod(3·0, 4) = 0 = B ✓ ⇒ solution (A, B, C) = (0, 0, 6).",
        "Step 4 — Exactly 2 full assignments satisfy all three constraints: (0, 0, 6) and (2, 2, 4) => Official answer: 2."
      ],
      "trap": "Forgetting that domain membership must be enforced on mod outputs—e.g., treating C = 2 → A = 1, B = 1 as a solution even though 1 ∉ D_A = {0, 2, 4, 6}.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Filter C ∈ {2, 4, 6} Through R_CA and R_CB",
          "prompt": "Using R_CA = R_CB = {(4,2), (6,0)} (since C=2 yields 1 ∉ D_A), what (A, B) pairs are forced by C = 4 and C = 6?",
          "type": "MCQ",
          "options": [
            {
              "text": "C=4 forces (A=2, B=2) and C=6 forces (A=0, B=0).",
              "ok": true
            },
            {
              "text": "C=2 forces (1,1), C=4 forces (2,2), C=6 forces (0,0).",
              "ok": false
            },
            {
              "text": "C=4 forces (4,0) and C=6 forces (6,2).",
              "ok": false
            }
          ],
          "takeaway": "Always enforce domain membership D_A = D_B = {0,2,4,6} to eliminate C = 2 immediately."
        },
        {
          "label": "Part (b) · Verify Against R_AB and Count Solutions",
          "prompt": "Check R_AB: B = mod(3A, 4) on both candidates: A=2 -> mod(6,4)=2=B (✓) and A=0 -> mod(0,4)=0=B (✓). How many total solutions does the CSP have? (Single integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Exactly 2 full assignments satisfy all three constraints: (0,0,6) and (2,2,4) => Official key: 2."
        }
      ]
    },
    {
      "qid": "ai-2026T2AN-25",
      "term": "2026T2AN",
      "qnum": 25,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: theory (i-consistency, binary relations)",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "8-Queens Binary Constraint Count",
      "comp_img": null,
      "q_img": "assets/img/2026T2AN/Q025.jpg",
      "comp_txt": "",
      "q_txt": "If the 8-Queens problem is modelled as a Binary Constraint Network, the number of binary relations in the constraint set will be __________ . Enter an integer.",
      "accept": [
        "28"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "28",
      "hints": [
        "In the standard Binary Constraint Network model of N-Queens, each queen (one per column or row) is one variable.",
        "Every distinct pair of queens must not attack each other (row and diagonal), forming one binary constraint per unordered pair of variables."
      ],
      "steps": [
        "Step 1 — Model 8-Queens as a Binary Constraint Network with n = 8 variables Q_1, Q_2, ..., Q_8 (where Q_i ∈ {1, ..., 8} denotes the row of the queen placed in column i).",
        "Step 2 — Every distinct pair of queens {Q_i, Q_j} (1 ≤ i < j ≤ 8) shares a single binary no-attack constraint: Q_i ≠ Q_j and |Q_i − Q_j| ≠ |i − j|.",
        "Step 3 — Therefore the constraint graph is the complete graph K_8, and the number of binary relations in the constraint set is C(8, 2) = 8 × 7 / 2 = 28.",
        "Step 4 — Enter the integer 28 => Official answer: 28."
      ],
      "trap": "Counting ordered pairs 8 × 7 = 56 (double-counting R_ij and R_ji as separate relations in the constraint set) or answering 64 (number of board squares) instead of 8C2 = 28.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Constraint Graph Topology for 8-Queens",
          "prompt": "Modeling 8-Queens with 8 column variables Q_1..Q_8, each distinct pair {Q_i, Q_j} shares one binary no-attack constraint (Q_i != Q_j and |Q_i - Q_j| != |i - j|). What is the constraint graph?",
          "type": "MCQ",
          "options": [
            {
              "text": "A directed graph with 2 relations per pair (R_ij and R_ji counted separately).",
              "ok": false
            },
            {
              "text": "The complete graph K_8 (one undirected binary relation per unordered pair {Q_i, Q_j}).",
              "ok": true
            },
            {
              "text": "An 8×8 grid graph with 64 relations.",
              "ok": false
            }
          ],
          "takeaway": "Every pair of queens can attack each other, making the binary constraint graph K_8."
        },
        {
          "label": "Part (b) · Count Binary Relations",
          "prompt": "Compute the number of unordered pairs C(8, 2) = 8 × 7 / 2. (Single integer)",
          "type": "SA",
          "accept": [
            "28"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "C(8, 2) = 28 binary relations (never double-count ordered pairs as 56) => Official key: 28."
        }
      ]
    }
  ],
  "2026T2FN": [
    {
      "qid": "ai-2026T2FN-3",
      "term": "2026T2FN",
      "qnum": 3,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M01",
      "difficulty": "L2",
      "twistTag": "Bipartite Odd-Node Grid 0 TSP Tours",
      "comp_img": "assets/img/2026T2FN/C003_007.jpg",
      "q_img": "assets/img/2026T2FN/Q003.jpg",
      "comp_txt": "SEARCH A finite 2D plane of square shape has each side of length (D) exactly equal to 100 trillion trillion trillion trillion lightyears rounded-down to the nearest meter that is an EVEN NUMBER. Use unlimited-precision arithmetic for all operations. The plane is covered end to end by a grid of unit squares each 1m x 1m. The grid (intersection points and unit sides) forms a graph (nodes and undirected edges). Start node (S) is at the center of the plane. Goal node (G) is at the north east corner of the plane. MoveGen(X) returns neighbours in counterclockwise order [East, North, West, South]. Take h(X) as the square of the Euclidean distance. Answer the sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "How many distinct TSP tours can be constructed by traversing only along the edges in the graph? Give a precise and concise answer.",
      "accept": [
        "0"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "0",
      "hints": [
        "Count the number of grid intersection points (nodes) when side length D is EVEN: a D×D grid of 1m×1m squares has (D+1)×(D+1) nodes.",
        "Color the grid like a chessboard (bipartite graph): what parity must the length of ANY cycle in a bipartite graph have?"
      ],
      "steps": [
        "Step 1 — Side length D (in meters) is an EVEN integer. Tiling the D×D square end-to-end with 1m×1m unit squares produces (D+1) nodes per side, for a total of N = (D+1)² nodes.",
        "Step 2 — Because D is EVEN, (D+1) is ODD, so N = (D+1)² is an ODD number of nodes.",
        "Step 3 — Every 2D grid graph is bipartite (color node (x, y) by (x+y) mod 2): every edge connects opposite colors, so every closed cycle alternates colors and must contain an EVEN number of nodes.",
        "Step 4 — A TSP tour along grid edges is a Hamiltonian cycle visiting all N nodes once, which is impossible when N is ODD. Therefore there are 0 distinct TSP tours => Official answer: 0."
      ],
      "trap": "Seeing 'D is an EVEN NUMBER' and hastily concluding the grid has an even number of nodes (forgetting the +1 fencepost: D unit edges span D+1 intersection points!).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Fencepost Parity of Node Count N",
          "prompt": "Here side length D is an EVEN integer, and tiling with 1m×1m squares creates (D+1) nodes per side, so N = (D+1)^2. Is N EVEN or ODD?",
          "type": "MCQ",
          "options": [
            {
              "text": "Even when D is divisible by 4, odd otherwise.",
              "ok": false
            },
            {
              "text": "EVEN — because D is even.",
              "ok": false
            },
            {
              "text": "ODD — because D is even, (D+1) is odd, so N = (D+1)^2 is odd.",
              "ok": true
            }
          ],
          "takeaway": "Don't fall for the fencepost trap: even side length D means ODD node count N = (D+1)^2!"
        },
        {
          "label": "Part (b) · Bipartite Cycle Length Constraint",
          "prompt": "Coloring every grid node (x, y) by (x + y) mod 2 makes the 2D grid bipartite (every edge flips color). What must the length of ANY closed cycle in a bipartite graph be?",
          "type": "MCQ",
          "options": [
            {
              "text": "Strictly EVEN (alternating black/white back to the start color).",
              "ok": true
            },
            {
              "text": "Any integer >= 3.",
              "ok": false
            },
            {
              "text": "Strictly ODD.",
              "ok": false
            }
          ],
          "takeaway": "A Hamiltonian cycle must visit all N nodes, which requires an even-length cycle."
        },
        {
          "label": "Part (c) · Number of Distinct Grid-Edge TSP Tours",
          "prompt": "Since N is odd and every grid cycle has even length, how many distinct TSP tours exist along grid edges? (Single integer)",
          "type": "SA",
          "accept": [
            "0"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "No odd-length cycle exists in a bipartite grid, so there are exactly 0 tours => Official key: 0."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-4",
      "term": "2026T2FN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M01",
      "difficulty": "L2",
      "twistTag": "MoveGen Order BFS Shallowest Leaf",
      "comp_img": "assets/img/2026T2FN/C003_007.jpg",
      "q_img": "assets/img/2026T2FN/Q004.jpg",
      "comp_txt": "SEARCH A finite 2D plane of square shape has each side of length (D) exactly equal to 100 trillion trillion trillion trillion lightyears rounded-down to the nearest meter that is an EVEN NUMBER. Use unlimited-precision arithmetic for all operations. The plane is covered end to end by a grid of unit squares each 1m x 1m. The grid (intersection points and unit sides) forms a graph (nodes and undirected edges). Start node (S) is at the center of the plane. Goal node (G) is at the north east corner of the plane. MoveGen(X) returns neighbours in counterclockwise order [East, North, West, South]. Take h(X) as the square of the Euclidean distance. Answer the sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "What will be the depth of the shallowest leaf node in the Breadth First search tree when GoalTest returns true? Give a precise and concise answer. (Note: nodes already seen are not reopened.)",
      "accept": [
        "D/2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "D/2",
      "hints": [
        "A leaf in the BFS search tree is a node that discovers ZERO new (unseen) children when expanded. Check whether any strictly interior node (depth < D/2) can have all 4 neighbors already seen.",
        "Use MoveGen order [East, North, West, South] at depth D/2: which of the 4 boundary midpoints is expanded LAST, after its side neighbors on the border have already been claimed?"
      ],
      "steps": [
        "Step 1 — With even D, S = (D/2, D/2) is at the exact center of {0, ..., D}² and G = (D, D) lies at Manhattan distance (BFS depth) D. Because nodes already seen are not reopened, a BFS tree leaf is any expanded node whose grid neighbors are all already seen when it is popped from OPEN.",
        "Step 2 — No node at depth d < D/2 can be a leaf: every such node lies strictly inside the grid, and moving radially away from S in its quadrant/axis always reaches at least one neighbor at depth d+1 not yet claimed by an earlier depth-d node (verified via MoveGen = [East, North, West, South]).",
        "Step 3 — At depth d = D/2, BFS reaches the four boundary midpoints in MoveGen order: East (D, D/2) first, then North (D/2, D), then West (0, D/2), and South (D/2, 0) LAST. When (D/2, 0) is popped: its North neighbor (D/2, 1) is its parent (depth D/2 − 1), its South neighbor is off-grid, its East neighbor (D/2+1, 0) was already discovered earlier at depth D/2 by (D/2+1, 1) moving South, and its West neighbor (D/2−1, 0) was already discovered earlier at depth D/2 by (D/2−1, 1) moving South!",
        "Step 4 — Thus (D/2, 0) generates 0 children and becomes the unique shallowest leaf in the BFS tree, at depth D/2 (long before GoalTest(G) returns true at depth D) => Official answer: D/2."
      ],
      "trap": "Answering D (confusing the depth of the goal/frontier with the shallowest leaf in the ENTIRE BFS tree) or D/2 + 1 by forgetting that boundary midpoint (D/2, 0) loses its East/West border neighbors to earlier depth-(D/2) expansions under [East, North, West, South].",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Depth of the Four Grid Boundary Midpoints",
          "prompt": "With even D, S = (D/2, D/2) sits at the exact center of {0,...,D}^2. What is the BFS depth (Manhattan distance) from S to each of the four boundary midpoints (D,D/2), (D/2,D), (0,D/2), (D/2,0)?",
          "type": "SA",
          "accept": [
            "D/2",
            "D / 2"
          ],
          "placeholder": "e.g., D/2",
          "takeaway": "Interior nodes at depth < D/2 always discover at least one unseen radial neighbor, so no leaf can exist before depth D/2."
        },
        {
          "label": "Part (b) · MoveGen Order at Depth D/2",
          "prompt": "Under MoveGen = [East, North, West, South], which of the four boundary midpoints at depth D/2 is popped LAST from OPEN?",
          "type": "MCQ",
          "options": [
            {
              "text": "North midpoint (D/2, D)",
              "ok": false
            },
            {
              "text": "West midpoint (0, D/2)",
              "ok": false
            },
            {
              "text": "South midpoint (D/2, 0)",
              "ok": true
            },
            {
              "text": "East midpoint (D, D/2)",
              "ok": false
            }
          ],
          "takeaway": "When (D/2, 0) is popped last at depth D/2, its North neighbor is its parent, South is off-grid, and East/West border neighbors were already claimed earlier at depth D/2!"
        },
        {
          "label": "Part (c) · Shallowest BFS Tree Leaf Depth",
          "prompt": "Since (D/2, 0) generates 0 unseen children (well before G=(D,D) is reached at depth D), what is the depth of the shallowest leaf in the BFS tree? (No spaces)",
          "type": "SA",
          "accept": [
            "D/2",
            "D / 2"
          ],
          "placeholder": "e.g., D/2",
          "takeaway": "(D/2, 0) becomes the unique shallowest leaf at depth D/2 => Official key: D/2."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-5",
      "term": "2026T2FN",
      "qnum": 5,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M04",
      "difficulty": "L2",
      "twistTag": "Growing Exponential Edge Cost A*",
      "comp_img": "assets/img/2026T2FN/C003_007.jpg",
      "q_img": "assets/img/2026T2FN/Q005.jpg",
      "comp_txt": "SEARCH A finite 2D plane of square shape has each side of length (D) exactly equal to 100 trillion trillion trillion trillion lightyears rounded-down to the nearest meter that is an EVEN NUMBER. Use unlimited-precision arithmetic for all operations. The plane is covered end to end by a grid of unit squares each 1m x 1m. The grid (intersection points and unit sides) forms a graph (nodes and undirected edges). Start node (S) is at the center of the plane. Goal node (G) is at the north east corner of the plane. MoveGen(X) returns neighbours in counterclockwise order [East, North, West, South]. Take h(X) as the square of the Euclidean distance. Answer the sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "What will be the cost of the path found by the A* algorithm? Use Big-O notation.",
      "accept": [
        "O(e^D)",
        "O(e**D)",
        "O(exp(D))"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "O(e^D) or O(e**D) or O(exp(D))",
      "hints": [
        "Read the edge cost carefully from the passage: k(X, Y) = e^(+|h(X) − h(Y)|) (POSITIVE exponent!), with h(X) = squared Euclidean distance to G.",
        "Write (u, v) = (D−x, D−y) so S = (D/2, D/2) and G = (0, 0). Compute |u² − (u−1)²| = 2u − 1 and sum the geometric series using the formula in the passage!"
      ],
      "steps": [
        "Step 1 — Shift coordinates relative to G = (D, D): let (u, v) = (D−x, D−y), so S = (D/2, D/2), G = (0, 0), and h(u, v) = u² + v². A 1m East step from (u, v) to (u−1, v) changes h by |u² − (u−1)²| = 2u − 1, giving edge cost k(X, Y) = e^(2u−1) (and a 1m North step costs e^(2v−1)).",
        "Step 2 — Because e^t > t for all t ≥ 0, every edge satisfies k(X, Y) = e^(|h(X)−h(Y)|) > |h(X) − h(Y)|, so h is monotone (consistent) and admissible. Therefore A* is guaranteed to return an optimal path.",
        "Step 3 — Any optimal path moves monotonically from (D/2, D/2) to (0, 0) (any detour West/South adds huge extra positive exponential edges), traversing u = D/2, ..., 1 and v = D/2, ..., 1. Using a(r^n − 1)/(r − 1) with a = e, r = e², n = D/2: total cost = 2 · e · ((e²)^(D/2) − 1)/(e² − 1) = 2e(e^D − 1)/(e² − 1).",
        "Step 4 — Dropping constant factors gives Big-O complexity O(e^D) => Official answer: O(e^D) (or O(e**D) or O(exp(D)))."
      ],
      "trap": "Writing O(e^(D²)) by substituting h(S) ~ D² directly into the exponent instead of taking the DIFFERENCE |h(X) − h(Y)| = u² − (u−1)² = 2u − 1, which is linear in D!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Step Cost & A* Optimality Guarantee",
          "prompt": "With (u,v) = (D-x, D-y), S=(D/2, D/2), G=(0,0), and h(u,v) = u^2 + v^2, moving 1m East from u to u-1 has edge cost k = e^(|Δh|) = e^(2u-1). Why is A* guaranteed to find an optimal monotonic path?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because A* always returns an optimal path even for inadmissible heuristics.",
              "ok": false
            },
            {
              "text": "Because all edge costs equal e^(D^2).",
              "ok": false
            },
            {
              "text": "Because e^t > t for all t >= 0, k(X,Y) > |h(X)-h(Y)|, making h monotone (consistent) and admissible.",
              "ok": true
            }
          ],
          "takeaway": "Monotone h guarantees A* finds the optimal monotonic path from (D/2, D/2) to (0, 0)."
        },
        {
          "label": "Part (b) · Geometric Series Exponent",
          "prompt": "Summing East and North steps for m = 1..D/2 gives 2 * Σ e^(2m-1) = 2 * e * ((e^2)^(D/2) - 1) / (e^2 - 1). Simplify (e^2)^(D/2).",
          "type": "SA",
          "accept": [
            "e^D",
            "e**D",
            "exp(D)"
          ],
          "placeholder": "e.g., e^D",
          "takeaway": "The factor 2 cancels the /2: (e^2)^(D/2) = e^D (NOT e^(D^2)!)."
        },
        {
          "label": "Part (c) · Big-O Path Cost",
          "prompt": "Dropping the constant factor 2e/(e^2 - 1) from 2e(e^D - 1)/(e^2 - 1), enter the Big-O cost of the path found by A*. (No spaces)",
          "type": "SA",
          "accept": [
            "O(e^D)",
            "O(e**D)",
            "O(exp(D))"
          ],
          "placeholder": "e.g., O(e^D)",
          "takeaway": "The difference |u^2 - (u-1)^2| = 2u-1 is linear in D, yielding Big-O cost O(e^D) => Official key: O(e^D)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-6",
      "term": "2026T2FN",
      "qnum": 6,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Exponential Cost Dominates Squared h",
      "comp_img": "assets/img/2026T2FN/C003_007.jpg",
      "q_img": "assets/img/2026T2FN/Q006.jpg",
      "comp_txt": "SEARCH A finite 2D plane of square shape has each side of length (D) exactly equal to 100 trillion trillion trillion trillion lightyears rounded-down to the nearest meter that is an EVEN NUMBER. Use unlimited-precision arithmetic for all operations. The plane is covered end to end by a grid of unit squares each 1m x 1m. The grid (intersection points and unit sides) forms a graph (nodes and undirected edges). Start node (S) is at the center of the plane. Goal node (G) is at the north east corner of the plane. MoveGen(X) returns neighbours in counterclockwise order [East, North, West, South]. Take h(X) as the square of the Euclidean distance. Answer the sub-questions based on the above problem using algorithms presented in the lectures.",
      "q_txt": "The heuristic is __________ .",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Compare |h(X) − h(Y)| against the edge cost k(X, Y) = e^(|h(X) − h(Y)|) using the elementary inequality e^t > t for all t ≥ 0.",
        "Remember: if h(G) = 0 and h(X) − h(Y) ≤ k(X, Y) on every edge (consistency/monotonicity), then h is automatically admissible everywhere."
      ],
      "steps": [
        "Step 1 — For any adjacent grid nodes X and Y, the edge cost is k(X, Y) = e^(|h(X) − h(Y)|). Since e^t > t for every real number t ≥ 0, we have |h(X) − h(Y)| < e^(|h(X) − h(Y)|) = k(X, Y).",
        "Step 2 — Concretely, along any path from X = (u, v) to G = (0, 0), every transition reducing u from m to m−1 (m = 1..u) costs e^(2m−1) > 2m − 1, and summing 2m − 1 from m = 1 to u gives exactly u² (similarly v² for the vertical transitions).",
        "Step 3 — Therefore h*(X) ≥ Σ_{m=1}^u e^(2m−1) + Σ_{m=1}^v e^(2m−1) ≥ u² + v² = h(X) for EVERY node X in the grid (with h(G) = h*(G) = 0).",
        "Step 4 — Since h(X) ≤ h*(X) everywhere, the heuristic is admissible (and even monotone/consistent) => Official answer: A (admissible)."
      ],
      "trap": "Assuming squared Euclidean distance is 'always inadmissible' because on unit-cost grids d² > d—admissibility always depends on comparing h against the problem's ACTUAL edge cost k(X, Y)!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Edge-by-Edge Inequality",
          "prompt": "On every grid edge (X, Y), k(X, Y) = e^(|h(X) - h(Y)|). Using the calculus inequality e^t > t for all t >= 0, how does |h(X) - h(Y)| compare to k(X, Y)?",
          "type": "MCQ",
          "options": [
            {
              "text": "|h(X) - h(Y)| < e^(|h(X) - h(Y)|) = k(X, Y) on every edge.",
              "ok": true
            },
            {
              "text": "|h(X) - h(Y)| > k(X, Y) whenever u >= 2.",
              "ok": false
            },
            {
              "text": "Cannot compare without knowing the numeric value of D.",
              "ok": false
            }
          ],
          "takeaway": "Edge-wise |h(X) - h(Y)| <= k(X, Y) immediately establishes consistency (monotonicity)!"
        },
        {
          "label": "Part (b) · Admissibility Verdict",
          "prompt": "Summing 2m - 1 < e^(2m-1) along any path from X=(u,v) to G=(0,0) gives h(X) = u^2 + v^2 <= h*(X) everywhere (with h(G)=0). What is the heuristic?",
          "type": "MCQ",
          "options": [
            {
              "text": "Inadmissible",
              "ok": false
            },
            {
              "text": "Admissible (Official Key: A)",
              "ok": true
            },
            {
              "text": "Admissible only for small D",
              "ok": false
            }
          ],
          "takeaway": "Always compare h against the problem's actual edge cost k(X,Y): here h is admissible (and monotone) => Official key: A."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-7",
      "term": "2026T2FN",
      "qnum": 7,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Infinite/huge state space reasoning",
      "module": "M07",
      "difficulty": "L0",
      "twistTag": "Memory-Bounded Search Acronym Recall",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q007.jpg",
      "comp_txt": "",
      "q_txt": "What is the full form of DCBSS?",
      "accept": [
        "Divide and Conquer Beam Stack Search"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "Divide and Conquer Beam Stack Search",
      "hints": [
        "This algorithm comes from Week 6 (Memory-Bounded Heuristic Search, Zhou & Hansen) alongside SMGS and DC BFHS.",
        "Decode 'DC' (path-reconstruction trick) + 'BSS' (the complete, optimal extension of Beam Search that adds a backtracking stack)."
      ],
      "steps": [
        "Step 1 — In Week 6 memory-bounded search, 'DC' stands for Divide and Conquer, which avoids storing the entire CLOSED graph in RAM by recording relay layers and recursively reconstructing optimal path segments.",
        "Step 2 — 'BSS' stands for Beam Stack Search, which turns incomplete Beam Search into an anytime, optimal algorithm by maintaining a beam stack of f-cost intervals to systematically backtrack over pruned layers.",
        "Step 3 — Combining both parts yields the exact full form => Official answer: Divide and Conquer Beam Stack Search."
      ],
      "trap": "Expanding 'BSS' as 'Best-First Stack Search' or 'Breadth-First Stack Search' instead of 'Beam Stack Search'.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T06",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T2FN-8",
      "term": "2026T2FN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Minimax value of a k-ply tree (formula)",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Even k-Ply Binary Minimax GP",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q008.jpg",
      "comp_txt": "",
      "q_txt": "GAMES Consider any k-ply game tree having MAX as root, where k is an EVEN number, and each player having exactly 2 moves at all levels except the leaf level, and the evals of the leaf nodes (from left to right) form a sequence starting from zero, incremented by 1. The minimax value is __________ . Give a precise and concise answer.",
      "accept": [
        "2((2^k)-1)/3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2((2^k)-1)/3",
      "hints": [
        "Evaluate small even values first: k = 2 (leaves 0,1,2,3) gives max(min(0,1), min(2,3)) = 2; k = 4 (leaves 0..15) gives 10; k = 6 gives 42.",
        "Derive the 2-ply recurrence V_max(k) = 2^(k−1) + V_max(k−2) with V_max(0) = 0, and sum the resulting geometric progression."
      ],
      "steps": [
        "Step 1 — Let V_max(k) be the minimax value of a k-ply binary tree with MAX at root and leaves 0, 1, ..., 2^k − 1 left-to-right. By uniform shift invariance, adding +L to every leaf adds +L to the subtree's minimax value.",
        "Step 2 — At MAX (height k), the right child exceeds the left child by +2^(k−1), so MAX always chooses right: V_max(k) = 2^(k−1) + V_min(k−1). At MIN (height k−1), the left child is smaller by 2^(k−2), so MIN always chooses left: V_min(k−1) = V_max(k−2).",
        "Step 3 — Combining yields V_max(k) = 2^(k−1) + V_max(k−2). For EVEN k, V_max(0) = 0 (and V_max(2) = 2 = 2^1), so unrolling gives 2^1 + 2^3 + 2^5 + ... + 2^(k−1) = 2 · Σ_{j=0}^{k/2 − 1} 4^j.",
        "Step 4 — Summing the GP gives 2 · (4^(k/2) − 1)/(4 − 1) = 2(2^k − 1)/3. Check: k=2 → 2, k=4 → 10 (binary 1010₂), k=6 → 42 (binary 101010₂) => Official answer: 2((2^k)-1)/3."
      ],
      "trap": "Writing the odd-k formula (2^(k+1)−1)/3 instead of the even-k formula 2(2^k−1)/3, or leaving off the factor of 2 (since the smallest term in the even-k GP is 2^1 = 2, not 2^0 = 1).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Two-Ply Recurrence & Even Base Case",
          "prompt": "Just like the odd-k case, MAX chooses right (+2^(k-1)) and MIN chooses left (+0), giving V_max(k) = 2^(k-1) + V_max(k-2). For EVEN k = 2 (leaves 0,1,2,3), compute V_max(2) = max(min(0,1), min(2,3)). (Integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "For even k, the smallest GP term is 2^1 = 2 (not 2^0 = 1!): V_max(2) = 2."
        },
        {
          "label": "Part (b) · Check k = 4",
          "prompt": "Using V_max(4) = 2^3 + V_max(2), what is the minimax value for k = 4? (Single integer)",
          "type": "SA",
          "accept": [
            "10"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "V_max(4) = 8 + 2 = 10 (binary 1010_2), and V_max(6) = 32 + 10 = 42 (101010_2)."
        },
        {
          "label": "Part (c) · Closed-Form GP Sum for Even k",
          "prompt": "Unrolling 2^1 + 2^3 + ... + 2^(k-1) = 2 * (4^(k/2) - 1)/(4 - 1) simplifies to what closed form? (No spaces)",
          "type": "SA",
          "accept": [
            "2((2^k)-1)/3",
            "2(2^k-1)/3",
            "2*(2^k-1)/3"
          ],
          "placeholder": "e.g., 2((2^k)-1)/3",
          "takeaway": "Since 4^(k/2) = 2^k, the even-k minimax value is 2((2^k)-1)/3 (check: k=2->2, k=4->10)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-9",
      "term": "2026T2FN",
      "qnum": 9,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L2",
      "twistTag": "Mid-Tree Alpha-Beta Explored Leaves",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q009.jpg",
      "comp_txt": "",
      "q_txt": "Let the AlphaBeta algorithm process the subtree with alpha=60 and beta=80, identify the leaf node(s) explored by the algorithm, and enter those nodes in the text box. Enter a comma separated list of node labels. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "A,C,F"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,C,F",
      "hints": [
        "Remember Baskaran's shapes: SQUARES = MAX, CIRCLES = MIN. Enter Root SQUARE (MAX) with α = 60, β = 80, and note the question asks for EXPLORED leaves (not pruned!).",
        "Track α-cutoffs at MIN nodes (β ≤ α) carefully—especially after M1 (MAX) finishes both N1 and F and returns its value back to Ri (MIN)!"
      ],
      "steps": [
        "Step 1 — Read the exact diagram (SQUARE = MAX, CIRCLE = MIN): Root R (MAX, α=60, β=80) has MIN children L and Ri. L has square leaves A(56), B(49). Ri has 3 children: M1 (MAX) → [N1 (MIN) → square leaves C(35), D(21), E(42); and circle leaf F(28)], plus square leaves G(14) and H(63).",
        "Step 2 — Enter L (MIN, α=60, β=80): EXPLORE A = 56 → β = min(80, 56) = 56 ≤ α = 60 ⇒ ALPHA-CUTOFF at L, pruning B(49). L returns 56 (or 60) to R (MAX); α = max(60, 56) = 60 < 80, so R continues to Ri.",
        "Step 3 — Enter Ri (MIN, α=60, β=80) → enter M1 (MAX, α=60, β=80) → enter N1 (MIN, α=60, β=80): EXPLORE C = 35 → β = min(80, 35) = 35 ≤ α = 60 ⇒ ALPHA-CUTOFF at N1, pruning D(21) and E(42). N1 returns 35 (or 60) to M1 (MAX); α = max(60, 35) = 60 < 80, so M1 MUST still visit its second child F!",
        "Step 4 — At M1 (MAX): EXPLORE F = 28 → α = max(60, 28) = 60. M1 finishes and returns max(35, 28) = 35 (fail-soft) or 60 (fail-hard) to Ri (MIN). At Ri (MIN), β = min(80, 35) = 35 ≤ α = 60 (or 60 ≤ 60) ⇒ ALPHA-CUTOFF at Ri, pruning G(14) and H(63)! Explored leaves = A, C, F => Official answer: A,C,F."
      ],
      "trap": "Skipping F (entering only 'A,C') by forgetting that N1's alpha-cutoff only prunes N1's remaining children (D, E), NOT M1's next child F—or accidentally listing PRUNED leaves (B,D,E,G,H) instead of EXPLORED leaves!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Left Subtree L (MIN, α=60, β=80)",
          "prompt": "Root R (MAX, α=60, β=80) enters MIN L over leaves A(56), B(49). Exploring A=56 sets β = min(80, 56) = 56 <= α = 60, triggering an alpha-cutoff that prunes B. Which leaf in L was EXPLORED?",
          "type": "SA",
          "accept": [
            "A"
          ],
          "placeholder": "Single letter",
          "takeaway": "Only A is explored in L; R keeps α = max(60, 56) = 60 < 80 and enters right child Ri."
        },
        {
          "label": "Part (b) · Why MAX Node M1 Still Explores F After N1's Cutoff",
          "prompt": "Inside Ri (MIN) -> M1 (MAX) -> N1 (MIN, α=60, β=80): exploring C=35 causes an alpha-cutoff at N1 (pruning D, E). Why MUST M1 still explore its second child F(28)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because F is a MAX leaf so it can never be pruned.",
              "ok": false
            },
            {
              "text": "Because Alpha-Beta cannot prune twice in the same subtree.",
              "ok": false
            },
            {
              "text": "N1 returns 35 (or 60) to MAX M1, keeping M1's α = max(60, 35) = 60 < β = 80 — N1's cutoff prunes only D and E, NOT M1's sibling F!",
              "ok": true
            }
          ],
          "takeaway": "Exploring F=28 finishes M1 (returning 35 / 60 to MIN Ri), which THEN collapses Ri (β <= 60 = α) and prunes G, H!"
        },
        {
          "label": "Part (c) · Complete List of EXPLORED Leaves",
          "prompt": "Notice the prompt asks for EXPLORED leaves (not pruned leaves!). Enter the comma-separated explored leaves in order. (No spaces)",
          "type": "SA",
          "accept": [
            "A,C,F",
            "A, C, F"
          ],
          "placeholder": "e.g., A,C,F",
          "takeaway": "Explored = A,C,F (pruned = B,D,E,G,H) => Official key: A,C,F."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-10",
      "term": "2026T2FN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "SSS* Sub-Cluster Never-Queued Leaves",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q010.jpg",
      "comp_txt": "",
      "q_txt": "Let the SSS* algorithm process the subtree with h=20, identify the leaf node(s) that never made it to the queue, and enter those nodes in the text box. (Note: when nodes have the same h-value break ties in Depth-First search order.) Enter a comma separated list of node labels. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "F,G,H"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "F,G,H",
      "hints": [
        "Start sub-cluster expansion with ONLY (Root, LIVE, 20) in Q — no pre-built initial cluster. Remember: LIVE MAX pushes ALL its children to Q (so they DO enter Q!), whereas LIVE MIN pushes only its FIRST child.",
        "Notice the question asks which leaves NEVER MADE IT TO THE QUEUE (not which leaves were never solved!). Check whether D and E entered Q when MAX node L2 expanded!"
      ],
      "steps": [
        "Step 1 — Read the exact diagram (SQUARE = MAX, CIRCLE = MIN): Root R (MAX) has MIN children L and Ri. L has two MAX children: L1 → circle leaves A(12), B(42) and L2 → circle leaves C(54), D(18), E(36). Ri has three square leaves: F(24), G(48), H(30).",
        "Step 2 — Start Q = [(R, L, 20)]. Pop (R, L, 20) (MAX) → push (L, L, 20), (Ri, L, 20). DFS tie-break pops (L, L, 20) (MIN) → push first child (L1, L, 20). Pop (L1, L, 20) (MAX) → push BOTH (A, L, 20) and (B, L, 20) [A, B queued!].",
        "Step 3 — Pop (A, L, 20) → push (A, S, min(20,12)=12). Next highest h=20 pops (B, L, 20) → push (B, S, min(20,42)=20). Pop (B, S, 20) (child of MAX L1) → push (L1, S, 20) and purge (A, S, 12). Pop (L1, S, 20) (child of MIN L) → push next sibling (L2, L, 20).",
        "Step 4 — Pop (L2, L, 20) (MAX) → push ALL three children (C, L, 20), (D, L, 20), (E, L, 20) [so C, D, E ALL entered Q!]. Pop (C, L, 20) → (C, S, min(20,54)=20) → pops and solves MAX L2 → purges D, E → solves MIN L → solves MAX R and purges (Ri, L, 20) before Ri is ever expanded! Thus F, G, H NEVER entered the queue => Official answer: F,G,H."
      ],
      "trap": "Two classic traps: (1) writing 'G,H' by assuming F was pre-loaded in an initial cluster (Discourse #52–#53, #62: sub-cluster expansion starts from (R, L, 20), so Ri is never expanded!), or (2) including 'D,E' even though D and E DID enter the queue as LIVE when MAX L2 expanded!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Tracing Left-Left MAX Node L1",
          "prompt": "From Q = [(R, L, 20)], R pushes L & Ri; DFS pops MIN L -> pushes L1 -> MAX L1 pushes BOTH A and B into Q. A(12) becomes (A, S, 12), then B(42) becomes (B, S, 20) and solves L1, purging A and pushing right sibling L2. Did A and B enter Q?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — MAX L1 queued both (A, L, 20) and (B, L, 20) before L1 was solved.",
              "ok": true
            },
            {
              "text": "No — only A entered Q.",
              "ok": false
            },
            {
              "text": "No — neither A nor B entered Q.",
              "ok": false
            }
          ],
          "takeaway": "Both A and B entered Q; next (L1, S, 20) triggers MIN L to queue its right sibling (L2, L, 20)."
        },
        {
          "label": "Part (b) · Tracing Left-Right MAX Node L2 (Crucial Trap!)",
          "prompt": "When (L2, L, 20) (a MAX node with leaves C(54), D(18), E(36)) is popped, SSS* pushes ALL three children (C, L, 20), (D, L, 20), (E, L, 20) onto Q before C(54) pops and solves L2 -> L -> R. Did D and E make it to the queue?",
          "type": "MCQ",
          "options": [
            {
              "text": "NO — C solved L2 before D and E were queued.",
              "ok": false
            },
            {
              "text": "YES — D and E DID enter the queue as LIVE when MAX L2 expanded (they were purged later, NOT never-queued!).",
              "ok": true
            },
            {
              "text": "Only D entered the queue.",
              "ok": false
            }
          ],
          "takeaway": "Always distinguish 'queued-then-purged' (D, E) from 'never made it to the queue'!"
        },
        {
          "label": "Part (c) · Leaves That NEVER Entered the Queue",
          "prompt": "When (L, S, 20) solves MAX R, (Ri, L, 20) is purged BEFORE Ri is ever expanded. Enter the comma-separated leaves under Ri that never entered Q. (No spaces)",
          "type": "SA",
          "accept": [
            "F,G,H",
            "F, G, H"
          ],
          "placeholder": "e.g., F,G,H",
          "takeaway": "Sub-cluster expansion starts at (R,L,20), so Ri never expands and F,G,H never enter Q => Official key: F,G,H."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-11",
      "term": "2026T2FN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AO* Time-Ordered S Propagation",
      "comp_img": "assets/img/2026T2FN/C011_012.jpg",
      "q_img": "assets/img/2026T2FN/Q011.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into subproblems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node displays its heuristic cost, but primitive nodes (double border) display the actual cost. Primitive nodes attain SOLVED status when their parent is expanded, so primitive nodes are never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "For each node expanded by AO* algorithm, determine the value assigned/propagated to the start node S. Enter the values of S in the time order, in the order it was updated. Enter a comma separated list of integers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS.",
      "accept": [
        "16,36,40,42",
        "16,36,38,42"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "16,36,40,42 or 16,36,38,42",
      "hints": [
        "Every edge costs 2 units; AND hyperarcs sum (child + 2) across all children in the arc. Check the exact AND arcs in the FN diagram: S → (A AND B) OR C; C → (F AND G); F → (I AND J).",
        "Record ONLY the updated values of S after EACH node expansion (exclude S's initial t=0 value of 20)."
      ],
      "steps": [
        "Step 1 — Read the exact FN DAG (edge cost = 2; primitives double-bordered: H=20, I=10, J=10; non-primitives: S=20, A=24, B=22, C=14, D=16, E=10, F=20, G=10): S → (A AND B) OR C; A → D OR E; B → E OR I OR F; C → (F AND G); D → H; E → H OR I; F → (I AND J); G → J.",
        "Step 2 — Expansion 1 (expand S): AND branch (A, B) costs (24+2) + (22+2) = 50; OR branch C costs 14 + 2 = 16. Best branch is C ⇒ S updated to 16.",
        "Step 3 — Expansion 2 (expand C): AND branch (F, G) costs (20+2) + (10+2) = 34 ⇒ C = 34 ⇒ S updated to 34 + 2 = 36 (still < 50, so best branch stays C). Unsolved AND children of C are F(20) and G(10); Tie-breaker 2 picks highest cost: F(20).",
        "Step 4 — Expansion 3 (expand F): AND branch (I, J) has primitives I=10, J=10 ⇒ F = (10+2) + (10+2) = 24 (SOLVED) ⇒ C = (24+2) + (10+2) = 38 ⇒ S updated to 38 + 2 = 40 (still < 50).",
        "Step 5 — Expansion 4 (expand G): primitive J=10 ⇒ G = 10 + 2 = 12 (SOLVED) ⇒ C = (24+2) + (12+2) = 40 (SOLVED) ⇒ S updated to 40 + 2 = 42 (SOLVED, terminates!). (Expanding G before F yields 16,36,38,42, also accepted.) => Official answer: 16,36,40,42 (or 16,36,38,42)."
      ],
      "trap": "Prepending S's initial heuristic value 20 ('20,16,36,40,42'), or forgetting to add +2 per edge (+4 total) on the AND arcs (A,B), (F,G), and (I,J).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Expansion 1 (Root S)",
          "prompt": "In the FN DAG (edge cost c = 2), S -> (A=24 AND B=22) costs (24+2)+(22+2) = 50, while S -> C(14) costs 14+2 = 16. What is S's value after Expansion 1? (Integer)",
          "type": "SA",
          "accept": [
            "16"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Best branch is C (16 < 50), so S's first updated value is 16 (excluding initial h(S)=20)."
        },
        {
          "label": "Part (b) · Expansion 2 (Node C) & Tie-Breaker",
          "prompt": "Expanding C gives AND-branch (F=20, G=10) costing (20+2)+(10+2) = 34, updating S = 34+2 = 36 (< 50). By Tie-breaker 2 (highest-cost unexpanded AND-child), which child of C expands next?",
          "type": "SA",
          "accept": [
            "F"
          ],
          "placeholder": "F or G",
          "takeaway": "S updates to 36, and F(20) > G(10) expands third."
        },
        {
          "label": "Part (c) · Expansions 3 & 4 — Full S-Update Sequence",
          "prompt": "Exp 3 on F -> (I=10, J=10) sets F=24 (SOLVED) -> C=38 -> S=40. Exp 4 on G -> J=10 sets G=12 (SOLVED) -> C=40 (SOLVED) -> S=42 (SOLVED). Enter S's 4 update values in time order. (No spaces)",
          "type": "SA",
          "accept": [
            "16,36,40,42",
            "16,36,38,42"
          ],
          "placeholder": "e.g., 16,36,40,42",
          "takeaway": "S sequence is 16,36,40,42 (or 16,36,38,42 if expanding G before F — both officially accepted)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-12",
      "term": "2026T2FN",
      "qnum": 12,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Inadmissible h Hides Cheaper (A∧B) Branch",
      "comp_img": "assets/img/2026T2FN/C011_012.jpg",
      "q_img": "assets/img/2026T2FN/Q012.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into subproblems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node displays its heuristic cost, but primitive nodes (double border) display the actual cost. Primitive nodes attain SOLVED status when their parent is expanded, so primitive nodes are never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "Did AO* return the optimal solution for the given problem?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compare AO*'s returned cost of 42 (via S → C) against the TRUE minimum cost of the unexpanded branch S → (A AND B).",
        "Compute true optimal costs bottom-up from primitives H=20, I=10, J=10 for E, A, and B (edge cost = 2)."
      ],
      "steps": [
        "Step 1 — In Q11, AO* solved S along branch C → (F → (I, J), G → J) with total cost 42, never expanding A or B because their initial heuristic cost was (24+2) + (22+2) = 50 > 42.",
        "Step 2 — Compute true optimal costs on the left side bottom-up from H=20, I=10 (edge cost = 2): E = min(H+2, I+2) = min(22, 12) = 12; D = H+2 = 22.",
        "Step 3 — Thus A = min(D+2, E+2) = min(24, 14) = 14 (whereas h(A) = 24 > 14, inadmissible!) and B = min(E+2, I+2, F+2) = min(14, 12, 26) = 12 (whereas h(B) = 22 > 12, inadmissible!).",
        "Step 4 — Therefore the true cost of S → (A AND B) is (14+2) + (12+2) = 30 < 42. Because the inadmissible estimates on A and B prevented AO* from switching to (A AND B), AO* did NOT return the optimal solution => Official answer: B (No)."
      ],
      "trap": "Seeing that h(C)=14, h(F)=20, h(G)=10 along the explored branch are all admissible (≤ h*) and concluding the whole heuristic is admissible—inadmissibility on the UNEXPLORED nodes A and B is precisely what causes AO* to miss the cost-30 optimal solution!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · True Bottom-Up Costs on Unexplored Left Side",
          "prompt": "From primitives H=20 and I=10 (edge cost c = 2), compute E = min(H+2, I+2) = 12 and D = H+2 = 22. Then what are the true optimal costs of A = min(D+2, E+2) and B = min(E+2, I+2, F+2)? (Format: A,B)",
          "type": "SA",
          "accept": [
            "14,12",
            "14, 12"
          ],
          "placeholder": "e.g., 14,12",
          "takeaway": "True costs A=14 and B=12 are far below their inadmissible heuristics h(A)=24, h(B)=22!"
        },
        {
          "label": "Part (b) · True Cost of S -> (A AND B)",
          "prompt": "With A*=14, B*=12, and c = 2 per edge, compute the true cost of S -> (A AND B). (Single integer)",
          "type": "SA",
          "accept": [
            "30"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "(14+2) + (12+2) = 30, strictly cheaper than AO*'s returned cost of 42."
        },
        {
          "label": "Part (c) · Optimality Verdict",
          "prompt": "Even though h(C), h(F), h(G) along the explored branch were admissible, h(A)=24 and h(B)=22 hid the cost-30 optimal solution. Did AO* return the optimal solution?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — 42 is optimal because 42 < 50.",
              "ok": false
            },
            {
              "text": "Yes — admissibility along the explored branch guarantees optimality.",
              "ok": false
            },
            {
              "text": "No (Official Key: B) — inadmissible estimates on unexplored nodes A and B masked the cost-30 solution.",
              "ok": true
            }
          ],
          "takeaway": "Overestimates on UNEXPLORED branches cause AO* to miss optimal solutions => Official key: B."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-13",
      "term": "2026T2FN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Option-less Rete Net Conflict Set",
      "comp_img": "assets/img/2026T2FN/C013_015.jpg",
      "q_img": "assets/img/2026T2FN/Q013.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "Identify the rule-data tuples in the conflict-set. Enter one rule data tuple from the conflict-set as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R1,203,205,206",
        "R2,201,202,204",
        "R4,203,205"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R1,203,205,206 or R2,201,202,204 or R4,203,205",
      "hints": [
        "Route WMEs 201..206 through ALL matching Alpha nodes A1..A17 — note that WME 203 (Locality, pno=1A, class=MIG, bus-stop=YES) matches BOTH A10→A16 AND A12!",
        "Join on equal ^pno at B1→R1 (A7,A8,A16), B2→R2 (A13,A15,A17), B3→R3 (A14,A9,A16), and B4→R4 (A8,A12)."
      ],
      "steps": [
        "Step 1 — Route all 6 WMEs through the FN Alpha net: 201 (Amenity, pno=2B, parking=YES, lift=YES, gym=YES) → A1,A4,A7,A13,A14; 202 (Locality, pno=2B, class=HIG, mall=YES, bus-stop=YES) → A3,A6,A11,A12,A17; 203 (Locality, pno=1A, class=MIG, bus-stop=YES) → A3,A6,A10,A12,A16; 204 (Property, pno=2B, layout=3BHK, floor=42) → A2,A5,A9,A15; 205 (Property, pno=1A, layout=1BHK, floor=1) → A2,A5,A8; 206 (Amenity, pno=1A, parking=YES, heating=YES) → A1,A4,A7.",
        "Step 2 — Check Beta joins (equal ^pno): B1→R1 needs (A7, A8, A16): 206(1A) ∈ A7, 205(1A) ∈ A8, 203(1A) ∈ A16 → match on pno=1A ⇒ tuple R1,203,205,206.",
        "Step 3 — B2→R2 needs (A13, A15, A17): 201(2B) ∈ A13, 204(2B) ∈ A15 (3BHK, floor=42>10), 202(2B) ∈ A17 (HIG, mall=YES) → match on pno=2B ⇒ tuple R2,201,202,204. B3→R3 needs (A14, A9, A16): A9={204(2B)} vs A16={203(1A)} → pno mismatch ⇒ no match.",
        "Step 4 — B4→R4 needs (A8, A12): 205(1A) ∈ A8 and 203(1A) ∈ A12 (bus-stop=YES) → match on pno=1A ⇒ tuple R4,203,205. Conflict set = {R1,203,205,206 ; R2,201,202,204 ; R4,203,205} => Official answer: R1,203,205,206 or R2,201,202,204 or R4,203,205."
      ],
      "trap": "Missing R4,203,205 by forgetting that WME 203 (^bus-stop YES) fans out into BOTH A10→A16 AND A12, or missing R1,203,205,206 by thinking WME 206's extra '^heating YES' attribute blocks A7.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Beta Joins B1 (R1) and B2 (R2)",
          "prompt": "In the FN Alpha net, B1(R1) joins A7={201(2B),206(1A)}, A8={205(1A)}, A16={203(1A)} on pno=1A, while B2(R2) joins A13={201(2B)}, A15={204(2B)}, A17={202(2B)} on pno=2B. Write the R2 tuple with ascending timestamps. (No spaces)",
          "type": "SA",
          "accept": [
            "R2,201,202,204"
          ],
          "placeholder": "e.g., R2,201,202,204",
          "takeaway": "B1 matches R1,203,205,206 (pno=1A) and B2 matches R2,201,202,204 (pno=2B); B3 fails pno mismatch (2B vs 1A)."
        },
        {
          "label": "Part (b) · Catching Fan-Out Tuple B4 (R4)",
          "prompt": "WME 203 (Locality, pno=1A, class=MIG, bus-stop=YES) fans out into BOTH A10->A16 AND A12 (bus-stop=YES)! Joining A8={205(1A)} with A12={202(2B), 203(1A)} yields what R4 tuple? (No spaces)",
          "type": "SA",
          "accept": [
            "R4,203,205"
          ],
          "placeholder": "e.g., R4,203,205",
          "takeaway": "Always check fan-out branches: WME 203 also satisfies A12, creating the 3rd tuple R4,203,205."
        },
        {
          "label": "Part (c) · Enter One Valid Conflict-Set Tuple",
          "prompt": "Enter any ONE of the 3 verified conflict-set tuples (rule name + ascending timestamps, no spaces).",
          "type": "SA",
          "accept": [
            "R1,203,205,206",
            "R2,201,202,204",
            "R4,203,205"
          ],
          "placeholder": "e.g., R1,203,205,206",
          "takeaway": "Complete FN conflict set = {R1,203,205,206 ; R2,201,202,204 ; R4,203,205} — any one is accepted."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-14",
      "term": "2026T2FN",
      "qnum": 14,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Specificity Tie-Break: Tests vs #WMEs",
      "comp_img": "assets/img/2026T2FN/C013_015.jpg",
      "q_img": "assets/img/2026T2FN/Q014.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity as the conflict resolution strategy then which rule-data tuple(s) will qualify? Enter one rule data tuple as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R2,201,202,204"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R2,201,202,204",
      "hints": [
        "In Q13's conflict set {R1,203,205,206 ; R2,201,202,204 ; R4,203,205}, BOTH R1 and R2 match 3 WMEs — so do NOT stop at counting WMEs!",
        "Count the total number of LHS attribute/Alpha tests along all input paths of R1 versus R2."
      ],
      "steps": [
        "Step 1 — From Q13, the conflict set has three tuples: R1,203,205,206 (3 WMEs), R2,201,202,204 (3 WMEs), and R4,203,205 (2 WMEs). R4 has only 6 Alpha tests (A2→A5→A8 [3], A3→A6→A12 [3]) and is immediately eliminated.",
        "Step 2 — Count Alpha tests for R1 (B1 joins A7, A8, A16): A1→A4→A7 [3 tests: Amenity, pno, parking=YES] + A2→A5→A8 [3 tests: Property, pno, layout=1BHK] + A3→A6→A10→A16 [4 tests: Locality, pno, class=MIG, bus-stop=YES] = 10 total Alpha tests (4 attribute-value tests).",
        "Step 3 — Count Alpha tests for R2 (B2 joins A13, A15, A17): A1→A4→A7→A13 [4 tests: Amenity, pno, parking=YES, lift=YES] + A2→A5→A9→A15 [4 tests: Property, pno, layout=3BHK, floor>10] + A3→A6→A11→A17 [4 tests: Locality, pno, class=HIG, mall=YES] = 12 total Alpha tests (6 attribute-value tests).",
        "Step 4 — Because 12 > 10 (6 attribute tests vs 4), R2,201,202,204 is strictly the unique Specificity winner => Official answer: R2,201,202,204."
      ],
      "trap": "Counting only the number of matched WMEs (3 for R1 vs 3 for R2) and wrongly thinking R1 and R2 tie on Specificity—Specificity counts total condition tests in the LHS (depth of Alpha paths: 12 vs 10)!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Breaking the 3-WME Tie Between R1 and R2",
          "prompt": "Both R1 and R2 match 3 WMEs (R4 has only 2 WMEs / 6 Alpha tests). Counting total Alpha tests along root-to-leaf paths: R1 has 3 + 3 + 4 = 10 tests, while R2 (A13, A15, A17) has 4 + 4 + 4 tests. Enter R2's total Alpha test count. (Integer)",
          "type": "SA",
          "accept": [
            "12"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Specificity counts total LHS condition tests (12 > 10), NOT merely the number of matched WMEs (3 vs 3)!"
        },
        {
          "label": "Part (b) · Specificity Winner Tuple",
          "prompt": "Since R2 is uniquely most specific (12 tests vs 10 for R1 and 6 for R4), enter the full winning rule-data tuple with ascending timestamps. (No spaces)",
          "type": "SA",
          "accept": [
            "R2,201,202,204"
          ],
          "placeholder": "e.g., R2,201,202,204",
          "takeaway": "R2,201,202,204 uniquely wins Specificity => Official key: R2,201,202,204."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-15",
      "term": "2026T2FN",
      "qnum": 15,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Rete Recency Conflict Resolution",
      "comp_img": "assets/img/2026T2FN/C013_015.jpg",
      "q_img": "assets/img/2026T2FN/Q015.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of properties is shown in the figure. The labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3, B4 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. Run the Rete algorithm for the Working Memory shown below, the WMEs are in timestamp order. Assume that WMEs reside at appropriate Alpha nodes, and the Beta nodes point to WMEs residing in Alpha nodes. For each WME identify its location (node label) in the Rete Net, and prepare the conflict set for the first cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Recency as the conflict resolution strategy then which rule-data tuple(s) will qualify? Enter one rule data tuple as a comma separated list in the text box: rule name followed by timestamps in ascending order. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: R9,201,202,203,204",
      "accept": [
        "R1,203,205,206"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "R1,203,205,206",
      "hints": [
        "Take the exact three tuples in Q13's conflict set: R1,203,205,206 ; R2,201,202,204 ; R4,203,205.",
        "Compare their largest timestamps first, and format the winning tuple with timestamps in ASCENDING order."
      ],
      "steps": [
        "Step 1 — List the conflict set from Q13 with each tuple's timestamps sorted newest-first for Recency: R1 → [206, 205, 203]; R4 → [205, 203]; R2 → [204, 202, 201].",
        "Step 2 — Compare the highest timestamp across all three tuples: 206 (in R1) > 205 (in R4) > 204 (in R2).",
        "Step 3 — Therefore R1,203,205,206 uniquely wins under Recency (note that R2 won Specificity in Q14, whereas R1 wins Recency here!).",
        "Step 4 — Write the rule name followed by timestamps in ascending order without spaces => Official answer: R1,203,205,206."
      ],
      "trap": "Entering only '206' (the WME timestamp) instead of the full rule-data tuple, or sorting timestamps descending ('R1,206,205,203') instead of ascending.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compare Newest Timestamps Across All Three Tuples",
          "prompt": "Sort each Q13 tuple newest-first: R1 -> [206,205,203], R4 -> [205,203], R2 -> [204,202,201]. Which rule has the strictly highest WME timestamp (206)?",
          "type": "SA",
          "accept": [
            "R1"
          ],
          "placeholder": "R1, R2, or R4",
          "takeaway": "206 > 205 > 204 means R1 wins Recency (notice R2 won Specificity while R1 wins Recency!)."
        },
        {
          "label": "Part (b) · Formatted Recency Winner Tuple",
          "prompt": "Write the winning R1 tuple with timestamps in ASCENDING order, comma-separated, NO SPACES.",
          "type": "SA",
          "accept": [
            "R1,203,205,206"
          ],
          "placeholder": "e.g., R1,203,205,206",
          "takeaway": "Never submit only '206' or descending order — output R1,203,205,206."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-16",
      "term": "2026T2FN",
      "qnum": 16,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Goal Stack Planning: stack analysis",
      "module": "M10",
      "difficulty": "L2",
      "twistTag": "Mid-Flight GSP Stack Reverse-Eng",
      "comp_img": "assets/img/2026T2FN/C016_017.jpg",
      "q_img": "assets/img/2026T2FN/Q016.jpg",
      "comp_txt": "GOAL STACK PLANNING The domain description of Blocks World with a single one-armed robot is given below. Tie-breaker 1: Treat the goal description, preconditions and effects as lists that are accessed from left to right. Tie-breaker 2: When list elements are pushed one by one to a stack, the last element in the list will be at the top of the stack. The GSP stack shown below grows downwards, so the last line is the top of the stack, it shows the first three actions pushed and no other action has been pushed/popped yet, and the plan is currently empty. Analyze the stack, determine the three actions and then answer the sub-questions.",
      "q_txt": "After ACTION-2 is pushed to the stack, determine the propositions in the current state that caused ACTION-3 to be pushed to the stack. Enter those propositions (in sorted order) in the text box. Enter NIL or enter a comma separated list of propositions in alphabetical order. NO SPACES, TABS OR EXTRANEOUS CHARACTERS. Answer format: armEmpty,clear(X),holding(X),on(X,Y),onTable(X)",
      "accept": [
        "clear(D),on(D,C)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "clear(D),on(D,C)",
      "hints": [
        "Identify ACTION-1, ACTION-2, and ACTION-3 from the precondition sets pushed immediately below them on the stack.",
        "Under Tie-breakers 1 & 2, {armEmpty, clear(D), on(D,C)} was pushed element-by-element with on(D,C) at the top. Which elements popped cleanly as TRUE before armEmpty triggered ACTION-3?"
      ],
      "steps": [
        "Step 1 — Read the 10-line FN GSP stack (bottom to top): (1) {on(A,B), on(B,C)}, (2) on(A,B), (3) ACTION-1, (4) {holding(B), clear(C)}, (5) holding(B), (6) ACTION-2, (7) {armEmpty, clear(D), on(D,C)}, (8) ACTION-3, (9) {holding(A)}, (10) holding(A). Plan is empty, so current state = initial state.",
        "Step 2 — Deduce the three actions: ACTION-1 = Stack(B,C) (for on(B,C)); ACTION-2 = Unstack(D,C) (for clear(C), preconditions {armEmpty, clear(D), on(D,C)}); ACTION-3 = Putdown(A) (for armEmpty, precondition {holding(A)}).",
        "Step 3 — After ACTION-2 = Unstack(D,C) was pushed, GSP pushed {armEmpty, clear(D), on(D,C)} and then armEmpty, clear(D), on(D,C) left-to-right (putting on(D,C) at top). Because on(D,C) and clear(D) are both gone from the stack without spawning sub-actions, BOTH on(D,C) and clear(D) must be TRUE in the current state.",
        "Step 4 — Their popping uncovered armEmpty, which was FALSE in the current state and thus caused ACTION-3 = Putdown(A) to be pushed. Sorting alphabetically => Official answer: clear(D),on(D,C)."
      ],
      "trap": "Including 'armEmpty' (wrong: armEmpty is FALSE in the current state!) or writing 'holding(A)' (wrong: per Baskaran Discourse #69/#82, holding(A) was pushed BY ACTION-3, it did not cause ACTION-3 to be pushed!).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T12",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Decode ACTION-2 and ACTION-3 From the FN Stack",
          "prompt": "In the 10-line FN stack, ACTION-2 sits beneath {armEmpty, clear(D), on(D,C)} (achieving clear(C)) and ACTION-3 sits beneath {holding(A)} (achieving armEmpty). Identify ACTION-2 and ACTION-3.",
          "type": "MCQ",
          "options": [
            {
              "text": "ACTION-2 = Unstack(D,C) and ACTION-3 = Putdown(A)",
              "ok": true
            },
            {
              "text": "ACTION-2 = Stack(D,C) and ACTION-3 = Pickup(A)",
              "ok": false
            },
            {
              "text": "ACTION-2 = Unstack(B,C) and ACTION-3 = Putdown(D)",
              "ok": false
            }
          ],
          "takeaway": "ACTION-1 = Stack(B,C), ACTION-2 = Unstack(D,C), ACTION-3 = Putdown(A)."
        },
        {
          "label": "Part (b) · Identify the Uncovered FALSE Precondition",
          "prompt": "GSP pushed armEmpty, clear(D), on(D,C) left-to-right (putting on(D,C) on top). Both on(D,C) and clear(D) vanished cleanly without sub-actions, exposing the FALSE subgoal that caused Putdown(A) to be pushed. Which subgoal was FALSE?",
          "type": "SA",
          "accept": [
            "armEmpty"
          ],
          "placeholder": "e.g., armEmpty",
          "takeaway": "armEmpty is FALSE in the current state (and holding(A) was pushed BY ACTION-3, not before it!)."
        },
        {
          "label": "Part (c) · Current-State Propositions Causing ACTION-3",
          "prompt": "Enter the two TRUE current-state propositions whose clean popping uncovered armEmpty and caused ACTION-3 to be pushed (alphabetical, no spaces).",
          "type": "SA",
          "accept": [
            "clear(D),on(D,C)"
          ],
          "placeholder": "e.g., clear(D),on(D,C)",
          "takeaway": "Sorting clear(D) and on(D,C) alphabetically yields Official key: clear(D),on(D,C)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-17",
      "term": "2026T2FN",
      "qnum": 17,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Goal Stack Planning: stack analysis",
      "module": "M10",
      "difficulty": "L2",
      "twistTag": "GSP Two-Action Popping Cascade",
      "comp_img": "assets/img/2026T2FN/C016_017.jpg",
      "q_img": "assets/img/2026T2FN/Q017.jpg",
      "comp_txt": "GOAL STACK PLANNING The domain description of Blocks World with a single one-armed robot is given below. Tie-breaker 1: Treat the goal description, preconditions and effects as lists that are accessed from left to right. Tie-breaker 2: When list elements are pushed one by one to a stack, the last element in the list will be at the top of the stack. The GSP stack shown below grows downwards, so the last line is the top of the stack, it shows the first three actions pushed and no other action has been pushed/popped yet, and the plan is currently empty. Analyze the stack, determine the three actions and then answer the sub-questions.",
      "q_txt": "Determine the proposition(s) in the current state that will trigger the popping of ACTION-3 and ACTION-2 in that order. Enter those propositions (in sorted order) in the text box. Enter NIL or enter a comma separated list of propositions in alphabetical order. NO SPACES, TABS OR EXTRANEOUS CHARACTERS. Answer format: armEmpty,clear(X),holding(X),on(X,Y),onTable(X)",
      "accept": [
        "holding(A)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "holding(A)",
      "hints": [
        "Notice FN asks for popping ONLY ACTION-3 and ACTION-2 (not ACTION-1!) — because holding(B) still sits on the stack below ACTION-2.",
        "Check which single proposition at the very top of the stack, if true in the current state, unlocks Putdown(A) and then Unstack(D,C)."
      ],
      "steps": [
        "Step 1 — From Q16, the stack from top down is: holding(A) → {holding(A)} → ACTION-3 (Putdown(A)) → {armEmpty, clear(D), on(D,C)} → ACTION-2 (Unstack(D,C)) → holding(B) → ..., and clear(D), on(D,C) are already known to be TRUE in the current state.",
        "Step 2 — If holding(A) is TRUE in the current state, the top subgoal holding(A) pops, {holding(A)} pops, and ACTION-3 = Putdown(A) pops and executes (deleting holding(A), adding armEmpty and onTable(A)).",
        "Step 3 — Immediately below ACTION-3 is {armEmpty, clear(D), on(D,C)}: armEmpty is now true (just added by Putdown(A)) and clear(D), on(D,C) were already true, so the compound precondition pops and ACTION-2 = Unstack(D,C) pops and executes (adding clear(C) and holding(D)).",
        "Step 4 — Execution pauses at holding(B) (still false, so ACTION-1 does not pop yet). Thus the single current-state trigger proposition for popping ACTION-3 and ACTION-2 in order is holding(A) => Official answer: holding(A)."
      ],
      "trap": "Entering 'armEmpty,clear(D),holding(A),on(D,C)' (like Discourse #34): armEmpty is NOT even in the current state (it is produced by Putdown(A)!), and clear(D), on(D,C) were already checked in Q16—only holding(A) triggers the popping cascade.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T12",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Single Top-of-Stack Trigger Proposition",
          "prompt": "From top down, the stack is: holding(A) -> {holding(A)} -> ACTION-3 (Putdown(A)) -> {armEmpty, clear(D), on(D,C)} -> ACTION-2 (Unstack(D,C)) -> holding(B). Which current-state proposition triggers ACTION-3 to pop?",
          "type": "SA",
          "accept": [
            "holding(A)"
          ],
          "placeholder": "e.g., holding(A)",
          "takeaway": "If holding(A) is true in the current state, Putdown(A) executes and produces armEmpty."
        },
        {
          "label": "Part (b) · Cascade Through ACTION-2 (Pausing at holding(B))",
          "prompt": "Once Putdown(A) adds armEmpty, why does ACTION-2 = Unstack(D,C) immediately pop next without needing armEmpty in the initial current state?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because Unstack(D,C) does not require armEmpty.",
              "ok": false
            },
            {
              "text": "Putdown(A) just added armEmpty, while clear(D) and on(D,C) were already true; execution then pauses at holding(B), so holding(A) alone is the trigger.",
              "ok": true
            },
            {
              "text": "Because armEmpty must also be included in the current-state trigger list.",
              "ok": false
            }
          ],
          "takeaway": "Do NOT list armEmpty, clear(D), on(D,C) — only holding(A) triggers the popping cascade => Official key: holding(A)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-18",
      "term": "2026T2FN",
      "qnum": 18,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Mid-Flight GraphPlan Pk→Ak+1 Mutex Filter",
      "comp_img": "assets/img/2026T2FN/C018_019.jpg",
      "q_img": "assets/img/2026T2FN/Q018.jpg",
      "comp_txt": "GRAPH-PLAN The domain description of Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in flight constructing the planning graph (P0, A1, P1, A2, P2, ...); the propositions and mutex pairs in k-th propositional layer (Pk) are provided.",
      "q_txt": "Find the applicable actions in layer k+1? Enter one of the applicable actions in the text box.",
      "accept": [
        "Putdown(A)",
        "Putdown(D)",
        "Pickup(D)",
        "Stack(A,B)",
        "Stack(A,D)",
        "Stack(D,A)",
        "Stack(D,B)",
        "Unstack(A,B)",
        "Unstack(D,A)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "Putdown(A) or Putdown(D) or Pickup(D) or Stack(A,B) or Stack(A,D) or Stack(D,A) or Stack(D,B) or Unstack(A,B) or Unstack(D,A)",
      "hints": [
        "An action enters A_(k+1) iff all its preconditions are in P_k AND no two of its preconditions are connected by a dotted mutex edge in the P_k mutex diagram.",
        "Compare carefully with AN: in FN, on(D,A) is in P_k AND (clear(B), holding(D)) is NOT a mutex edge!"
      ],
      "steps": [
        "Step 1 — Read FN P_k (11 props): {armEmpty, holding(A), holding(D), clear(A), clear(B), clear(D), on(A,B), on(B,C), on(D,A), onTable(C), onTable(D)}. Read the 12 mutex edges in the P_k mutex graph: clear(B) mutex with {armEmpty, on(A,B), onTable(D), on(D,A)}; clear(A) mutex with {on(D,A)}; onTable(D) mutex with {on(D,A)}; holding(A) mutex with {armEmpty, on(A,B), onTable(D), on(D,A)}; holding(D) mutex with {onTable(D), on(D,A)}.",
        "Step 2 — List all operators (X ≠ Y) whose preconditions are subsets of P_k: Pickup(D), Putdown(A), Putdown(D), Unstack(A,B), Unstack(B,C), Unstack(D,A), Stack(A,B), Stack(A,D), Stack(D,A), Stack(D,B) — 10 candidates total.",
        "Step 3 — Filter by P_k mutexes: Unstack(B,C) {armEmpty, clear(B), on(B,C)} is BLOCKED because (armEmpty, clear(B)) is mutex! Check the tricky ones: Stack(D,B) {holding(D), clear(B)} is ALLOWED (no edge between holding(D) and clear(B)!); Unstack(D,A) {armEmpty, clear(D), on(D,A)} is ALLOWED (on(D,A) is mutex with clear(A), NOT clear(D)!).",
        "Step 4 — All 9 remaining actions are applicable in A_(k+1): Putdown(A), Putdown(D), Pickup(D), Stack(A,B), Stack(A,D), Stack(D,A), Stack(D,B), Unstack(A,B), Unstack(D,A) => Official answer: any one of these 9 actions."
      ],
      "trap": "Entering Unstack(B,C) without checking the mutex edge (armEmpty, clear(B)), or misreading the (clear(A), on(D,A)) mutex as blocking Unstack(D,A) (which needs clear(D), not clear(A)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Precondition-Subset Candidates in FN P_k",
          "prompt": "FN P_k has 11 propositions (including on(D,A) in addition to AN's 10), giving 10 subset candidates: Pickup(D), Putdown(A), Putdown(D), Unstack(A,B), Unstack(B,C), Unstack(D,A), Stack(A,B), Stack(A,D), Stack(D,A), Stack(D,B). Which ONE candidate is blocked by a mutex edge?",
          "type": "SA",
          "accept": [
            "Unstack(B,C)"
          ],
          "placeholder": "e.g., Unstack(B,C)",
          "takeaway": "Unstack(B,C) needs {armEmpty, clear(B), on(B,C)}, and (armEmpty, clear(B)) is mutex in P_k!"
        },
        {
          "label": "Part (b) · Verify the Two Tricky Surviving Actions",
          "prompt": "Why are Stack(D,B) {holding(D), clear(B)} and Unstack(D,A) {armEmpty, clear(D), on(D,A)} BOTH allowed in FN A_(k+1)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Actually Stack(D,B) is blocked in FN just like in AN.",
              "ok": false
            },
            {
              "text": "Because Stack and Unstack never check mutexes in FN.",
              "ok": false
            },
            {
              "text": "FN has NO mutex edge between holding(D) and clear(B), and on(D,A) is mutex with clear(A) — NOT clear(D) or armEmpty!",
              "ok": true
            }
          ],
          "takeaway": "Read the exact paper's mutex graph carefully: 10 - 1 = 9 applicable actions survive in FN!"
        },
        {
          "label": "Part (c) · Enter One Valid Applicable Action",
          "prompt": "Enter any ONE of the 9 applicable actions in FN A_(k+1).",
          "type": "SA",
          "accept": [
            "Putdown(A)",
            "Putdown(D)",
            "Pickup(D)",
            "Stack(A,B)",
            "Stack(A,D)",
            "Stack(D,A)",
            "Stack(D,B)",
            "Unstack(A,B)",
            "Unstack(D,A)"
          ],
          "placeholder": "e.g., Stack(D,B)",
          "takeaway": "All 9 actions except Unstack(B,C) are officially accepted."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-19",
      "term": "2026T2FN",
      "qnum": 19,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Mid-Flight GraphPlan New Props Pk+1",
      "comp_img": "assets/img/2026T2FN/C018_019.jpg",
      "q_img": "assets/img/2026T2FN/Q019.jpg",
      "comp_txt": "GRAPH-PLAN The domain description of Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in flight constructing the planning graph (P0, A1, P1, A2, P2, ...); the propositions and mutex pairs in k-th propositional layer (Pk) are provided.",
      "q_txt": "Find the new propositions that will be added to layer k+1? Enter one of the new propositions in the text box.",
      "accept": [
        "on(A,D)",
        "on(D,B)",
        "onTable(A)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "on(A,D) or on(D,B) or onTable(A)",
      "hints": [
        "Take the union of Add-Effects of ONLY the 9 valid applicable actions in A_(k+1) from Q18 (excluding mutex-blocked Unstack(B,C)).",
        "Remove every proposition already in P_k — watch out: on(D,A) is ALREADY in FN's P_k!"
      ],
      "steps": [
        "Step 1 — Collect Add-Effects of all 9 applicable actions from Q18: Pickup(D)→{holding(D)}; Putdown(A)→{armEmpty, onTable(A)}; Putdown(D)→{armEmpty, onTable(D)}; Stack(A,B)→{armEmpty, on(A,B)}; Stack(A,D)→{armEmpty, on(A,D)}; Stack(D,A)→{armEmpty, on(D,A)}; Stack(D,B)→{armEmpty, on(D,B)}; Unstack(A,B)→{clear(B), holding(A)}; Unstack(D,A)→{clear(A), holding(D)}.",
        "Step 2 — Subtract FN's P_k = {armEmpty, holding(A), holding(D), clear(A), clear(B), clear(D), on(A,B), on(B,C), on(D,A), onTable(C), onTable(D)}. Note that on(D,A), on(A,B), onTable(D), clear(A), clear(B), holding(A), holding(D), armEmpty are ALL already in P_k!",
        "Step 3 — The genuinely NEW propositions in P_(k+1) \\ P_k are: onTable(A) (from Putdown(A)), on(A,D) (from Stack(A,D)), and on(D,B) (from Stack(D,B)). Meanwhile holding(B) and clear(C) are NOT added because Unstack(B,C) was mutex-blocked.",
        "Step 4 — Enter any one of the three new propositions => Official answer: on(A,D) or on(D,B) or onTable(A)."
      ],
      "trap": "Submitting holding(B) (from blocked Unstack(B,C), Discourse #42!) or submitting on(D,A) without noticing on(D,A) was ALREADY in FN's P_k.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Avoid the Two FN Traps (on(D,A) and holding(B))",
          "prompt": "Why are BOTH on(D,A) and holding(B) WRONG answers for NEW propositions added to FN layer P_(k+1)?",
          "type": "MCQ",
          "options": [
            {
              "text": "on(D,A) was ALREADY present in FN's P_k, and holding(B) belongs only to mutex-blocked Unstack(B,C).",
              "ok": true
            },
            {
              "text": "Both on(D,A) and holding(B) are deleted by Putdown(A).",
              "ok": false
            },
            {
              "text": "Neither is a valid Blocks World predicate.",
              "ok": false
            }
          ],
          "takeaway": "Subtract FN's full 11-element P_k from the Add-Effects of the 9 applicable actions."
        },
        {
          "label": "Part (b) · Enter One Genuinely New Proposition",
          "prompt": "Only Putdown(A)->onTable(A), Stack(A,D)->on(A,D), and Stack(D,B)->on(D,B) produce brand-new facts in P_(k+1) \\ P_k. Enter any ONE of them.",
          "type": "SA",
          "accept": [
            "on(A,D)",
            "on(D,B)",
            "onTable(A)"
          ],
          "placeholder": "e.g., on(D,B)",
          "takeaway": "The 3 genuinely new propositions are on(A,D), on(D,B), and onTable(A)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-20",
      "term": "2026T2FN",
      "qnum": 20,
      "type": "SA",
      "marks": "1 mark",
      "topic": "GraphPlan / planning theory (descriptive)",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Multi-Arm Single-Tower Serial Bottleneck",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "AUTOMATED PLANNING Consider a planning problem in the multiarm blocks-world domain, with 2^(2^k) blocks and 2^k arms, for k greater than 5, where multiple empty arms cannot simultaneously pick up (respectively, unstack) the same block, and multiple arms holding different blocks cannot simultaneously stack on the same block, but multiple arms can simultaneously perform independent tasks. Extend the operators from single-arm case to multiarm case by adding an arm parameter. In the multiarm case, Pickup(n,X) and Unstack(n,X,Y) actions will delete clear(X), and Putdown(n,X) and Stack(n,X,Y) actions will add clear(X). The start state which is a valid state is not given to us. The goal state has all the blocks as a single tower resting on the table. Compute the worst case makespan. Give a precise and concise answer.",
      "accept": [
        "2^((2^k)+1)"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2^((2^k)+1)",
      "hints": [
        "Let N = 2^(2^k) blocks and M = 2^k arms (k > 5 ⇒ N = 2^64+ ≫ M = 64+). How many blocks can be unstacked from or stacked onto a SINGLE tower per time step?",
        "Because Pickup/Unstack delete clear(X) and Putdown/Stack add clear(X), both dismantling a single start tower and building the single goal tower are strictly serial — compute 2N in exponent form."
      ],
      "steps": [
        "Step 1 — Let N = 2^(2^k) blocks and M = 2^k arms (for k > 5, M ≥ 64 and N ≥ 2^64 ≫ M). The goal state is a single tower of all N blocks resting on the table: B_N on B_(N−1) on ... on B_2 on B_1 (onTable).",
        "Step 2 — In a worst-case valid start state where all N blocks start stacked in a single tower with the goal's base block B_1 buried near the bottom, only the single top block is clear at each time step. Unstacking N−1 blocks one per step (with idle arms executing Putdown in parallel) plus Putdown(B_1) onto the table requires N serial time steps.",
        "Step 3 — Building the single goal tower is also strictly serial: Stack(arm, B_i, B_(i−1)) requires clear(B_(i−1)), deletes clear(B_(i−1)), and only then adds clear(B_i). Picking up B_2 and stacking B_2, ..., B_N one per step (pipelining Pickup(B_(i+1)) in parallel on another arm) requires N serial time steps.",
        "Step 4 — Combining both serial phases yields worst-case makespan N + N = 2N = 2 · 2^(2^k) = 2^((2^k) + 1) => Official answer: 2^((2^k)+1)."
      ],
      "trap": "Writing 2^(2^(k+1)) (squaring N instead of doubling N!), dividing by 2^k arms (giving 2^(2^k − k), ignoring single-tower serialization), or forgetting the dismantling phase (writing just N = 2^(2^k)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Worst-Case Serial Dismantle + Assemble",
          "prompt": "With N = 2^(2^k) blocks and M = 2^k arms (k > 5 => N >> M), a worst-case single start tower with B_1 buried near the bottom forces N serial dismantle steps plus N serial assembly steps (only 1 top block is clear per step). Express the worst-case makespan in terms of N.",
          "type": "SA",
          "accept": [
            "2N",
            "2*N"
          ],
          "placeholder": "e.g., 2N",
          "takeaway": "Multiple arms pipeline Putdowns/Pickups, but cannot break the single-tower clear-block bottleneck: 2N steps."
        },
        {
          "label": "Part (b) · Exponent Algebra Trap (Doubling vs Squaring!)",
          "prompt": "Compute 2 * N when N = 2^(2^k). Which expression equals 2 * 2^(2^k)?",
          "type": "MCQ",
          "options": [
            {
              "text": "2^(2^k - k) — dividing N by 2^k arms.",
              "ok": false
            },
            {
              "text": "2^((2^k)+1) — multiplying by 2 adds +1 to the exponent (2^k).",
              "ok": true
            },
            {
              "text": "2^(2^(k+1)) — that equals (2^(2^k))^2 = N^2, NOT 2N!",
              "ok": false
            }
          ],
          "takeaway": "Watch the tower-of-exponents trap: 2 * 2^(2^k) = 2^((2^k)+1), NEVER 2^(2^(k+1))!"
        },
        {
          "label": "Part (c) · Final Concise Expression",
          "prompt": "Enter the exact worst-case makespan expression. (Format: 2^((2^k)+1), no spaces)",
          "type": "SA",
          "accept": [
            "2^((2^k)+1)",
            "2^(2^k+1)"
          ],
          "placeholder": "e.g., 2^((2^k)+1)",
          "takeaway": "2N = 2^((2^k)+1) => Official key: 2^((2^k)+1)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-21",
      "term": "2026T2FN",
      "qnum": 21,
      "type": "SUBJ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "64-Word GraphPlan No-Plan Termination",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q021.jpg",
      "comp_txt": "",
      "q_txt": "Given a planning problem, under what conditions will GraphPlan report that a plan does not exist? Give a precise and concise answer. NOTE: Your answer should not exceed 64 words.",
      "accept": [],
      "multi": false,
      "options": [],
      "has_textarea": true,
      "official_key": "No official key: descriptive answers are graded by evaluators. Use the model answer and the scoring checklist below.",
      "hints": [
        "First define 'leveling off' precisely: two consecutive proposition layers P_k and P_(k+1) must be identical in BOTH propositions AND mutex pairs.",
        "Be careful! Even if goals ARE present and non-mutex at level-off, extraction can still fail — what extra condition on memoized no-good sets guarantees termination with 'no plan exists'?"
      ],
      "steps": [
        "Step 1 — GraphPlan's proposition set grows monotonically and its mutex set shrinks monotonically, so on any finite STRIPS domain the planning graph MUST eventually level off at some layer k where P_k = P_(k+1) AND Mutex(P_k) = Mutex(P_(k+1)).",
        "Step 2 — Case 1 (Immediate failure at level-off): If the graph has leveled off at P_k and either some goal proposition is still absent from P_k or some pair of goal propositions remains mutex in P_k, no later layer can ever fix this, so GraphPlan immediately reports no plan exists.",
        "Step 3 — Case 2 (Fixed-point failure after level-off): Even if all goals appear non-mutex at level-off P_k, backward extraction may fail and record failed subgoal sets ('no-goods') at level k; GraphPlan expands further and reports no plan exists once extraction fails and the memoized no-good sets also stabilize (no new no-goods added between consecutive layers after level-off).",
        "Step 4 — Combine the exact level-off definition and both failure cases cleanly within 64 words => See Model Answer below."
      ],
      "trap": "Defining level-off as only 'same propositions in P_k and P_(k+1)' (forgetting 'AND identical mutex pairs'!) or omitting the no-good fixed-point condition when goals are pairwise non-mutex at level-off.",
      "modelAnswer": "GraphPlan reports that no plan exists when the planning graph levels off (two consecutive proposition layers Pk and Pk+1 have identical propositions and identical mutex pairs) and either not all goals appear non-mutex in Pk, or backward extraction fails and the memoized no-good sets also stabilize (no new no-goods added between consecutive layers after level-off).",
      "keywords": [
        "graph levels off",
        "identical propositions and mutexes",
        "goals absent or mutex",
        "backward extraction fails",
        "no-good sets stabilize",
        "fixed-point termination"
      ],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Exact Planning-Graph Level-Off Definition",
          "prompt": "Because proposition sets grow monotonically and mutex sets shrink monotonically on finite STRIPS domains, the graph must eventually level off at some layer k. What defines level-off?",
          "type": "MCQ",
          "options": [
            {
              "text": "P_k = P_(k+1) alone (regardless of mutex changes).",
              "ok": false
            },
            {
              "text": "Mutex(P_k) becomes completely empty.",
              "ok": false
            },
            {
              "text": "BOTH P_k = P_(k+1) AND Mutex(P_k) = Mutex(P_(k+1)).",
              "ok": true
            }
          ],
          "takeaway": "Never omit 'AND identical mutex pairs' when defining GraphPlan level-off."
        },
        {
          "label": "Part (b) · Both Unsolvability Termination Cases",
          "prompt": "Once the graph levels off at layer k, under which conditions does GraphPlan report that NO plan exists?",
          "type": "MCQ",
          "options": [
            {
              "text": "Either (1) at level-off P_k, some goal is missing or a goal pair is still mutex; OR (2) goals appear non-mutex, yet backward extraction fails and the memoized no-good sets also stabilize across consecutive layers after level-off.",
              "ok": true
            },
            {
              "text": "Immediately whenever backward extraction fails at the very first layer P_k containing all goals.",
              "ok": false
            },
            {
              "text": "Only when P_k contains zero goal propositions.",
              "ok": false
            }
          ],
          "takeaway": "Including both immediate level-off failure AND post-level-off no-good fixed-point failure covers the full 64-word rubric."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-22",
      "term": "2026T2FN",
      "qnum": 22,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "GraphPlan vs Sussman Anomaly",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q022.jpg",
      "comp_txt": "",
      "q_txt": "Can GraphPlan solve the Sussman anomaly?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Remember the Sussman anomaly: Start {on(C,A), onTable(A), onTable(B), clear(C), clear(B), armEmpty}, Goal {on(A,B), on(B,C)}.",
        "Does GraphPlan suffer from linear goal-stack clobbering, or is it sound and complete for propositional STRIPS planning?"
      ],
      "steps": [
        "Step 1 — The Sussman anomaly defeats naive linear Goal Stack Planning (which commits to achieving on(A,B) or on(B,C) in full before starting the other, causing suboptimal clobbering or loops).",
        "Step 2 — GraphPlan handles all goals jointly: it expands propositions layer-by-layer and performs backward extraction over non-mutex action sets, cleanly producing the optimal interleaved plan Unstack(C,A) → Putdown(C) → Pickup(B) → Stack(B,C) → Pickup(A) → Stack(A,B) (3 block moves = 6 STRIPS actions).",
        "Step 3 — Rule out distractors: Option C is false because GraphPlan encodes delete-effects via action/proposition mutexes rather than erasing facts from P_k; Option D is false because the 3-block planning graph is tiny and terminates in milliseconds.",
        "Step 4 — Hence GraphPlan solves the Sussman anomaly => Official answer: A (Yes)."
      ],
      "trap": "Falling for Option C by misinterpreting monotonic layer growth (P_k ⊆ P_(k+1) due to No-Op persistence) as an inability to model delete-effects.",
      "modelAnswer": "",
      "keywords": [],
      "alsoIn": "2026T2AN · Q22",
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2026T2FN-23",
      "term": "2026T2FN",
      "qnum": 23,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Mod-Arithmetic CSP 3-Consistency Check",
      "comp_img": "assets/img/2026T2FN/C023_027.jpg",
      "q_img": "assets/img/2026T2FN/Q023.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C, where the domains and constraints are: where, mod(n,d) returns the remainder after dividing integer n by integer d, for example, mod(8,3)=2, mod(12,3)=0, mod(16,3)=1. Compute the three constraints such that the values are from respective domains, draw the constraint graph and matching-diagram, then answer the sub-questions.",
      "q_txt": "Is the given CSP network 3-consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compute R_AB, R_CA, and R_CB strictly over D_A = D_B = {0, 2, 4, 6} and D_C = {2, 4, 6} — note FN uses R_AB: B = mod(4A, 3)!",
        "Check whether EVERY pair (a, b) ∈ R_AB has a common supporter c ∈ D_C satisfying both R_CA and R_CB."
      ],
      "steps": [
        "Step 1 — Read the exact FN domains and constraints: D_A = D_B = {0, 2, 4, 6}, D_C = {2, 4, 6}; R_AB: B = mod(4A, 3); R_CA: A = mod(2C, 3); R_CB: B = mod(2C, 3).",
        "Step 2 — Enumerate valid tuples within the domains: For R_AB: A=0 → B=0; A=2 → mod(8,3)=2; A=4 → mod(16,3)=1 ∉ D_B; A=6 → mod(24,3)=0 ⇒ R_AB = {(0,0), (2,2), (6,0)}. For R_CA (and identically R_CB): C=2 → mod(4,3)=1 ∉ D_A; C=4 → mod(8,3)=2; C=6 → mod(12,3)=0 ⇒ R_CA = R_CB = {(4,2), (6,0)}.",
        "Step 3 — Check 3-consistency (path consistency): take the consistent pair (A, B) = (6, 0) ∈ R_AB. To extend it to C, we need (C, 6) ∈ R_CA and (C, 0) ∈ R_CB. Because R_CA = {(4,2), (6,0)} never allows A = 6, NO value c ∈ D_C can extend (A=6, B=0).",
        "Step 4 — Since a consistent 2-variable assignment fails to extend to the 3rd variable, the network is NOT 3-consistent (and Option C is false because 3-consistency applies to 3 variables) => Official answer: B (No)."
      ],
      "trap": "Choosing Option C ('3-consistency requires a 4th variable')—by definition, i-consistency checks extending (i−1) variables to the i-th variable, so 3-consistency needs exactly 3 variables!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compute FN Relations Over the Domains",
          "prompt": "With D_A=D_B={0,2,4,6}, D_C={2,4,6}, R_AB: B=mod(4A,3) yields A=0->0, A=2->2, A=4->1 (not in D_B!), A=6->0. Thus R_AB = {(0,0),(2,2),(6,0)}, while R_CA=R_CB={(4,2),(6,0)}. Which A value in R_AB is absent from R_CA?",
          "type": "SA",
          "accept": [
            "6"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "R_CA only allows A ∈ {0, 2}, leaving A = 6 completely unsupported!"
        },
        {
          "label": "Part (b) · Failing 2-Variable Pair in R_AB",
          "prompt": "Test consistent pair (A, B) = (6, 0) ∈ R_AB. How many values c ∈ D_C satisfy both (c, 6) ∈ R_CA and (c, 0) ∈ R_CB?",
          "type": "SA",
          "accept": [
            "0"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Zero values in D_C extend (A=6, B=0) to a triangle."
        },
        {
          "label": "Part (c) · 3-Consistency Verdict",
          "prompt": "Since consistent pair (6, 0) ∈ R_AB cannot extend to the 3rd variable C (and 3-consistency applies to 3 variables, not 4), is this CSP 3-consistent?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — because (0,0) and (2,2) extend to C",
              "ok": false
            },
            {
              "text": "No (Official Key: B)",
              "ok": true
            },
            {
              "text": "Cannot be tested without a 4th variable",
              "ok": false
            }
          ],
          "takeaway": "Every pair in R_AB must extend to C; failure on (6, 0) proves NOT 3-consistent => Official key: B."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-24",
      "term": "2026T2FN",
      "qnum": 24,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Mod-Arithmetic CSP Solution Count",
      "comp_img": "assets/img/2026T2FN/C023_027.jpg",
      "q_img": "assets/img/2026T2FN/Q024.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C, where the domains and constraints are: where, mod(n,d) returns the remainder after dividing integer n by integer d, for example, mod(8,3)=2, mod(12,3)=0, mod(16,3)=1. Compute the three constraints such that the values are from respective domains, draw the constraint graph and matching-diagram, then answer the sub-questions.",
      "q_txt": "Count the number of solutions to the given CSP. Enter the count in the text box. Enter an integer.",
      "accept": [
        "2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2",
      "hints": [
        "Use the exact relations from Q23: R_AB = {(0,0), (2,2), (6,0)} and R_CA = R_CB = {(4,2), (6,0)}.",
        "Check each value C ∈ {2, 4, 6} to see which triples (A, B, C) satisfy all three constraints simultaneously."
      ],
      "steps": [
        "Step 1 — Recall the FN relations from Q23: D_A = D_B = {0, 2, 4, 6}, D_C = {2, 4, 6}; R_AB = {(0,0), (2,2), (6,0)}; R_CA = {(4,2), (6,0)}; R_CB = {(4,2), (6,0)}.",
        "Step 2 — Test each C ∈ D_C: • C = 2: mod(4, 3) = 1 ∉ D_A ⇒ no solution. • C = 4: R_CA gives A = 2 and R_CB gives B = 2; verify R_AB: mod(4·2, 3) = mod(8, 3) = 2 = B ✓ ⇒ solution (A, B, C) = (2, 2, 4).",
        "Step 3 — • C = 6: R_CA gives A = 0 and R_CB gives B = 0; verify R_AB: mod(4·0, 3) = 0 = B ✓ ⇒ solution (A, B, C) = (0, 0, 6).",
        "Step 4 — Exactly 2 valid solutions exist: (0, 0, 6) and (2, 2, 4) => Official answer: 2."
      ],
      "trap": "Forgetting to exclude C = 2 (whose mod(4,3) = 1 lies outside D_A = D_B = {0, 2, 4, 6}) or thinking (A=6, B=0) yields a solution when A=6 has no supporter in R_CA.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Enumerate Over C ∈ {2, 4, 6}",
          "prompt": "From Q23, R_CA = R_CB = {(4,2), (6,0)} (C=2 gives mod(4,3)=1 ∉ D_A). Which two candidate triples (A, B, C) survive R_CA and R_CB?",
          "type": "MCQ",
          "options": [
            {
              "text": "(1, 1, 2), (2, 2, 4), and (0, 0, 6)",
              "ok": false
            },
            {
              "text": "(6, 0, 6) and (2, 2, 4)",
              "ok": false
            },
            {
              "text": "(2, 2, 4) and (0, 0, 6)",
              "ok": true
            }
          ],
          "takeaway": "C=2 is ruled out by domain membership, and (A=6,B=0) has no supporting C in R_CA."
        },
        {
          "label": "Part (b) · Verify R_AB and Count Total Solutions",
          "prompt": "Verify R_AB: B = mod(4A, 3): for (2,2,4), mod(8,3)=2=B (✓); for (0,0,6), mod(0,3)=0=B (✓). How many solutions exist? (Single integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Exactly 2 valid solutions exist: (0,0,6) and (2,2,4) => Official key: 2."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-25",
      "term": "2026T2FN",
      "qnum": 25,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "CSP: theory (i-consistency, binary relations)",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Sparse Binary CSP (< nC2 Edges) Semantics",
      "comp_img": "assets/img/2026T2FN/C023_027.jpg",
      "q_img": "assets/img/2026T2FN/Q025.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C, where the domains and constraints are: where, mod(n,d) returns the remainder after dividing integer n by integer d, for example, mod(8,3)=2, mod(12,3)=0, mod(16,3)=1. Compute the three constraints such that the values are from respective domains, draw the constraint graph and matching-diagram, then answer the sub-questions.",
      "q_txt": "In the given CSP, constraints are defined between every pair of variables. But in general, for Binary CSPs of n variables, if the number of binary constraints is less than nC2 then __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        }
      ],
      "has_textarea": false,
      "official_key": "A, C",
      "hints": [
        "What does it mean when a binary CSP on n variables has FEWER than nC2 binary constraints? Simply that some variable pairs have no constraint (universal relation D_i × D_j).",
        "Can standard CSP search/propagation solve a sparse (non-complete) constraint graph, and does having fewer edges guarantee a solution exists?"
      ],
      "steps": [
        "Step 1 — An n-variable binary CSP has at most C(n, 2) = n(n−1)/2 unordered variable pairs. Having strictly fewer than nC2 binary constraints simply means the constraint graph is NOT complete (some pairs of variables are unconstrained, equivalent to allowing all pairs in D_i × D_j).",
        "Step 2 — Standard CSP solvers (backtracking, AC-3, forward checking, CBJ) work on ANY constraint graph regardless of edge count—in fact, most real CSPs (like map coloring or Sudoku) are sparse! Hence Option A ('that network can be solved') is TRUE and Option B ('cannot be solved') is FALSE.",
        "Step 3 — Having fewer than nC2 constraints does NOT determine satisfiability: the remaining constraints might be easily satisfiable (e.g., a tree with non-empty arc-consistent domains) OR contradictory (e.g., a 3-coloring triangle on 3 variables with 2 colors, even if n = 10 and all other edges are absent!).",
        "Step 4 — Therefore Option C ('may or may not have a solution') is TRUE, while absolute claims D ('always') and E ('never') are FALSE => Official answer: A, C."
      ],
      "trap": "Selecting ONLY Option C while skipping Option A (thinking 'can be solved' means 'always has a solution', whereas in Baskaran's phrasing it means 'is a valid CSP solvable by CSP algorithms'—in contrast to B 'cannot be solved').",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Solvability by CSP Algorithms (Option A vs B)",
          "prompt": "Having fewer than C(n, 2) binary constraints simply means the constraint graph is sparse (some variable pairs are unconstrained). Can standard CSP algorithms (backtracking, AC-3, FC) still solve such a network?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — sparse networks are valid CSPs and can be solved by standard CSP solvers (Option A is TRUE, B is FALSE).",
              "ok": true
            },
            {
              "text": "Only if the graph is a tree.",
              "ok": false
            },
            {
              "text": "No — binary CSP solvers require a complete graph K_n with all nC2 constraints.",
              "ok": false
            }
          ],
          "takeaway": "In Baskaran's phrasing, 'that network can be solved' (A) means it is a valid CSP solvable by CSP solvers!"
        },
        {
          "label": "Part (b) · Satisfiability Guarantee (Options C, D, E)",
          "prompt": "Does having fewer than nC2 constraints guarantee a solution always exists (D) or never exists (E), or can it be either satisfiable or unsatisfiable (C)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Never has a solution (Option E) because constraints are missing.",
              "ok": false
            },
            {
              "text": "May or may not have a solution (Option C is TRUE — e.g., a sparse graph can still contain an unsatisfiable 2-color triangle!).",
              "ok": true
            },
            {
              "text": "Always has a solution (Option D) because fewer constraints make it under-constrained.",
              "ok": false
            }
          ],
          "takeaway": "Combining both parts gives Official MSQ key: A, C (don't drop Option A!)."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-26",
      "term": "2026T2FN",
      "qnum": 26,
      "type": "SUBJ",
      "marks": "1 mark",
      "topic": "CSP: theory (i-consistency, binary relations)",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "64-Word i-Consistency Formal Definition",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q026.jpg",
      "comp_txt": "",
      "q_txt": "When is a CSP network considered to be i-Consistent? Give a precise and concise answer. NOTE: Your answer should not exceed 64 words.",
      "accept": [],
      "multi": false,
      "options": [],
      "has_textarea": true,
      "official_key": "No official key: descriptive answers are graded by evaluators. Use the model answer and the scoring checklist below.",
      "hints": [
        "Use the exact quantifier structure: for ANY subset of (i−1) variables, ANY consistent assignment to them, and ANY i-th variable...",
        "Finish with the existence of a domain value for that i-th variable satisfying ALL constraints among those i variables."
      ],
      "steps": [
        "Step 1 — Match the standard local-consistency hierarchy: 1-consistent (node), 2-consistent (arc: 1 var → 2nd var), 3-consistent (path: consistent 2 vars → 3rd var), up to n-consistent.",
        "Step 2 — For general i, take ANY consistent assignment to ANY subset of (i−1) variables (meaning all constraints strictly among those i−1 variables are satisfied) and ANY i-th distinct variable.",
        "Step 3 — Require that there exists at least one value in the i-th variable's domain that jointly satisfies every constraint involving those i variables.",
        "Step 4 — Express this crisply within the 64-word limit => See Model Answer below."
      ],
      "trap": "Writing 'any assignment to i−1 variables' (omitting 'consistent'—an already inconsistent partial assignment can never be extended!) or shifting the index to 'i variables extended to an (i+1)-th variable'.",
      "modelAnswer": "A CSP network is i-consistent if, given any consistent assignment of values to any subset of i-1 variables (satisfying all constraints among them) and any i-th unassigned variable, there exists at least one value in the i-th variable's domain such that all constraints involving those i variables are simultaneously satisfied.",
      "keywords": [
        "consistent assignment",
        "any i-1 variables",
        "any i-th variable",
        "domain value exists",
        "all constraints satisfied",
        "extension"
      ],
      "alsoIn": "2026T2AN · Q26",
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Exact Index & Consistency Qualifier",
          "prompt": "In the formal definition of i-Consistency (1-node, 2-arc, 3-path, ..., i), how many variables are in the starting partial assignment, and what condition must that partial assignment already satisfy?",
          "type": "MCQ",
          "options": [
            {
              "text": "ANY consistent assignment to ANY i variables (extending to an (i + 1)-th variable).",
              "ok": false
            },
            {
              "text": "ANY (possibly inconsistent) assignment to ANY (i - 1) variables.",
              "ok": false
            },
            {
              "text": "ANY CONSISTENT assignment to ANY (i - 1) variables.",
              "ok": true
            }
          ],
          "takeaway": "Never forget the word 'consistent' and never shift the index from (i - 1) -> i to i -> (i + 1)!"
        },
        {
          "label": "Part (b) · Extension Condition to the i-th Variable",
          "prompt": "What must exist for ANY distinct i-th variable X_i to make the CSP i-consistent?",
          "type": "MCQ",
          "options": [
            {
              "text": "At least one value in X_i's domain that jointly satisfies every constraint involving those i variables.",
              "ok": true
            },
            {
              "text": "Every value in X_i's domain must satisfy the constraints.",
              "ok": false
            },
            {
              "text": "At least one value in X_i's domain that satisfies constraints with just ONE of the (i - 1) variables.",
              "ok": false
            }
          ],
          "takeaway": "Put both parts into one crisp sentence (<= 64 words): any consistent assignment to any (i-1) variables extends to a consistent value for any i-th variable."
        }
      ]
    },
    {
      "qid": "ai-2026T2FN-27",
      "term": "2026T2FN",
      "qnum": 27,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Waltz algorithm facts",
      "module": "M16",
      "difficulty": "L0",
      "twistTag": "Waltz vs Huffman-Clowes Capabilities",
      "comp_img": null,
      "q_img": "assets/img/2026T2FN/Q027.jpg",
      "comp_txt": "",
      "q_txt": "The Waltz Algorithm __________",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": true,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, E",
      "hints": [
        "Contrast Huffman–Clowes (1971, strictly trihedral objects, no cracks or shadows) with Waltz's extended line-labeling algorithm (1972/1975).",
        "Also check Option F's claimed O(log E + log V) time complexity against the lower bound Ω(V + E) needed just to read every edge and vertex."
      ],
      "steps": [
        "Step 1 — Waltz's algorithm extended the Huffman–Clowes 4-label catalogue to 50+ edge labels covering shadows, cracks, and illumination/concave/convex/occluding edges, so it CAN process 2D drawings showing cracks and shadows ⇒ Option A is TRUE, while Options C and D (Huffman–Clowes limitations) are FALSE.",
        "Step 2 — Waltz's junction dictionary includes non-trihedral vertices with more than 3 incident edges (such as K, X, M, Peak, and Multi junctions), not just 3-edge L/Y/W/T junctions ⇒ Option B is TRUE.",
        "Step 3 — Because Waltz explicitly classifies shadow and crack lines during constraint propagation, it can detect and remove cracks and shadows from the 2D line drawing to isolate true object edges ⇒ Option E is TRUE.",
        "Step 4 — Option F is FALSE: Waltz's arc-consistency propagation inspects every vertex/edge at least once (Ω(V+E)) and runs in polynomial/linear time in drawing size, never logarithmic time log(E) + log(V) => Official answer: A, B, E."
      ],
      "trap": "Confusing Huffman–Clowes's trihedral-only/no-shadow restriction (Options C, D) with Waltz's extended algorithm, or overlooking Option E (detecting and removing cracks and shadows).",
      "modelAnswer": "",
      "keywords": [],
      "alsoIn": "2026T2AN · Q27",
      "topicId": "T14",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Waltz vs Huffman–Clowes Capabilities",
          "prompt": "Waltz extended Huffman–Clowes from 4 edge labels and trihedral (<=3-edge) shadow-free objects to 50+ edge labels and K/X/M/Peak junctions. Which statements are TRUE about Waltz?",
          "type": "MCQ",
          "options": [
            {
              "text": "It handles shadows (A) but cannot detect or remove them (E is false).",
              "ok": false
            },
            {
              "text": "It handles cracks & shadows (A), handles >3-edge non-trihedral vertices (B), and can detect/remove cracks & shadows (E).",
              "ok": true
            },
            {
              "text": "It is restricted to shadow-free trihedral drawings only (C, D).",
              "ok": false
            }
          ],
          "takeaway": "Options C and D describe Huffman–Clowes limitations, NOT Waltz — Waltz satisfies A, B, and E!"
        },
        {
          "label": "Part (b) · Why Time Complexity Option F (log(E) + log(V)) Is False",
          "prompt": "Why can Waltz's constraint-propagation algorithm NEVER run in O(log(E) + log(V)) time?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because Waltz does not use edges E at all.",
              "ok": false
            },
            {
              "text": "Because Waltz always takes exponential time O(2^V) on every figure.",
              "ok": false
            },
            {
              "text": "Waltz must inspect every junction and edge at least once (Ω(V + E) / linear-to-polynomial time, never sublinear logarithmic time).",
              "ok": true
            }
          ],
          "takeaway": "Eliminating C, D, F leaves Official MSQ key: A, B, E."
        }
      ]
    }
  ],
  "2025T3AN": [
    {
      "qid": "ai-2025T3AN-3",
      "term": "2025T3AN",
      "qnum": 3,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Best-First Search path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Greedy h-only tie split",
      "comp_img": "assets/img/2025T3AN/C003_007.jpg",
      "q_img": "assets/img/2025T3AN/Q003.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by the Best First Search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z,G",
      "accept": [
        "S,B,C,G",
        "S,B,D,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,C,G or S,B,D,G",
      "hints": [
        "Compute Manhattan distance h(n) = |r - 3| + |c - 3| to goal G at grid cell (3,3), ignoring edge weights completely.",
        "Order OPEN strictly by h(n) with alphabetical tie-breaking; skip already-seen nodes and trace parent pointers once G is picked."
      ],
      "steps": [
        "Step 1 — Read grid coordinates from C003_007 (rows 0..3, cols 0..4) with G at (3,3): S(0,2)→h=4, A(1,1)→h=4, B(1,3)→h=2, E(2,0)→h=4, D(2,2)→h=2, C(2,4)→h=2, F(3,1)→h=2, G(3,3)→h=0.",
        "Step 2 — Start with OPEN = [S(h=4)]. Pick S; MoveGen(S) = [A, B] → OPEN = [B(2), A(4)], parents A←S, B←S.",
        "Step 3 — Pick B(h=2); MoveGen(B) = [C, D, S], ignore seen S → OPEN = [C(2), D(2), A(4)], parents C←B, D←B. Note C and D tie at h=2.",
        "Step 4 — Breaking the h=2 tie alphabetically picks C(2); MoveGen(C) = [B, G] → OPEN = [G(0), D(2), A(4)], parent G←C. Pick G(0) and stop → path S,B,C,G (cost 2+2+2=6). (Picking D on the tie reaches G directly via S,B,D,G, cost 5; the official key accepts S,B,C,G or S,B,D,G.)"
      ],
      "trap": "Do not add edge weights g(n) in Best-First Search, and do not expand A before C/D just because edge S-A=1 is cheaper than S-B=2; Best-First uses h(n) alone.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Manhattan heuristic choice after expanding S",
          "prompt": "With G at (3,3), S(0,2) expands to A(1,1) with h=4 and B(1,3) with h=2. Which node does Best-First Search pick next?",
          "type": "MCQ",
          "options": [
            {
              "text": "Both A and B simultaneously",
              "ok": false
            },
            {
              "text": "A (because edge S-A=1 < S-B=2)",
              "ok": false
            },
            {
              "text": "A (by alphabetical order)",
              "ok": false
            },
            {
              "text": "B (h=2), ignoring edge weights g(n)",
              "ok": true
            }
          ],
          "takeaway": "Greedy Best-First Search ranks OPEN solely by h(n), picking B(h=2) over A(h=4)."
        },
        {
          "label": "Part (b) · Tie at h=2 after expanding B",
          "prompt": "Expanding B adds C(h=2) and D(h=2) to OPEN = [C(2), D(2), A(4)]. What happens next?",
          "type": "MCQ",
          "options": [
            {
              "text": "It expands A(4) to avoid a tie",
              "ok": false
            },
            {
              "text": "D reaches F(2) and cannot reach G directly",
              "ok": false
            },
            {
              "text": "Alphabetical tie-break picks C(2), which immediately adds G(0) (picking D also reaches G directly)",
              "ok": true
            },
            {
              "text": "C only reaches E(4), forcing backtrack to A",
              "ok": false
            }
          ],
          "takeaway": "Both C and D are direct neighbors of G(0), yielding S,B,C,G (alphabetical) or S,B,D,G."
        },
        {
          "label": "Part (c) · Best-First Search path",
          "prompt": "Enter the path found by Best-First Search (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,C,G",
            "S,B,D,G"
          ],
          "placeholder": "S,B,C,G",
          "takeaway": "The official key accepts S,B,C,G (alphabetical tie-break) or S,B,D,G."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-4",
      "term": "2025T3AN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "A* path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Inadmissible h derails A*",
      "comp_img": "assets/img/2025T3AN/C003_007.jpg",
      "q_img": "assets/img/2025T3AN/Q004.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "A* path",
      "accept": [
        "S,B,D,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,D,G",
      "hints": [
        "Compute f(n) = g(n) + h(n) using exact edge weights from the diagram and Manhattan distances to G(3,3).",
        "Break equal-f ties alphabetically, and stop as soon as G is selected for expansion from OPEN."
      ],
      "steps": [
        "Step 1 — Exact diagram weights: S-A=1, S-B=2, A-E=1, A-D=3, B-D=1, B-C=2, E-F=1, D-F=1, D-G=2, C-G=2, F-G=1. Manhattan heuristics to G(3,3): h(S)=4, h(A)=4, h(B)=2, h(C)=2, h(D)=2, h(E)=4, h(F)=2, h(G)=0.",
        "Step 2 — Pick S (g=0, f=4). Expand S → OPEN = [B(g=2, h=2, f=4, p=S), A(g=1, h=4, f=5, p=S)].",
        "Step 3 — Pick B (f=4). Neighbors: C(g=4, h=2, f=6, p=B), D(g=3, h=2, f=5, p=B). OPEN = [A(f=5), D(f=5), C(f=6)].",
        "Step 4 — Tie at f=5: alphabetically pick A (g=1, f=5). Neighbors: E(g=2, h=4, f=6, p=A); D via A gives g=1+3=4 (worse than current g(D)=3, so no update). OPEN = [D(f=5), C(f=6), E(f=6)].",
        "Step 5 — Pick D (g=3, f=5). Neighbors: F(g=4, h=2, f=6, p=D), G(g=5, h=0, f=5, p=D). OPEN = [G(f=5), C(f=6), E(f=6), F(f=6)]. Pick G(g=5, f=5) and halt → path S,B,D,G (cost 2+1+2=5)."
      ],
      "trap": "Assuming A* must find the optimal cost-4 path S,A,E,F,G is fatal here: because Manhattan h overestimates E (h=4 > h*=2) and F (h=2 > h*=1), f(E)=6 keeps E behind G(f=5), so A* terminates early with S,B,D,G.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · f-values from S and B",
          "prompt": "S expands to B(g=2, h=2, f=4) and A(g=1, h=4, f=5). After picking B(f=4), what are the f-values of its new neighbors C and D?",
          "type": "MCQ",
          "options": [
            {
              "text": "C(g=4, h=4, f=8) and D(g=3, h=2, f=5)",
              "ok": false
            },
            {
              "text": "C(g=3, h=2, f=5) and D(g=4, h=2, f=6)",
              "ok": false
            },
            {
              "text": "C(g=4, h=2, f=6) and D(g=3, h=2, f=5)",
              "ok": true
            },
            {
              "text": "C(g=2, h=2, f=4) and D(g=1, h=2, f=3)",
              "ok": false
            }
          ],
          "takeaway": "OPEN becomes [A(f=5), D(f=5), C(f=6)]; alphabetical tie-break picks A(f=5) first."
        },
        {
          "label": "Part (b) · Why A* misses the cost-4 path S,A,E,F,G",
          "prompt": "Expanding A(g=1) generates E(g=2, h=4, f=6). Then expanding D(g=3, f=5) generates G(g=5, h=0, f=5). What happens next?",
          "type": "MCQ",
          "options": [
            {
              "text": "A* pops E(f=6) first because g(E)=2 < g(G)=5",
              "ok": false
            },
            {
              "text": "A* pops G(f=5) before E(f=6) because Manhattan h overestimates E (h=4 > h*=2)",
              "ok": true
            },
            {
              "text": "A* keeps searching until OPEN is empty and returns S,A,E,F,G",
              "ok": false
            },
            {
              "text": "A updates D to g=2, lowering f(D) to 4",
              "ok": false
            }
          ],
          "takeaway": "Non-admissible Manhattan h(E)=4 leaves f(E)=6 behind G(f=5), so A* halts on S,B,D,G."
        },
        {
          "label": "Part (c) · A* path",
          "prompt": "Enter the path returned by A* (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,D,G"
          ],
          "placeholder": "S,B,D,G",
          "takeaway": "Backtracking from G(g=5, p=D) -> D(p=B) -> B(p=S) gives S,B,D,G."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-5",
      "term": "2025T3AN",
      "qnum": 5,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Branch & Bound path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Cost-only BnB finds optimum",
      "comp_img": "assets/img/2025T3AN/C003_007.jpg",
      "q_img": "assets/img/2025T3AN/Q005.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by Branch-and-Bound search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z,G",
      "accept": [
        "S,A,E,F,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,A,E,F,G",
      "hints": [
        "Branch-and-Bound ignores the heuristic h(n) and always extends the cheapest partial path g(path) in OPEN without repeating nodes on a path.",
        "List partial paths in increasing g-cost order until a path ending in G is popped from the front of OPEN."
      ],
      "steps": [
        "Step 1 — Start with OPEN = [(S, g=0)]. Using exact diagram edge weights (S-A=1, S-B=2, A-E=1, A-D=3, B-D=1, B-C=2, E-F=1, D-F=1, D-G=2, C-G=2, F-G=1), extend S → (S,A, g=1), (S,B, g=2).",
        "Step 2 — Pick (S,A, g=1) → adds (S,A,E, g=2) and (S,A,D, g=4). Next at g=2: pick (S,B, g=2) → adds (S,B,D, g=3), (S,B,C, g=4); pick (S,A,E, g=2) → adds (S,A,E,F, g=3).",
        "Step 3 — At g=3: pick (S,B,D, g=3) → adds (S,B,D,F, g=4), (S,B,D,G, g=5), (S,B,D,A, g=6); pick (S,A,E,F, g=3) → adds (S,A,E,F,D, g=4) and (S,A,E,F,G, g=4).",
        "Step 4 — Among g=4 paths, no cheaper path to G exists (every other path reaching G has cost >= 5). Picking (S,A,E,F,G, g=4) reaches G with optimal cost 1+1+1+1 = 4 → S,A,E,F,G."
      ],
      "trap": "Do not stop when (S,B,D,G, g=5) is generated at Step 3; BnB only terminates when a goal path is actually selected from OPEN as the minimum-cost partial path, allowing the cheaper g=4 path S,A,E,F,G to win.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Minimum-cost partial paths up to g=3",
          "prompt": "BnB extends strictly by path cost g (ignoring h). Extending S->(S,A,1),(S,B,2) then (S,A)->(S,A,E,2) yields which two g=3 paths?",
          "type": "MCQ",
          "options": [
            {
              "text": "(S,A,E, g=3) and (S,B,D, g=3)",
              "ok": false
            },
            {
              "text": "(S,B,D,G, g=3) and (S,A,E,F, g=3)",
              "ok": false
            },
            {
              "text": "(S,B,D, g=3) and (S,A,E,F, g=3)",
              "ok": true
            },
            {
              "text": "(S,B,C, g=3) and (S,A,D, g=3)",
              "ok": false
            }
          ],
          "takeaway": "Both (S,B,D, g=3) and (S,A,E,F, g=3) are expanded before any g=4 path."
        },
        {
          "label": "Part (b) · Termination rule when (S,B,D,G, g=5) is generated",
          "prompt": "Extending (S,B,D, g=3) generates (S,B,D,G, g=5), while extending (S,A,E,F, g=3) generates (S,A,E,F,G, g=4). Why doesn't BnB stop at g=5?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because (S,B,D,G) is cyclic",
              "ok": false
            },
            {
              "text": "BnB stops at g=5 and never pops g=4",
              "ok": false
            },
            {
              "text": "BnB prefers paths with more edges",
              "ok": false
            },
            {
              "text": "BnB only halts when a goal path is POPPED as the minimum-cost entry in OPEN, so g=4 beats g=5",
              "ok": true
            }
          ],
          "takeaway": "Popping the cheapest entry in OPEN selects (S,A,E,F,G, g=4) first."
        },
        {
          "label": "Part (c) · Branch-and-Bound optimal path",
          "prompt": "Enter the path found by Branch-and-Bound (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,A,E,F,G"
          ],
          "placeholder": "S,A,E,F,G",
          "takeaway": "Optimal cost 1+1+1+1 = 4 is achieved by S,A,E,F,G."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-6",
      "term": "2025T3AN",
      "qnum": 6,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Which algorithm finds the shortest path?",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Compare path costs across algorithms",
      "comp_img": "assets/img/2025T3AN/C003_007.jpg",
      "q_img": "assets/img/2025T3AN/Q006.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "For the given map, which algorithm finds the shortest path from S to G?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Sum the exact edge weights along the paths returned in Q3 (Best-First), Q4 (A*), and Q5 (Branch-and-Bound).",
        "Check which option (Q006_o1..o4) names only the algorithm(s) achieving the true minimum cost."
      ],
      "steps": [
        "Step 1 — Compute the true path cost of each algorithm on C003_007: Best-First Search gives S,B,C,G with cost 2+2+2 = 6 (or S,B,D,G with cost 5); A* gives S,B,D,G with cost 2+1+2 = 5.",
        "Step 2 — Branch-and-Bound gives S,A,E,F,G with cost 1+1+1+1 = 4, which is strictly shorter than both Best-First (5 or 6) and A* (5).",
        "Step 3 — Match against the option images: A = 'A* Search Algorithm', B = 'Branch-and-Bound Search Algorithm', C = 'Both A* and Branch-and-Bound Search Algorithms', D = 'None of these' → only B is correct."
      ],
      "trap": "Reflexively picking C ('Both A* and Branch-and-Bound') because A* is normally optimal fails whenever the heuristic is inadmissible—always verify A*'s actual path cost (5) against BnB's cost (4).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-7",
      "term": "2025T3AN",
      "qnum": 7,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Is the heuristic admissible?",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Cheap diagonal/horizontal breaks Manhattan h",
      "comp_img": "assets/img/2025T3AN/C003_007.jpg",
      "q_img": "assets/img/2025T3AN/Q007.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "Select the correct statement(s) about the given graph.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "A heuristic is admissible iff h(n) <= h*(n) for EVERY node n in the graph; a single counterexample disproves admissibility.",
        "Check nodes close to G(3,3) first—especially F(3,1), E(2,0), and A(1,1)—where edge weights are smaller than their Manhattan span."
      ],
      "steps": [
        "Step 1 — Compute true shortest-path distances h*(n) to G(3,3) using diagram weights: h*(G)=0, h*(F)=1 (edge F-G=1), h*(C)=2, h*(D)=2, h*(E)=2 (E-F-G=1+1), h*(B)=3 (B-D-G=1+2), h*(A)=3 (A-E-F-G=1+1+1), h*(S)=4 (S-A-E-F-G=4).",
        "Step 2 — Compare against Manhattan distances h(n): at F(3,1), h(F) = |3-3|+|1-3| = 2 > h*(F) = 1. Violations also occur at E (h=4 > h*=2) and A (h=4 > h*=3).",
        "Step 3 — Because h(n) > h*(n) for nodes F, E, and A (and independently confirmed by A* returning suboptimal cost 5 instead of 4), the heuristic is not admissible → Option B ('Heuristic is not admissible.')."
      ],
      "trap": "Checking only the start node S gives h(S)=4 = h*(S)=4, which tricks students into thinking h is admissible; admissibility requires h(n) <= h*(n) at ALL nodes, and F(3,1) immediately breaks it with edge F-G=1 across 2 grid tiles.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-8",
      "term": "2025T3AN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Mid-flight Alpha-Beta snapshot cutoff",
      "comp_img": null,
      "q_img": "assets/img/2025T3AN/Q008.jpg",
      "comp_txt": "",
      "q_txt": "Determine the eval of node N that will induce a cutoff to prune its siblings. Enter an odd number. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 17",
      "accept": [
        "11",
        "13"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "11 or 13",
      "hints": [
        "Label each node along the path 5, 17, 7, 11, 9, N with alternating MAX/MIN starting at depth 0 = MAX.",
        "Identify N's parent type and the tightest opposite-player ancestor bound (alpha or beta) above it, then intersect with odd integers in (0, 15)."
      ],
      "steps": [
        "Step 1 — Assign alternating player types from root MAX along path [5, 17, 7, 11, 9, N]: depth 0 MAX = 5 (α=5), depth 1 MIN = 17 (β=17), depth 2 MAX = 7 (α=max(5,7)=7), depth 3 MIN = 11 (β=min(17,11)=11), depth 4 MAX = 9 (α=max(7,9)=9, inherited β=11), depth 5 MIN = N.",
        "Step 2 — N is a child of the depth-4 MAX node (current eval 9), whose MIN parent at depth 3 already guarantees β = 11. When N returns eval(N) to depth-4 MAX, that MAX node updates to max(9, eval(N)) and prunes N's remaining siblings iff max(9, eval(N)) >= β = 11, i.e., eval(N) >= 11.",
        "Step 3 — The passage restricts evals to odd numbers strictly between 0 and 15: {1, 3, 5, 7, 9, 11, 13}. Values satisfying eval(N) >= 11 are 11 and 13 → official answer is 11 or 13."
      ],
      "trap": "Watch the strict bound 'less than 15' (so 15 and 17 are illegal despite 17 appearing on the path!) and do not compare N against its parent's current value 9 (eval(N) <= 9 simply fails to improve MAX and does NOT prune siblings).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Tightest alpha/beta bounds at N's parent",
          "prompt": "Along root-MAX path [5, 17, 7, 11, 9, N], depth-4 MAX (eval 9) is N's parent. What (alpha, beta) bounds does depth-4 MAX hold before evaluating N?",
          "type": "MCQ",
          "options": [
            {
              "text": "alpha = 9, beta = 17",
              "ok": false
            },
            {
              "text": "alpha = 5, beta = 17",
              "ok": false
            },
            {
              "text": "alpha = 9, beta = 11",
              "ok": true
            },
            {
              "text": "alpha = 7, beta = 11",
              "ok": false
            }
          ],
          "takeaway": "MAX ancestors give alpha=max(5,7,9)=9 and MIN ancestors give beta=min(17,11)=11."
        },
        {
          "label": "Part (b) · Cutoff inequality at depth-4 MAX",
          "prompt": "When child N returns eval(N) to depth-4 MAX (alpha=9, beta=11), what condition prunes N's remaining siblings?",
          "type": "MCQ",
          "options": [
            {
              "text": "eval(N) >= 17",
              "ok": false
            },
            {
              "text": "eval(N) >= 11 (beta-cut at MAX)",
              "ok": true
            },
            {
              "text": "eval(N) > 11 strictly (11 does not prune)",
              "ok": false
            },
            {
              "text": "eval(N) <= 9 (alpha-cut at MAX)",
              "ok": false
            }
          ],
          "takeaway": "MAX prunes siblings whenever max(9, eval(N)) >= beta = 11, i.e., eval(N) >= 11."
        },
        {
          "label": "Part (c) · Valid odd eval(N) strictly less than 15",
          "prompt": "From odd numbers in {1,3,5,7,9,11,13} (strictly between 0 and 15), enter one valid eval(N) that induces the cutoff.",
          "type": "SA",
          "accept": [
            "11",
            "13"
          ],
          "placeholder": "e.g. 11",
          "takeaway": "Only odd values >= 11 and < 15 work: 11 or 13."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-9",
      "term": "2025T3AN",
      "qnum": 9,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "MAX-parent pruning = Beta cutoff",
      "comp_img": null,
      "q_img": "assets/img/2025T3AN/Q009.jpg",
      "comp_txt": "",
      "q_txt": "What type of cut-off is induced by the eval selected for N?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "A cutoff happens at N's parent node—count the path length from root MAX to determine whether N's parent is MAX or MIN.",
        "Remember the naming rule: cutoff at a MAX node (hitting a MIN ancestor's β bound) is a Beta cutoff; cutoff at a MIN node (hitting a MAX ancestor's α bound) is an Alpha cutoff."
      ],
      "steps": [
        "Step 1 — Along the 6-node path [5(MAX), 17(MIN), 7(MAX), 11(MIN), 9(MAX), N(MIN)], node N sits at depth 5, so its parent (with current eval 9) is a MAX node at depth 4.",
        "Step 2 — Returning eval(N) ∈ {11, 13} raises the depth-4 MAX node to at least 11, meeting/exceeding the upper bound β = 11 set by the depth-3 MIN ancestor, so MIN will never choose this MAX branch and N's remaining siblings are pruned.",
        "Step 3 — Pruning at a MAX node due to a MIN ancestor's β-bound is by definition a Beta Cutoff → Option B ('Beta Cutoff')."
      ],
      "trap": "Do not look at node N's own type (MIN) and call it an Alpha cutoff; the cutoff always occurs at N's PARENT (here depth-4 MAX) where N's siblings reside.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-10",
      "term": "2025T3AN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L1",
      "twistTag": "MIN-branching tree solves all leaves",
      "comp_img": "assets/img/2025T3AN/C010_011.jpg",
      "q_img": "assets/img/2025T3AN/Q010.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to D. Use these labels to enter a horizon node or a list of horizon nodes in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "SSS*: SOLVED / purged / never-queued leaves",
      "accept": [
        "A,B,C,D"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,C,D",
      "hints": [
        "In CS3003 notation (C010_011), squares are MAX nodes and circles are MIN nodes; note which levels actually branch (degree 2 vs degree 1).",
        "Trace SSS* OPEN queue (node, L/S, h): a LIVE MIN node pushes only its first child, and a SOLVED non-last child of MIN pushes its next sibling."
      ],
      "steps": [
        "Step 1 — Read tree C010_011: root R (square, MAX, deg 1) → m1 (circle, MIN, deg 2) → M1, M2 (squares, MAX, deg 1 each) → m2, m3 (circles, MIN, deg 2 each) → horizon squares A=11, B=70 under m2 and C=48, D=54 under m3.",
        "Step 2 — Initialize OPEN=[(R,L,+∞)]. Because every MAX node (R, M1, M2) has only 1 child, OPEN never splits: R→m1→M1→m2→A, popping (A,L,+∞) and marking A SOLVED with h = min(+∞, 11) = 11.",
        "Step 3 — Pop (A,S,11): since A is the first child of MIN m2, SSS* pushes next sibling (B,L,11) → pops and marks B SOLVED with min(11, 70) = 11. Then (B,S,11)→(m2,S,11)→(M1,S,11).",
        "Step 4 — Pop (M1,S,11): first child of MIN m1 → pushes (M2,L,11)→(m3,L,11)→(C,L,11), marking C SOLVED with min(11, 48) = 11, then pushes (D,L,11), marking D SOLVED with min(11, 54) = 11 before backing up (R,S,11). All 4 leaves were marked SOLVED → A,B,C,D."
      ],
      "trap": "Do not assume B=70, C=48, or D=54 are skipped just because A=11 is smaller: in SSS*, MIN must verify EVERY sibling (passing h=11 as upper bound) before MIN can be marked SOLVED, so every leaf is visited and marked SOLVED with h=11.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Why OPEN never branches in this tree",
          "prompt": "In C010_011, every MAX node (squares R, M1, M2) has out-degree 1, while branching occurs at MIN nodes (m1, m2, m3). What does OPEN contain after reaching A=11?",
          "type": "MCQ",
          "options": [
            {
              "text": "[(A,S,11), (B,L,+inf)]",
              "ok": false
            },
            {
              "text": "[(A,S,11), (M2,L,+inf)]",
              "ok": false
            },
            {
              "text": "Only [(A, S, 11)] — no competing MAX subtrees were ever pushed",
              "ok": true
            },
            {
              "text": "[(A,S,11), (B,S,70), (C,S,48), (D,S,54)]",
              "ok": false
            }
          ],
          "takeaway": "Because MIN nodes push only their first child when LIVE and MAX nodes have degree 1, OPEN stays size 1."
        },
        {
          "label": "Part (b) · What happens to siblings B=70, C=48, D=54?",
          "prompt": "When (A,S,11) pops, its parent m2 is MIN with right sibling B=70 (and later M1's MIN parent m1 has right sibling M2->m3->{C,D}). Does SSS* skip B, C, or D?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only A and C are marked SOLVED",
              "ok": false
            },
            {
              "text": "Yes — B=70 > 11 is skipped immediately without being marked SOLVED",
              "ok": false
            },
            {
              "text": "No — MIN must verify every right sibling with upper bound h=11, marking B, C, and D SOLVED at h=11",
              "ok": true
            },
            {
              "text": "Only B is marked SOLVED; C and D are skipped",
              "ok": false
            }
          ],
          "takeaway": "MIN pushes each next sibling with h=11, evaluating min(11,70)=11, min(11,48)=11, min(11,54)=11."
        },
        {
          "label": "Part (c) · All SOLVED leaves",
          "prompt": "List all horizon nodes marked SOLVED by SSS* (alphabetical, no spaces).",
          "type": "SA",
          "accept": [
            "A,B,C,D"
          ],
          "placeholder": "A,B,C,D",
          "takeaway": "Every leaf is visited and assigned SOLVED with h=11 => A,B,C,D."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-11",
      "term": "2025T3AN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L1",
      "twistTag": "Unary MAX nodes purge nothing",
      "comp_img": "assets/img/2025T3AN/C010_011.jpg",
      "q_img": "assets/img/2025T3AN/Q011.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to D. Use these labels to enter a horizon node or a list of horizon nodes in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "SSS*: SOLVED / purged / never-queued leaves",
      "accept": [
        "NIL"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "NIL",
      "hints": [
        "SSS* only purges entries from OPEN when a SOLVED child of a MAX node is popped and its MAX parent has OTHER descendants still sitting in OPEN.",
        "Check the branching factor of every MAX node (square) in C010_011."
      ],
      "steps": [
        "Step 1 — In C010_011, every MAX node (square)—root R, M1, and M2—has out-degree 1, whereas all branching (out-degree 2) occurs at MIN nodes (circles m1, m2, m3).",
        "Step 2 — Consequently, throughout all 20 steps of the SSS* trace, OPEN always contains at most 1 entry at a time: when (m2,S,11)→(M1,S,11), (m3,S,11)→(M2,S,11), and (m1,S,11)→(R,S,11) trigger MAX-ancestor purging, OPEN is otherwise empty.",
        "Step 3 — Zero horizon nodes are ever removed from the queue by a MAX-ancestor → NIL."
      ],
      "trap": "Students often confuse Alpha-Beta with SSS* or misread circles as MAX nodes; here MAX nodes are squares with degree 1, so no competing MAX-subtrees ever coexist in OPEN and zero leaves are pruned.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Queue size when MAX ancestors solve",
          "prompt": "Because every MAX node (R, M1, M2) has out-degree 1, how many other entries sit in OPEN whenever M1, M2, or R becomes SOLVED?",
          "type": "MCQ",
          "options": [
            {
              "text": "Two — C and D wait in OPEN",
              "ok": false
            },
            {
              "text": "Three — B, C, and D wait in OPEN",
              "ok": false
            },
            {
              "text": "One — B waits in OPEN",
              "ok": false
            },
            {
              "text": "Zero — OPEN contains at most 1 entry throughout the entire trace",
              "ok": true
            }
          ],
          "takeaway": "With no competing MAX branches ever in OPEN, MAX-ancestor purging removes zero nodes."
        },
        {
          "label": "Part (b) · Pruned SOLVED horizon nodes",
          "prompt": "Enter the pruned SOLVED horizon nodes (or NIL if none were pruned).",
          "type": "SA",
          "accept": [
            "NIL"
          ],
          "placeholder": "NIL",
          "takeaway": "Zero horizon nodes are pruned from OPEN => NIL."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-12",
      "term": "2025T3AN",
      "qnum": 12,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* AND-tiebreak pointer flip",
      "comp_img": "assets/img/2025T3AN/C012_014.jpg",
      "q_img": "assets/img/2025T3AN/Q012.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "S,A,D,E",
        "A,D,E"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,A,D,E or A,D,E",
      "hints": [
        "Read every node's heuristic (edge cost = 2 per edge) and mark double-circle nodes H(1), I(8), J(3), K(1), L(2) as primitive (immediately SOLVED when their parent is expanded, never expanded themselves).",
        "Always expand along the current marked best graph; for an AND-arc with two unsolved children, Tie-breaker 2 picks the unsolved child with the HIGHER heuristic cost."
      ],
      "steps": [
        "Step 1 — Exact diagram values (C012_014, edge cost=2): S(6) has OR branches A(8) vs [B(8) AND C(4)]. A has [D(2) AND E(1)] vs primitive I(8). B has [F(8) AND G(10)] vs primitive K(1). C has OR primitive K(1) vs primitive L(2). D→H(1), E→[H(1) AND I(8)], F→J(3), G→[J(3) AND K(1)].",
        "Step 2 — Expand S: branch A = 8+2 = 10; branch B&C = (8+2)+(4+2) = 16. Best marked graph: S→A (cost 10).",
        "Step 3 — Expand A: branch D&E = (2+2)+(1+2) = 7; branch I (primitive, SOLVED) = 8+2 = 10. Best for A is D&E (7), updating S = 7+2 = 9. Both D(2) and E(1) are unsolved; Tie-breaker 2 selects higher-cost branch D (2 > 1).",
        "Step 4 — Expand D: only child is primitive H(1, SOLVED) → cost(D) = 1+2 = 3 (D SOLVED). Update A: D&E = (3+2)+(1+2) = 8 (< 10), so S = 8+2 = 10. Only remaining unsolved node in marked graph S→A→{D,E} is E.",
        "Step 5 — Expand E: children are primitives H(1) AND I(8) (both SOLVED) → cost(E) = (1+2)+(8+2) = 13 (E SOLVED). Back-propagating to A: D&E = (3+2)+(13+2) = 20 > branch I = 8+2 = 10! A flips its best pointer to SOLVED primitive I (cost 10, A SOLVED) → S updates to 10+2 = 12 (< B&C = 16) and S becomes SOLVED! Expansion order = S,A,D,E (official key accepts S,A,D,E or A,D,E)."
      ],
      "trap": "Two traps: (1) Tie-breaker 2 picks the HIGHEST-cost unsolved AND-branch (D=2 before E=1, NOT lowest); (2) when E's cost jumps to 13, you must re-check A's alternate OR-branch to primitive I(8), which flips A to cost 10 and immediately marks A and S SOLVED so B and C are never expanded.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · First two expansions and Tie-breaker 2",
          "prompt": "S expands to OR-branch A (8+2=10) vs B&C ((8+2)+(4+2)=16), marking A. Expanding A marks AND-branch D(2)&E(1) (cost 7 < primitive I=10). Which unsolved child of A expands next?",
          "type": "MCQ",
          "options": [
            {
              "text": "B — S switches to B&C",
              "ok": false
            },
            {
              "text": "D — Tie-breaker 2 selects the higher-cost unsolved AND-branch (2 > 1)",
              "ok": true
            },
            {
              "text": "E — lower heuristic cost (1 < 2) expands first",
              "ok": false
            },
            {
              "text": "I — primitive node I expands first",
              "ok": false
            }
          ],
          "takeaway": "Tie-breaker 2 picks D(2) before E(1); expanding D->H(1) solves D at 3 (A=8, S=10)."
        },
        {
          "label": "Part (b) · Flip at A after expanding E",
          "prompt": "Expanding E->H(1)&I(8) gives cost(E) = (1+2)+(8+2) = 13, pushing A's D&E branch to (3+2)+(13+2) = 20. What does A do next?",
          "type": "MCQ",
          "options": [
            {
              "text": "A flips to its SOLVED primitive OR-branch I (cost 8+2=10), immediately solving A and S (12 < 16)",
              "ok": true
            },
            {
              "text": "A keeps D&E marked at 20",
              "ok": false
            },
            {
              "text": "AO* expands primitive I next",
              "ok": false
            },
            {
              "text": "S switches to B&C (cost 16) and expands B next",
              "ok": false
            }
          ],
          "takeaway": "Flipping A to primitive I solves A at 10 and S at 12 < 16, terminating AO* without touching B or C."
        },
        {
          "label": "Part (c) · AO* expansion order",
          "prompt": "Enter the nodes expanded by AO* in order (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,A,D,E",
            "A,D,E"
          ],
          "placeholder": "S,A,D,E",
          "takeaway": "The verified expansion order is S,A,D,E (key also accepts A,D,E)."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-13",
      "term": "2025T3AN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "AO* S-cost propagation trace",
      "comp_img": "assets/img/2025T3AN/C012_014.jpg",
      "q_img": "assets/img/2025T3AN/Q013.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "10,9,10,12",
        "9,10,12"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "10,9,10,12 or 9,10,12",
      "hints": [
        "Every edge costs 2 units—an AND-arc with two children adds 2 for EACH edge (4 total), not 2 once.",
        "Record the updated cost of S immediately after expanding each node in S, A, D, E."
      ],
      "steps": [
        "Step 1 — After expanding S (initial h=6): branch A gives 8+2 = 10 vs branch B&C = (8+2)+(4+2) = 16 → S is updated to 10.",
        "Step 2 — After expanding A: branch D&E gives (2+2)+(1+2) = 7 vs primitive I = 8+2 = 10 → A drops from 8 to 7, propagating S = 7+2 = 9.",
        "Step 3 — After expanding D (higher-cost unsolved branch of A): D→H(1) gives cost(D) = 1+2 = 3 (SOLVED) → A's D&E branch rises to (3+2)+(1+2) = 8 (< 10) → S rises back to 8+2 = 10.",
        "Step 4 — After expanding E: E→H(1)&I(8) gives cost(E) = (1+2)+(8+2) = 13 → A's D&E = (3+2)+(13+2) = 20, so A switches to primitive I (cost 8+2 = 10, SOLVED) → S updates to 10+2 = 12 (< 16, SOLVED). Propagated S-values = 10,9,10,12 (official key accepts 10,9,10,12 or 9,10,12)."
      ],
      "trap": "Do not charge only 2 units for a 2-edge AND-connector: the prompt states 'the cost of each edge is 2 units', so A→{D,E} adds 2+2=4 (giving A=7, S=9) and E→{H,I} adds 2+2=4 (giving E=13).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · S value after expanding A",
          "prompt": "After expanding S, S=10. Expanding A gives AND-branch D(2)&E(1) = (2+2)+(1+2) = 7 (< primitive I=10). What new value propagates to S?",
          "type": "SA",
          "accept": [
            "9"
          ],
          "placeholder": "e.g. 9",
          "takeaway": "A drops from 8 to 7, so S = 7 + 2 = 9."
        },
        {
          "label": "Part (b) · S values after expanding D and E",
          "prompt": "Expanding D solves D at 1+2=3 (A's D&E = 5+3 = 8). Expanding E solves E at 13, causing A to flip to primitive I (cost 10, SOLVED). What two values propagate to S?",
          "type": "MCQ",
          "options": [
            {
              "text": "8 then 10",
              "ok": false
            },
            {
              "text": "11 then 12",
              "ok": false
            },
            {
              "text": "10 then 16",
              "ok": false
            },
            {
              "text": "10 then 12",
              "ok": true
            }
          ],
          "takeaway": "After D: S = 8+2 = 10; after E: A flips to 10 (SOLVED) -> S = 10+2 = 12 (SOLVED)."
        },
        {
          "label": "Part (c) · Full sequence of propagated S values",
          "prompt": "Enter the comma-separated sequence of values propagated to S.",
          "type": "SA",
          "accept": [
            "10,9,10,12",
            "9,10,12"
          ],
          "placeholder": "10,9,10,12",
          "takeaway": "The verified sequence is 10,9,10,12 (key also accepts 9,10,12)."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-14",
      "term": "2025T3AN",
      "qnum": 14,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Overestimated unexpanded branch hides optimum",
      "comp_img": "assets/img/2025T3AN/C012_014.jpg",
      "q_img": "assets/img/2025T3AN/Q014.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "What can you conclude about the given AND-OR decomposition?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compute the true minimum solution cost h*(n) bottom-up for every non-primitive node—don't forget the unexpanded nodes B, C, F, G!",
        "Compare initial h(n) against h*(n): if even one node has h(n) > h*(n), the heuristic is inadmissible."
      ],
      "steps": [
        "Step 1 — Compute true optimal costs h*(n) from primitives H=1, I=8, J=3, K=1, L=2 (edge cost = 2): h*(D)=1+2=3, h*(E)=(1+2)+(8+2)=13, h*(F)=3+2=5, h*(G)=(3+2)+(1+2)=8.",
        "Step 2 — Level 1 true costs: h*(A) = min((3+2)+(13+2), 8+2) = 10; h*(B) = min((5+2)+(8+2), 1+2) = 3 (via primitive K); h*(C) = min(1+2, 2+2) = 3 (C has OR edges to K and L, no AND-arc).",
        "Step 3 — Compare h(n) vs h*(n): B has h(B)=8 > h*(B)=3, C has h(C)=4 > h*(C)=3, F has h(F)=8 > h*(F)=5, G has h(G)=10 > h*(G)=8. Worse, h*(S) via B&C is (3+2)+(3+2) = 10, whereas AO* stopped at suboptimal cost 12 via A→I because h(B)=8 and h(C)=4 were overestimated → Option B ('The heuristic is inadmissible.')."
      ],
      "trap": "Checking only the expanded nodes S(6<=10), A(8<=10), D(2<=3), E(1<=13) makes the heuristic look admissible! Always check the unexpanded side (B, C, F, G), where B's cheap shortcut to primitive K(1) exposes h(B)=8 > h*(B)=3.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-15",
      "term": "2025T3AN",
      "qnum": 15,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Dual alpha match & vin-join",
      "comp_img": "assets/img/2025T3AN/C015_017.jpg",
      "q_img": "assets/img/2025T3AN/Q015.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "Which of the following rule-data tuples occur in the conflict set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Route each of the 9 WMEs (101..109) down its class node (A1..A4) and attribute test nodes (A9..A16)—note that a Power WME can enter MULTIPLE hp alpha nodes.",
        "For each Beta join node (B1=F1-Car, B2=Luxury-Car, B3=Truck), intersect its incoming Alpha nodes on matching ^vin values."
      ],
      "steps": [
        "Step 1 — Route WMEs into leaf Alpha nodes (C015_017): 101(Cargo A1 flat)→A16; 102(Passenger A1 limit=2)→A12; 103(Passenger B2 limit=2)→A12; 104(Passenger C3 limit=1)→A11; 105(Power A1 hp=400)→A14(>300) & A15(<500); 106(Power B2 hp=800)→A13(>700) & A14(>300); 107(Power C3 hp=900)→A13(>700) & A14(>300); 108(Wheel B2 regular)→A10; 109(Wheel C3 slick)→A9.",
        "Step 2 — Evaluate Beta joins on ^vin: B1 (F1-Car = A9 ⋈ A11 ⋈ A13) matches vin=C3 via {109, 104, 107} → (F1-Car,104,107,109) [Option A]. B2 (Luxury-Car = A10 ⋈ A12 ⋈ A13) matches vin=B2 via {108, 103, 106} → (Luxury-Car,103,106,108) [Option B].",
        "Step 3 — B3 (Truck = A12 ⋈ A14 ⋈ A15 ⋈ A16) matches vin=A1 via {102, 105, 105, 101} → (Truck,101,102,105) [Option C]. Option D (Truck,101,103,106) fails both the ^vin join (101 has A1 while 103,106 have B2) and A15 (106 has hp=800, not <500) → Official answer: A, B, C."
      ],
      "trap": "Do not reject (Truck,101,102,105) just because B3 has 4 incoming arrows while the tuple lists only 3 timestamps—WME 105 (hp=400) simultaneously satisfies BOTH A14 (>300) and A15 (<500).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-16",
      "term": "2025T3AN",
      "qnum": 16,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Alpha test count wins Specificity",
      "comp_img": "assets/img/2025T3AN/C015_017.jpg",
      "q_img": "assets/img/2025T3AN/Q016.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity for conflict resolution then which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Under Specificity conflict resolution, the rule with the most conditions/tests in its LHS (equivalently, the most incoming alpha tests into its Beta node) wins.",
        "Count the incoming wires into B1 (F1-Car), B2 (Luxury-Car), and B3 (Truck) in C015_017."
      ],
      "steps": [
        "Step 1 — Recall the valid conflict set from Q15: A=(F1-Car,104,107,109), B=(Luxury-Car,103,106,108), C=(Truck,101,102,105). (D is not even in the conflict set.)",
        "Step 2 — Count LHS condition tests (incoming leaf Alpha nodes) for each rule in C015_017: F1-Car (B1) tests 3 leaf conditions (A9: tyre=slick, A11: limit=1, A13: hp>700); Luxury-Car (B2) tests 3 leaf conditions (A10: tyre=regular, A12: limit=2, A13: hp>700); Truck (B3) tests 4 leaf conditions (A12: limit=2, A14: hp>300, A15: hp<500, A16: bed=flat).",
        "Step 3 — Because Truck has 4 attribute tests (a bounded hp range >300 AND <500, plus limit=2 and bed=flat) vs 3 each for F1-Car and Luxury-Car, Truck is strictly most specific → Option C ('Truck,101,102,105')."
      ],
      "trap": "Counting distinct WME timestamps in each tuple gives 3 for all three rules and falsely suggests a tie; Specificity counts LHS condition tests (4 incoming alpha edges to B3 vs 3 to B1 and B2).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-17",
      "term": "2025T3AN",
      "qnum": 17,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Largest WME timestamp wins Recency",
      "comp_img": "assets/img/2025T3AN/C015_017.jpg",
      "q_img": "assets/img/2025T3AN/Q017.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Recency for conflict resolution which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Under Recency conflict resolution, compare the newest (largest) timestamp in each valid conflict-set tuple first.",
        "Only consider tuples that actually appear in the conflict set from Q15."
      ],
      "steps": [
        "Step 1 — List the conflict set from Q15 sorted by descending timestamps: A = (F1-Car: 109, 107, 104), B = (Luxury-Car: 108, 106, 103), C = (Truck: 105, 102, 101).",
        "Step 2 — Compare the most recent WME timestamp in each tuple: 109 (F1-Car) > 108 (Luxury-Car) > 105 (Truck).",
        "Step 3 — F1-Car matches WME 109 (Wheel C3 slick), the newest fact in Working Memory, so it fires first → Option A ('F1-Car,104,107,109')."
      ],
      "trap": "Do not confuse Recency (largest/newest timestamp 109 wins) with oldest/FIFO timestamp (101) or sum of timestamps; always compare tuples lexicographically from highest timestamp downward.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-18",
      "term": "2025T3AN",
      "qnum": 18,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Interference breaks exactly one ordering",
      "comp_img": null,
      "q_img": "assets/img/2025T3AN/Q018.jpg",
      "comp_txt": "",
      "q_txt": "Consider actions a and b and the two orderings (a then b) and (b then a). Which of the following conditions will make only one of the two orderings feasible?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Test both sequences (a then b) and (b then a) starting from a state where both pre(a) and pre(b) hold.",
        "Ask which condition destroys a precondition of one action when the other runs first."
      ],
      "steps": [
        "Step 1 — Suppose both a and b are applicable in the current state (so P ∈ pre(a) holds). Test Option A: P ∈ pre(a) and P ∈ del-effects(b) (GraphPlan 'interference').",
        "Step 2 — Under Option A: executing (a then b) is feasible because P is true when a runs, and then b deletes P; however, executing (b then a) is INFEASIBLE because b deletes P before a can check its precondition P. Hence exactly one ordering is feasible.",
        "Step 3 — Check Option B: P ∈ add-effects(a) and P ∈ del-effects(b) ('inconsistent effects') does not destroy any precondition, so BOTH orderings remain feasible (they merely yield different final states, ¬P vs P) → Option A."
      ],
      "trap": "Do not mix up 'only one ordering is feasible' (interference: pre ∩ del, Option A) with 'both orderings are feasible but produce different outcomes' (inconsistent effects: add ∩ del, Option B—which is the exact twist asked in 2025T3FN Q18).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-20",
      "term": "2025T3AN",
      "qnum": 20,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "One non-mutex producer pair suffices",
      "comp_img": null,
      "q_img": "assets/img/2025T3AN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, propositions P and Q in layer n are non mutex __________ .",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "First recall when P and Q ARE mutex: every pair of their producers (a, b) must be mutex.",
        "Negate 'for all pairs (a,b), mutex(a,b)' using De Morgan's law to get the exact condition for NON-mutex."
      ],
      "steps": [
        "Step 1 — In GraphPlan, propositions P and Q in layer n are mutex (inconsistent support) iff EVERY pair of actions (a, b) in layer n with P ∈ add(a) and Q ∈ add(b) is mutex (including no-ops).",
        "Step 2 — Negating that universal quantifier: P and Q are NON-mutex iff AT LEAST ONE pair of actions (a, b) with P ∈ add(a) and Q ∈ add(b) is non-mutex (so both P and Q can be jointly achieved in one parallel step).",
        "Step 3 — Option A ('every action pair is non-mutex') is far too strict (one non-mutex pair already breaks the mutex even when other producer pairs are mutex) → Option B."
      ],
      "trap": "Read the stem carefully: AN Q20 asks for 'NON mutex' (existential: at least one non-mutex pair → B), whereas FN Q20 asks for 'mutex' (universal: every pair is mutex → A).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-21",
      "term": "2025T3AN",
      "qnum": 21,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Start layer P0 forbids mutexes",
      "comp_img": "assets/img/2025T3AN/C021_024.jpg",
      "q_img": "assets/img/2025T3AN/Q021.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (onTable(A), holding(A)), (holding(A), armEmpty), (clear(B), on(A,B)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "What can you conclude about layer k?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "What must be true about the mutex proposition set of the initial state layer P0 in any GraphPlan planning graph?",
        "Check the passage's list of mutex proposition pairs in layer k."
      ],
      "steps": [
        "Step 1 — The initial state layer P0 of a planning graph contains only the propositions true in the single consistent start state, so P0 NEVER has any mutex proposition pairs.",
        "Step 2 — In C021_024, layer k explicitly contains 3 mutex pairs: (onTable(A), holding(A)), (holding(A), armEmpty), and (clear(B), on(A,B))—contradictory facts (like holding(A) and armEmpty) cannot coexist in a valid start state.",
        "Step 3 — Therefore k >= 1 and layer k cannot describe the start state → Option B ('Layer k cannot describe the start state of the planning problem.')."
      ],
      "trap": "Do not pick C ('insufficient information') just because k is a variable; the mere presence of any mutex pair in layer k proves k ≠ 0.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-22",
      "term": "2025T3AN",
      "qnum": 22,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Missing clear(A) blocks Unstack(A,B)",
      "comp_img": "assets/img/2025T3AN/C021_024.jpg",
      "q_img": "assets/img/2025T3AN/Q022.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (onTable(A), holding(A)), (holding(A), armEmpty), (clear(B), on(A,B)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "Which of the following are applicable actions in layer k+1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "An action is applicable in action layer k+1 iff ALL its preconditions appear in proposition layer k AND no pair of its preconditions is mutex in layer k.",
        "Check the exact 6 propositions present in layer k of C021_024: {onTable(A), holding(A), armEmpty, clear(B), on(A,B), onTable(B)}."
      ],
      "steps": [
        "Step 1 — Read layer k of C021_024 (fully populated): {onTable(A), holding(A), armEmpty, clear(B), on(A,B), onTable(B)}, with mutexes {(onTable(A), holding(A)), (holding(A), armEmpty), (clear(B), on(A,B))}. Notice clear(A) is ABSENT.",
        "Step 2 — Check each option using the diagram's operator definitions: (A) Pickup(B) needs {armEmpty, clear(B), onTable(B)} — all 3 in layer k and pairwise non-mutex ✓. (B) Putdown(A) needs {holding(A)} — in layer k, singleton ✓. (C) Stack(A,B) needs {holding(A), clear(B)} — both in layer k and NOT mutex ✓.",
        "Step 3 — Check (D) Unstack(A,B): needs {armEmpty, clear(A), on(A,B)}, but clear(A) is NOT in layer k at all → inapplicable ✗. Applicable actions = A, B, C."
      ],
      "trap": "Because on(A,B) is in layer k, students often assume A is on top and therefore clear(A) must be available; the prompt explicitly says both layers are fully populated (no missing propositions), so missing clear(A) disqualifies Unstack(A,B).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-23",
      "term": "2025T3AN",
      "qnum": 23,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Check all three action-mutex rules",
      "comp_img": "assets/img/2025T3AN/C021_024.jpg",
      "q_img": "assets/img/2025T3AN/Q023.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (onTable(A), holding(A)), (holding(A), armEmpty), (clear(B), on(A,B)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "Which of the following are mutex pairs in layer k+1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Use the exact operator specs from C021_024 (note Pickup deletes {armEmpty, onTable(X)}, Putdown adds {armEmpty, onTable(X)} and deletes {holding(X)}, Stack adds {armEmpty, on(X,Y)} and deletes {holding(X), clear(Y)}).",
        "Recall nop-2 maintains holding(A) and nop-3 maintains armEmpty; test competing needs, interference, and inconsistent effects on each pair."
      ],
      "steps": [
        "Step 1 — Check A: Putdown(A) vs Pickup(B). Pre(Putdown(A))={holding(A)} and Pre(Pickup(B))={armEmpty, clear(B), onTable(B)} have mutex pair (holding(A), armEmpty) in layer k (competing needs), AND Putdown(A) adds armEmpty while Pickup(B) deletes armEmpty (inconsistent effects) → MUTEX (A ✓).",
        "Step 2 — Check B: Pickup(B) vs Stack(A,B). Competing needs on (armEmpty, holding(A)) mutex in layer k; interference because Stack(A,B) deletes clear(B) ∈ pre(Pickup(B)); and inconsistent effects on armEmpty (deleted by Pickup(B), added by Stack(A,B)) → MUTEX (B ✓).",
        "Step 3 — Check C: nop-2 (pre={holding(A)}, add={holding(A)}) vs nop-3 (pre={armEmpty}, add={armEmpty}). Their preconditions (holding(A), armEmpty) are mutex in layer k → competing needs → MUTEX (C ✓). Official answer: A, B, C."
      ],
      "trap": "Do not assume no-op actions can never be mutex with each other: two persistence actions nop-i and nop-j inherit any mutex between their preconditions via Competing Needs.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-24",
      "term": "2025T3AN",
      "qnum": 24,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Irrelevant mutex non-producer distractor",
      "comp_img": "assets/img/2025T3AN/C021_024.jpg",
      "q_img": "assets/img/2025T3AN/Q024.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (onTable(A), holding(A)), (holding(A), armEmpty), (clear(B), on(A,B)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "holding(A) and armEmpty in layer k+1 are mutex because __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "First list EVERY applicable action (including no-ops) in layer k+1 that has holding(A) in its Add list, and EVERY action that has armEmpty in its Add list.",
        "Only pairs (a, b) where a produces holding(A) and b produces armEmpty enter the inconsistent-support justification!"
      ],
      "steps": [
        "Step 1 — Identify ALL applicable producers in layer k+1 (from C021_024 & Q22, applicable actions are nop-1..6, Pickup(B), Putdown(A), Stack(A,B)): producers of holding(A) = {nop-2} ONLY (Pickup(A) and Unstack(A,B) are inapplicable without clear(A)); producers of armEmpty = {nop-3, Putdown(A), Stack(A,B)}.",
        "Step 2 — Check all 1 × 3 = 3 producer pairs: (A) (nop-2, nop-3) is mutex via competing needs on (holding(A), armEmpty); (B) (nop-2, Putdown(A)) is mutex because Putdown(A) deletes holding(A) (interference & inconsistent effects); (C) (nop-2, Stack(A,B)) is mutex because Stack(A,B) deletes holding(A) (interference & inconsistent effects). Thus A, B, C are ALL required.",
        "Step 3 — Check D ('nop-2 and Pickup(B) are mutex'): although nop-2 and Pickup(B) ARE mutex (competing needs), Pickup(B) DELETES armEmpty rather than adding it (it produces holding(B)), so it is NOT a producer of armEmpty and is NOT a reason for (holding(A), armEmpty) being mutex → exclude D. Official answer: A, B, C."
      ],
      "trap": "Option D is a textbook Baskaran distractor: the statement 'nop-2 and Pickup(B) are mutex' is factually true, yet WRONG as a reason because Pickup(B) does not produce armEmpty!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Producer sets of holding(A) and armEmpty",
          "prompt": "Among applicable layer k+1 actions {nop-1..6, Pickup(B), Putdown(A), Stack(A,B)}, what are the exact producer sets of holding(A) and armEmpty?",
          "type": "MCQ",
          "options": [
            {
              "text": "holding(A): {nop-2}; armEmpty: {nop-3, Putdown(A), Stack(A,B), Pickup(B)}",
              "ok": false
            },
            {
              "text": "holding(A): {nop-2}; armEmpty: {nop-3} only",
              "ok": false
            },
            {
              "text": "holding(A): {nop-2}; armEmpty: {nop-3, Putdown(A), Stack(A,B)}",
              "ok": true
            },
            {
              "text": "holding(A): {nop-2, Pickup(A)}; armEmpty: {nop-3, Putdown(A)}",
              "ok": false
            }
          ],
          "takeaway": "Pickup(B) deletes armEmpty (it produces holding(B)), so it is NOT a producer of armEmpty."
        },
        {
          "label": "Part (b) · Required mutex producer pairs",
          "prompt": "To prove holding(A) and armEmpty are mutex in layer k+1, ALL 1 x 3 producer pairs must be mutex. Which options list those exact pairs?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only A — (nop-2, nop-3)",
              "ok": false
            },
            {
              "text": "Only B and C",
              "ok": false
            },
            {
              "text": "A, B, C, and D — including (nop-2, Pickup(B))",
              "ok": false
            },
            {
              "text": "A, B, and C — (nop-2, nop-3), (nop-2, Putdown(A)), and (nop-2, Stack(A,B))",
              "ok": true
            }
          ],
          "takeaway": "Option D is a distractor because Pickup(B) is not a producer of armEmpty => Official answer: A, B, C."
        }
      ]
    },
    {
      "qid": "ai-2025T3AN-25",
      "term": "2025T3AN",
      "qnum": 25,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Matching-diagram projection arc check",
      "comp_img": "assets/img/2025T3AN/C025_027.jpg",
      "q_img": "assets/img/2025T3AN/Q025.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "Is the given CSP arc consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Read the explicit binary relations from C025_027: R_AB={(2,6),(3,5)}, R_AC={(2,8),(3,7)}, R_BC={(5,7),(5,8),(6,7)}.",
        "In the CS3003 matching-diagram check, verify that every active value of each variable appearing in one relation has at least one supporting edge in every other relation incident on that variable."
      ],
      "steps": [
        "Step 1 — Extract exact relations from C025_027: R_AB = {(2,6), (3,5)}, R_AC = {(2,8), (3,7)}, R_BC = {(5,7), (5,8), (6,7)}. Project each relation onto its variables to inspect the matching diagram.",
        "Step 2 — Check support for every active value across all adjacent constraints: for A, π_A(R_AB) = {2,3} = π_A(R_AC) (A=2 supported by B=6 & C=8; A=3 supported by B=5 & C=7). For B, π_B(R_AB) = {5,6} = π_B(R_BC) (B=5 supported by A=3 & C∈{7,8}; B=6 supported by A=2 & C=7). For C, π_C(R_AC) = {7,8} = π_C(R_BC) (C=7 supported by A=3 & B∈{5,6}; C=8 supported by A=2 & B=5).",
        "Step 3 — Every active value in the matching diagram has at least one supporter in every neighboring variable's constraint, so no arcs can be pruned → the CSP IS arc consistent → Option A ('Yes')."
      ],
      "trap": "Do not fail arc consistency because unused universe numbers {1,4,9,...} from D={1..9} have no tuples; in CS3003 matching-diagram problems, arc consistency checks whether every value participating in any relation has consistent support across all other relations on that variable.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-26",
      "term": "2025T3AN",
      "qnum": 26,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Arc consistent yet fails 3-consistency",
      "comp_img": "assets/img/2025T3AN/C025_027.jpg",
      "q_img": "assets/img/2025T3AN/Q026.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "If the given CSP is not already arc consistent, make it arc consistent, then check if it is path consistent.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Since Q25 showed the CSP is already arc consistent, test every allowed pair (x, y) in R_AB, R_AC, and R_BC to see if there exists a third value z compatible with BOTH x and y.",
        "Even a single allowed pair with no common third-variable extension disproves path consistency."
      ],
      "steps": [
        "Step 1 — The CSP is already arc consistent with R_AB={(2,6),(3,5)}, R_AC={(2,8),(3,7)}, R_BC={(5,7),(5,8),(6,7)}. Path consistency (3-consistency) requires every pair in each relation to extend to a consistent value of the third variable.",
        "Step 2 — Test (A=2, B=6) ∈ R_AB: A=2 allows only C=8 via R_AC, whereas B=6 allows only C=7 via R_BC. Since {8} ∩ {7} = ∅, NO value of C is consistent with both A=2 and B=6!",
        "Step 3 — (Similarly, (A=2, C=8) ∈ R_AC, (B=5, C=8) ∈ R_BC, and (B=6, C=7) ∈ R_BC all fail to extend to the third variable.) Because valid pairs fail 3-consistency, the CSP is NOT path consistent → Option B ('It is not path consistent.')."
      ],
      "trap": "Do not pick C ('Path consistency does not apply because the constraint graph is cyclic')—path consistency is specifically designed FOR cyclic triangles of 3 variables! Also remember that arc consistency does NOT imply path consistency.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3AN-27",
      "term": "2025T3AN",
      "qnum": 27,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Unique triangle surviving 3-consistency",
      "comp_img": "assets/img/2025T3AN/C025_027.jpg",
      "q_img": "assets/img/2025T3AN/Q027.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "Does the given CSP have a solution? Enter the solution for the variables A,B,C as a comma separated list. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3",
      "accept": [
        "3,5,7"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "3,5,7",
      "hints": [
        "Check both candidate pairs from R_AB = {(2,6), (3,5)} against R_AC and R_BC simultaneously.",
        "Format the surviving triple A,B,C with commas and no spaces."
      ],
      "steps": [
        "Step 1 — Enumerate the only two allowed (A,B) assignments from R_AB = {(2,6), (3,5)}:",
        "Step 2 — Try (A=2, B=6): R_AC requires C=8 while R_BC requires C=7 → contradiction (no solution with A=2).",
        "Step 3 — Try (A=3, B=5): R_AC gives (3,7) → C=7, and check R_BC: (5,7) ∈ {(5,7),(5,8),(6,7)} ✓! All three binary constraints hold simultaneously → unique solution is 3,5,7."
      ],
      "trap": "Failing path consistency in Q26 does NOT mean the CSP has no solution (NIL)—it only means some locally consistent pairs like (2,6) cannot be extended; (3,5,7) still forms a valid global solution.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Eliminate dead-end pair (A=2, B=6)",
          "prompt": "From R_AB = {(2,6), (3,5)}, why does (A=2, B=6) fail to extend to a solution?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because (2,6) is not in R_AB",
              "ok": false
            },
            {
              "text": "Because A=2 is not in Dom(A)",
              "ok": false
            },
            {
              "text": "Because C has an empty domain for all A,B",
              "ok": false
            },
            {
              "text": "R_AC forces C=8 while R_BC forces C=7 — a contradiction",
              "ok": true
            }
          ],
          "takeaway": "(A=2, B=6) fails path consistency, leaving only (A=3, B=5) to test."
        },
        {
          "label": "Part (b) · Unique solution from (A=3, B=5)",
          "prompt": "For (A=3, B=5), R_AC gives (3,7) and (5,7) is in R_BC. Enter the unique solution A,B,C.",
          "type": "SA",
          "accept": [
            "3,5,7"
          ],
          "placeholder": "3,5,7",
          "takeaway": "All three constraints hold for A=3, B=5, C=7 => 3,5,7."
        }
      ]
    }
  ],
  "2025T3FN": [
    {
      "qid": "ai-2025T3FN-3",
      "term": "2025T3FN",
      "qnum": 3,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Best-First Search path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Greedy h-only ignores heavy S-B=4",
      "comp_img": "assets/img/2025T3FN/C003_007.jpg",
      "q_img": "assets/img/2025T3FN/Q003.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by the Best First Search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z,G",
      "accept": [
        "S,B,D,G",
        "S,B,E,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,D,G or S,B,E,G",
      "hints": [
        "Compute Manhattan distance h(n) = |r - 3| + |c - 3| to G(3,3) for every node in 2025T3FN C003_007; note C is at (2,0) and E is at (2,4) (swapped relative to AN).",
        "Order OPEN strictly by h(n) with alphabetical tie-breaking, ignoring edge costs (even S-B = 4)."
      ],
      "steps": [
        "Step 1 — Read grid coordinates from 2025T3FN C003_007 with G(3,3): S(0,2)→h=4, A(1,1)→h=4, B(1,3)→h=2, C(2,0)→h=4, D(2,2)→h=2, E(2,4)→h=2, F(3,1)→h=2, G(3,3)→h=0.",
        "Step 2 — Start OPEN = [S(h=4)]. Pick S; MoveGen(S) = [A, B] → OPEN = [B(2), A(4)], parents A←S, B←S.",
        "Step 3 — Pick B(h=2); MoveGen(B) = [D, E, S], ignore seen S → OPEN = [D(2), E(2), A(4)], parents D←B, E←B. Note D and E tie at h=2.",
        "Step 4 — Alphabetical tie-break picks D(2); MoveGen(D) = [A, B, F, G] (A, B already seen) → OPEN = [G(0), E(2), F(2), A(4)], parent G←D. Pick G(0) → path S,B,D,G (cost 4+1+2=7). (Picking E on the h=2 tie yields S,B,E,G, also cost 4+2+1=7; official key accepts S,B,D,G or S,B,E,G.)"
      ],
      "trap": "Edge S-B has weight 4 while S-A has weight 1, tempting students to expand A first; Best-First Search completely ignores g(n) and commits immediately to B(h=2) over A(h=4).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Greedy step from S(h=4)",
          "prompt": "Even though edge S-A=1 < S-B=4, S expands to A(h=4) and B(h=2). Which node does Best-First Search pick?",
          "type": "MCQ",
          "options": [
            {
              "text": "A (because S-A=1 is cheaper)",
              "ok": false
            },
            {
              "text": "B (h=2), because Best-First Search ignores edge weights g(n)",
              "ok": true
            },
            {
              "text": "D directly from S",
              "ok": false
            },
            {
              "text": "A (alphabetical priority overrides h)",
              "ok": false
            }
          ],
          "takeaway": "Best-First Search picks B(h=2), adding D(h=2) and E(h=2) to OPEN."
        },
        {
          "label": "Part (b) · Tie-break at h=2 between D and E",
          "prompt": "With OPEN = [D(2), E(2), A(4)], both D and E connect directly to G(0). What path does alphabetical tie-breaking find?",
          "type": "MCQ",
          "options": [
            {
              "text": "S,A,C,F,G",
              "ok": false
            },
            {
              "text": "S,B,D,F,G",
              "ok": false
            },
            {
              "text": "S,A,D,G",
              "ok": false
            },
            {
              "text": "S,B,D,G (and picking E on the tie gives S,B,E,G)",
              "ok": true
            }
          ],
          "takeaway": "Popping D(2) adds G(0) immediately; the official key accepts S,B,D,G or S,B,E,G."
        },
        {
          "label": "Part (c) · Best-First Search path",
          "prompt": "Enter the path found by Best-First Search (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,D,G",
            "S,B,E,G"
          ],
          "placeholder": "S,B,D,G",
          "takeaway": "The verified Best-First path is S,B,D,G (or S,B,E,G)."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-4",
      "term": "2025T3FN",
      "qnum": 4,
      "type": "SA",
      "marks": "1 mark",
      "topic": "A* path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Inadmissible h traps A* suboptimal",
      "comp_img": "assets/img/2025T3FN/C003_007.jpg",
      "q_img": "assets/img/2025T3FN/Q004.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "A* path",
      "accept": [
        "S,A,D,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,A,D,G",
      "hints": [
        "Use exact 2025T3FN edge weights (S-A=1, S-B=4, A-C=1, A-D=2, B-D=1, B-E=2, C-F=1, D-F=2, D-G=2, E-G=1, F-G=1) with Manhattan h(n) to G(3,3).",
        "Expand the smallest f = g + h from OPEN (alphabetical tie-break) and stop the moment G is selected."
      ],
      "steps": [
        "Step 1 — Read 2025T3FN C003_007 weights: S-A=1, S-B=4, A-C=1, A-D=2, B-D=1, B-E=2, C-F=1, D-F=2, D-G=2, E-G=1, F-G=1; Manhattan heuristics: h(S)=4, h(A)=4, h(B)=2, h(C)=4, h(D)=2, h(E)=2, h(F)=2, h(G)=0.",
        "Step 2 — Pick S (g=0, f=4) → OPEN = [A(g=1, h=4, f=5, p=S), B(g=4, h=2, f=6, p=S)].",
        "Step 3 — Pick A (g=1, f=5) → adds C(g=2, h=4, f=6, p=A) and D(g=3, h=2, f=5, p=A). OPEN = [D(f=5), B(f=6), C(f=6)].",
        "Step 4 — Pick D (g=3, f=5) → adds F(g=5, h=2, f=7, p=D) and G(g=5, h=0, f=5, p=D) (and B via D gives g=4, same as existing g(B)=4). OPEN = [G(f=5), B(f=6), C(f=6), F(f=7)].",
        "Step 5 — Pick G (g=5, f=5) before C(f=6) is ever expanded! Halt → path S,A,D,G (cost 1+2+2 = 5)."
      ],
      "trap": "Because C(2,0) has inflated Manhattan h(C)=4 (true h*(C)=2), f(C)=2+4=6 sits behind G(f=5), preventing A* from ever discovering the cheaper cost-4 route S,A,C,F,G.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · First two pops in A*",
          "prompt": "From S(g=0, h=4, f=4): A has g=1, h=4, f=5 and B has g=4, h=2, f=6. Popping A(f=5) generates C(g=2, h=4, f=6) and D(g=3, h=2, f=5). Which node pops next?",
          "type": "MCQ",
          "options": [
            {
              "text": "B (alphabetically before C and D)",
              "ok": false
            },
            {
              "text": "C (because g(C)=2 < g(D)=3)",
              "ok": false
            },
            {
              "text": "F (from C)",
              "ok": false
            },
            {
              "text": "D (f=5)",
              "ok": true
            }
          ],
          "takeaway": "D(f=5) strictly beats B(f=6) and C(f=6)."
        },
        {
          "label": "Part (b) · Why A* halts before expanding C",
          "prompt": "Popping D(g=3, f=5) generates G(g=5, h=0, f=5). Why doesn't A* find the cheaper cost-4 path S,A,C,F,G?",
          "type": "MCQ",
          "options": [
            {
              "text": "Manhattan h(C)=4 overestimates true h*(C)=2, so f(C)=6 sits behind G(f=5) and G pops first",
              "ok": true
            },
            {
              "text": "C was already closed before D",
              "ok": false
            },
            {
              "text": "A* returns S,A,C,F,G after popping G",
              "ok": false
            },
            {
              "text": "Edge C-F has weight 5",
              "ok": false
            }
          ],
          "takeaway": "Because G(f=5) < C(f=6), A* pops G immediately and returns S,A,D,G."
        },
        {
          "label": "Part (c) · A* path",
          "prompt": "Enter the path returned by A* (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,A,D,G"
          ],
          "placeholder": "S,A,D,G",
          "takeaway": "Tracing G(p=D) -> D(p=A) -> A(p=S) yields S,A,D,G."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-5",
      "term": "2025T3FN",
      "qnum": 5,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Branch & Bound path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "BnB finds optimal cost-4 route",
      "comp_img": "assets/img/2025T3FN/C003_007.jpg",
      "q_img": "assets/img/2025T3FN/Q005.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by Branch-and-Bound search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z,G",
      "accept": [
        "S,A,C,F,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,A,C,F,G",
      "hints": [
        "Extend the minimum-g partial path in OPEN (no cycles on a path), completely ignoring h(n).",
        "Keep extending g=1, g=2, g=3 paths until a path ending at G is popped with the smallest g."
      ],
      "steps": [
        "Step 1 — Start OPEN = [(S, g=0)]. Using 2025T3FN weights (S-A=1, S-B=4, A-C=1, A-D=2, B-D=1, B-E=2, C-F=1, D-F=2, D-G=2, E-G=1, F-G=1), pick (S,0) → (S,A, g=1), (S,B, g=4).",
        "Step 2 — Pick (S,A, g=1) → (S,A,C, g=2), (S,A,D, g=3). Pick (S,A,C, g=2) → (S,A,C,F, g=3).",
        "Step 3 — At g=3: pick (S,A,D, g=3) → (S,A,D,B, g=4), (S,A,D,F, g=5), (S,A,D,G, g=5); pick (S,A,C,F, g=3) → (S,A,C,F,G, g=4) and (S,A,C,F,D, g=5).",
        "Step 4 — At g=4, (S,A,C,F,G, g=4) is selected before any g=5 goal path (S,A,D,G) → optimal path S,A,C,F,G (cost 1+1+1+1 = 4)."
      ],
      "trap": "Do not terminate when (S,A,D,G, g=5) is generated while expanding (S,A,D, g=3); BnB must continue until a goal path is actually popped as the minimum-cost entry in OPEN (here g=4).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Partial paths at g=3 in BnB",
          "prompt": "Starting from S(0): (S,A,1)->(S,A,C,2),(S,A,D,3); then (S,A,C,2)->(S,A,C,F,3). Which two g=3 paths generate goal candidates?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only (S,A,D, g=3) reaches G",
              "ok": false
            },
            {
              "text": "(S,B,D, g=3) gives g=5, and (S,A,D, g=3) gives g=4",
              "ok": false
            },
            {
              "text": "(S,A,D, g=3) gives (S,A,D,G, g=5), and (S,A,C,F, g=3) gives (S,A,C,F,G, g=4)",
              "ok": true
            },
            {
              "text": "(S,A,C,F, g=3) gives g=5, and (S,A,D, g=3) gives g=4",
              "ok": false
            }
          ],
          "takeaway": "BnB keeps going after generating (S,A,D,G, g=5) until a goal path is actually popped as minimum in OPEN."
        },
        {
          "label": "Part (b) · Branch-and-Bound optimal path",
          "prompt": "At g=4, BnB pops the optimal goal path before any g=5 path. Enter that path (no spaces).",
          "type": "SA",
          "accept": [
            "S,A,C,F,G"
          ],
          "placeholder": "S,A,C,F,G",
          "takeaway": "Optimal cost 1+1+1+1 = 4 is achieved by S,A,C,F,G."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-6",
      "term": "2025T3FN",
      "qnum": 6,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Which algorithm finds the shortest path?",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Only BnB finds cost-4 optimum",
      "comp_img": "assets/img/2025T3FN/C003_007.jpg",
      "q_img": "assets/img/2025T3FN/Q006.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "For the given map, which algorithm finds the shortest path from S to G?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compare the exact total edge-weight costs of Best-First (Q3), A* (Q4), and Branch-and-Bound (Q5).",
        "Check option images Q006_o1..o4 to pick the exact match."
      ],
      "steps": [
        "Step 1 — Summarize the path costs on 2025T3FN C003_007: Best-First Search found S,B,D,G (or S,B,E,G) with cost 4+1+2 = 7 (or 4+2+1 = 7); A* found S,A,D,G with cost 1+2+2 = 5.",
        "Step 2 — Branch-and-Bound found S,A,C,F,G with cost 1+1+1+1 = 4, which is strictly lower than both A* (5) and Best-First (7).",
        "Step 3 — Match option images: A = 'A* Search Algorithm', B = 'Branch-and-Bound Search Algorithm', C = 'Both A* and Branch-and-Bound Search Algorithms', D = 'None of these' → Option B."
      ],
      "trap": "Never assume A* automatically ties Branch-and-Bound for shortest path; whenever Manhattan distance overestimates diagonal/shortcut edges, A* loses optimality and only BnB guarantees the shortest path.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-7",
      "term": "2025T3FN",
      "qnum": 7,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Is the heuristic admissible?",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Four nodes break Manhattan admissibility",
      "comp_img": "assets/img/2025T3FN/C003_007.jpg",
      "q_img": "assets/img/2025T3FN/Q007.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "Select the correct statement about the given graph.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Compute true shortest-path costs h*(n) to G(3,3) for every node and check if h(n) <= h*(n) holds everywhere.",
        "Look at nodes adjacent to G first—F(3,1) and E(2,4) both have weight-1 edges directly to G across Manhattan distance 2!"
      ],
      "steps": [
        "Step 1 — True shortest-path distances h*(n) to G(3,3) on 2025T3FN C003_007: h*(G)=0, h*(E)=1 (E-G=1), h*(F)=1 (F-G=1), h*(C)=2 (C-F-G=1+1), h*(D)=2 (D-G=2), h*(A)=3 (A-C-F-G=1+1+1), h*(B)=3 (B-E-G=2+1 or B-D-G=1+2), h*(S)=4 (S-A-C-F-G=4).",
        "Step 2 — Compare against Manhattan distances h(n): violations occur at FOUR nodes—E (h=2 > h*=1), F (h=2 > h*=1), C (h=4 > h*=2), and A (h=4 > h*=3).",
        "Step 3 — Because h(n) exceeds h*(n) at A, C, E, and F (and A* returned suboptimal cost 5 vs true optimum 4), the heuristic is not admissible → Option B ('Heuristic is not admissible.')."
      ],
      "trap": "Notice h(S)=4 = h*(S)=4 and h(D)=2 = h*(D)=2; checking only S or nodes along A*'s path misses the violations at A, C, E, and F.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-8",
      "term": "2025T3FN",
      "qnum": 8,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Even-length path induces Alpha cutoff",
      "comp_img": null,
      "q_img": "assets/img/2025T3FN/Q008.jpg",
      "comp_txt": "",
      "q_txt": "Determine the eval of node N that will induce a cutoff to prune its siblings. Enter an even number. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 16",
      "accept": [
        "2",
        "4"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2 or 4",
      "hints": [
        "Label the 5 nodes along path [2, 14, 4, 10, N] alternating MAX/MIN starting with depth 0 = MAX.",
        "Find the active lower bound α passed down to N's MIN parent, then intersect with even integers strictly between 0 and 15."
      ],
      "steps": [
        "Step 1 — Assign alternating types from root MAX along [2, 14, 4, 10, N]: depth 0 MAX = 2 (α=2), depth 1 MIN = 14 (β=14), depth 2 MAX = 4 (α=max(2,4)=4), depth 3 MIN = 10 (β=min(14,10)=10, inherited α=4), depth 4 MAX = N.",
        "Step 2 — Node N is a child of the depth-3 MIN node (current eval 10), whose MAX parent at depth 2 already guarantees α = 4. When N returns eval(N) to depth-3 MIN, MIN updates to min(10, eval(N)) and prunes N's remaining siblings iff min(10, eval(N)) <= α = 4, i.e., eval(N) <= 4.",
        "Step 3 — Evals are restricted to even numbers greater than 0 and less than 15: {2, 4, 6, 8, 10, 12, 14}. Values satisfying eval(N) <= 4 are 2 and 4 → official answer is 2 or 4."
      ],
      "trap": "Do not enter 0 (the passage specifies 'greater than zero') and do not confuse the cutoff threshold with the parent's current value 10 or the root's value 2 (the tightest MAX ancestor bound is α = max(2, 4) = 4, so BOTH 2 and 4 trigger the cutoff).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Alpha/beta bounds at N's MIN parent",
          "prompt": "Along root-MAX path [2, 14, 4, 10, N], depth-3 MIN (eval 10) is N's parent. What tightest (alpha, beta) bounds does depth-3 MIN hold before evaluating N?",
          "type": "MCQ",
          "options": [
            {
              "text": "alpha = 2, beta = 10",
              "ok": false
            },
            {
              "text": "alpha = 2, beta = 14",
              "ok": false
            },
            {
              "text": "alpha = 4, beta = 14",
              "ok": false
            },
            {
              "text": "alpha = 4, beta = 10",
              "ok": true
            }
          ],
          "takeaway": "MAX ancestors give alpha = max(2, 4) = 4, and MIN ancestors give beta = min(14, 10) = 10."
        },
        {
          "label": "Part (b) · Cutoff inequality at depth-3 MIN",
          "prompt": "When child N returns eval(N) to depth-3 MIN (alpha=4, beta=10), which condition triggers an alpha-cut pruning N's siblings?",
          "type": "MCQ",
          "options": [
            {
              "text": "eval(N) <= 2 only",
              "ok": false
            },
            {
              "text": "eval(N) >= 10",
              "ok": false
            },
            {
              "text": "eval(N) < 4 strictly (4 does not cut)",
              "ok": false
            },
            {
              "text": "eval(N) <= 4 (inclusive)",
              "ok": true
            }
          ],
          "takeaway": "MIN prunes siblings whenever min(10, eval(N)) <= alpha = 4, i.e., eval(N) <= 4."
        },
        {
          "label": "Part (c) · Valid even eval(N) in (0, 15)",
          "prompt": "From even numbers strictly greater than 0 and less than 15 ({2,4,6,8,10,12,14}), enter one eval(N) that induces the cutoff.",
          "type": "SA",
          "accept": [
            "2",
            "4"
          ],
          "placeholder": "e.g. 2",
          "takeaway": "Since 0 is excluded, the valid even values satisfying eval(N) <= 4 are 2 and 4."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-9",
      "term": "2025T3FN",
      "qnum": 9,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "MIN-parent pruning = Alpha cutoff",
      "comp_img": null,
      "q_img": "assets/img/2025T3FN/Q009.jpg",
      "comp_txt": "",
      "q_txt": "What type of cut-off is induced by the eval selected for N?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Check the player type of N's PARENT along the 5-node path [2, 14, 4, 10, N] starting from root MAX.",
        "Pruning at a MIN node against a MAX ancestor's α-bound is an Alpha cutoff."
      ],
      "steps": [
        "Step 1 — Along [2(MAX), 14(MIN), 4(MAX), 10(MIN), N(MAX)], node N is at depth 4 (MAX), so its parent (current eval 10) is a MIN node at depth 3.",
        "Step 2 — Returning eval(N) ∈ {2, 4} drops the depth-3 MIN node to <= 4, meeting or falling below the α = 4 lower bound guaranteed to its depth-2 MAX parent, so MAX will never pick this branch and N's right siblings are pruned.",
        "Step 3 — Pruning at a MIN node due to a MAX ancestor's α-bound is an Alpha Cutoff → Option A ('Alpha Cutoff')."
      ],
      "trap": "Do not classify the cutoff by N's own type (MAX) as a Beta cutoff; the cutoff occurs at N's PARENT (depth-3 MIN) where the pruned siblings attach.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-10",
      "term": "2025T3FN",
      "qnum": 10,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L1",
      "twistTag": "MAX-branching solves all leaves first",
      "comp_img": "assets/img/2025T3FN/C010_011.jpg",
      "q_img": "assets/img/2025T3FN/Q010.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to D. Use these labels to enter a horizon node or a list of horizon nodes in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "SSS*: SOLVED / purged / never-queued leaves",
      "accept": [
        "A,B,C,D"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,C,D",
      "hints": [
        "In 2025T3FN C010_011, squares (MAX) have out-degree 2 while circles (MIN) have out-degree 1—the exact dual of 2025T3AN!",
        "A LIVE MAX node pushes ALL children with h=+∞, so every leaf is expanded at +∞ before any finite SOLVED value can be popped."
      ],
      "steps": [
        "Step 1 — Read 2025T3FN C010_011: root R (square, MAX, deg 2) → m1, m2 (circles, MIN, deg 1 each) → M1, M2 (squares, MAX, deg 2 each) → m3, m4 under M1 and m5, m6 under M2 (circles, MIN, deg 1 each) → horizon squares A=11, B=70, C=48, D=54.",
        "Step 2 — Because all LIVE entries carry h = +∞ (strictly greater than any finite leaf value) and ties pick deepest then leftmost: R pushes m1, m2 (+∞) → m1→M1→{m3,m4} → m3→A marks (A,S,11); next deepest +∞ is m4→B marking (B,S,70).",
        "Step 3 — Next highest in OPEN is still (m2, L, +∞) > 70! So SSS* expands m2→M2→{m5,m6} → m5→C marks (C,S,48) and m6→D marks (D,S,54). All four horizon nodes receive SOLVED status before any SOLVED node is popped → A,B,C,D."
      ],
      "trap": "Students often think that once (B,S,70) is found, C and D won't be expanded; in SSS*, (m2,L,+∞) has h=+∞ > 70, so the entire right MAX-subtree is descended to the horizon before (B,S,70) can ever be popped.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Why (B,S,70) does not stop expansion of the right subtree",
          "prompt": "After R pushes (m1,L,+inf) and (m2,L,+inf), descending m1->M1 solves A(11) and B(70). What is the highest-h node remaining in OPEN?",
          "type": "MCQ",
          "options": [
            {
              "text": "(A, S, 11), because A is leftmost",
              "ok": false
            },
            {
              "text": "(B, S, 70), because 70 is a SOLVED leaf",
              "ok": false
            },
            {
              "text": "(m2, L, +inf), because +inf strictly beats 70",
              "ok": true
            },
            {
              "text": "(R, S, 70), because M1 already solved",
              "ok": false
            }
          ],
          "takeaway": "Every LIVE entry with h = +inf is popped before any finite-h SOLVED node can be popped."
        },
        {
          "label": "Part (b) · All SOLVED horizon nodes",
          "prompt": "Expanding (m2,L,+inf) -> M2 -> {m5, m6} solves C(48) and D(54) before B(70) pops. List all SOLVED leaves alphabetically.",
          "type": "SA",
          "accept": [
            "A,B,C,D"
          ],
          "placeholder": "A,B,C,D",
          "takeaway": "All four horizon leaves receive SOLVED status before any SOLVED pop => A,B,C,D."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-11",
      "term": "2025T3FN",
      "qnum": 11,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "Winning leaf B=70 purges A,C,D",
      "comp_img": "assets/img/2025T3FN/C010_011.jpg",
      "q_img": "assets/img/2025T3FN/Q011.jpg",
      "comp_txt": "GAMES: SSS STAR The figure shows a game tree with evaluation function values at the horizon nodes. The horizon nodes are labeled from A to D. Use these labels to enter a horizon node or a list of horizon nodes in short answers. Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie. Run SSS* algorithm on the game tree, then answer the sub-questions.",
      "q_txt": "SSS*: SOLVED / purged / never-queued leaves",
      "accept": [
        "A,C,D"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,C,D",
      "hints": [
        "After all 4 leaves enter OPEN as SOLVED — (B,S,70), (D,S,54), (C,S,48), (A,S,11) — pop the highest h first.",
        "Whenever a SOLVED child of a MAX node is popped, SSS* pushes (MAX-parent, S, h) and PURGES all other descendants of that MAX-parent from OPEN."
      ],
      "steps": [
        "Step 1 — After Step 13 of the SSS* trace, OPEN holds all four SOLVED leaves sorted by descending h: [(B,S,70), (D,S,54), (C,S,48), (A,S,11)].",
        "Step 2 — Pop (B,S,70): B is the sole (last) child of MIN m4 → push (m4,S,70). Pop (m4,S,70): parent is MAX node M1 → push (M1,S,70) and PURGE all descendants of M1 from OPEN, which removes (A,S,11)! (A is pruned by MAX-ancestor M1.)",
        "Step 3 — Pop (M1,S,70): sole child of MIN m1 → push (m1,S,70). Pop (m1,S,70): parent is MAX root R → push (R,S,70) and PURGE all descendants of R from OPEN, which removes (D,S,54) and (C,S,48)! (C and D are pruned by MAX-ancestor R.)",
        "Step 4 — Pop (R,S,70) and terminate with minimax value 70. Horizon nodes removed from OPEN by a MAX-ancestor (in alphabetical order) = A,C,D."
      ],
      "trap": "Do not omit A or think only the right subtree (C,D) is purged: M1 is a MAX ancestor of both A and B, so B=70 purges A at M1 first, and then purges C and D at root R.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Leaf purged when MAX node M1 solves",
          "prompt": "From OPEN = [(B,S,70), (D,S,54), (C,S,48), (A,S,11)], popping B->m4 solves MAX parent M1 at 70. Which leaf is purged from OPEN?",
          "type": "SA",
          "accept": [
            "A"
          ],
          "placeholder": "e.g. A",
          "takeaway": "M1 is a MAX ancestor of A and B, so solving M1 at 70 immediately purges (A,S,11)."
        },
        {
          "label": "Part (b) · Leaves purged when MAX root R solves",
          "prompt": "Next (M1,S,70)->(m1,S,70) solves MAX root R at 70. Which remaining SOLVED leaves are purged from OPEN?",
          "type": "MCQ",
          "options": [
            {
              "text": "B, C, and D",
              "ok": false
            },
            {
              "text": "NIL (none left)",
              "ok": false
            },
            {
              "text": "Only D",
              "ok": false
            },
            {
              "text": "C and D",
              "ok": true
            }
          ],
          "takeaway": "Solving root R purges all remaining descendants in OPEN: (D,S,54) and (C,S,48); B was popped, not purged."
        },
        {
          "label": "Part (c) · All pruned SOLVED horizon nodes",
          "prompt": "List all SOLVED horizon nodes pruned from OPEN by MAX ancestors in alphabetical order.",
          "type": "SA",
          "accept": [
            "A,C,D"
          ],
          "placeholder": "A,C,D",
          "takeaway": "Combining A (purged at M1) with C and D (purged at R) gives A,C,D."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-12",
      "term": "2025T3FN",
      "qnum": 12,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "High-cost AND-branch tiebreak & K-flip",
      "comp_img": "assets/img/2025T3FN/C012_014.jpg",
      "q_img": "assets/img/2025T3FN/Q012.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "S,C,B,G",
        "C,B,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,C,B,G or C,B,G",
      "hints": [
        "Read every node value and AND-arc from 2025T3FN C012_014 (edge cost=2; primitives H=2, I=4, J=6, K=8, L=2; note C→{K,L} IS an AND-arc here!).",
        "For an AND-node with two unsolved branches, Tie-breaker 2 expands the unsolved branch with the HIGHER cost first."
      ],
      "steps": [
        "Step 1 — Exact 2025T3FN C012_014 values (edge cost=2): S(10) has OR branches A(30) vs [B(6) AND C(12)]. A has [D(10) AND E(4)] vs primitive I(4). B has [F(1) AND G(3)] vs primitive K(8). C has [K(8) AND L(2)] (AND-arc present!). D→H(2), E→[H(2) AND I(4)], F→J(6), G→[J(6) AND K(8)].",
        "Step 2 — Expand S: branch A = 30+2 = 32; branch B&C = (6+2)+(12+2) = 22. Best marked graph: S→{B,C} (cost 22). Tie-breaker 2 picks higher-cost unsolved AND-branch: C(12) > B(6) → choose C.",
        "Step 3 — Expand C: children are primitives K(8) AND L(2) (both SOLVED) → cost(C) = (8+2)+(2+2) = 14 (C SOLVED). Propagate S = (6+2)+(14+2) = 24 (< 32). Next unsolved node in marked graph is B.",
        "Step 4 — Expand B: branch F&G = (1+2)+(3+2) = 8 vs primitive K(8, SOLVED) = 8+2 = 10 → B marks F&G (cost 8), propagating S = (8+2)+(14+2) = 26 (< 32). Tie-breaker 2 on {F(1), G(3)} picks higher-cost branch G (3 > 1).",
        "Step 5 — Expand G: primitives J(6) AND K(8) (both SOLVED) → cost(G) = (6+2)+(8+2) = 18 (G SOLVED). Back-propagating to B: F&G = (1+2)+(18+2) = 23 > primitive K = 8+2 = 10! B flips to SOLVED primitive K (cost 10, B SOLVED) → S updates to (10+2)+(14+2) = 28 (< 32, SOLVED)! Expansion order = S,C,B,G (official key accepts S,C,B,G or C,B,G)."
      ],
      "trap": "Three traps: (1) Tie-breaker 2 picks C(12) BEFORE B(6) and G(3) BEFORE F(1); (2) C→{K,L} has an AND-arc in FN (unlike AN!); (3) after G jumps to 18, B switches to primitive K(8) and immediately solves B and S, so F is NEVER expanded.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial marked branch and Tie-breaker 2 at S",
          "prompt": "With edge cost 2, S has OR-branch A(30 -> 32) vs AND-branch B(6)&C(12) ((6+2)+(12+2)=22). Which unsolved node in B&C expands first?",
          "type": "MCQ",
          "options": [
            {
              "text": "B — lower heuristic (6 < 12) and alphabetical first",
              "ok": false
            },
            {
              "text": "A — single OR-branch expands first",
              "ok": false
            },
            {
              "text": "K — primitive node expands first",
              "ok": false
            },
            {
              "text": "C — Tie-breaker 2 picks the higher-cost unsolved AND-branch (12 > 6)",
              "ok": true
            }
          ],
          "takeaway": "Expanding C -> AND(K=8, L=2) solves C at (8+2)+(2+2) = 14, raising S to 24 (< 32)."
        },
        {
          "label": "Part (b) · Expanding B and Tie-breaker 2 on {F, G}",
          "prompt": "Expanding B marks AND(F=1, G=3) (cost 8 < primitive K=10), raising S to 26. Tie-breaker 2 picks G(3) > F(1). What happens after expanding G -> AND(J=6, K=8)?",
          "type": "MCQ",
          "options": [
            {
              "text": "S switches to A (32) and expands A",
              "ok": false
            },
            {
              "text": "G solves at 8 because C is OR",
              "ok": false
            },
            {
              "text": "cost(G)=18 makes F&G=23 > primitive K=10, so B flips to SOLVED K(10) and solves S at 28 (< 32)",
              "ok": true
            },
            {
              "text": "F is expanded next because B keeps F&G marked",
              "ok": false
            }
          ],
          "takeaway": "Flipping B to SOLVED primitive K(10) immediately solves B and S, so F is never expanded."
        },
        {
          "label": "Part (c) · Complete AO* expansion order",
          "prompt": "Enter the nodes expanded by AO* in order (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,C,B,G",
            "C,B,G"
          ],
          "placeholder": "S,C,B,G",
          "takeaway": "The verified expansion order is S,C,B,G (key also accepts C,B,G)."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-13",
      "term": "2025T3FN",
      "qnum": 13,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L2",
      "twistTag": "Four-step AO* S-cost trace",
      "comp_img": "assets/img/2025T3FN/C012_014.jpg",
      "q_img": "assets/img/2025T3FN/Q013.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "22,24,26,28",
        "24,26,28"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "22,24,26,28 or 24,26,28",
      "hints": [
        "Remember each edge costs 2 units (so a 2-child AND-arc adds 2+2 = 4).",
        "Compute the value propagated to S immediately after each expansion in S, C, B, G."
      ],
      "steps": [
        "Step 1 — After expanding S: branch A = 30+2 = 32 vs branch B&C = (6+2)+(12+2) = 22 → S updates to 22.",
        "Step 2 — After expanding C (higher-cost branch of B&C): C→{K(8), L(2)} gives cost(C) = (8+2)+(2+2) = 14 (SOLVED) → S = (6+2)+(14+2) = 24 (< 32).",
        "Step 3 — After expanding B: branch F&G = (1+2)+(3+2) = 8 vs primitive K = 8+2 = 10 → B updates from 6 to 8 → S = (8+2)+(14+2) = 26 (< 32).",
        "Step 4 — After expanding G (higher-cost branch of F&G): G→{J(6), K(8)} gives cost(G) = (6+2)+(8+2) = 18 → B's F&G = 23 > primitive K = 10, so B flips to K (cost 10, SOLVED) → S = (10+2)+(14+2) = 28 (< 32, SOLVED). Sequence of S-values = 22,24,26,28 (official key accepts 22,24,26,28 or 24,26,28)."
      ],
      "trap": "If you miss the AND-arc under C (treating C as OR of K and L), you would get cost(C)=4 instead of 14 and derail the entire sequence of S updates.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · S value after expanding C (with AND-arc to K and L)",
          "prompt": "After expanding S, S = 22. Expanding C -> AND(K=8, L=2) solves C at (8+2)+(2+2) = 14. What new value propagates to S?",
          "type": "SA",
          "accept": [
            "24"
          ],
          "placeholder": "e.g. 24",
          "takeaway": "S = (h(B)+2) + (cost(C)+2) = (6+2) + (14+2) = 24 (< 32)."
        },
        {
          "label": "Part (b) · S values after expanding B and G",
          "prompt": "Expanding B raises B from 6 to 8 (via F&G), and expanding G forces B to flip to primitive K (cost 10, SOLVED). What two values propagate to S?",
          "type": "MCQ",
          "options": [
            {
              "text": "26 then 28",
              "ok": true
            },
            {
              "text": "24 then 28",
              "ok": false
            },
            {
              "text": "26 then 32",
              "ok": false
            },
            {
              "text": "25 then 28",
              "ok": false
            }
          ],
          "takeaway": "After B: (8+2)+(14+2) = 26; after G: (10+2)+(14+2) = 28 (SOLVED)."
        },
        {
          "label": "Part (c) · Full propagated S-value sequence",
          "prompt": "Enter the comma-separated list of values propagated to S after each expansion.",
          "type": "SA",
          "accept": [
            "22,24,26,28",
            "24,26,28"
          ],
          "placeholder": "22,24,26,28",
          "takeaway": "The verified propagated sequence is 22,24,26,28 (or 24,26,28)."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-14",
      "term": "2025T3FN",
      "qnum": 14,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "AO*: is the heuristic admissible / optimal?",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Inflated h(A)=30 hides cost-8 optimum",
      "comp_img": "assets/img/2025T3FN/C012_014.jpg",
      "q_img": "assets/img/2025T3FN/Q014.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR decomposition of problem S into smaller problems. The nodes are uniquely identified by labels (S, A, B, C, …). Each node shows the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. A primitive node is added to the graph, with SOLVED status, when its parent is expanded. And therefore, a primitive node is never expanded. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, select the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the sub-questions.",
      "q_txt": "What can you conclude about the given AND-OR decomposition?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Check the true optimal solution cost h*(A) of the unexpanded node A(h=30) via its direct edge to primitive I(4).",
        "Compare initial h(n) against h*(n) at A, D, and S."
      ],
      "steps": [
        "Step 1 — Compute true optimal costs h*(n) from primitives H=2, I=4, J=6, K=8, L=2 (edge cost=2): h*(D) = 2+2 = 4, h*(E) = (2+2)+(4+2) = 10, h*(F) = 6+2 = 8, h*(G) = (6+2)+(8+2) = 18.",
        "Step 2 — Level 1 & root true costs: h*(A) = min((4+2)+(10+2), 4+2) = 6 (direct edge to primitive I=4!); h*(B) = min((8+2)+(18+2), 8+2) = 10; h*(C) = (8+2)+(2+2) = 14; h*(S) = min(6+2, (10+2)+(14+2)) = min(8, 28) = 8!",
        "Step 3 — Compare initial h(n) vs h*(n): h(A)=30 >> h*(A)=6, h(D)=10 > h*(D)=4, and even h(S)=10 > h*(S)=8! Because h(A)=30 grossly overestimated A, AO* returned cost 28 instead of optimal cost 8 → Option B ('The heuristic is inadmissible.')."
      ],
      "trap": "Do not think 'S went up monotonically 10→22→24→26→28 so h must be admissible!' Monotonic increases along the explored B&C side only show B, C, F, G were underestimates; the unexplored A branch had h(A)=30 >> h*(A)=6.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-15",
      "term": "2025T3FN",
      "qnum": 15,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "No Wheel class drops 108,109",
      "comp_img": "assets/img/2025T3FN/C015_017.jpg",
      "q_img": "assets/img/2025T3FN/Q015.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "Which of the following rule-data tuples occur in the conflict set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Check Row 1 Class nodes in 2025T3FN C015_017 carefully—there are ONLY 3 classes (Passenger, Power, Cargo), NO Wheel class!",
        "Route WMEs 101..109 into A7..A14, then join on ^vin at B1 (Luxury-Car), B2 (Minivan), and B3 (Truck)."
      ],
      "steps": [
        "Step 1 — Route WMEs into 2025T3FN leaf Alpha nodes: 101(Cargo A1 flat)→A14; 102(Passenger A1 limit=2)→A7; 103(Passenger B2 limit=8)→A8; 104(Passenger C3 limit=2)→A7; 105(Power A1 hp=400)→A10(>100), A12(>300), A13(<500); 106(Power B2 hp=250)→A10(>100), A11(<300), A13(<500); 107(Power C3 hp=900)→A9(>700), A10(>100), A12(>300); 108(Wheel B2 regular) and 109(Wheel C3 regular) fail Row-1 class tests and are DROPPED!",
        "Step 2 — Evaluate Beta joins on ^vin: B1 (Luxury-Car = A7 ⋈ A9) matches vin=C3 via {104, 107} → (Luxury-Car,104,107) [Option A]. B2 (Minivan = A8 ⋈ A10 ⋈ A11) matches vin=B2 via {103, 106, 106} → (Minivan,103,106) [Option B].",
        "Step 3 — B3 (Truck = A7 ⋈ A12 ⋈ A13 ⋈ A14, with A7 wired via the dogleg line to B3) matches vin=A1 via {102, 105, 105, 101} → (Truck,101,102,105) [Option C]. Option D (Minivan,103,106,108) is INVALID because Wheel WME 108 has no alpha node in this Rete net → Official answer: A, B, C."
      ],
      "trap": "WMEs 108 and 109 are deliberately planted in Working Memory as red herrings—unlike 2025T3AN, there is NO Wheel branch in 2025T3FN's Rete network, making Option D (Minivan,103,106,108) completely bogus.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-16",
      "term": "2025T3FN",
      "qnum": 16,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "4-test Truck beats 3-test Minivan",
      "comp_img": "assets/img/2025T3FN/C015_017.jpg",
      "q_img": "assets/img/2025T3FN/Q016.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity for conflict resolution then which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Count the number of leaf Alpha tests feeding each Beta join node (B1, B2, B3) in 2025T3FN C015_017.",
        "Do not forget the dogleg wire connecting A7 (^limit=2) to B3 (Truck)."
      ],
      "steps": [
        "Step 1 — Valid conflict set from Q15: A=(Luxury-Car,104,107), B=(Minivan,103,106), C=(Truck,101,102,105). (D is not in the conflict set.)",
        "Step 2 — Count LHS condition tests (incoming leaf Alpha nodes) for each matched rule: Luxury-Car (B1) has 2 leaf tests (A7: limit=2, A9: hp>700; 2 WMEs); Minivan (B2) has 3 leaf tests (A8: limit=8, A10: hp>100, A11: hp<300; 2 WMEs); Truck (B3) has 4 leaf tests (A7: limit=2, A12: hp>300, A13: hp<500, A14: bed=flat; 3 WMEs).",
        "Step 3 — Truck is strictly the most specific rule (4 alpha tests and 3 WMEs) → Option C ('Truck,101,102,105')."
      ],
      "trap": "Missing the dogleg wire from A7 to B3 makes Truck look like it has 3 tests (tying Minivan), and mistakenly including invalid Option D (Minivan,103,106,108) would also mislead your count.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-17",
      "term": "2025T3FN",
      "qnum": 17,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Dropped WME 108 Recency trap",
      "comp_img": "assets/img/2025T3FN/C015_017.jpg",
      "q_img": "assets/img/2025T3FN/Q017.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for classification of vehicles is shown in the figure. Labels A1, A2, A3, ..., A10, A11, A12, A13, ..., and B1, B2, B3 uniquely identify nodes in the network. When required, use the above label ordering to break ties and to enter short answers. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to WMEs in the Alpha nodes. For each WME identify its location (node label) in the Rete Net, then prepare the conflict set for the first Match-Resolve-Execute cycle, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Recency for conflict resolution which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Only compare tuples that are actually IN the conflict set from Q15—discard invalid distractors first.",
        "Pick the valid tuple with the largest (most recent) WME timestamp."
      ],
      "steps": [
        "Step 1 — List the valid conflict-set tuples from Q15 with timestamps sorted newest-first: A = (Luxury-Car: 107, 104), B = (Minivan: 106, 103), C = (Truck: 105, 102, 101).",
        "Step 2 — Eliminate Option D (Minivan,103,106,108) because Wheel WME 108 does not match any node in the 2025T3FN Rete net, so D is not in the conflict set.",
        "Step 3 — Compare newest timestamps among valid tuples: 107 (Luxury-Car) > 106 (Minivan) > 105 (Truck) → Option A ('Luxury-Car,104,107')."
      ],
      "trap": "Scanning the option list blindly for the biggest number spots '108' in Option D (Minivan,103,106,108)—a classic trap because WME 108 was filtered out at the root!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-18",
      "term": "2025T3FN",
      "qnum": 18,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Inconsistent effects give order-dependent states",
      "comp_img": null,
      "q_img": "assets/img/2025T3FN/Q018.jpg",
      "comp_txt": "",
      "q_txt": "Consider actions a and b and two feasible orderings (a then b) and (b then a). Which of the following conditions will produce different outcomes for each ordering?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "The prompt explicitly states BOTH orderings (a then b) and (b then a) are FEASIBLE—ask which condition makes their resulting states differ.",
        "Trace the truth value of proposition P after (a then b) vs after (b then a) under Option B."
      ],
      "steps": [
        "Step 1 — Test Option B: P ∈ add-effects(a) and P ∈ del-effects(b) (GraphPlan 'inconsistent effects'). Neither precondition is violated, so both orderings remain feasible.",
        "Step 2 — Trace the final state under Option B: running (a then b) adds P first and then deletes P, ending with P FALSE; running (b then a) deletes P first and then adds P, ending with P TRUE → different outcomes!",
        "Step 3 — By contrast, Option A (P ∈ pre(a) ∩ del(b), 'interference') makes (b then a) INFEASIBLE rather than producing two feasible orderings with different outcomes → Option B."
      ],
      "trap": "Compare with 2025T3AN Q18: here BOTH orderings are given as feasible and we want 'different outcomes' (inconsistent effects = add ∩ del, Option B), NOT 'only one feasible' (interference, Option A).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-19",
      "term": "2025T3FN",
      "qnum": 19,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "All four action-mutex cases hold",
      "comp_img": null,
      "q_img": "assets/img/2025T3FN/Q019.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, actions a and b in layer n are mutex __________ .",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C, D",
      "hints": [
        "Check each option against GraphPlan's three action-mutex definitions: Competing Needs, Interference, and Inconsistent Effects.",
        "Verify whether Option B (mutual deletion of a shared precondition) is an instance of Interference."
      ],
      "steps": [
        "Step 1 — Option A ('P in pre(a) and Q in pre(b) are mutex') is Competing Needs → mutex (A ✓).",
        "Step 2 — Option C ('P in pre(a) and in del-effects(b)') is Interference → mutex (C ✓). Option B ('P in pre(a), del(a), pre(b), del(b)') is two-way Interference (e.g., Putdown(A) and Stack(A,B) both consuming holding(A); neither ordering is executable) → mutex (B ✓).",
        "Step 3 — Option D ('P in add-effects(a) and in del-effects(b)') is Inconsistent Effects → mutex (D ✓). All four conditions imply a and b are mutex → A, B, C, D."
      ],
      "trap": "Do not skip Option B—mutual deletion of a shared precondition makes BOTH serial orderings infeasible and is literally the exact mechanism behind (Putdown(A), Stack(A,B)) being mutex in Q23!",
      "modelAnswer": "",
      "keywords": [],
      "alsoIn": "2025T3AN · Q19",
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-20",
      "term": "2025T3FN",
      "qnum": 20,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "GraphPlan: layers, mutex rules, theory",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Prop mutex requires all pairs",
      "comp_img": null,
      "q_img": "assets/img/2025T3FN/Q020.jpg",
      "comp_txt": "",
      "q_txt": "In planning graphs constructed by GraphPlan, propositions P and Q in layer n are mutex __________ .",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Recall the formal Inconsistent Support rule for proposition mutex in GraphPlan.",
        "Distinguish 'every producer pair is mutex' (mutex) from 'at least one producer pair is mutex' (insufficient)."
      ],
      "steps": [
        "Step 1 — In GraphPlan, propositions P and Q in layer n are mutex (inconsistent support) iff there is NO way to produce both in parallel—that is, EVERY pair of actions (a, b) in layer n with P ∈ add(a) and Q ∈ add(b) is mutex.",
        "Step 2 — Option B ('at least one action pair is mutex') is FALSE: if even a single other producer pair is non-mutex, P and Q can co-occur and are NOT mutex (as demonstrated directly in Q24 for armEmpty and clear(B)).",
        "Step 3 — Hence only Option A states the exact GraphPlan proposition-mutex rule → Option A."
      ],
      "trap": "Watch the quantifier swap between AN Q20 ('non mutex' → at least one non-mutex pair, B) and FN Q20 ('mutex' → every pair is mutex, A).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-21",
      "term": "2025T3FN",
      "qnum": 21,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L0",
      "twistTag": "Mutex pairs rule out P0",
      "comp_img": "assets/img/2025T3FN/C021_024.jpg",
      "q_img": "assets/img/2025T3FN/Q021.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), (armEmpty, holding(A)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "What can you conclude about layer k?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Can the start state layer P0 of a GraphPlan graph ever contain mutex proposition pairs?",
        "Inspect the four mutex pairs listed for layer k in 2025T3FN C021_024."
      ],
      "steps": [
        "Step 1 — Layer P0 encodes the single consistent initial world state, so P0 always has ZERO mutex proposition pairs.",
        "Step 2 — Layer k in 2025T3FN C021_024 contains 4 mutex pairs: (on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), and (armEmpty, holding(A)).",
        "Step 3 — Because contradictory propositions appear with mutex links in layer k, k >= 1 and layer k cannot describe the start state → Option B ('Layer k cannot describe the start state of the planning problem.')."
      ],
      "trap": "Even though layer k looks small (7 propositions), the presence of even one mutex pair immediately proves it is not P0—do not pick C ('insufficient information').",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-22",
      "term": "2025T3FN",
      "qnum": 22,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Mutex preconditions disqualify Unstack(B,C)",
      "comp_img": "assets/img/2025T3FN/C021_024.jpg",
      "q_img": "assets/img/2025T3FN/Q022.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), (armEmpty, holding(A)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "Which of the following are applicable actions in layer k+1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "An action is applicable in layer k+1 ONLY IF all its preconditions exist in layer k AND no two of its preconditions are mutex in layer k.",
        "Test all 3 preconditions of Unstack(B,C) = {armEmpty, clear(B), on(B,C)} against layer k's mutex list!"
      ],
      "steps": [
        "Step 1 — Read 2025T3FN C021_024 layer k (fully populated): {clear(A), on(A,B), armEmpty, clear(B), holding(A), on(B,C), onTable(C)} with mutexes {(on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), (armEmpty, holding(A))}.",
        "Step 2 — Check A, B, C: (A) Putdown(A) needs {holding(A)} — present, singleton ✓; (B) Stack(A,B) needs {holding(A), clear(B)} — both present and NOT mutex ✓; (C) Unstack(A,B) needs {armEmpty, clear(A), on(A,B)} — all 3 present and pairwise non-mutex ✓.",
        "Step 3 — Check D: Unstack(B,C) needs {armEmpty, clear(B), on(B,C)}. Although all 3 propositions ARE present in layer k, the pair (armEmpty, clear(B)) IS MUTEX in layer k! Hence Unstack(B,C) is NOT applicable ✗ → Official answer: A, B, C."
      ],
      "trap": "Huge trap in Option D: unlike AN Q22 where a precondition was missing, here ALL THREE preconditions of Unstack(B,C) appear in layer k—you MUST check pairwise mutexes among preconditions to catch that (armEmpty, clear(B)) is mutex!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Pairwise precondition mutex check on Unstack(B,C)",
          "prompt": "All three preconditions {armEmpty, clear(B), on(B,C)} of Unstack(B,C) appear in layer k. Why is Unstack(B,C) (Option D) still NOT applicable in layer k+1?",
          "type": "MCQ",
          "options": [
            {
              "text": "clear(B) is mutex with on(B,C)",
              "ok": false
            },
            {
              "text": "on(B,C) is missing from layer k",
              "ok": false
            },
            {
              "text": "The precondition pair (armEmpty, clear(B)) is MUTEX in layer k",
              "ok": true
            },
            {
              "text": "Unstack cannot run in layer k+1 when Putdown runs",
              "ok": false
            }
          ],
          "takeaway": "GraphPlan requires preconditions to be BOTH present AND pairwise non-mutex in layer k."
        },
        {
          "label": "Part (b) · Which actions ARE applicable in layer k+1?",
          "prompt": "Checking Putdown(A) [A], Stack(A,B) [B], and Unstack(A,B) [C] against layer k mutexes {(on(A,B),holding(A)), (on(A,B),clear(B)), (armEmpty,clear(B)), (armEmpty,holding(A))}: which are applicable?",
          "type": "MCQ",
          "options": [
            {
              "text": "A, B, and C",
              "ok": true
            },
            {
              "text": "A, B, C, and D",
              "ok": false
            },
            {
              "text": "Only A and C",
              "ok": false
            },
            {
              "text": "Only A and B",
              "ok": false
            }
          ],
          "takeaway": "Putdown(A), Stack(A,B), and Unstack(A,B) have all preconditions present and pairwise non-mutex => A, B, C."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-23",
      "term": "2025T3FN",
      "qnum": 23,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "All three pairs are mutex",
      "comp_img": "assets/img/2025T3FN/C021_024.jpg",
      "q_img": "assets/img/2025T3FN/Q023.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), (armEmpty, holding(A)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "Which of the following are mutex pairs in layer k+1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B, C",
      "hints": [
        "Check Inconsistent Effects, Interference, and Competing Needs using exact operator lists from C021_024.",
        "Note nop-3 persists armEmpty and nop-4 persists clear(B)."
      ],
      "steps": [
        "Step 1 — Check A: Putdown(A) (pre={holding(A)}, del={holding(A)}) vs Stack(A,B) (pre={holding(A), clear(B)}, del={holding(A), clear(B)}). Each deletes holding(A), which is a precondition of the other (two-way Interference) → MUTEX (A ✓).",
        "Step 2 — Check B: Stack(A,B) (pre={holding(A), clear(B)}, add={armEmpty, on(A,B)}, del={holding(A), clear(B)}) vs Unstack(A,B) (pre={armEmpty, clear(A), on(A,B)}, add={clear(B), holding(A)}, del={armEmpty, on(A,B)}). Mutex by BOTH Inconsistent Effects (opposite add/del on all four fluents) AND Competing Needs (e.g., (holding(A), armEmpty) and (clear(B), on(A,B)) are mutex in layer k) → MUTEX (B ✓).",
        "Step 3 — Check C: nop-3 (pre={armEmpty}) vs nop-4 (pre={clear(B)}). Their preconditions (armEmpty, clear(B)) are mutex in layer k → Competing Needs → MUTEX (C ✓). Official answer: A, B, C."
      ],
      "trap": "Careful with Stack(A,B) vs Putdown(A): neither adds what the other deletes (no inconsistent effects) and their preconditions aren't mutex (no competing needs), yet they ARE mutex via Interference on holding(A)!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-24",
      "term": "2025T3FN",
      "qnum": 24,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L2",
      "twistTag": "Putdown(A)+nop-4 breaks prop mutex",
      "comp_img": "assets/img/2025T3FN/C021_024.jpg",
      "q_img": "assets/img/2025T3FN/Q024.jpg",
      "comp_txt": "AUTOMATED PLANNING 2 The domain description of a Blocks World with a single one-armed robot is given below. The GraphPlan algorithm is in mid-flight solving a planning problem, from the planning graph two consecutive propositional layers (layer k and k+1) are presented in the figure. Both proposition layers are fully populated (no missing propositions). Mutex proposition pairs in layer k are: (on(A,B), holding(A)), (on(A,B), clear(B)), (armEmpty, clear(B)), (armEmpty, holding(A)). Populate the action layer and mutex links, then answer the sub-questions.",
      "q_txt": "armEmpty and clear(B) in layer k+1 are non mutex because __________ .",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "List all applicable producers of armEmpty ({nop-3, Putdown(A), Stack(A,B)}) and clear(B) ({nop-4, Unstack(A,B)}) in layer k+1.",
        "Find the ONE producer pair among the 3×2 = 6 pairs that violates none of the three action-mutex rules!"
      ],
      "steps": [
        "Step 1 — Producers of armEmpty in layer k+1: {nop-3, Putdown(A), Stack(A,B)}. Producers of clear(B) in layer k+1: {nop-4, Unstack(A,B)}.",
        "Step 2 — Check Option A: (nop-3, nop-4) IS MUTEX (competing needs, since (armEmpty, clear(B)) was mutex in layer k), so Option A ('nop-3 and nop-4 are non mutex') is FALSE.",
        "Step 3 — Check Option B: Putdown(A) (pre={holding(A)}, add={armEmpty, onTable(A)}, del={holding(A)}) vs nop-4 (pre={clear(B)}, add={clear(B)}, del=∅). Competing needs? (holding(A), clear(B)) is NOT mutex in layer k. Interference? Neither deletes the other's precondition. Inconsistent effects? Neither deletes the other's add-effect. Hence Putdown(A) and nop-4 ARE NON-MUTEX!",
        "Step 4 — By GraphPlan's proposition-mutex rule (Q20), ONE non-mutex producer pair is sufficient to make armEmpty and clear(B) non-mutex in layer k+1 (even though all 5 other producer pairs are mutex) → Option B ('PutDown(A) and nop-4 are non mutex')."
      ],
      "trap": "Mutexes can DISAPPEAR in later layers (monotonic decay of mutex sets): even though (armEmpty, clear(B)) was mutex in layer k (so nop-3 and nop-4 stay mutex), the new combination Putdown(A) + nop-4 achieves both simultaneously in layer k+1.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Why Option A (nop-3 and nop-4) fails",
          "prompt": "Producers of armEmpty are {nop-3, Putdown(A), Stack(A,B)} and of clear(B) are {nop-4, Unstack(A,B)}. Why is Option A ('nop-3 and nop-4 are non mutex') FALSE?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because nop-4 is not applicable in layer k+1",
              "ok": false
            },
            {
              "text": "Because no-op actions are always mutex with each other",
              "ok": false
            },
            {
              "text": "Because nop-3 deletes clear(B)",
              "ok": false
            },
            {
              "text": "Because (armEmpty, clear(B)) was mutex in layer k, so nop-3 and nop-4 are mutex by competing needs",
              "ok": true
            }
          ],
          "takeaway": "Since (nop-3, nop-4) stays mutex, we must find a different producer pair that is non-mutex."
        },
        {
          "label": "Part (b) · Identifying the single non-mutex producer pair",
          "prompt": "Check Putdown(A) (pre={holding(A)}, add={armEmpty,onTable(A)}, del={holding(A)}) against nop-4 (pre={clear(B)}, add={clear(B)}, del={}). Which option explains why armEmpty and clear(B) become non-mutex?",
          "type": "MCQ",
          "options": [
            {
              "text": "Option B — Putdown(A) and nop-4 are non-mutex (no competing needs, interference, or inconsistent effects)",
              "ok": true
            },
            {
              "text": "Option C — Stack(A,B) and nop-4 are non-mutex (despite Stack deleting clear(B))",
              "ok": false
            },
            {
              "text": "None — mutexes can never disappear in later layers",
              "ok": false
            },
            {
              "text": "Option A — nop-3 and nop-4 are non-mutex",
              "ok": false
            }
          ],
          "takeaway": "One non-mutex producer pair (Putdown(A), nop-4) suffices to break the proposition mutex => Option B."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-25",
      "term": "2025T3FN",
      "qnum": 25,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Unsupported A=3, B=4 fail AC",
      "comp_img": "assets/img/2025T3FN/C025_027.jpg",
      "q_img": "assets/img/2025T3FN/Q025.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "Is the given CSP arc consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "B",
      "hints": [
        "Read the explicit relations from 2025T3FN C025_027: R_AB={(2,6),(3,5)}, R_AC={(2,7),(2,8)}, R_BC={(4,7),(5,7),(6,8)}.",
        "Check whether every value appearing in one relation also has a supporting tuple in the other relation sharing that variable."
      ],
      "steps": [
        "Step 1 — Extract exact relations from 2025T3FN C025_027: R_AB = {(2,6), (3,5)}, R_AC = {(2,7), (2,8)}, R_BC = {(4,7), (5,7), (6,8)}.",
        "Step 2 — Check projections in the matching diagram: for A, π_A(R_AB) = {2, 3} while π_A(R_AC) = {2} — value A=3 has NO supporter in R_AC! Likewise for B, π_B(R_BC) = {4, 5, 6} while π_B(R_AB) = {5, 6} — value B=4 has NO supporter in R_AB!",
        "Step 3 — Because active values A=3 and B=4 lack support in adjacent constraints, the given CSP is NOT arc consistent → Option B ('No')."
      ],
      "trap": "Do not stop after checking C (where π_C(R_AC)={7,8}=π_C(R_BC) happens to match); arc consistency must hold for ALL three variables A, B, and C in both directions.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T3FN-26",
      "term": "2025T3FN",
      "qnum": 26,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L2",
      "twistTag": "Cascading AC yields path consistency",
      "comp_img": "assets/img/2025T3FN/C025_027.jpg",
      "q_img": "assets/img/2025T3FN/Q026.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "If the given CSP is not already arc consistent, make it arc consistent, then check if it is path consistent.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "First enforce arc consistency iteratively until a fixed point—removing one tuple can strip support from another variable's value!",
        "Only AFTER arc consistency converges, test path consistency on the surviving relation tuples."
      ],
      "steps": [
        "Step 1 — Start from R_AB={(2,6),(3,5)}, R_AC={(2,7),(2,8)}, R_BC={(4,7),(5,7),(6,8)} and enforce arc consistency iteratively.",
        "Step 2 — Pass 1: A=3 has no support in R_AC → delete (3,5) from R_AB (leaving R_AB={(2,6)}); B=4 has no support in R_AB → delete (4,7) from R_BC (leaving R_BC={(5,7),(6,8)}).",
        "Step 3 — Pass 2 (cascade!): now B=5 has no support in R_AB={(2,6)} → delete (5,7) from R_BC (leaving R_BC={(6,8)}). Pass 3 (cascade!): now C=7 has no support in R_BC={(6,8)} → delete (2,7) from R_AC (leaving R_AC={(2,8)}).",
        "Step 4 — Fixed point after AC: R_AB={(2,6)}, R_AC={(2,8)}, R_BC={(6,8)}. Test path consistency: (A=2,B=6) extends to C=8 ✓, (A=2,C=8) extends to B=6 ✓, (B=6,C=8) extends to A=2 ✓. Every remaining pair extends consistently → Option A ('It is path consistent.')."
      ],
      "trap": "Stopping arc consistency after Pass 1 leaves (5,7) and (2,7) alive and tricks you into thinking (A=2, C=7) fails path consistency; AC must loop until no further deletions occur!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Pass 1 deletions in Arc Consistency",
          "prompt": "Starting with R_AB={(2,6),(3,5)}, R_AC={(2,7),(2,8)}, R_BC={(4,7),(5,7),(6,8)}, which tuples lack support on Pass 1?",
          "type": "MCQ",
          "options": [
            {
              "text": "(2,7) in R_AC only",
              "ok": false
            },
            {
              "text": "(3,5) in R_AB (no A=3 in R_AC) and (4,7) in R_BC (no B=4 in R_AB)",
              "ok": true
            },
            {
              "text": "Only (3,5) in R_AB",
              "ok": false
            },
            {
              "text": "No tuples are deleted — the CSP is already arc consistent",
              "ok": false
            }
          ],
          "takeaway": "Deleting (3,5) and (4,7) triggers further cascades on B=5 and C=7."
        },
        {
          "label": "Part (b) · Cascading AC fixed point and path consistency test",
          "prompt": "Looping AC deletes (5,7) from R_BC (no B=5 in R_AB={(2,6)}), then deletes (2,7) from R_AC (no C=7 in R_BC={(6,8)}). At fixed point R_AB={(2,6)}, R_AC={(2,8)}, R_BC={(6,8)}, is it path consistent?",
          "type": "MCQ",
          "options": [
            {
              "text": "No — (A=2, C=7) fails to extend to B",
              "ok": false
            },
            {
              "text": "No — all domains become empty",
              "ok": false
            },
            {
              "text": "No — (B=5, C=7) fails to extend to A",
              "ok": false
            },
            {
              "text": "Yes (Option A) — every remaining pair uniquely extends to the third variable in (2,6,8)",
              "ok": true
            }
          ],
          "takeaway": "After full cascading AC, only (2,6,8) survives, which is trivially path consistent => Option A."
        }
      ]
    },
    {
      "qid": "ai-2025T3FN-27",
      "term": "2025T3FN",
      "qnum": 27,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Singleton domains give unique solution",
      "comp_img": "assets/img/2025T3FN/C025_027.jpg",
      "q_img": "assets/img/2025T3FN/Q027.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION Consider a CSP over 3 variables A, B, C (processed in that order) with domains and constraints as shown below. Draw the constraint graph and matching-diagram then answer the sub-questions.",
      "q_txt": "Does the given CSP have a solution? Enter the solution for the variables A,B,C as a comma separated list. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 1,2,3",
      "accept": [
        "2,6,8"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "2,6,8",
      "hints": [
        "Read the unique surviving value of A, B, and C directly from the arc-consistent relations obtained in Q26.",
        "Double-check the triple against the original R_AB, R_AC, and R_BC."
      ],
      "steps": [
        "Step 1 — From Q26, enforcing arc consistency reduced the three constraints to singleton relations: R_AB = {(2,6)}, R_AC = {(2,8)}, R_BC = {(6,8)}.",
        "Step 2 — Verify (A=2, B=6, C=8) against the original C025_027 constraints: (2,6) ∈ R_AB ✓, (2,8) ∈ R_AC ✓, (6,8) ∈ R_BC ✓.",
        "Step 3 — Format A,B,C as a comma-separated list with no spaces → 2,6,8."
      ],
      "trap": "Double-check variable order (A,B,C) and make sure you didn't mistakenly pick C=7 from the pruned tuple (2,7) — (6,7) is NOT in R_BC={(4,7),(5,7),(6,8)}.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Reading the unique solution from AC fixed point",
          "prompt": "From Q26's fixed point R_AB={(2,6)}, R_AC={(2,8)}, R_BC={(6,8)}, why is C=7 NOT part of a solution?",
          "type": "MCQ",
          "options": [
            {
              "text": "Because A=2 is invalid",
              "ok": false
            },
            {
              "text": "Because (6,7) is not in R_BC = {(4,7),(5,7),(6,8)}",
              "ok": true
            },
            {
              "text": "Because (2,7) is not in R_AC",
              "ok": false
            },
            {
              "text": "Because B=6 is invalid",
              "ok": false
            }
          ],
          "takeaway": "Only (A=2, B=6, C=8) satisfies all three original relations simultaneously."
        },
        {
          "label": "Part (b) · CSP solution in A,B,C order",
          "prompt": "Enter the solution for A,B,C (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "2,6,8"
          ],
          "placeholder": "2,6,8",
          "takeaway": "Formatting in A,B,C order gives 2,6,8."
        }
      ]
    }
  ],
  "2025T2AN": [
    {
      "qid": "ai-2025T2AN-80",
      "term": "2025T2AN",
      "qnum": 80,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Best-First Search path",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Greedy h-only grid trace",
      "comp_img": "assets/img/2025T2AN/C080_084.jpg",
      "q_img": "assets/img/2025T2AN/Q080.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by the Best First Search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,C,F,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,C,F,G",
      "hints": [
        "Read exact grid coordinates from the 1x1 map and compute Manhattan distance h(n) = |x_n - x_G| + |y_n - y_G| to G(8,5).",
        "Best-First Search orders OPEN strictly by h(n) (ignoring edge weights g), breaks ties alphabetically, and skips already-seen nodes."
      ],
      "steps": [
        "Step 1 — Read node grid coordinates (col, row) from the map: S(0,5), B(1,3), A(2,1), C(3,6), D(4,3), E(5,1), F(6,7), G(8,5). Compute Manhattan heuristic h(n) = |x - 8| + |y - 5|: h(S)=8, h(B)=9, h(A)=10, h(C)=6, h(D)=6, h(E)=7, h(F)=4, h(G)=0.",
        "Step 2 — Initialize OPEN = [S(h=8)], SEEN = {S}. Pop S(8); MoveGen(S) = [B, C] -> add B(9, parent=S) and C(6, parent=S). OPEN = [C(6), B(9)].",
        "Step 3 — Pop C(6); MoveGen(C) = [B, D, F, S]. Skip B and S (already seen); add D(6, parent=C) and F(4, parent=C). OPEN = [F(4), D(6), B(9)].",
        "Step 4 — Pop F(4); MoveGen(F) = [C, D, G]. Skip C and D (already seen); add G(0, parent=F). OPEN = [G(0), D(6), B(9)].",
        "Step 5 — Pop G(0) -> goal reached! Backtrack parent pointers G <- F <- C <- S (total cost 6+8+8 = 22) => Final answer: S,C,F,G."
      ],
      "trap": "Confusing Best-First Search with A* by adding edge costs (e.g., picking B because w(S,B)=4 < w(S,C)=6), or miscounting grid tiles along the faint vertical lines (S is at col 0, G at col 8, giving h(C)=6 < h(B)=9).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · First greedy expansion from S(0,5) toward G(8,5)",
          "prompt": "S expands to B(1,3) with Manhattan h(B)=9 and C(3,6) with h(C)=6. Despite edge w(S,B)=4 < w(S,C)=6, which node does Best-First Search pick?",
          "type": "MCQ",
          "options": [
            {
              "text": "C (h=6), because Best-First Search uses h(n) alone",
              "ok": true
            },
            {
              "text": "B (alphabetically before C)",
              "ok": false
            },
            {
              "text": "D (directly from S)",
              "ok": false
            },
            {
              "text": "B (because S-B=4 is cheaper)",
              "ok": false
            }
          ],
          "takeaway": "Popping C(6) adds unseen neighbors D(6) and F(4) to OPEN."
        },
        {
          "label": "Part (b) · Next node popped from OPEN = [F(4), D(6), B(9)]",
          "prompt": "Which node is popped next, directly generating goal G(h=0)?",
          "type": "SA",
          "accept": [
            "F"
          ],
          "placeholder": "e.g. F",
          "takeaway": "F(h=4) is strictly lowest in OPEN and directly connects to G(0)."
        },
        {
          "label": "Part (c) · Best-First Search path",
          "prompt": "Backtrack parent pointers from G to S and enter the path (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,C,F,G"
          ],
          "placeholder": "S,C,F,G",
          "takeaway": "Parent pointers G <- F <- C <- S yield S,C,F,G (cost 22)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-81",
      "term": "2025T2AN",
      "qnum": 81,
      "type": "SA",
      "marks": "1 mark",
      "topic": "A* path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Early G beaten by E update",
      "comp_img": "assets/img/2025T2AN/C080_084.jpg",
      "q_img": "assets/img/2025T2AN/Q081.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by A* search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,B,A,E,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,A,E,G",
      "hints": [
        "Maintain g(n), h(n), and f(n)=g(n)+h(n) with alphabetical tie-breaking; do not stop when G is first generated, only when G is popped from OPEN.",
        "Track parent updates carefully: B lowers g(D) from 16 to 10, A lowers g(E) from 16 to 12, and E lowers g(G) from 22 to 20."
      ],
      "steps": [
        "Step 1 — Use exact Manhattan heuristics to G(8,5): h(S)=8, h(B)=9, h(A)=10, h(C)=6, h(D)=6, h(E)=7, h(F)=4, h(G)=0, and edge weights: S-B=4, S-C=6, B-A=4, B-C=10, B-D=6, A-E=4, C-D=10, C-F=8, D-E=6, D-F=10, E-G=8, F-G=8.",
        "Step 2 — Pop S(g=0, h=8, f=8): add B(g=4, h=9, f=13, p=S) and C(g=6, h=6, f=12, p=S). OPEN = [C(12), B(13)].",
        "Step 3 — Pop C(6, 6, 12): add F(g=14, h=4, f=18, p=C) and D(g=16, h=6, f=22, p=C); path to B via C has g=16 > 4 (ignore). OPEN = [B(13), F(18), D(22)].",
        "Step 4 — Pop B(4, 9, 13): add A(g=8, h=10, f=18, p=B) and improve D to g=10, f=16, p=B. OPEN = [D(16), A(18), F(18)].",
        "Step 5 — Pop D(10, 6, 16): add E(g=16, h=7, f=23, p=D); D->F gives g=20 > 14 (ignore). OPEN = [A(18), F(18), E(23)]. Tie at f=18 -> alphabetical picks A.",
        "Step 6 — Pop A(8, 10, 18): improve E to g=12, f=19, p=A. OPEN = [F(18), E(19)]. Pop F(14, 4, 18): add G(g=22, h=0, f=22, p=F). OPEN = [E(19), G(22)].",
        "Step 7 — Pop E(12, 7, 19) before G(22): improve G to g=20, f=20, p=E. Pop G(20, 0, 20) -> goal reached! Backtrack G <- E <- A <- B <- S (4+4+4+8 = 20) => Final answer: S,B,A,E,G."
      ],
      "trap": "Stopping as soon as F generates G at f=22 (returning S,C,F,G), or forgetting to update g(E) from 16 (via D) down to 12 (via A), which prevents E(f=19) from beating G(f=22).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Early A* expansions and improving D via B",
          "prompt": "Popping S(f=8) adds C(g=6,h=6,f=12) and B(g=4,h=9,f=13). C adds F(14,4,18) and D(16,6,22). When B(13) pops next, what happens to D?",
          "type": "MCQ",
          "options": [
            {
              "text": "D improves from g=16, f=22 (via C) to g=10, f=16 (via B), while A(8,10,18) is added",
              "ok": true
            },
            {
              "text": "B immediately adds G(20)",
              "ok": false
            },
            {
              "text": "D is ignored because it is already in OPEN",
              "ok": false
            },
            {
              "text": "D becomes g=12, f=18",
              "ok": false
            }
          ],
          "takeaway": "Improving D to f=16 causes D to pop before A(18) and F(18), adding E(g=16, f=23)."
        },
        {
          "label": "Part (b) · Crucial g(E) update at A before G(f=22) pops",
          "prompt": "Tie at f=18 pops A(g=8, f=18) before F(f=18). What key update occurs at A, and why does it beat G(f=22) generated by F?",
          "type": "MCQ",
          "options": [
            {
              "text": "E stays at f=23 so G(22) pops first",
              "ok": false
            },
            {
              "text": "A generates G directly at f=20",
              "ok": false
            },
            {
              "text": "A lowers E to g=12, f=19 (< G's f=22), so E pops next and improves G to g=20, f=20",
              "ok": true
            },
            {
              "text": "F generates G at f=22 and A* halts immediately on S,C,F,G",
              "ok": false
            }
          ],
          "takeaway": "Updating E to f=19 lets E pop before G(22), lowering G to optimal cost 20 via S,B,A,E,G."
        },
        {
          "label": "Part (c) · A* optimal path",
          "prompt": "Enter the path returned by A* (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,A,E,G"
          ],
          "placeholder": "S,B,A,E,G",
          "takeaway": "Backtracking G <- E <- A <- B <- S gives S,B,A,E,G (cost 4+4+4+8 = 20)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-82",
      "term": "2025T2AN",
      "qnum": 82,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Branch & Bound path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Cycle-free partial-path BnB",
      "comp_img": "assets/img/2025T2AN/C080_084.jpg",
      "q_img": "assets/img/2025T2AN/Q082.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "What is the path found by Branch-and-Bound search algorithm? Enter the path as a comma separated list of node labels. Use the Branch-and-Bound variation that avoids cyclic expansions like S,B,S,B,S,B,... NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,B,A,E,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,A,E,G",
      "hints": [
        "Branch-and-Bound ignores h(n) and always extends the cheapest cycle-free partial path by cumulative edge cost g.",
        "List partial paths in ascending cost order; terminate as soon as a complete path ending at G is popped."
      ],
      "steps": [
        "Step 1 — Start with priority queue [(0, S)]. Extend S(0) -> (4, S,B) and (6, S,C).",
        "Step 2 — Extend (4, S,B) -> (8, S,B,A), (10, S,B,D), (14, S,B,C). Extend (6, S,C) -> (14, S,C,F), (16, S,C,B), (16, S,C,D).",
        "Step 3 — Extend (8, S,B,A) -> (12, S,B,A,E). Extend (10, S,B,D) -> (16, S,B,D,E), (20, S,B,D,C), (20, S,B,D,F). Extend (12, S,B,A,E) -> (18, S,B,A,E,D) and (20, S,B,A,E,G).",
        "Step 4 — Extend remaining paths strictly cheaper than 20: (14, S,B,C) -> min child 22; (14, S,C,F) -> (22, S,C,F,G), (24, S,C,F,D); (16, S,B,D,E) -> (24, S,B,D,E,G); (16, S,C,B) -> min child 20 (S,C,B,A); (16, S,C,D) -> min child 22; (18, S,B,A,E,D) -> min child 24.",
        "Step 5 — At cost 20, the complete path (20, S,B,A,E,G) is popped before any other path to G (next cheapest to G is S,C,F,G at 22 and S,B,D,E,G at 24). Edge sum = 4+4+4+8 = 20 => Final answer: S,B,A,E,G."
      ],
      "trap": "Returning S,C,F,G because it has fewer hops (3 edges vs 4 edges), even though its weight is 6+8+8=22 whereas S,B,A,E,G has weight 4+4+4+8=20.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Comparing candidate complete paths to G by total weight",
          "prompt": "Extending lowest-cost non-cyclic paths from S(0) yields three leading routes to G: S,B,A,E,G; S,C,F,G; and S,B,D,E,G. What are their exact edge-weight sums?",
          "type": "MCQ",
          "options": [
            {
              "text": "S,B,A,E,G = 22, S,C,F,G = 20, S,B,D,E,G = 24",
              "ok": false
            },
            {
              "text": "S,B,A,E,G = 20, S,C,F,G = 22, S,B,D,E,G = 24",
              "ok": true
            },
            {
              "text": "S,C,F,G = 18, S,B,A,E,G = 20, S,B,D,E,G = 22",
              "ok": false
            },
            {
              "text": "All three have equal cost 20",
              "ok": false
            }
          ],
          "takeaway": "Despite having 4 edges vs 3 edges for S,C,F,G, S,B,A,E,G has strictly lowest weight 4+4+4+8 = 20."
        },
        {
          "label": "Part (b) · Branch-and-Bound optimal path",
          "prompt": "At cost 20, BnB pops the optimal path to G first. Enter it (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,A,E,G"
          ],
          "placeholder": "S,B,A,E,G",
          "takeaway": "The minimum-weight path popped first at g=20 is S,B,A,E,G."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-83",
      "term": "2025T2AN",
      "qnum": 83,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Which algorithm finds the shortest path?",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Compare BFS, A*, BnB costs",
      "comp_img": "assets/img/2025T2AN/C080_084.jpg",
      "q_img": "assets/img/2025T2AN/Q083.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "For the given map, which algorithm finds the shortest path from S to G?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Compute the exact total edge cost of the paths returned by Best-First Search (Q80), A* (Q81), and Branch-and-Bound (Q82).",
        "The Branch-and-Bound path cost is guaranteed optimal; select the option matching all algorithms achieving that cost."
      ],
      "steps": [
        "Step 1 — Compute the cost of Best-First Search's path S,C,F,G (from Q80): 6 + 8 + 8 = 22.",
        "Step 2 — Compute the cost of A*'s path S,B,A,E,G (from Q81): 4 + 4 + 4 + 8 = 20.",
        "Step 3 — Compute the cost of Branch-and-Bound's path S,B,A,E,G (from Q82): 4 + 4 + 4 + 8 = 20, which is the unique global optimum.",
        "Step 4 — Both A* and Branch-and-Bound find the shortest path of cost 20, while Best-First Search does not => Final answer: C (Both A* and Branch-and-Bound)."
      ],
      "trap": "Assuming A* fails to find the shortest path without checking that Manhattan distance is actually admissible on this map, or thinking Best-First Search is optimal because it visits fewer nodes.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-84",
      "term": "2025T2AN",
      "qnum": 84,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Is the heuristic admissible?",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Admissibility definition vs fallacy",
      "comp_img": "assets/img/2025T2AN/C080_084.jpg",
      "q_img": "assets/img/2025T2AN/Q084.jpg",
      "comp_txt": "SEARCH The figure shows a map on a uniform grid where each tile is 1x1 in size. The start node is S and the goal node is G. The MoveGen function returns nodes in alphabetical order. Use Manhattan Distance as the heuristic function. Tie-breaker: If several nodes have the same cost, use node labels to break the tie.",
      "q_txt": "Select the correct statement(s) about the given graph.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "A heuristic is admissible iff h(n) <= h*(n) for EVERY node n in the graph, where h*(n) is the true shortest-path cost from n to G.",
        "Compare Manhattan h(n) against true shortest-path costs h*(n) for all 8 nodes, and beware options that give invalid causal justifications."
      ],
      "steps": [
        "Step 1 — Compute true shortest-path costs h*(n) from every node to G(8,5): h*(G)=0, h*(E)=8 (E-G), h*(F)=8 (F-G), h*(A)=12 (A-E-G), h*(D)=14 (D-E-G), h*(B)=16 (B-A-E-G), h*(C)=16 (C-F-G), h*(S)=20 (S-B-A-E-G).",
        "Step 2 — Compare against Manhattan heuristic h(n): S: 8<=20, B: 9<=16, A: 10<=12, C: 6<=16, D: 6<=14, E: 7<=8, F: 4<=8, G: 0<=0.",
        "Step 3 — Since h(n) <= h*(n) holds at every single node (in fact every edge weight w(u,v) >= Manhattan(u,v), e.g., w(E,G)=8 >= 7 and w(A,E)=4 >= 3), the heuristic IS admissible, eliminating B and D.",
        "Step 4 — Option C ('admissible, because A* finds the optimal path') states the converse fallacy: A* can sometimes find an optimal path even with an inadmissible heuristic; admissibility is established strictly by h(n) <= h*(n) for all n => Final answer: A (The heuristic function is admissible)."
      ],
      "trap": "Picking Option C ('because A* finds the optimal path') — admissibility implies A* optimality, NOT vice versa — or misreading edge weights as half their true values (e.g., 4 as 2) and falsely thinking h > h*.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-85",
      "term": "2025T2AN",
      "qnum": 85,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: refinement order / #nodes refined",
      "module": "M05",
      "difficulty": "L1",
      "twistTag": "Best-first TSP BnB trace",
      "comp_img": "assets/img/2025T2AN/C085_089.jpg",
      "q_img": "assets/img/2025T2AN/Q085.jpg",
      "comp_txt": "TSP BnB TSP BnB algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The BnB search tree (at the point when the algorithm discovers the optimal tour) is provided below. Each node in the search tree displays an edge (either XY or ¬XY), a cost value, and a unique reference number (a1, b1, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, use reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Let S0 (ref. no. a1) be the first node to be refined, identify the next 4 nodes (2nd to 5th node) that are refined by the TSP BnB algorithm. Enter the nodes (node reference numbers) in the order they are refined. Enter a comma separated list of node reference numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: a9,b9,c9,d9",
      "accept": [
        "b1,c1,d2,b2"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "b1,c1,d2,b2",
      "hints": [
        "TSP Branch-and-Bound always refines the active frontier (leaf) node with the smallest lower-bound cost, breaking ties by reference number.",
        "Start with S0 (a1, cost 358) expanded into b1(358) and b2(363), and track the OPEN frontier after each refinement."
      ],
      "steps": [
        "Step 1 — 1st node refined is a1 (S0, 358), generating children b1 (AC, 358) and b2 (¬AC, 363). OPEN = {b1(358), b2(363)}.",
        "Step 2 — 2nd node refined: minimum in OPEN is b1 (358 < 363). Refining b1 adds c1 (BE, 358) and c2 (¬BE, 376). OPEN = {c1(358), b2(363), c2(376)}.",
        "Step 3 — 3rd node refined: minimum in OPEN is c1 (358 < 363 < 376). Refining c1 adds d1 (CE, 368) and d2 (¬CE, 361). OPEN = {d2(361), b2(363), d1(368), c2(376)}.",
        "Step 4 — 4th node refined: minimum in OPEN is d2 (361 < 363 < 368 < 376). Refining d2 adds e1 (AB, 368) and e2 (¬AB, 369). OPEN = {b2(363), d1(368), e1(368), e2(369), c2(376)}.",
        "Step 5 — 5th node refined: minimum in OPEN is b2 (363 < 368), generating c3 (BC, 366) and c4 (¬BC, 365). Hence the 2nd to 5th refined nodes are => Final answer: b1,c1,d2,b2."
      ],
      "trap": "Refining d1(368) before d2(361) because d1 is the left child, or refining b2(363) before d2(361) by breadth-first order instead of lowest lower bound.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · 2nd and 3rd nodes refined after a1 (358)",
          "prompt": "Refining a1(358) puts {b1(358), b2(363)} in OPEN. Refining b1(358) adds {c1(358), c2(376)}. Which two nodes are the 2nd and 3rd refined?",
          "type": "MCQ",
          "options": [
            {
              "text": "b2 (363) then b1 (358)",
              "ok": false
            },
            {
              "text": "b1 (358) then c2 (376)",
              "ok": false
            },
            {
              "text": "b1 (358) then c1 (358)",
              "ok": true
            },
            {
              "text": "b1 (358) then b2 (363)",
              "ok": false
            }
          ],
          "takeaway": "Best-first BnB always refines the node with the smallest lower bound: b1(358), then c1(358)."
        },
        {
          "label": "Part (b) · 4th and 5th nodes refined after c1 adds d1(368), d2(361)",
          "prompt": "Now OPEN = {d2(361), b2(363), d1(368), c2(376)}. Which two nodes are refined 4th and 5th?",
          "type": "MCQ",
          "options": [
            {
              "text": "d2 (361) then d1 (368)",
              "ok": false
            },
            {
              "text": "d1 (368) then d2 (361)",
              "ok": false
            },
            {
              "text": "b2 (363) then d2 (361)",
              "ok": false
            },
            {
              "text": "d2 (361) then b2 (363)",
              "ok": true
            }
          ],
          "takeaway": "d2(361) beats b2(363) and d1(368); refining d2 adds e1(368), e2(369), leaving b2(363) as the 5th."
        },
        {
          "label": "Part (c) · 2nd to 5th refined nodes",
          "prompt": "Enter the 2nd through 5th refined node reference numbers (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "b1,c1,d2,b2"
          ],
          "placeholder": "b1,c1,d2,b2",
          "takeaway": "The verified refinement sequence after a1 is b1,c1,d2,b2."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-86",
      "term": "2025T2AN",
      "qnum": 86,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: optimal-tour node & cost",
      "module": "M05",
      "difficulty": "L1",
      "twistTag": "Tie-break before leaf termination",
      "comp_img": "assets/img/2025T2AN/C085_089.jpg",
      "q_img": "assets/img/2025T2AN/Q086.jpg",
      "comp_txt": "TSP BnB TSP BnB algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The BnB search tree (at the point when the algorithm discovers the optimal tour) is provided below. Each node in the search tree displays an edge (either XY or ¬XY), a cost value, and a unique reference number (a1, b1, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, use reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Which node represents the optimal tour? Enter the node reference number in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter a node reference number. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: a9",
      "accept": [
        "d5"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "d5",
      "hints": [
        "Continue the best-first refinement trace past the 5th node (b2) until the lowest-cost node selected from OPEN has no children in the diagram.",
        "Watch the tie at cost 366 between c3 and d5: reference-number tie-breaking refines c3 first, leaving d5(366) as the unique minimum leaf."
      ],
      "steps": [
        "Step 1 — After refining b2(363) as the 5th node, OPEN = {c4(365), c3(366), d1(368), e1(368), e2(369), c2(376)}.",
        "Step 2 — 6th node refined: minimum is c4 (¬BC, 365), adding d5 (AE, 366) and d6 (¬AE, 378). OPEN = {c3(366), d5(366), d1(368), e1(368), e2(369), c2(376), d6(378)}.",
        "Step 3 — 7th node refined: c3(366) and d5(366) tie for lowest cost; alphabetical tie-breaker (c3 < d5) refines c3 (BC, 366), adding d3 (DE, 380) and d4 (¬DE, 373).",
        "Step 4 — Now OPEN = {d5(366), d1(368), e1(368), e2(369), d4(373), c2(376), d6(378), d3(380)}. The next selected node is d5(366), which has no children in the termination tree — meaning d5 represents a complete optimal tour and stops the algorithm => Final answer: d5."
      ],
      "trap": "Picking e1(368) or e2(369) because they are the deepest leaves in the tree, even though d5 has a strictly lower cost (366) and is selected before any cost-368 node.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · 6th and 7th refinements after b2(363)",
          "prompt": "After b2(363) adds c3(366) and c4(365), OPEN = {c4(365), c3(366), d1(368), e1(368), e2(369), c2(376)}. Refining c4(365) adds d5(366) and d6(378). How is the 366 tie between c3 and d5 broken?",
          "type": "MCQ",
          "options": [
            {
              "text": "d5 (366) is refined 7th because it is deeper",
              "ok": false
            },
            {
              "text": "Alphabetically: c3 (366) is refined 7th, adding d3(380) and d4(373)",
              "ok": true
            },
            {
              "text": "d1 (368) is selected before c3",
              "ok": false
            },
            {
              "text": "e1 (368) is selected because it is at depth 4",
              "ok": false
            }
          ],
          "takeaway": "After c3(366) produces children >= 373, d5(366) is the unique minimum in OPEN."
        },
        {
          "label": "Part (b) · Optimal tour node reference number",
          "prompt": "Next selected is the childless leaf at cost 366 (<= all remaining bounds >= 368). Enter its node reference number.",
          "type": "SA",
          "accept": [
            "d5"
          ],
          "placeholder": "e.g. d5",
          "takeaway": "Node d5(366) is a complete-tour leaf with strictly minimum cost => d5."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-87",
      "term": "2025T2AN",
      "qnum": 87,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: optimal-tour node & cost",
      "module": "M05",
      "difficulty": "L0",
      "twistTag": "Optimal tour cost readout",
      "comp_img": "assets/img/2025T2AN/C085_089.jpg",
      "q_img": "assets/img/2025T2AN/Q087.jpg",
      "comp_txt": "TSP BnB TSP BnB algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The BnB search tree (at the point when the algorithm discovers the optimal tour) is provided below. Each node in the search tree displays an edge (either XY or ¬XY), a cost value, and a unique reference number (a1, b1, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, use reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "What is the cost of the optimal tour? Enter the cost of the optimal tour in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter an integer. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 42",
      "accept": [
        "366"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "366",
      "hints": [
        "The optimal tour node is the unexpanded leaf selected at termination (d5 from Q86).",
        "Read the cost displayed inside node d5 and verify no active leaf in OPEN has a smaller lower bound."
      ],
      "steps": [
        "Step 1 — From the full BnB trace (Q86), after refining a1, b1, c1, d2, b2, c4, and c3, the remaining active frontier is {d5(366), d1(368), e1(368), e2(369), d4(373), c2(376), d6(378), d3(380)}.",
        "Step 2 — Node d5 (AE) has cost 366, which is strictly less than every other unexpanded node's lower bound (>= 368).",
        "Step 3 — Since BnB terminates upon selecting a complete-tour node whose cost equals its lower bound (366 <= all remaining lower bounds), the optimal tour cost is => Final answer: 366."
      ],
      "trap": "Reporting the root lower bound 358 (from a1/b1/c1) instead of the actual complete-tour node cost 366 at d5.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Distinguishing root bound vs complete-tour cost",
          "prompt": "Root a1 has lower bound 358, while optimal complete-tour leaf d5 has cost 366 (and all other open bounds are >= 368). Which number is the optimal tour cost?",
          "type": "MCQ",
          "options": [
            {
              "text": "368 (the next lowest open bound at d1/e1)",
              "ok": false
            },
            {
              "text": "366 (the cost of complete-tour leaf d5)",
              "ok": true
            },
            {
              "text": "NIL (cannot be determined)",
              "ok": false
            },
            {
              "text": "358 (the root lower bound at a1)",
              "ok": false
            }
          ],
          "takeaway": "BnB returns the cost of the selected complete-tour leaf, not the initial relaxation bound."
        },
        {
          "label": "Part (b) · Optimal tour cost",
          "prompt": "Enter the integer cost of the optimal TSP tour.",
          "type": "SA",
          "accept": [
            "366"
          ],
          "placeholder": "e.g. 366",
          "takeaway": "d5 terminates BnB with optimal tour cost 366."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-88",
      "term": "2025T2AN",
      "qnum": 88,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: number of cities",
      "module": "M05",
      "difficulty": "L2",
      "twistTag": "Deduce n from degree-2 cascade",
      "comp_img": "assets/img/2025T2AN/C085_089.jpg",
      "q_img": "assets/img/2025T2AN/Q088.jpg",
      "comp_txt": "TSP BnB TSP BnB algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The BnB search tree (at the point when the algorithm discovers the optimal tour) is provided below. Each node in the search tree displays an edge (either XY or ¬XY), a cost value, and a unique reference number (a1, b1, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, use reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Determine the number of cities in the TSP instance. Enter the number of cities in the text box, or enter NIL if it is not possible to determine the number of cities. Enter an integer. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 42",
      "accept": [
        "5"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "5",
      "hints": [
        "List every distinct city letter appearing on edges in the search tree to get a lower bound on the number of cities n.",
        "Check why node d5 — with only 3 constraints (¬AC, ¬BC, AE) — already defines a complete unique tour: this degree-2 cascade only closes when n = 5."
      ],
      "steps": [
        "Step 1 — Collect all distinct city labels across edges in the tree (AC, BE, CE, AB, BC, DE, AE): the cities are A, B, C, D, E, so n >= 5.",
        "Step 2 — Examine the optimal complete-tour leaf d5, whose path constraints from S0 are {¬AC, ¬BC, AE}. In a complete graph K_n, each city has n-1 incident edges and needs degree 2 in a tour.",
        "Step 3 — If n = 5, excluding AC and BC leaves city C with only (5-1)-2 = 2 remaining edges (CD, CE), forcing both; then E already has AE and CE (degree 2), forcing ¬BE and ¬DE; then B (with ¬BC, ¬BE) is forced to take AB and BD — uniquely yielding the 5-edge tour A-B-D-C-E-A.",
        "Step 4 — If n >= 6 (an extra city F exists), excluding AC and BC leaves C with >= 3 remaining edges (CD, CE, CF) and all other cities with >= 3 choices, so d5 could not represent a single complete tour without further branching. Hence n must be exactly 5 => Final answer: 5."
      ],
      "trap": "Answering NIL by thinking an unseen city F might exist without checking that d5 is a complete-tour leaf whose 3 constraints only force a unique tour when n = 5.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Minimum cities from edge labels",
          "prompt": "The tree edges (AC, BE, CE, AB, BC, DE, AE) mention cities A, B, C, D, E, so n >= 5. What constraints hold at complete-tour leaf d5?",
          "type": "MCQ",
          "options": [
            {
              "text": "{not-AD, not-AE, not-BE}",
              "ok": false
            },
            {
              "text": "{not-AC, BC, not-DE}",
              "ok": false
            },
            {
              "text": "{not-AC, not-BC, AE}",
              "ok": true
            },
            {
              "text": "{AC, BE, not-CE}",
              "ok": false
            }
          ],
          "takeaway": "Tracing a1 -> b2(not-AC) -> c4(not-BC) -> d5(AE) gives exactly those 3 constraints."
        },
        {
          "label": "Part (b) · Why n >= 6 is impossible for leaf d5",
          "prompt": "Each city needs degree 2 in a tour. If a 6th city F existed (n >= 6), excluding only AC and BC would leave city C with at least 3 edges (CD, CE, CF). What does that prove?",
          "type": "MCQ",
          "options": [
            {
              "text": "n must be 4",
              "ok": false
            },
            {
              "text": "d5 could not be a single complete-tour leaf without further branching, so n MUST equal 5",
              "ok": true
            },
            {
              "text": "n could be 5 or 6, so the answer is NIL",
              "ok": false
            },
            {
              "text": "n must be 6 because there are 7 edges listed",
              "ok": false
            }
          ],
          "takeaway": "For n=5, {not-AC, not-BC, AE} uniquely forces all 5 tour edges, proving n = 5."
        },
        {
          "label": "Part (c) · Number of cities in the TSP instance",
          "prompt": "Enter the exact integer number of cities.",
          "type": "SA",
          "accept": [
            "5"
          ],
          "placeholder": "e.g. 5",
          "takeaway": "The degree-2 uniqueness condition at d5 pins down n = 5."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-89",
      "term": "2025T2AN",
      "qnum": 89,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: path representation of the tour",
      "module": "M05",
      "difficulty": "L2",
      "twistTag": "Force all 5 edges at d5",
      "comp_img": "assets/img/2025T2AN/C085_089.jpg",
      "q_img": "assets/img/2025T2AN/Q089.jpg",
      "comp_txt": "TSP BnB TSP BnB algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The BnB search tree (at the point when the algorithm discovers the optimal tour) is provided below. Each node in the search tree displays an edge (either XY or ¬XY), a cost value, and a unique reference number (a1, b1, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, use reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Start from city A, what is the path representation of the optimal tour? Enter the path representation in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter a comma separated list of cities (city labels). NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: A,B,C",
      "accept": [
        "A,B,D,C,E",
        "A,E,C,D,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,D,C,E or A,E,C,D,B",
      "hints": [
        "Read the root-to-d5 constraints: b2 gives ¬AC, c4 gives ¬BC, and d5 gives AE.",
        "On the 5 cities {A, B, C, D, E}, every city must have degree 2: start with city C (which has 2 exclusions) to trigger forced inclusions and exclusions."
      ],
      "steps": [
        "Step 1 — Collect the constraints along the path a1 -> b2 -> c4 -> d5: excluded edges {¬AC, ¬BC}, included edge {AE} on cities {A, B, C, D, E}.",
        "Step 2 — City C has 4 possible edges {AC, BC, CD, CE}. With ¬AC and ¬BC excluded, only 2 remain, so CD and CE MUST be included.",
        "Step 3 — City E now has two included edges: AE (from d5) and CE (forced above). Since every city has degree 2, all other edges at E are excluded: ¬BE and ¬DE.",
        "Step 4 — City B has 4 possible edges {AB, BC, BD, BE}. With ¬BC (from c4) and ¬BE (forced above), only 2 remain, so AB and BD MUST be included.",
        "Step 5 — The 5 forced tour edges are {AB, BD, CD, CE, AE}. Chaining them into a cycle starting at A gives A-B-D-C-E (or reversed A-E-C-D-B) => Final answer: A,B,D,C,E or A,E,C,D,B."
      ],
      "trap": "Repeating the starting city A at the end (A,B,D,C,E,A) instead of the 5-city path representation, or misreading c4 as ¬BE instead of ¬BC.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Degree-2 forcing at cities C and E",
          "prompt": "On 5 cities {A,B,C,D,E} with d5 constraints {not-AC, not-BC, AE}, city C loses AC and BC (leaving 2 edges), which then fills city E's degree 2. Which edges are forced IN and OUT?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only CD is forced IN; E still needs another edge",
              "ok": false
            },
            {
              "text": "CD and DE are forced IN; AE is forced OUT",
              "ok": false
            },
            {
              "text": "CD and CE are forced IN; then E has {AE, CE}, forcing not-BE and not-DE",
              "ok": true
            },
            {
              "text": "AB and BD are forced OUT; AC and BC are forced IN",
              "ok": false
            }
          ],
          "takeaway": "With not-BC (from c4) and not-BE (forced at E), city B is left with only {AB, BD}, forcing both IN."
        },
        {
          "label": "Part (b) · Path representation of the optimal tour from A",
          "prompt": "Chain the 5 forced edges {AB, BD, CD, CE, AE} starting at A (do NOT repeat A at the end).",
          "type": "SA",
          "accept": [
            "A,B,D,C,E",
            "A,E,C,D,B"
          ],
          "placeholder": "A,B,D,C,E",
          "takeaway": "The 5-city path representation from A is A,B,D,C,E (or reversed A,E,C,D,B)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-90",
      "term": "2025T2AN",
      "qnum": 90,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Is this a strategy for MAX?",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "MAX one-child vs MIN all-children",
      "comp_img": "assets/img/2025T2AN/C090_093.jpg",
      "q_img": "assets/img/2025T2AN/Q090.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "Which of the following is a strategy for the MAX player?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, C",
      "hints": [
        "A MAX strategy is a subtree that picks exactly ONE child at every MAX (upward triangle) node and includes ALL children at every MIN (downward triangle) node.",
        "Trace each option's leaf set back up through the exact triangle orientations under M1, M2, and M3."
      ],
      "steps": [
        "Step 1 — Map the exact tree structure: Root R (MAX) has 3 MIN children M1, M2, M3. M1 (MIN) has leaf A and MAX node X1 (children: leaf B, and MIN node N1 with leaves C, D). M2 (MIN) has leaf E and MAX node X2 (children: leaf F, and MIN node N2 with leaves G, H). M3 (MIN) has leaf I and MAX node X3 (leaves J, K).",
        "Step 2 — Check Option A {A, C, D}: R picks M1 (1 child); M1 takes both A and X1 (all children); X1 picks N1 (1 child); N1 takes both C and D (all children) -> VALID MAX strategy.",
        "Step 3 — Check Option B {A, B, C, D}: at MAX node X1, this includes BOTH children B and N1({C,D}) instead of exactly one -> INVALID.",
        "Step 4 — Check Option C {E, G, H}: R picks M2 (1 child); M2 takes both E and X2 (all children); X2 picks N2 (1 child); N2 takes both G and H (all children) -> VALID MAX strategy.",
        "Step 5 — Check Option D {E, F, G, H}: at MAX node X2, this includes BOTH children F and N2({G,H}) -> INVALID => Final answer: A, C."
      ],
      "trap": "Treating X1 or X2 as MIN nodes (picking B or D), or forgetting that N1({C,D}) and N2({G,H}) are MIN nodes whose leaves must appear together as a pair.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-91",
      "term": "2025T2AN",
      "qnum": 91,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Leaves in the best strategy",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Minimax tie-free X1 choice",
      "comp_img": "assets/img/2025T2AN/C090_093.jpg",
      "q_img": "assets/img/2025T2AN/Q091.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "List the leaf nodes in the best strategy for MAX. Enter the node labels in alphabetical order. Enter a comma separated list of node labels in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,C,D"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,C,D",
      "hints": [
        "Evaluate the entire game tree bottom-up using Minimax (MIN takes minimum of children, MAX takes maximum).",
        "Pay close attention to MAX node X1 under M1: compare leaf B=5 against MIN node N1=min(C=7, D=6)=6."
      ],
      "steps": [
        "Step 1 — Evaluate M1's subtree: N1 (MIN) = min(C=7, D=6) = 6; X1 (MAX) = max(B=5, N1=6) = 6 (MAX chooses N1, whose leaves are C and D); M1 (MIN) = min(A=5, X1=6) = 5 (takes both A and X1's choice -> leaves {A, C, D}).",
        "Step 2 — Evaluate M2's subtree: N2 (MIN) = min(G=4, H=9) = 4; X2 (MAX) = max(F=1, N2=4) = 4 (chooses N2); M2 (MIN) = min(E=3, X2=4) = 3 (leaves {E, G, H}).",
        "Step 3 — Evaluate M3's subtree: X3 (MAX) = max(J=8, K=2) = 8 (chooses J); M3 (MIN) = min(I=4, X3=8) = 4 (leaves {I, J}).",
        "Step 4 — At Root R (MAX) = max(M1=5, M2=3, M3=4) = 5, MAX selects M1. Collecting the leaves of MAX's optimal choices under M1 gives {A, C, D} in alphabetical order => Final answer: A,C,D."
      ],
      "trap": "Answering A,B because Alpha-Beta (Q92) and SSS* (Q93) only inspect A and B under M1! At MAX node X1, val(N1)=6 > val(B)=5, so MAX's best strategy strictly chooses N1 ({C,D}), making A,C,D the optimal strategy.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Evaluating M1's subtree in full Minimax",
          "prompt": "Under M1(MIN), left leaf is A=5 and right child is X1(MAX) with B=5 and N1(MIN)=min(C=7, D=6)=6. Which child does MAX node X1 choose in true Minimax?",
          "type": "MCQ",
          "options": [
            {
              "text": "B (value 5), because Alpha-Beta prunes N1",
              "ok": false
            },
            {
              "text": "D only (value 6)",
              "ok": false
            },
            {
              "text": "N1 (value 6 > B=5), contributing leaves C and D alongside A",
              "ok": true
            },
            {
              "text": "C only (value 7)",
              "ok": false
            }
          ],
          "takeaway": "Even though Alpha-Beta prunes N1, true Minimax at X1 strictly prefers N1(6) over B(5), giving M1 = min(A=5, X1=6) = 5."
        },
        {
          "label": "Part (b) · Choosing the winning root child among M1, M2, M3",
          "prompt": "Comparing M1=5, M2=min(E=3, max(F=1, min(G=4,H=9)))=3, and M3=min(I=4, max(J=8,K=2))=4, which branch wins at root R (MAX)?",
          "type": "MCQ",
          "options": [
            {
              "text": "M2 (value 3), with leaves {E, G, H}",
              "ok": false
            },
            {
              "text": "M1 (value 5), whose MAX-strategy leaves are {A, C, D}",
              "ok": true
            },
            {
              "text": "M3 (value 4), with leaves {I, J}",
              "ok": false
            },
            {
              "text": "M1 (value 5), with leaves {A, B}",
              "ok": false
            }
          ],
          "takeaway": "Root MAX picks M1(5), where MIN can play A or X1, and at X1 MAX plays N1 (covering C and D)."
        },
        {
          "label": "Part (c) · Leaves in MAX's best strategy",
          "prompt": "List the leaf nodes in the best strategy for MAX in alphabetical order (no spaces).",
          "type": "SA",
          "accept": [
            "A,C,D"
          ],
          "placeholder": "A,C,D",
          "takeaway": "Collecting MAX's optimal choices under M1 yields A,C,D."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-92",
      "term": "2025T2AN",
      "qnum": 92,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Non-strict alpha>=beta cuts C,D",
      "comp_img": "assets/img/2025T2AN/C090_093.jpg",
      "q_img": "assets/img/2025T2AN/Q092.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "List the leaf nodes inspected by Alpha-Beta algorithm. Enter a comma separated list of node labels in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,B,E,I"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,E,I",
      "hints": [
        "Run left-to-right DFS passing (alpha, beta) initialized to (-inf, +inf), pruning whenever alpha >= beta (including equality!).",
        "At X1, beta is already 5 from leaf A; inspect B=5 and check whether alpha >= beta triggers a beta-cut."
      ],
      "steps": [
        "Step 1 — Enter Root R (MAX, α=-∞, β=+∞) -> enter M1 (MIN, α=-∞, β=+∞). Inspect leaf A = 5 -> M1 updates β = min(+∞, 5) = 5.",
        "Step 2 — M1 enters X1 (MAX, α=-∞, β=5). Inspect leaf B = 5 -> X1 updates α = max(-∞, 5) = 5. Now α(5) >= β(5) -> BETA-CUT at X1! Subtree N1 (leaves C, D) is pruned.",
        "Step 3 — M1 returns 5 to Root R -> R updates α = max(-∞, 5) = 5.",
        "Step 4 — R enters M2 (MIN, α=5, β=+∞). Inspect leaf E = 3 -> M2 updates β = 3. Now α(5) >= β(3) -> ALPHA-CUT at M2! Subtree X2 (leaves F, G, H) is pruned.",
        "Step 5 — R enters M3 (MIN, α=5, β=+∞). Inspect leaf I = 4 -> M3 updates β = 4. Now α(5) >= β(4) -> ALPHA-CUT at M3! Subtree X3 (leaves J, K) is pruned. Inspected leaves in alphabetical order => Final answer: A,B,E,I."
      ],
      "trap": "Using strict inequality α > β instead of α >= β at X1 when B=5 equals β=5 — that mistakenly expands N1 and includes C and D.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Beta-cut inside M1 -> X1",
          "prompt": "M1 inspects A=5 (setting beta=5) and enters X1(MAX, alpha=-inf, beta=5). After X1 inspects B=5 (setting alpha=5), what happens to N1 (leaves C, D)?",
          "type": "MCQ",
          "options": [
            {
              "text": "BETA-CUT fires because alpha(5) >= beta(5) (inclusive), pruning C and D",
              "ok": true
            },
            {
              "text": "No cut fires because 5 is not strictly greater than 5, so C and D are inspected",
              "ok": false
            },
            {
              "text": "ALPHA-CUT fires at M1 before B is inspected",
              "ok": false
            },
            {
              "text": "Only D is pruned after inspecting C",
              "ok": false
            }
          ],
          "takeaway": "Inclusive alpha >= beta prunes C and D, returning 5 to root R (setting alpha=5)."
        },
        {
          "label": "Part (b) · Alpha-cuts at M2 and M3",
          "prompt": "Root R passes (alpha=5, beta=+inf) into M2 and M3. After inspecting E=3 in M2 and I=4 in M3, what happens?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only M2 cuts; M3 inspects J and K",
              "ok": false
            },
            {
              "text": "Both trigger ALPHA-CUTS (3 <= 5 and 4 <= 5), pruning {F,G,H} and {J,K}",
              "ok": true
            },
            {
              "text": "M2 cuts, and M3 is skipped completely without inspecting I",
              "ok": false
            },
            {
              "text": "Neither cuts because beta = +inf initially",
              "ok": false
            }
          ],
          "takeaway": "E=3 cuts M2 and I=4 cuts M3, so no further leaves are inspected."
        },
        {
          "label": "Part (c) · All leaves inspected by Alpha-Beta",
          "prompt": "Enter the inspected leaf labels in alphabetical order (no spaces).",
          "type": "SA",
          "accept": [
            "A,B,E,I"
          ],
          "placeholder": "A,B,E,I",
          "takeaway": "Only A, B, E, and I are inspected => A,B,E,I."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-93",
      "term": "2025T2AN",
      "qnum": 93,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "SSS* purges N1 after B=5",
      "comp_img": "assets/img/2025T2AN/C090_093.jpg",
      "q_img": "assets/img/2025T2AN/Q093.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "SSS*: SOLVED / purged / never-queued leaves",
      "accept": [
        "A,B,E,I",
        "A,E,I,B",
        "I,E,A,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,E,I or A,E,I,B or I,E,A,B",
      "hints": [
        "Maintain OPEN of (node, L/S, h) ordered by highest h, breaking ties by deepest node first, then leftmost.",
        "Track the initial +inf descent through M1->A, M2->E, M3->I, then follow (A,S,5) -> (X1,L,5) -> (B,L,5) and watch the MAX purge rule when (B,S,5) pops."
      ],
      "steps": [
        "Step 1 — Start OPEN = [(R,L,∞)]. Pop (R,L,∞) (MAX) -> push (M1,L,∞), (M2,L,∞), (M3,L,∞). All tie at h=∞, depth=1; leftmost pops M1 -> push (A,L,∞) at depth=2 (deepest!). Pop (A,L,∞) -> SOLVE A: push (A,S,5).",
        "Step 2 — Next highest h=∞ (d=1, leftmost) is (M2,L,∞) -> push (E,L,∞) (d=2) -> pop and SOLVE E: push (E,S,3). Next is (M3,L,∞) -> push (I,L,∞) (d=2) -> pop and SOLVE I: push (I,S,4). OPEN = [(A,S,5), (I,S,4), (E,S,3)].",
        "Step 3 — Pop (A,S,5) (highest h=5). Parent M1 is MIN with next sibling X1 -> push (X1,L,5). Pop (X1,L,5) (MAX) -> push both children (B,L,5) and (N1,L,5) (both at h=5, depth=3).",
        "Step 4 — Tie between (B,L,5) and (N1,L,5) at h=5, d=3 -> leftmost picks (B,L,5) -> SOLVE B with min(5, 5)=5: push (B,S,5). Pop (B,S,5) (leftmost at h=5, d=3); parent X1 is MAX -> push (X1,S,5) and PURGE all descendants of X1 from OPEN, removing (N1,L,5) so C and D are never visited!",
        "Step 5 — Pop (X1,S,5) (last child of MIN M1) -> push (M1,S,5). Pop (M1,S,5) (parent R is MAX) -> push (R,S,5) and purge (I,S,4), (E,S,3). Pop (R,S,5) -> terminate with value 5. Leaves SOLVED (in order A,E,I,B; alphabetically) => Final answer: A,B,E,I."
      ],
      "trap": "Breaking ties at h=∞ by breadth-first (expanding M1, M2, M3 before A) instead of deepest-first, or forgetting to purge (N1,L,5) when (B,S,5) solves MAX node X1.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Phase 1 (h = infinity) SOLVED leaves",
          "prompt": "R pushes M1, M2, M3 (d=1, h=inf). Deepest-then-leftmost descent solves each MIN node's leftmost child first. What is OPEN after all h=inf nodes finish?",
          "type": "MCQ",
          "options": [
            {
              "text": "[(A,S,5), (C,S,7), (D,S,6)]",
              "ok": false
            },
            {
              "text": "[(A,S,5), (I,S,4), (E,S,3)]",
              "ok": true
            },
            {
              "text": "[(A,S,5), (B,S,5), (I,S,4), (E,S,3)]",
              "ok": false
            },
            {
              "text": "[(A,S,5)] only",
              "ok": false
            }
          ],
          "takeaway": "Phase 1 solves A(5), E(3), and I(4) before popping the highest finite h=5."
        },
        {
          "label": "Part (b) · Solving B and purging N1 at MAX node X1",
          "prompt": "Popping (A,S,5) queues sibling (X1,L,5), which pushes BOTH (B,L,5) and (N1,L,5) at depth 3. Leftmost picks B -> (B,S,5). What happens when (B,S,5) pops?",
          "type": "MCQ",
          "options": [
            {
              "text": "(N1,L,5) pops before (B,S,5), solving C and D",
              "ok": false
            },
            {
              "text": "I(4) pops before X1 solves",
              "ok": false
            },
            {
              "text": "B evaluates to 6 and raises h",
              "ok": false
            },
            {
              "text": "MAX parent X1 solves at 5 and PURGES (N1,L,5) from OPEN, then M1->R solve at 5 (so C, D are never visited)",
              "ok": true
            }
          ],
          "takeaway": "Purging (N1,L,5) at X1 prevents C and D from ever being queued, matching Alpha-Beta's leaf set."
        },
        {
          "label": "Part (c) · Leaves SOLVED by SSS*",
          "prompt": "Enter the leaves assigned SOLVED status by SSS* (alphabetical, no spaces).",
          "type": "SA",
          "accept": [
            "A,B,E,I",
            "A,E,I,B",
            "I,E,A,B"
          ],
          "placeholder": "A,B,E,I",
          "takeaway": "The SOLVED leaves are A,B,E,I (key also accepts A,E,I,B or I,E,A,B)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-94",
      "term": "2025T2AN",
      "qnum": 94,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AND highest-cost branch first",
      "comp_img": "assets/img/2025T2AN/C094_096.jpg",
      "q_img": "assets/img/2025T2AN/Q094.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the subquestions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "S,B,A",
        "B,A"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,B,A or B,A",
      "hints": [
        "Remember the two passage rules: edge cost = 2 units, primitive (double-lined) nodes are immediately SOLVED upon generation and never expanded, and for AND nodes expand the unsolved branch with the HIGHEST cost.",
        "Compare A(12) vs B(18) after expanding S to pick the 2nd expanded node."
      ],
      "steps": [
        "Step 1 — Expand S (initial h=30): adds AND-children {A(12), B(18)} and OR-child C(58). Marked best graph at S is {A, B} with cost (12+2)+(18+2)=34 vs C's 58+2=60.",
        "Step 2 — Both A and B are unsolved in the marked AND-branch {A, B}. By Tie-breaker 2 (highest-cost unsolved AND branch first), B (cost 18, or 20 with edge) > A (cost 12, or 14 with edge) -> expand B next.",
        "Step 3 — Expanding B adds primitive OR-children F(19, SOLVED) and G(25, SOLVED). B revises to min(19+2, 25+2)=21 and becomes SOLVED; S revises to (12+2)+(21+2)=37 < 60, keeping {A, B} marked.",
        "Step 4 — In marked {A, B}, B is SOLVED and A is the only remaining unsolved node -> expand A next. Expanding A adds primitive AND-children D(15, SOLVED) and E(12, SOLVED). A becomes SOLVED at (15+2)+(12+2)=31; S becomes SOLVED at (31+2)+(21+2)=56 < 60 and AO* terminates. Expansion order => Final answer: S,B,A (or B,A if excluding initial S)."
      ],
      "trap": "Expanding A before B by alphabetical order (Tie-breaker 1) instead of expanding the higher-cost AND branch B first (Tie-breaker 2), or listing primitive nodes F, G, D, E as expanded.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial marked branch and Tie-breaker 2",
          "prompt": "With edge cost 2, S expands to AND{A(12), B(18)} costing (12+2)+(18+2)=34 vs OR C(58) costing 60. Which unsolved child of {A, B} expands first?",
          "type": "MCQ",
          "options": [
            {
              "text": "B — Tie-breaker 2 picks the higher-cost unsolved AND-branch (18 > 12)",
              "ok": true
            },
            {
              "text": "C — OR-branches always expand before AND-branches",
              "ok": false
            },
            {
              "text": "F — primitive child of B",
              "ok": false
            },
            {
              "text": "A — alphabetical order (Tie-breaker 1) picks A first",
              "ok": false
            }
          ],
          "takeaway": "Expanding B adds primitive OR-children F(19), G(25) -> v(B) = min(21,27) = 21 SOLVED, S = 37 < 60."
        },
        {
          "label": "Part (b) · Final expansion and termination",
          "prompt": "With B SOLVED and S = 37 (< C's 60), A is the sole unsolved node in {A,B}. Expanding A adds primitive AND-children D(15) and E(12). Does S switch to C?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — C is always expanded to confirm optimality",
              "ok": false
            },
            {
              "text": "No — AO* expands primitive nodes D and E next",
              "ok": false
            },
            {
              "text": "Yes — S rises to 62 > 60 so C is expanded next",
              "ok": false
            },
            {
              "text": "No — v(A)=(15+2)+(12+2)=31 (SOLVED), giving S=(31+2)+(21+2)=56 < 60, so S is SOLVED and AO* halts",
              "ok": true
            }
          ],
          "takeaway": "Primitives are never expanded, and 56 < 60 solves S immediately."
        },
        {
          "label": "Part (c) · AO* expansion order",
          "prompt": "Enter the expanded nodes in order (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,B,A",
            "B,A"
          ],
          "placeholder": "S,B,A",
          "takeaway": "The verified expansion order is S,B,A (key also accepts B,A)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-95",
      "term": "2025T2AN",
      "qnum": 95,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Propagate cost after each step",
      "comp_img": "assets/img/2025T2AN/C094_096.jpg",
      "q_img": "assets/img/2025T2AN/Q095.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the subquestions.",
      "q_txt": "Determine the value of the start node S after each node is expanded. Enter the value of S after each node is expanded. Enter a comma separated list of numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12,42,17",
      "accept": [
        "34,37,56",
        "37,56"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "34,37,56 or 37,56",
      "hints": [
        "Each edge costs 2 units, so an AND-branch {X, Y} costs (v(X)+2) + (v(Y)+2) = v(X) + v(Y) + 4, while an OR-branch Z costs v(Z) + 2.",
        "Record S's revised value right after expanding S, right after expanding B, and right after expanding A."
      ],
      "steps": [
        "Step 1 — After expanding S: AND-branch {A(12), B(18)} costs (12+2) + (18+2) = 14 + 20 = 34; OR-branch C(58) costs 58+2 = 60. Best value of S = 34.",
        "Step 2 — After expanding B (higher-cost AND branch): B adds primitive OR-children F(19) and G(25), so v(B) = min(19+2, 25+2) = 21 (SOLVED). Propagate to S: {A, B} costs (12+2) + (21+2) = 14 + 23 = 37 (< 60). Value of S = 37.",
        "Step 3 — After expanding A: A adds primitive AND-children D(15) and E(12), so v(A) = (15+2) + (12+2) = 17 + 14 = 31 (SOLVED). Propagate to S: {A, B} costs (31+2) + (21+2) = 33 + 23 = 56 (< 60). Both A and B are SOLVED, so S is SOLVED at 56 => Final answer: 34,37,56 (or 37,56)."
      ],
      "trap": "Using unit edge cost (1 instead of 2) or charging only ONE edge cost of 2 for the entire AND-arc {A, B} instead of 2 per edge (which would give 32, 35, 52 instead of 34, 37, 56).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Value of S after expanding S",
          "prompt": "Edge cost is 2 per edge. Compute S's AND-branch {A(12), B(18)} cost = (12+2) + (18+2).",
          "type": "SA",
          "accept": [
            "34"
          ],
          "placeholder": "e.g. 34",
          "takeaway": "Each edge in the AND-arc adds +2, giving 14 + 20 = 34 (< 60)."
        },
        {
          "label": "Part (b) · Values of S after expanding B and A",
          "prompt": "B solves at min(19+2, 25+2) = 21, and A solves at (15+2)+(12+2) = 31. What two values propagate to S (remembering +2 on both S->A and S->B)?",
          "type": "MCQ",
          "options": [
            {
              "text": "35 then 52",
              "ok": false
            },
            {
              "text": "39 then 56",
              "ok": false
            },
            {
              "text": "37 then 56",
              "ok": true
            },
            {
              "text": "37 then 60",
              "ok": false
            }
          ],
          "takeaway": "After B: (12+2)+(21+2)=37; after A: (31+2)+(21+2)=56 (< 60, SOLVED)."
        },
        {
          "label": "Part (c) · Full sequence of S values",
          "prompt": "Enter the comma-separated list of values of S after each expansion.",
          "type": "SA",
          "accept": [
            "34,37,56",
            "37,56"
          ],
          "placeholder": "34,37,56",
          "takeaway": "The verified sequence is 34,37,56 (or 37,56)."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-96",
      "term": "2025T2AN",
      "qnum": 96,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L0",
      "twistTag": "Check OR switch vs 60",
      "comp_img": "assets/img/2025T2AN/C094_096.jpg",
      "q_img": "assets/img/2025T2AN/Q096.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 2 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost. Use AO* algorithm to solve S, then answer the subquestions.",
      "q_txt": "AO*: nodes expanded (order)",
      "accept": [
        "56"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "56",
      "hints": [
        "Track whether the solved AND-branch {A, B} stays strictly cheaper than the unexpanded OR-branch C(58) + edge(2) = 60.",
        "Sum the solved costs of A and B plus 2 for each edge from S."
      ],
      "steps": [
        "Step 1 — From the AO* trace (Q94–Q95), B solves via primitive OR-child F(19) at v(B) = 19 + 2 = 21.",
        "Step 2 — A solves via primitive AND-children D(15) and E(12) at v(A) = (15 + 2) + (12 + 2) = 31.",
        "Step 3 — Propagating both solved children to S gives AND-branch cost (31 + 2) + (21 + 2) = 33 + 23 = 56. Since 56 < OR-branch cost C(58) + 2 = 60, S does NOT switch to C and terminates as SOLVED with value 56 => Final answer: 56."
      ],
      "trap": "Forgetting to add the edge cost of 2 on S->A and S->B (writing 31+21=52), or mistakenly expanding C even though S is already solved at 56 < 60.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Adding edge costs when propagating solved children to S",
          "prompt": "With v(A)=31 (SOLVED) and v(B)=21 (SOLVED), how do we compute the AND-branch cost at S with edge cost 2 per edge?",
          "type": "MCQ",
          "options": [
            {
              "text": "31 + 21 = 52 (no edge costs on solved nodes)",
              "ok": false
            },
            {
              "text": "31 + 21 + 2 = 54 (only one edge cost for the AND-arc)",
              "ok": false
            },
            {
              "text": "(31 + 2) + (21 + 2) = 56 (< OR-branch 60)",
              "ok": true
            },
            {
              "text": "min(31+2, 21+2) = 23",
              "ok": false
            }
          ],
          "takeaway": "Each edge S->A and S->B incurs cost 2, giving 33 + 23 = 56 < 60."
        },
        {
          "label": "Part (b) · Final value of S",
          "prompt": "Enter the final value of start node S computed by AO*.",
          "type": "SA",
          "accept": [
            "56"
          ],
          "placeholder": "e.g. 56",
          "takeaway": "S terminates as SOLVED with final value 56."
        }
      ]
    },
    {
      "qid": "ai-2025T2AN-97",
      "term": "2025T2AN",
      "qnum": 97,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Strict qty>0 alpha filter",
      "comp_img": "assets/img/2025T2AN/C097_099.jpg",
      "q_img": "assets/img/2025T2AN/Q097.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. Here, BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the given sub-questions.",
      "q_txt": "Which of the following rule-data tuples occur in the conflict set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": true,
          "text": "E"
        },
        {
          "ok": true,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D, E, F",
      "hints": [
        "Check EVERY alpha-node condition carefully: all 7 alpha nodes A1..A7 require qty > 0 strictly!",
        "Filter out WMEs 6 and 7 (which have qty=0), then join matching mid values across beta nodes B1..B4."
      ],
      "steps": [
        "Step 1 — Route all 10 WMEs through Alpha nodes (every A1..A7 requires type=BoM, matching part, AND qty > 0): WME 1 (M3, stator, 1) -> A6; WME 2 (M2, piston, 4) -> A1; WME 3 (M3, brush, 2) -> A7; WME 4 (M1, piston, 4) -> A1; WME 5 (M2, spark-plug, 4) -> A2; WME 6 (M2, fuel-injector, 0) -> REJECTED (qty=0); WME 7 (M1, spark-plug, 0) -> REJECTED (qty=0); WME 8 (M3, rotor, 1) -> A5; WME 9 (M1, fuel-injector, 4) -> A3; WME 10 (M4, impeller, 1) -> A4.",
        "Step 2 — Perform Beta joins on mid: B1 (A1 ⋈ A2) matches WME 2 and WME 5 on M2 -> (R1, 2, 5); B2 (A1 ⋈ A3) matches WME 4 and WME 9 on M1 -> (R2, 4, 9); R3 directly from A4 -> (R3, 10); B3 (A5 ⋈ A6) matches WME 8 and WME 1 on M3 -> (R4, 1, 8); B4 (B3 ⋈ A7) joins (1, 8) with WME 3 on M3 -> (R5, 1, 3, 8).",
        "Step 3 — Check options: A=(R1,4,7) fails (WME 7 has qty=0); B=(R2,2,6) fails (WME 6 has qty=0); C=(R5,1,3,8), D=(R2,4,9), E=(R1,2,5), and F=(R3,10) are all in the conflict set => Final answer: C, D, E, F."
      ],
      "trap": "Overlooking qty=0 on WME 6 (M2 fuel-injector) and WME 7 (M1 spark-plug) — both have matching mid values with pistons (2 and 4), making options A and B classic distractors.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-98",
      "term": "2025T2AN",
      "qnum": 98,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Most condition elements wins",
      "comp_img": "assets/img/2025T2AN/C097_099.jpg",
      "q_img": "assets/img/2025T2AN/Q098.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. Here, BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the given sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity for conflict resolution then which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Specificity selects the valid conflict-set tuple whose rule has the largest number of antecedent conditions / tests.",
        "Count the Alpha condition elements (and Beta joins) feeding R1, R2, R3, R4, and R5."
      ],
      "steps": [
        "Step 1 — Recall the valid conflict set from Q97: (R1, 2, 5), (R2, 4, 9), (R3, 10), (R4, 1, 8), and (R5, 1, 3, 8). Options A=(R1,4,7) and B=(R2,2,6) are not in the conflict set.",
        "Step 2 — Count the specificity (condition elements / alpha + beta tests) of each matched rule: R3 uses 1 alpha node (A4, 0 joins); R1 (A1,A2,B1), R2 (A1,A3,B2), and R4 (A5,A6,B3) each use 2 alpha nodes + 1 beta join; R5 (A5,A6,A7,B3,B4) uses 3 alpha nodes + 2 beta joins.",
        "Step 3 — R5 (Brushed Motor) is strictly the most specific rule in the conflict set, so tuple (R5, 1, 3, 8) fires first => Final answer: C."
      ],
      "trap": "Picking (R3, 10) because it has the highest timestamp (that is Recency, not Specificity), or forgetting that R5 inherits both B3 (A5+A6) and A7 for 3 WMEs total.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-99",
      "term": "2025T2AN",
      "qnum": 99,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Highest max timestamp wins",
      "comp_img": "assets/img/2025T2AN/C097_099.jpg",
      "q_img": "assets/img/2025T2AN/Q099.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. Here, BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the given sub-questions.",
      "q_txt": "If the Inference Engine uses Recency for conflict resolution which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": true,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "F",
      "hints": [
        "Recency orders valid conflict-set tuples by their newest (largest) WME timestamp first.",
        "Check the maximum timestamp of every valid tuple in {(R1,2,5), (R2,4,9), (R3,10), (R4,1,8), (R5,1,3,8)}."
      ],
      "steps": [
        "Step 1 — Restrict to valid tuples in the conflict set (Q97): (R1, 2, 5), (R2, 4, 9), (R3, 10), (R4, 1, 8), (R5, 1, 3, 8).",
        "Step 2 — Compare the most recent (maximum) timestamp of each tuple: (R3, 10) -> max = 10; (R2, 4, 9) -> max = 9; (R5, 1, 3, 8) -> max = 8; (R4, 1, 8) -> max = 8; (R1, 2, 5) -> max = 5.",
        "Step 3 — Tuple (R3, 10) has the single largest timestamp (10 > 9 > 8 > 5), so it fires first under Recency => Final answer: F."
      ],
      "trap": "Summing timestamps (e.g., 4+9=13 or 1+3+8=12 > 10) instead of comparing the maximum (most recent) timestamp lexicographically.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-100",
      "term": "2025T2AN",
      "qnum": 100,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: applicable actions (FSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "FSSP precondition check on S0",
      "comp_img": "assets/img/2025T2AN/C100_103.jpg",
      "q_img": "assets/img/2025T2AN/Q100.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are applicable actions in the start state?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        },
        {
          "ok": false,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C, D",
      "hints": [
        "Write out every true proposition in the start state diagram: A on B, B on table, C on table, D on table, arm empty.",
        "An action a is applicable in S0 iff Pre(a) is a subset of S0."
      ],
      "steps": [
        "Step 1 — Read the exact start state S0 from the diagram: {ontable(B), on(A,B), clear(A), ontable(C), clear(C), ontable(D), clear(D), armempty}. Note clear(B) and all holding(X) are FALSE.",
        "Step 2 — Check unstack options: A=unstack(B,A) needs on(B,A) & clear(B) -> FALSE; B=unstack(A,B) needs {on(A,B), clear(A), armempty} ⊆ S0 -> APPLICABLE.",
        "Step 3 — Check pickup options: C=pickup(C) needs {ontable(C), clear(C), armempty} ⊆ S0 -> APPLICABLE; D=pickup(D) needs {ontable(D), clear(D), armempty} ⊆ S0 -> APPLICABLE; E=pickup(B) needs clear(B) -> FALSE (A is on B).",
        "Step 4 — Check stack options: F=stack(C,A) needs holding(C) -> FALSE; G=stack(D,B) needs holding(D) & clear(B) -> FALSE => Final answer: B, C, D."
      ],
      "trap": "Confusing the argument order of unstack(X, Y) — X is the top block being lifted off Y, so unstack(A,B) is applicable while unstack(B,A) is not.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-101",
      "term": "2025T2AN",
      "qnum": 101,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: relevant actions (BSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "BSSP relevance: adds goal, no clobber",
      "comp_img": "assets/img/2025T2AN/C100_103.jpg",
      "q_img": "assets/img/2025T2AN/Q101.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "Which of the following are relevant actions in the goal state?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": true,
          "text": "F"
        },
        {
          "ok": true,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "F, G",
      "hints": [
        "Write out the goal state G: D on B (B on table), C on A (A on table), arm empty.",
        "An action a is relevant to goal G iff Add(a) ∩ G != ∅ AND Del(a) ∩ G = ∅."
      ],
      "steps": [
        "Step 1 — Read the exact goal state G from the diagram: {ontable(B), on(D,B), clear(D), ontable(A), on(C,A), clear(C), armempty}.",
        "Step 2 — Check options A..E: unstack(B,A) adds {holding(B), clear(A)}; unstack(A,B) adds {holding(A), clear(B)}; pickup(C) adds {holding(C)}; pickup(D) adds {holding(D)}; pickup(B) adds {holding(B)}. None of these add ANY proposition in G (and all pickups also delete armempty ∈ G) -> ALL NOT RELEVANT.",
        "Step 3 — Check F=stack(C,A): Add = {on(C,A), clear(C), armempty} (all 3 in G!), Del = {holding(C), clear(A)} (disjoint from G) -> RELEVANT.",
        "Step 4 — Check G=stack(D,B): Add = {on(D,B), clear(D), armempty} (all 3 in G!), Del = {holding(D), clear(B)} (disjoint from G) -> RELEVANT => Final answer: F, G."
      ],
      "trap": "Marking unstack(A,B) as relevant because it is useful for getting from S0 to G — relevance in BSSP depends ONLY on the goal state G (Add ∩ G != ∅ and Del ∩ G = ∅), not on S0.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-102",
      "term": "2025T2AN",
      "qnum": 102,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex action pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 action mutex + no-ops",
      "comp_img": "assets/img/2025T2AN/C100_103.jpg",
      "q_img": "assets/img/2025T2AN/Q102.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex action pairs in Layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "Two Layer-1 actions are mutex if they have Inconsistent Effects (one adds what the other deletes), Interference (one deletes a precondition of the other), or Competing Needs (impossible in Layer 1 since Layer 0 has no mutex propositions).",
        "Remember that no-op[p] has Pre={p}, Add={p}, Del={}."
      ],
      "steps": [
        "Step 1 — Note Layer 0 has no mutex propositions, so Competing Needs cannot occur in Layer 1; check only Inconsistent Effects and Interference for each pair.",
        "Step 2 — Option A: (pickup(C), pickup(D)). pickup(C) deletes armempty, which is a precondition of pickup(D) (and vice versa) -> Interference => MUTEX.",
        "Step 3 — Option B: (unstack(A,B), no-op[clear(A)]). unstack(A,B) deletes clear(A), while no-op[clear(A)] both requires and adds clear(A) -> Inconsistent Effects & Interference => MUTEX.",
        "Step 4 — Option C: (pickup(C), no-op[clear(A)]). pickup(C) affects only {ontable(C), clear(C), armempty, holding(C)}, completely disjoint from clear(A) -> NOT mutex. Option D: (pickup(D), no-op[on(A,B)]). pickup(D) affects only {ontable(D), clear(D), armempty, holding(D)}, disjoint from on(A,B) -> NOT mutex => Final answer: A, B."
      ],
      "trap": "Thinking no-op actions can never be mutex with real actions (missing B), or thinking pickup(C) interferes with no-op[clear(A)] just because C and A are blocks in the same world.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-103",
      "term": "2025T2AN",
      "qnum": 103,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "All-producer mutex check in Layer 1",
      "comp_img": "assets/img/2025T2AN/C100_103.jpg",
      "q_img": "assets/img/2025T2AN/Q103.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below. Consider the following planning problem.",
      "q_txt": "In the planning graph, which of the following are mutex proposition pairs in Layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "Two Layer-1 propositions (p, q) are mutex iff p and q are negations OR EVERY pair (a, b) where a produces p and b produces q in Layer 1 is an action-mutex pair.",
        "List all Layer-1 actions first: only unstack(A,B), pickup(C), pickup(D), and no-op[p] for p ∈ S0."
      ],
      "steps": [
        "Step 1 — Enumerate Layer-1 actions: real actions {unstack(A,B), pickup(C), pickup(D)} plus persistence actions no-op[p] for each p ∈ S0.",
        "Step 2 — Option A (holding(C), holding(D)): unique producer of holding(C) is pickup(C); unique producer of holding(D) is pickup(D). Since (pickup(C), pickup(D)) are mutex (Q102A, interference on armempty), every producer pair is mutex => MUTEX.",
        "Step 3 — Option B (clear(B), armempty): clear(B) ∉ S0, so its ONLY producer in Layer 1 is unstack(A,B); armempty's ONLY producer in Layer 1 is no-op[armempty] (no putdown/stack is applicable in S0). Since unstack(A,B) deletes armempty, (unstack(A,B), no-op[armempty]) are mutex => MUTEX.",
        "Step 4 — Option C (holding(C), clear(A)): producers pickup(C) and no-op[clear(A)] are NOT mutex (Q102C) -> NOT mutex. Option D (holding(D), on(A,B)): producers pickup(D) and no-op[on(A,B)] are NOT mutex (Q102D) -> NOT mutex => Final answer: A, B."
      ],
      "trap": "Missing (clear(B), armempty) because physically B could be clear while the arm is empty in some later state — in Layer 1 specifically, the ONLY way to make clear(B) true is unstack(A,B), which simultaneously deletes armempty!",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-104",
      "term": "2025T2AN",
      "qnum": 104,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Verify all 6 directed arcs",
      "comp_img": "assets/img/2025T2AN/C104_106.jpg",
      "q_img": "assets/img/2025T2AN/Q104.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Is the given CSP arc consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Read the domains from the K_3 map-coloring diagram: Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b} with A!=B, B!=C, A!=C.",
        "A CSP is arc consistent iff for EVERY directed arc (X, Y) and EVERY value x ∈ Dom(X), there exists at least one y ∈ Dom(Y) with x != y."
      ],
      "steps": [
        "Step 1 — Read the CSP from the diagram: three mutually adjacent regions A, B, C (constraints A!=B, B!=C, A!=C) with domains Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Check arcs involving A: for A->B, A=r is supported by B=b and A=g by B=r (and b); for B->A, B=r is supported by A=g and B=b by A=r (and g). By symmetry (Dom(C)=Dom(B)), A->C and C->A are also fully supported.",
        "Step 3 — Check arcs between B and C: for B->C, B=r is supported by C=b and B=b by C=r; symmetrically C->B is fully supported.",
        "Step 4 — Since every value in every domain has a valid neighbor support on all 6 directed arcs, the CSP IS arc consistent => Final answer: A (Yes)."
      ],
      "trap": "Concluding the CSP is not arc consistent because A=r cannot be part of a global 3-region solution — arc consistency only checks pairwise edges, and A=r does have pairwise support B=b and C=b.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-105",
      "term": "2025T2AN",
      "qnum": 105,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Pair (A=r, B=b) has no C",
      "comp_img": "assets/img/2025T2AN/C104_106.jpg",
      "q_img": "assets/img/2025T2AN/Q105.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Is the given CSP path consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "A binary CSP is path consistent (3-consistent) iff for EVERY consistent pair (X=x, Y=y) and EVERY third variable Z, there exists z ∈ Dom(Z) consistent with both x and y.",
        "Test the allowed pair (A=r, B=b) against Dom(C) = {r, b}."
      ],
      "steps": [
        "Step 1 — Recall the CSP: K_3 inequality constraints on A, B, C with Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Consider the consistent assignment (A=r, B=b), which satisfies A != B.",
        "Step 3 — Check for a supporting value in Dom(C) = {r, b} satisfying both C != A(=r) and C != B(=b): C=r violates C!=A, and C=b violates C!=B. No value in Dom(C) works! (Likewise (A=r, C=b) has no support in B.)",
        "Step 4 — Because at least one consistent pair fails to extend to the third variable, the CSP is NOT path consistent => Final answer: A (No)."
      ],
      "trap": "Thinking 'No' means option B (here Option A is 'No' and Option B is 'Yes'!), or confusing 'has a global solution' with 'is path consistent' (path consistency requires EVERY allowed pair to extend, not just some pair).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2AN-106",
      "term": "2025T2AN",
      "qnum": 106,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Non-PC CSP still solvable",
      "comp_img": "assets/img/2025T2AN/C104_106.jpg",
      "q_img": "assets/img/2025T2AN/Q106.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Does the given CSP have a solution? Enter the solution for regions A,B,C as a comma separated list of colours. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: r,b,r",
      "accept": [
        "g,r,b",
        "g,b,r"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "g,r,b or g,b,r",
      "hints": [
        "Even though the CSP is not path consistent (Q105), check whether setting A=g allows valid colors for B and C.",
        "Since B and C share {r, b} and B != C, they consume both r and b, forcing A's color."
      ],
      "steps": [
        "Step 1 — Constraints are A!=B, B!=C, A!=C with Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Because B != C and both have domain {r, b}, one of B, C must be r and the other must be b, so {B, C} = {r, b}.",
        "Step 3 — Since A must differ from both B and C, A cannot be r (and b ∉ Dom(A)), forcing A = g from Dom(A)={r,g}.",
        "Step 4 — Pairing A=g with the two valid assignments for (B, C) gives (A,B,C) = (g,r,b) or (g,b,r) => Final answer: g,r,b or g,b,r."
      ],
      "trap": "Entering NIL because Q105 showed the CSP is not path consistent — failure of path consistency only eliminates the dead-end pair (A=r, B=b), NOT the valid solutions with A=g.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Forcing region A's colour from B != C",
          "prompt": "All three regions are pairwise different (A!=B, B!=C, A!=C) with Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b}. Since {B,C} must use both r and b, what colour is forced for A?",
          "type": "MCQ",
          "options": [
            {
              "text": "A = r",
              "ok": false
            },
            {
              "text": "No colour works (NIL because the CSP was not path consistent)",
              "ok": false
            },
            {
              "text": "A = b",
              "ok": false
            },
            {
              "text": "A = g (since r is taken by B or C, and b is not in Dom(A))",
              "ok": true
            }
          ],
          "takeaway": "Failure of path consistency only eliminates the dead-end pair (A=r, B=b); A=g extends cleanly."
        },
        {
          "label": "Part (b) · Valid colour assignment for A,B,C",
          "prompt": "Pair A=g with either valid ordering of {r,b} for (B,C). Enter one valid solution A,B,C.",
          "type": "SA",
          "accept": [
            "g,r,b",
            "g,b,r"
          ],
          "placeholder": "e.g. g,r,b",
          "takeaway": "Both g,r,b and g,b,r satisfy all three inequality constraints."
        }
      ]
    }
  ],
  "2025T2FN": [
    {
      "qid": "ai-2025T2FN-64",
      "term": "2025T2FN",
      "qnum": 64,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Best-First Search path",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Greedy h-only grid trace",
      "comp_img": "assets/img/2025T2FN/C064_068.jpg",
      "q_img": "assets/img/2025T2FN/Q064.jpg",
      "comp_txt": "SEARCH",
      "q_txt": "What is the path found by the Best First Search algorithm? Enter the path as a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,E,C,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,E,C,G",
      "hints": [
        "Read exact grid coordinates from the 1x1 map and compute Manhattan distance h(n) = |x_n - x_G| + |y_n - y_G| to G(8,7).",
        "Best-First Search expands the OPEN node with minimum h(n) only, ignoring edge weights and skipping already-seen nodes."
      ],
      "steps": [
        "Step 1 — Read node grid coordinates (col, row) from the map: S(0,5), F(2,1), D(3,4), E(3,7), B(5,3), C(5,7), A(8,3), G(8,7). Compute Manhattan heuristic h(n) = |x - 8| + |y - 7|: h(S)=10, h(F)=12, h(D)=8, h(E)=5, h(B)=7, h(C)=3, h(A)=4, h(G)=0.",
        "Step 2 — Initialize OPEN = [S(10)], SEEN = {S}. Pop S(10); MoveGen(S) = [D, E, F] -> add D(8), E(5), F(12) with parent S. OPEN = [E(5), D(8), F(12)].",
        "Step 3 — Pop E(5); MoveGen(E) = [C, D, S]. Skip D and S (already seen); add C(3, parent=E). OPEN = [C(3), D(8), F(12)].",
        "Step 4 — Pop C(3); MoveGen(C) = [B, E, G]. Skip E; add B(7, parent=C) and G(0, parent=C). OPEN = [G(0), B(7), D(8), F(12)].",
        "Step 5 — Pop G(0) -> goal reached! Backtrack G <- C <- E <- S (cost 6+6+9 = 21) => Final answer: S,E,C,G."
      ],
      "trap": "Miscounting the vertical grid lines on the map or factoring in edge weight w(C,G)=9 (which Best-First Search completely ignores).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · First greedy step from S(0,5) toward G(8,7)",
          "prompt": "S expands to D(3,4) with h=8, E(3,7) with h=5, and F(2,1) with h=12. Which node does Best-First Search pick?",
          "type": "MCQ",
          "options": [
            {
              "text": "D (h=8)",
              "ok": false
            },
            {
              "text": "E (h=5)",
              "ok": true
            },
            {
              "text": "F (h=12)",
              "ok": false
            },
            {
              "text": "C (directly from S)",
              "ok": false
            }
          ],
          "takeaway": "Popping E(5) adds unseen neighbor C(5,7) with Manhattan h(C)=3."
        },
        {
          "label": "Part (b) · Next node popped after E(5)",
          "prompt": "From OPEN = [C(3), D(8), F(12)], which node pops next and directly adds goal G(0)?",
          "type": "SA",
          "accept": [
            "C"
          ],
          "placeholder": "e.g. C",
          "takeaway": "C(h=3) is strictly lowest and directly connects to G(0) (ignoring w(C,G)=9)."
        },
        {
          "label": "Part (c) · Best-First Search path",
          "prompt": "Enter the Best-First Search path from S to G (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,E,C,G"
          ],
          "placeholder": "S,E,C,G",
          "takeaway": "Backtracking G <- C <- E <- S gives S,E,C,G (cost 21)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-65",
      "term": "2025T2FN",
      "qnum": 65,
      "type": "SA",
      "marks": "1 mark",
      "topic": "A* path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Double parent-update on B beats G(21)",
      "comp_img": "assets/img/2025T2FN/C064_068.jpg",
      "q_img": "assets/img/2025T2FN/Q065.jpg",
      "comp_txt": "SEARCH",
      "q_txt": "NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,F,B,A,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,F,B,A,G",
      "hints": [
        "Compute f(n) = g(n) + h(n) at every step; do NOT stop when C generates G at f=21 because cheaper nodes D(16), F(18), B(18), and A(20) remain in OPEN.",
        "Watch B's g-value improve twice: from 18 (via C) to 14 (via D) to 11 (via F)."
      ],
      "steps": [
        "Step 1 — Use exact Manhattan heuristics to G(8,7): h(S)=10, h(F)=12, h(D)=8, h(E)=5, h(B)=7, h(C)=3, h(A)=4, h(G)=0, and edge weights: S-F=6, S-D=8, S-E=6, F-B=5, F-D=8, D-B=6, D-E=6, E-C=6, B-A=5, B-C=6, C-G=9, A-G=4.",
        "Step 2 — Pop S(g=0, h=10, f=10): add E(6,5,11,p=S), D(8,8,16,p=S), F(6,12,18,p=S). OPEN = [E(11), D(16), F(18)].",
        "Step 3 — Pop E(6,5,11): add C(12,3,15,p=E); E->D gives g=12 > 8 (ignore). OPEN = [C(15), D(16), F(18)].",
        "Step 4 — Pop C(12,3,15): add B(18,7,25,p=C) and G(21,0,21,p=C). OPEN = [D(16), F(18), G(21), B(25)].",
        "Step 5 — Pop D(8,8,16): improve B to g=14, f=21, p=D (D->F gives 16>6, D->E gives 14>6). OPEN = [F(18), B(21), G(21)].",
        "Step 6 — Pop F(6,12,18): improve B again to g=11, f=18, p=F! OPEN = [B(18), G(21)]. Pop B(11,7,18): add A(16,4,20,p=B) (B->C gives 17>12). OPEN = [A(20), G(21)].",
        "Step 7 — Pop A(16,4,20) before G(21): improve G to g=20, f=20, p=A! Pop G(20,0,20) -> goal reached! Backtrack G <- A <- B <- F <- S (6+5+5+4 = 20) => Final answer: S,F,B,A,G."
      ],
      "trap": "Terminating when C generates G at cost 21 (giving S,E,C,G), or forgetting to re-update B's parent from D(g=14) to F(g=11) when F is expanded.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Why A* does NOT stop when C generates G(f=21)",
          "prompt": "Popping S(10)->E(11)->C(15) generates B(g=18,f=25) and G(g=21,h=0,f=21). Why doesn't A* terminate immediately on S,E,C,G?",
          "type": "MCQ",
          "options": [
            {
              "text": "A* does stop immediately and returns S,E,C,G",
              "ok": false
            },
            {
              "text": "OPEN still has lower-f nodes D(f=16) and F(f=18) ahead of G(f=21)",
              "ok": true
            },
            {
              "text": "Because C is not connected to G",
              "ok": false
            },
            {
              "text": "Because G's heuristic is not 0",
              "ok": false
            }
          ],
          "takeaway": "A* only halts when G is popped as the minimum-f node in OPEN; D(16) and F(18) pop first."
        },
        {
          "label": "Part (b) · Double re-parenting of B and winning route through A",
          "prompt": "D(16) improves B to g=14, f=21. Then F(g=6, f=18) pops. What happens to B, A, and G?",
          "type": "MCQ",
          "options": [
            {
              "text": "F leaves B at g=14 because B was already improved by D",
              "ok": false
            },
            {
              "text": "F connects directly to G at f=19",
              "ok": false
            },
            {
              "text": "B adds A at f=22, so G(21) pops first",
              "ok": false
            },
            {
              "text": "F lowers B to g=11, f=18 -> B adds A(g=16, h=4, f=20) -> A pops before G(21) and lowers G to g=20, f=20",
              "ok": true
            }
          ],
          "takeaway": "Updating B's parent from D(14) to F(11) unlocks A(f=20) < G(21), improving G to optimal cost 20."
        },
        {
          "label": "Part (c) · A* optimal path",
          "prompt": "Enter the path returned by A* (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,F,B,A,G"
          ],
          "placeholder": "S,F,B,A,G",
          "takeaway": "Backtracking G <- A <- B <- F <- S gives S,F,B,A,G (cost 6+5+5+4 = 20)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-66",
      "term": "2025T2FN",
      "qnum": 66,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Branch & Bound path",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Cycle-free partial-path BnB",
      "comp_img": "assets/img/2025T2FN/C064_068.jpg",
      "q_img": "assets/img/2025T2FN/Q066.jpg",
      "comp_txt": "SEARCH",
      "q_txt": "What is the path found by Branch-and-Bound search algorithm? Enter the path as a comma separated list of node labels. Use the Branch-and-Bound variation that avoids cyclic expansions like S,E,S,E,S,E,... NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: S,X,Y,Z",
      "accept": [
        "S,F,B,A,G"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,F,B,A,G",
      "hints": [
        "Branch-and-Bound ignores h(n) and always expands the cheapest cycle-free partial path by exact edge cost g.",
        "Compare complete paths to G: S,F,B,A,G (20), S,E,C,G (21), S,D,B,A,G (23), S,F,B,C,G (26)."
      ],
      "steps": [
        "Step 1 — Start with [(0, S)]. Extend S(0) -> (6, S,E), (6, S,F), (8, S,D).",
        "Step 2 — Extend (6, S,E) -> (12, S,E,C), (12, S,E,D). Extend (6, S,F) -> (11, S,F,B), (14, S,F,D). Extend (8, S,D) -> (14, S,D,B), (14, S,D,E), (16, S,D,F).",
        "Step 3 — Extend (11, S,F,B) -> (16, S,F,B,A), (17, S,F,B,C), (17, S,F,B,D). Extend (12, S,E,C) -> (18, S,E,C,B), (21, S,E,C,G). Extend (12, S,E,D) -> (18, S,E,D,B), (20, S,E,D,F).",
        "Step 4 — Extend (16, S,F,B,A) -> (20, S,F,B,A,G). All other remaining extensions of cost <= 19 (S,D,B->19 S,D,B,A; S,F,B,C->26 to G; S,E,C,B->23 to A) yield paths to G of cost >= 21.",
        "Step 5 — At cost 20, (20, S,F,B,A,G) is the first complete path ending at G popped from the queue (edge sum 6+5+5+4 = 20 < 21 for S,E,C,G) => Final answer: S,F,B,A,G."
      ],
      "trap": "Picking the 3-edge path S,E,C,G (cost 6+6+9=21) over the 4-edge path S,F,B,A,G (cost 6+5+5+4=20) by minimizing hops instead of total weight.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Comparing total weights of leading BnB goal paths",
          "prompt": "BnB extends strictly by path cost g (avoiding cycles). Compare the two cheapest goal paths S,F,B,A,G and S,E,C,G.",
          "type": "MCQ",
          "options": [
            {
              "text": "S,D,B,A,G costs 19 and wins",
              "ok": false
            },
            {
              "text": "S,E,C,G wins because it has only 3 edges",
              "ok": false
            },
            {
              "text": "S,E,C,G costs 18, beating S,F,B,A,G at 20",
              "ok": false
            },
            {
              "text": "S,F,B,A,G costs 6+5+5+4 = 20, beating S,E,C,G at 6+6+9 = 21",
              "ok": true
            }
          ],
          "takeaway": "At g=20, (20, S,F,B,A,G) is popped before (21, S,E,C,G) and every other goal extension (>= 21)."
        },
        {
          "label": "Part (b) · Branch-and-Bound optimal path",
          "prompt": "Enter the optimal path found by Branch-and-Bound (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,F,B,A,G"
          ],
          "placeholder": "S,F,B,A,G",
          "takeaway": "Popping the cheapest goal path at cost 20 yields S,F,B,A,G."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-67",
      "term": "2025T2FN",
      "qnum": 67,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Which algorithm finds the shortest path?",
      "module": "M04",
      "difficulty": "L0",
      "twistTag": "Compare BFS, A*, BnB costs",
      "comp_img": "assets/img/2025T2FN/C064_068.jpg",
      "q_img": "assets/img/2025T2FN/Q067.jpg",
      "comp_txt": "SEARCH",
      "q_txt": "For the given map, which algorithm finds the shortest path from S to G?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Compare the total edge cost of the paths from Q64 (Best-First Search), Q65 (A*), and Q66 (Branch-and-Bound).",
        "Select the option naming every algorithm whose path achieves the global minimum cost 20."
      ],
      "steps": [
        "Step 1 — Best-First Search (Q64) returns S,E,C,G with total cost 6 + 6 + 9 = 21 (suboptimal).",
        "Step 2 — A* (Q65) returns S,F,B,A,G with total cost 6 + 5 + 5 + 4 = 20.",
        "Step 3 — Branch-and-Bound (Q66) returns S,F,B,A,G with total cost 6 + 5 + 5 + 4 = 20 (the global optimum).",
        "Step 4 — Both A* and Branch-and-Bound find the shortest path from S to G => Final answer: C (Both A* and Branch-and-Bound)."
      ],
      "trap": "Choosing Branch-and-Bound only because you mistakenly stopped A* early at S,E,C,G (cost 21).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-68",
      "term": "2025T2FN",
      "qnum": 68,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Is the heuristic admissible?",
      "module": "M04",
      "difficulty": "L1",
      "twistTag": "Tight h(A)=h*(A)=4 still admissible",
      "comp_img": "assets/img/2025T2FN/C064_068.jpg",
      "q_img": "assets/img/2025T2FN/Q068.jpg",
      "comp_txt": "SEARCH",
      "q_txt": "Select the correct statement(s) about the given graph.",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Check h(n) <= h*(n) for ALL 8 nodes, where h(n) is Manhattan distance to G(8,7) and h*(n) is true shortest-path cost.",
        "Watch A(8,3) -> G(8,7): h(A)=4 and w(A,G)=4, so h(A) = h*(A) satisfies <=; also reject causal fallacies in options C and D."
      ],
      "steps": [
        "Step 1 — Compute true shortest-path costs h*(n) to G(8,7): h*(G)=0, h*(A)=4 (A-G), h*(B)=9 (B-A-G), h*(C)=9 (C-G), h*(F)=14 (F-B-A-G), h*(D)=15 (D-B-A-G or D-E-C-G), h*(E)=15 (E-C-G), h*(S)=20 (S-F-B-A-G).",
        "Step 2 — Compare with Manhattan distances h(n): S: 10<=20, F: 12<=14, D: 8<=15, E: 5<=15, B: 7<=9, C: 3<=9, A: 4<=4, G: 0<=0.",
        "Step 3 — Every single node satisfies h(n) <= h*(n) (and every edge satisfies w(u,v) >= Manhattan(u,v)), proving the heuristic IS admissible (ruling out B and D).",
        "Step 4 — Option C ('admissible, because A* finds the optimal path') is logically invalid (A* optimality on a graph does not prove admissibility) => Final answer: A (The heuristic function is admissible)."
      ],
      "trap": "Selecting Option C ('because A* finds the optimal path') instead of A, or thinking equality h(A)=4=h*(A) violates admissibility (admissibility allows h(n) <= h*(n)).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T03",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-69",
      "term": "2025T2FN",
      "qnum": 69,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: refinement order / #nodes refined",
      "module": "M05",
      "difficulty": "L1",
      "twistTag": "Best-first TSP BnB trace",
      "comp_img": "assets/img/2025T2FN/C069_073.jpg",
      "q_img": "assets/img/2025T2FN/Q069.jpg",
      "comp_txt": "TSP Branch-and-Bound The TSP Branch-and-Bound algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The Branch-and-Bound search tree at the time when the algorithm has discovered the optimal tour is shown below. Each node in the search tree displays an edge (either XY or ~XY), a cost value, and a unique reference number (a1, b1, b2, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, enter the reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Let S0 (ref. no. a1) be the first node to be refined, identify the next 4 nodes (2nd to 5th node) that are refined by the TSP Branch-and-Bound algorithm. Enter the nodes (node reference numbers) in the order they are refined. Enter a comma separated list of node reference numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: a9,b9,c9,d9",
      "accept": [
        "b1,c2,b2,c3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "b1,c2,b2,c3",
      "hints": [
        "Always refine the lowest-cost active leaf in OPEN, breaking ties by reference number.",
        "Notice c2(~CE, 424) stays cheaper than b2(~AD, 426), so refinement goes deep on the left before switching to b2 and c3."
      ],
      "steps": [
        "Step 1 — 1st node refined is a1 (S0, 424), adding b1 (AD, 424) and b2 (~AD, 426). OPEN = {b1(424), b2(426)}.",
        "Step 2 — 2nd node refined: minimum is b1 (424 < 426), adding c1 (CE, 439) and c2 (~CE, 424). OPEN = {c2(424), b2(426), c1(439)}.",
        "Step 3 — 3rd node refined: minimum is c2 (424 < 426 < 439), adding d1 (BC, 436) and d2 (~BC, 439). OPEN = {b2(426), d1(436), c1(439), d2(439)}.",
        "Step 4 — 4th node refined: minimum is b2 (426 < 436), adding c3 (~AE, 428) and c4 (AE, 439). OPEN = {c3(428), d1(436), c1(439), c4(439), d2(439)}.",
        "Step 5 — 5th node refined: minimum is c3 (428 < 436), adding d3 (~BE, 434) and d4 (BE, 439). Hence the 2nd to 5th refined nodes are => Final answer: b1,c2,b2,c3."
      ],
      "trap": "Refining b2(426) before c2(424) by breadth-first level order, or refining left child c1(439) before right child c2(424).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · 2nd and 3rd nodes refined after a1 (424)",
          "prompt": "a1(424) adds b1(424) and b2(426). Refining b1(424) adds c1(439) and c2(424). Which nodes are refined 2nd and 3rd?",
          "type": "MCQ",
          "options": [
            {
              "text": "b1 (424) then c2 (424)",
              "ok": true
            },
            {
              "text": "b1 (424) then b2 (426)",
              "ok": false
            },
            {
              "text": "b1 (424) then c1 (439)",
              "ok": false
            },
            {
              "text": "b2 (426) then b1 (424)",
              "ok": false
            }
          ],
          "takeaway": "Always pick the lowest bound in OPEN: b1(424) first, then its right child c2(424) beats b2(426) and c1(439)."
        },
        {
          "label": "Part (b) · 4th and 5th nodes refined after c2 adds d1(436), d2(439)",
          "prompt": "Now OPEN = {b2(426), d1(436), c1(439), d2(439)}. Refining b2(426) adds c3(428) and c4(439). Which nodes are refined 4th and 5th?",
          "type": "MCQ",
          "options": [
            {
              "text": "b2 (426) then c3 (428)",
              "ok": true
            },
            {
              "text": "b2 (426) then c4 (439)",
              "ok": false
            },
            {
              "text": "b2 (426) then d1 (436)",
              "ok": false
            },
            {
              "text": "d1 (436) then b2 (426)",
              "ok": false
            }
          ],
          "takeaway": "b2(426) is minimum for 4th, and its child c3(428) < d1(436) is minimum for 5th."
        },
        {
          "label": "Part (c) · 2nd to 5th refined nodes",
          "prompt": "Enter the 2nd through 5th refined node reference numbers (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "b1,c2,b2,c3"
          ],
          "placeholder": "b1,c2,b2,c3",
          "takeaway": "The verified refinement order after a1 is b1,c2,b2,c3."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-70",
      "term": "2025T2FN",
      "qnum": 70,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: optimal-tour node & cost",
      "module": "M05",
      "difficulty": "L0",
      "twistTag": "Minimum unexpanded leaf at stop",
      "comp_img": "assets/img/2025T2FN/C069_073.jpg",
      "q_img": "assets/img/2025T2FN/Q070.jpg",
      "comp_txt": "TSP Branch-and-Bound The TSP Branch-and-Bound algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The Branch-and-Bound search tree at the time when the algorithm has discovered the optimal tour is shown below. Each node in the search tree displays an edge (either XY or ~XY), a cost value, and a unique reference number (a1, b1, b2, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, enter the reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Which node represents the optimal tour? Enter the node reference number in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter a node reference number. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: a9",
      "accept": [
        "d3"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "d3",
      "hints": [
        "Look at OPEN immediately after the 5th refinement (c3, cost 428) from Q69.",
        "Identify the lowest-cost leaf node in OPEN; since the tree ends when the optimal tour is discovered, that unexpanded minimum leaf IS the optimal tour."
      ],
      "steps": [
        "Step 1 — From Q69, after refining a1, b1, c2, b2, and c3, the active leaf frontier is OPEN = {d3(434), d1(436), c1(439), c4(439), d2(439), d4(439)}.",
        "Step 2 — The strictly lowest-cost node in OPEN is d3 (~BE) at cost 434 (< 436 < 439).",
        "Step 3 — Because d3 has no children in the termination tree, selecting d3 discovers a complete tour whose cost (434) is <= every remaining lower bound in OPEN, ending BnB => Final answer: d3."
      ],
      "trap": "Picking d1(436) because it appears leftmost at depth 3, or picking c3(428) even though c3 was refined (not a complete tour).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Active frontier after refining c3(428)",
          "prompt": "Refining c3(428) adds d3(434) and d4(439), making OPEN = {d3(434), d1(436), c1(439), c4(439), d2(439), d4(439)}. Which node is selected next?",
          "type": "MCQ",
          "options": [
            {
              "text": "c3 (428) — lowest cost in the right subtree",
              "ok": false
            },
            {
              "text": "c1 (439) — shallowest open leaf",
              "ok": false
            },
            {
              "text": "d3 (434) — strictly lowest cost and a childless complete-tour leaf",
              "ok": true
            },
            {
              "text": "d1 (436) — leftmost leaf at depth 3",
              "ok": false
            }
          ],
          "takeaway": "c3 was already refined (not a leaf), and d3(434) strictly beats d1(436) and all 439 bounds."
        },
        {
          "label": "Part (b) · Optimal tour node reference number",
          "prompt": "Enter the node reference number representing the optimal tour.",
          "type": "SA",
          "accept": [
            "d3"
          ],
          "placeholder": "e.g. d3",
          "takeaway": "Selecting complete-tour leaf d3(434) terminates BnB => d3."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-71",
      "term": "2025T2FN",
      "qnum": 71,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: optimal-tour node & cost",
      "module": "M05",
      "difficulty": "L0",
      "twistTag": "Optimal tour cost readout",
      "comp_img": "assets/img/2025T2FN/C069_073.jpg",
      "q_img": "assets/img/2025T2FN/Q071.jpg",
      "comp_txt": "TSP Branch-and-Bound The TSP Branch-and-Bound algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The Branch-and-Bound search tree at the time when the algorithm has discovered the optimal tour is shown below. Each node in the search tree displays an edge (either XY or ~XY), a cost value, and a unique reference number (a1, b1, b2, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, enter the reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "What is the cost of the optimal tour? Enter the cost of the optimal tour in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter an integer. NO SPACES, TABS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 42",
      "accept": [
        "434"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "434",
      "hints": [
        "Read the cost displayed on the optimal-tour node d3 identified in Q70.",
        "Confirm 434 is <= every other unexpanded frontier node's lower bound."
      ],
      "steps": [
        "Step 1 — From Q70, the optimal complete-tour node selected at termination is d3 (~BE).",
        "Step 2 — The cost inside node d3 is 434, which is strictly below every other unexpanded frontier bound: d1(436), c1(439), c4(439), d2(439), d4(439).",
        "Step 3 — Therefore the cost of the optimal TSP tour is => Final answer: 434."
      ],
      "trap": "Entering the root lower bound 424 (or parent c3's bound 428) instead of the complete-tour leaf cost 434 at d3.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Reading the cost at termination leaf d3",
          "prompt": "Root a1 has bound 424, parent c3 has bound 428, and optimal complete-tour leaf d3 has cost 434 (below all other open bounds >= 436). What is the optimal tour cost?",
          "type": "MCQ",
          "options": [
            {
              "text": "436",
              "ok": false
            },
            {
              "text": "434",
              "ok": true
            },
            {
              "text": "428",
              "ok": false
            },
            {
              "text": "424",
              "ok": false
            }
          ],
          "takeaway": "The optimal tour cost equals the cost of the winning complete-tour leaf d3."
        },
        {
          "label": "Part (b) · Optimal tour cost",
          "prompt": "Enter the integer cost of the optimal tour.",
          "type": "SA",
          "accept": [
            "434"
          ],
          "placeholder": "e.g. 434",
          "takeaway": "Node d3 certifies optimal TSP tour cost 434."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-72",
      "term": "2025T2FN",
      "qnum": 72,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: number of cities",
      "module": "M05",
      "difficulty": "L2",
      "twistTag": "3 exclusions close only on K5",
      "comp_img": "assets/img/2025T2FN/C069_073.jpg",
      "q_img": "assets/img/2025T2FN/Q072.jpg",
      "comp_txt": "TSP Branch-and-Bound The TSP Branch-and-Bound algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The Branch-and-Bound search tree at the time when the algorithm has discovered the optimal tour is shown below. Each node in the search tree displays an edge (either XY or ~XY), a cost value, and a unique reference number (a1, b1, b2, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, enter the reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Determine the number of cities in the TSP instance. Enter the number of cities in the text box, or enter NIL if it is not possible to determine the number of cities. Enter an integer. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 42",
      "accept": [
        "5"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "5",
      "hints": [
        "Collect all distinct city labels appearing in the BnB tree to establish n >= 5.",
        "Analyze how the 3 exclusions at leaf d3 (~AD, ~AE, ~BE) force a unique complete tour on 5 cities, and why they cannot do so if n >= 6."
      ],
      "steps": [
        "Step 1 — All edges appearing in the tree (AD, CE, BC, AE, BE) reference cities A, B, C, D, E, giving n >= 5.",
        "Step 2 — At the complete-tour leaf d3, the path from S0 imposes only 3 constraints: {~AD, ~AE, ~BE}.",
        "Step 3 — For n = 5, each city has 4 possible edges and requires degree 2: ~AD and ~AE force city A to use {AB, AC}; ~AE and ~BE force city E to use {CE, DE}; city C now has degree 2 ({AC, CE}), forcing ~BC and ~CD, which leaves B and D with only BD — uniquely determining a 5-city tour.",
        "Step 4 — If n >= 6 (say a 6th city F existed), excluding 2 edges at A and 2 at E would still leave >= 3 incident edges at every city, so multiple tours would remain and d3 could not be a complete-tour leaf. Thus n = 5 => Final answer: 5."
      ],
      "trap": "Answering NIL by forgetting that d3 being a complete-tour leaf with only 3 excluded edges (~AD, ~AE, ~BE) mathematically pins down n = 5.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Constraints along optimal leaf path d3",
          "prompt": "Tree edges (AD, CE, BC, AE, BE) reference cities A..E (so n >= 5). What are the 3 path constraints from a1 -> b2 -> c3 -> d3?",
          "type": "MCQ",
          "options": [
            {
              "text": "{~AD, AE, BE}",
              "ok": false
            },
            {
              "text": "{~AD, ~AE, ~BE}",
              "ok": true
            },
            {
              "text": "{AD, ~CE, BC}",
              "ok": false
            },
            {
              "text": "{~AC, ~BC, AE}",
              "ok": false
            }
          ],
          "takeaway": "Every step along a1->b2->c3->d3 is an edge exclusion: ~AD, ~AE, ~BE."
        },
        {
          "label": "Part (b) · Why d3 being a complete-tour leaf forces n = 5",
          "prompt": "For n = 5, ~AD and ~AE leave A with only 2 edges {AB, AC}, and ~AE and ~BE leave E with only {CE, DE}, uniquely fixing the tour. What if n >= 6?",
          "type": "MCQ",
          "options": [
            {
              "text": "n = 4 is forced",
              "ok": false
            },
            {
              "text": "Every city would retain >= 3 incident edges, so multiple tours would survive and d3 could not be a complete-tour leaf",
              "ok": true
            },
            {
              "text": "n = 6 is forced because there are 3 exclusions",
              "ok": false
            },
            {
              "text": "A 6th city F would still yield a unique tour, so n cannot be determined (NIL)",
              "ok": false
            }
          ],
          "takeaway": "Uniqueness at leaf d3 mathematically forces n = 5."
        },
        {
          "label": "Part (c) · Number of cities",
          "prompt": "Enter the exact integer number of cities in the TSP instance.",
          "type": "SA",
          "accept": [
            "5"
          ],
          "placeholder": "e.g. 5",
          "takeaway": "The TSP instance has exactly 5 cities."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-73",
      "term": "2025T2FN",
      "qnum": 73,
      "type": "SA",
      "marks": "1 mark",
      "topic": "TSP BnB: path representation of the tour",
      "module": "M05",
      "difficulty": "L2",
      "twistTag": "Force all 5 edges from 3 exclusions",
      "comp_img": "assets/img/2025T2FN/C069_073.jpg",
      "q_img": "assets/img/2025T2FN/Q073.jpg",
      "comp_txt": "TSP Branch-and-Bound The TSP Branch-and-Bound algorithm is solving a TSP instance where the cities are A, B, C, .... and so on. The Branch-and-Bound search tree at the time when the algorithm has discovered the optimal tour is shown below. Each node in the search tree displays an edge (either XY or ~XY), a cost value, and a unique reference number (a1, b1, b2, ..., c1, ..., d1, ..., e1, e2). Use the reference numbers to break ties. When required, enter the reference numbers in short answers. What information can you glean from the search tree? Answer the sub-questions based on the information gleaned from the search tree.",
      "q_txt": "Start from city A, what is the path representation of the optimal tour? Enter the path representation in the text box, or enter NIL if it is not possible to determine the optimal tour. Enter a comma separated list of cities (city labels). NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: A,B,C",
      "accept": [
        "A,B,D,E,C",
        "A,C,E,D,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,D,E,C or A,C,E,D,B",
      "hints": [
        "Read the root-to-d3 constraints carefully: b2 gives ~AD, c3 gives ~AE, and d3 gives ~BE.",
        "In K_5 on {A,B,C,D,E}, apply the degree-2 rule first to city A (missing AD, AE) and city E (missing AE, BE)."
      ],
      "steps": [
        "Step 1 — Collect the constraints along a1 -> b2 -> c3 -> d3: excluded edges {~AD, ~AE, ~BE} on the 5 cities {A, B, C, D, E}.",
        "Step 2 — City A has 4 possible edges {AB, AC, AD, AE}. Excluding ~AD and ~AE leaves exactly 2 edges -> AB and AC MUST be included.",
        "Step 3 — City E has 4 possible edges {AE, BE, CE, DE}. Excluding ~AE and ~BE leaves exactly 2 edges -> CE and DE MUST be included.",
        "Step 4 — City C now has both AC and CE (already degree 2), forcing ~BC and ~CD. City B already has AB and cannot use BC or BE, so its remaining edge BD MUST be included (also completing D's degree 2 with DE).",
        "Step 5 — The 5 forced tour edges are {AB, BD, DE, CE, AC}. Starting from city A, the cycle is A-B-D-E-C (or reversed A-C-E-D-B) => Final answer: A,B,D,E,C or A,C,E,D,B."
      ],
      "trap": "Misreading d3 as ~BC instead of ~BE (or reading c3 as AE instead of ~AE), which breaks the unique degree-2 forcing cascade on E.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Forced edges from {~AD, ~AE, ~BE} on {A,B,C,D,E}",
          "prompt": "Excluding ~AD and ~AE at city A forces {AB, AC}. Excluding ~AE and ~BE at city E forces {CE, DE}. Which 5th edge is then forced to complete degree 2 everywhere?",
          "type": "MCQ",
          "options": [
            {
              "text": "AD — to close the cycle at A",
              "ok": false
            },
            {
              "text": "BD — because C already has {AC, CE} (forcing ~BC, ~CD), leaving B with only AB and BD",
              "ok": true
            },
            {
              "text": "CD — to connect C and D",
              "ok": false
            },
            {
              "text": "BC — because B needs one more edge",
              "ok": false
            }
          ],
          "takeaway": "The 5 uniquely forced edges are {AB, BD, DE, CE, AC}."
        },
        {
          "label": "Part (b) · Optimal tour path from city A",
          "prompt": "Chain {AB, BD, DE, CE, AC} starting at A (do not repeat A at the end).",
          "type": "SA",
          "accept": [
            "A,B,D,E,C",
            "A,C,E,D,B"
          ],
          "placeholder": "A,B,D,E,C",
          "takeaway": "Starting from A, the optimal 5-city tour is A,B,D,E,C (or reversed A,C,E,D,B)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-74",
      "term": "2025T2FN",
      "qnum": 74,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Is this a strategy for MAX?",
      "module": "M08",
      "difficulty": "L0",
      "twistTag": "MAX one-child vs MIN all-children",
      "comp_img": "assets/img/2025T2FN/C074_077.jpg",
      "q_img": "assets/img/2025T2FN/Q074.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "Which of the following is a strategy for the MAX player?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D",
      "hints": [
        "A MAX strategy chooses exactly ONE child at every MAX (upward triangle) node and includes ALL children at every MIN (downward triangle) node.",
        "Check each option against the tree's three MIN branches M1, M2, and M3."
      ],
      "steps": [
        "Step 1 — Map the exact tree: Root R (MAX) has 3 MIN children M1, M2, M3. M1 (MIN) has leaf A and MAX node X1 (leaves B, C). M2 (MIN) has leaf D and MAX node X2 (leaf E, and MIN node N2 with leaves F, G). M3 (MIN) has leaf H and MAX node X3 (leaf I, and MIN node N3 with leaves J, K).",
        "Step 2 — Check Option A {A, B, C}: R picks M1, M1 takes A and X1, but at MAX node X1 it includes BOTH B and C -> INVALID.",
        "Step 3 — Check Option B {D, E, F, G}: at MAX node X2, it includes BOTH E and N2({F,G}) -> INVALID.",
        "Step 4 — Check Option C {D, F, G}: R picks M2 (1 child); M2 takes both D and X2 (all); X2 picks N2 (1 child); N2 takes both F and G (all) -> VALID MAX strategy.",
        "Step 5 — Check Option D {H, J, K}: R picks M3 (1 child); M3 takes both H and X3 (all); X3 picks N3 (1 child); N3 takes both J and K (all) -> VALID MAX strategy => Final answer: C, D."
      ],
      "trap": "Including all leaves of a MIN subtree (like {A,B,C} or {D,E,F,G}) without noticing the MAX node X1 or X2 inside that subtree where MAX must choose only one child.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-75",
      "term": "2025T2FN",
      "qnum": 75,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Leaves in the best strategy",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "X1 picks C=7 over B=6",
      "comp_img": "assets/img/2025T2FN/C074_077.jpg",
      "q_img": "assets/img/2025T2FN/Q075.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "List the leaf nodes in the best strategy for MAX. Enter the node labels in alphabetical order. Enter a comma separated list of node labels in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,C"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,C",
      "hints": [
        "Run bottom-up Minimax on all three branches M1, M2, and M3.",
        "At MAX node X1 under M1, compare B=6 against C=7 carefully before reporting M1's strategy leaves."
      ],
      "steps": [
        "Step 1 — Evaluate M1: X1 (MAX) = max(B=6, C=7) = 7 (MAX chooses C); M1 (MIN) = min(A=6, X1=7) = 6, giving strategy leaves {A, C}.",
        "Step 2 — Evaluate M2: N2 (MIN) = min(F=5, G=9) = 5; X2 (MAX) = max(E=1, N2=5) = 5 (chooses N2); M2 (MIN) = min(D=4, X2=5) = 4, giving {D, F, G}.",
        "Step 3 — Evaluate M3: N3 (MIN) = min(J=8, K=2) = 2; X3 (MAX) = max(I=4, N3=2) = 4 (chooses I); M3 (MIN) = min(H=5, X3=4) = 4, giving {H, I}.",
        "Step 4 — At Root R (MAX) = max(M1=6, M2=4, M3=4) = 6, MAX selects M1. The leaves in MAX's best strategy are {A, C} => Final answer: A,C."
      ],
      "trap": "Writing A,B because Alpha-Beta (Q76) and SSS* (Q77) cut leaf C — in true Minimax, MAX node X1 strictly prefers C=7 over B=6, so the optimal strategy is A,C.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · True Minimax choice inside M1",
          "prompt": "Under M1(MIN), left leaf is A=6 and right child is X1(MAX) with leaves B=6 and C=7. Which leaf does MAX node X1 select in true Minimax?",
          "type": "MCQ",
          "options": [
            {
              "text": "C (value 7 > B=6), giving M1 = min(A=6, X1=7) = 6 with strategy leaves {A, C}",
              "ok": true
            },
            {
              "text": "Only A (value 6)",
              "ok": false
            },
            {
              "text": "Both B and C",
              "ok": false
            },
            {
              "text": "B (value 6), because Alpha-Beta prunes C",
              "ok": false
            }
          ],
          "takeaway": "Even though Alpha-Beta cuts C, MAX's true optimal strategy at X1 strictly chooses C=7 over B=6."
        },
        {
          "label": "Part (b) · Comparing M1, M2, and M3 at root MAX",
          "prompt": "With M1=6, M2=min(D=4, max(E=1, min(F=5,G=9)))=4, and M3=min(H=5, max(I=4, min(J=8,K=2)))=4, which root branch wins?",
          "type": "MCQ",
          "options": [
            {
              "text": "M3 (value 4), with leaves {H, I}",
              "ok": false
            },
            {
              "text": "M1 (value 6), with strategy leaves {A, C}",
              "ok": true
            },
            {
              "text": "M1 (value 6), with strategy leaves {A, B}",
              "ok": false
            },
            {
              "text": "M2 (value 4), with leaves {D, F, G}",
              "ok": false
            }
          ],
          "takeaway": "Root MAX chooses M1(6), yielding optimal strategy leaves {A, C}."
        },
        {
          "label": "Part (c) · Leaves in MAX's best strategy",
          "prompt": "Enter the leaf nodes in the best strategy for MAX in alphabetical order (no spaces).",
          "type": "SA",
          "accept": [
            "A,C"
          ],
          "placeholder": "A,C",
          "takeaway": "MAX's best strategy covers leaves A,C."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-76",
      "term": "2025T2FN",
      "qnum": 76,
      "type": "SA",
      "marks": "1 mark",
      "topic": "Alpha-Beta: pruned / inspected leaves, cut type",
      "module": "M08",
      "difficulty": "L1",
      "twistTag": "Non-strict alpha>=beta cuts C",
      "comp_img": "assets/img/2025T2FN/C074_077.jpg",
      "q_img": "assets/img/2025T2FN/Q076.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "List the leaf nodes inspected by Alpha-Beta algorithm. Enter a comma separated list of node labels in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,B,D,H"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,D,H",
      "hints": [
        "Trace left-to-right Alpha-Beta from (-inf, +inf) and cut whenever alpha >= beta (including equality).",
        "After A=6 sets beta=6 at M1, inspecting B=6 inside MAX node X1 satisfies alpha=6 >= beta=6."
      ],
      "steps": [
        "Step 1 — Enter Root R (MAX, α=-∞, β=+∞) -> M1 (MIN, α=-∞, β=+∞). Inspect leaf A = 6 -> M1 sets β = 6.",
        "Step 2 — M1 enters X1 (MAX, α=-∞, β=6). Inspect leaf B = 6 -> X1 sets α = 6. Now α(6) >= β(6) -> BETA-CUT at X1! Leaf C is pruned.",
        "Step 3 — M1 returns 6 to Root R -> R sets α = 6.",
        "Step 4 — R enters M2 (MIN, α=6, β=+∞). Inspect leaf D = 4 -> M2 sets β = 4. Now α(6) >= β(4) -> ALPHA-CUT at M2! Subtree X2 (E, F, G) is pruned.",
        "Step 5 — R enters M3 (MIN, α=6, β=+∞). Inspect leaf H = 5 -> M3 sets β = 5. Now α(6) >= β(5) -> ALPHA-CUT at M3! Subtree X3 (I, J, K) is pruned. Inspected leaves => Final answer: A,B,D,H."
      ],
      "trap": "Using strict α > β at X1 when B=6 equals β=6, which would wrongly inspect leaf C.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Beta-cut inside M1 -> X1",
          "prompt": "M1 inspects A=6 (beta=6), then enters X1(MAX, alpha=-inf, beta=6) and inspects B=6 (alpha=6). What happens to leaf C?",
          "type": "MCQ",
          "options": [
            {
              "text": "BETA-CUT fires since alpha(6) >= beta(6), pruning leaf C",
              "ok": true
            },
            {
              "text": "ALPHA-CUT fires before B is inspected",
              "ok": false
            },
            {
              "text": "C is inspected because 6 is not > 6",
              "ok": false
            },
            {
              "text": "M1 returns 7 to root R",
              "ok": false
            }
          ],
          "takeaway": "Inclusive alpha >= beta prunes C and returns 6 to root R (alpha=6)."
        },
        {
          "label": "Part (b) · Alpha-cuts at M2 and M3",
          "prompt": "With alpha=6 passed from root R, M2 inspects D=4 (beta=4 <= 6) and M3 inspects H=5 (beta=5 <= 6). What is pruned?",
          "type": "MCQ",
          "options": [
            {
              "text": "Neither M2 nor M3 prunes",
              "ok": false
            },
            {
              "text": "M3 is skipped without inspecting H",
              "ok": false
            },
            {
              "text": "Only M2 prunes; M3 inspects I, J, K",
              "ok": false
            },
            {
              "text": "ALPHA-CUT at M2 prunes {E,F,G}, and ALPHA-CUT at M3 prunes {I,J,K}",
              "ok": true
            }
          ],
          "takeaway": "Both M2 and M3 cut immediately after their leftmost leaf (D and H)."
        },
        {
          "label": "Part (c) · Leaves inspected by Alpha-Beta",
          "prompt": "Enter all inspected leaf labels in alphabetical order (no spaces).",
          "type": "SA",
          "accept": [
            "A,B,D,H"
          ],
          "placeholder": "A,B,D,H",
          "takeaway": "Only A, B, D, and H are inspected => A,B,D,H."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-77",
      "term": "2025T2FN",
      "qnum": 77,
      "type": "SA",
      "marks": "1 mark",
      "topic": "SSS*: SOLVED / purged / never-queued leaves",
      "module": "M09",
      "difficulty": "L2",
      "twistTag": "SSS* purges C after B=6",
      "comp_img": "assets/img/2025T2FN/C074_077.jpg",
      "q_img": "assets/img/2025T2FN/Q077.jpg",
      "comp_txt": "GAMES The figure shows a game tree with evaluation function values at the leaf nodes. The leaf nodes are labeled from A to K. Use these labels to enter a leaf node or a list of leaf nodes in short answers (textbox). Tie-breaker: When several nodes carry the same best cost then select the deepest node, if tie persists then select the leftmost of the deepest nodes to break the tie.",
      "q_txt": "List the leaf nodes SOLVED by SSS*. Enter a comma separated list of node labels in alphabetical order. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "A,B,D,H",
        "A,D,H,B",
        "D,H,A,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "A,B,D,H or A,D,H,B or D,H,A,B",
      "hints": [
        "Order OPEN by highest h first, breaking ties by deepest node first, then leftmost.",
        "After solving A(6), D(4), H(5) during the +inf phase, follow (A,S,6) -> (X1,L,6) -> (B,L,6) and apply the MAX purge rule when (B,S,6) pops."
      ],
      "steps": [
        "Step 1 — Start OPEN = [(R,L,∞)]. Pop (R,L,∞) -> push (M1,L,∞), (M2,L,∞), (M3,L,∞). Tie at h=∞, d=1 -> leftmost pops M1 -> push (A,L,∞) (d=2, deepest) -> pop and SOLVE A: push (A,S,6).",
        "Step 2 — Pop (M2,L,∞) -> push (D,L,∞) (d=2) -> pop and SOLVE D: push (D,S,4). Pop (M3,L,∞) -> push (H,L,∞) (d=2) -> pop and SOLVE H: push (H,S,5). OPEN = [(A,S,6), (H,S,5), (D,S,4)].",
        "Step 3 — Pop (A,S,6) (highest h=6; parent M1 is MIN, next sibling X1) -> push (X1,L,6). Pop (X1,L,6) (MAX) -> push both children (B,L,6) and (C,L,6) (both h=6, d=3).",
        "Step 4 — Tie between (B,L,6) and (C,L,6) at h=6, d=3 -> leftmost picks (B,L,6) -> SOLVE B with min(6,6)=6: push (B,S,6). Pop (B,S,6); parent X1 is MAX -> push (X1,S,6) and PURGE sibling (C,L,6) from OPEN!",
        "Step 5 — Pop (X1,S,6) -> push (M1,S,6). Pop (M1,S,6) (parent R is MAX) -> push (R,S,6) and purge (H,S,5), (D,S,4). Pop (R,S,6) -> terminate with value 6. Leaves SOLVED (order A,D,H,B; alphabetically) => Final answer: A,B,D,H."
      ],
      "trap": "Forgetting to purge (C,L,6) when (B,S,6) solves MAX node X1, which would cause C to be solved as well.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Phase 1 SOLVED leaves in OPEN",
          "prompt": "Popping (R,L,inf) pushes M1, M2, M3 (d=1, h=inf). Deepest-then-leftmost descent solves each MIN node's leftmost leaf first. What is OPEN after Phase 1?",
          "type": "MCQ",
          "options": [
            {
              "text": "[(A,S,6)] only",
              "ok": false
            },
            {
              "text": "[(A,S,6), (B,S,6), (H,S,5), (D,S,4)]",
              "ok": false
            },
            {
              "text": "[(A,S,6), (H,S,5), (D,S,4)]",
              "ok": true
            },
            {
              "text": "[(A,S,6), (C,S,7), (H,S,5), (D,S,4)]",
              "ok": false
            }
          ],
          "takeaway": "Phase 1 marks A(6), D(4), and H(5) SOLVED before popping highest h=6."
        },
        {
          "label": "Part (b) · Popping (A,S,6) and purging C at MAX node X1",
          "prompt": "Popping (A,S,6) queues sibling (X1,L,6), which pushes (B,L,6) and (C,L,6). Leftmost pops (B,L,6) -> (B,S,6). What happens when (B,S,6) pops?",
          "type": "MCQ",
          "options": [
            {
              "text": "X1 solves at 7 after checking C",
              "ok": false
            },
            {
              "text": "(C,L,6) pops next and solves C at 6",
              "ok": false
            },
            {
              "text": "H(5) pops before X1 solves",
              "ok": false
            },
            {
              "text": "MAX parent X1 solves at 6 and PURGES (C,L,6), then M1->R solve at 6 and purge H, D",
              "ok": true
            }
          ],
          "takeaway": "Purging (C,L,6) ensures C is never solved, terminating at minimax value 6."
        },
        {
          "label": "Part (c) · Leaves SOLVED by SSS*",
          "prompt": "Enter the leaf nodes assigned SOLVED status by SSS* (alphabetical, no spaces).",
          "type": "SA",
          "accept": [
            "A,B,D,H",
            "A,D,H,B",
            "D,H,A,B"
          ],
          "placeholder": "A,B,D,H",
          "takeaway": "The SOLVED leaves are A,B,D,H (key also accepts A,D,H,B or D,H,A,B)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-78",
      "term": "2025T2FN",
      "qnum": 78,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: nodes expanded (order)",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "AND highest-cost branch C before B",
      "comp_img": "assets/img/2025T2FN/C078_080.jpg",
      "q_img": "assets/img/2025T2FN/Q078.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 10 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost",
      "q_txt": "Enter a comma separated list of node labels. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: X,Y,Z",
      "accept": [
        "S,C,B",
        "C,B"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "S,C,B or C,B",
      "hints": [
        "Edge cost is 10 units per edge, primitive (double-lined) nodes are immediately SOLVED and never expanded, and for AND nodes expand the unsolved branch with the HIGHEST cost.",
        "Compare B(10) vs C(15) in the marked AND-branch {B, C} right after expanding S."
      ],
      "steps": [
        "Step 1 — Expand S (initial h=20): adds OR-child A(80) and AND-children {B(10), C(15)}. Marked best branch at S is {B, C} with cost (10+10)+(15+10)=45 vs A's 80+10=90.",
        "Step 2 — In marked AND-branch {B, C}, both B and C are unsolved. By Tie-breaker 2 (highest-cost unsolved AND branch first), C(15) > B(10) -> expand C next.",
        "Step 3 — Expanding C adds primitive OR-children H(10, SOLVED) and I(25, SOLVED). C revises to min(10+10, 25+10)=20 and becomes SOLVED; S revises to (10+10)+(20+10)=50 < 90, keeping {B, C} marked.",
        "Step 4 — In marked {B, C}, C is SOLVED and B is the sole unsolved leaf -> expand B next. Expanding B adds primitive AND-children F(10, SOLVED) and G(10, SOLVED). B becomes SOLVED at (10+10)+(10+10)=40; S becomes SOLVED at (40+10)+(20+10)=80 < 90 and terminates. Expansion order => Final answer: S,C,B (or C,B)."
      ],
      "trap": "Expanding B before C alphabetically (Tie-breaker 1) instead of expanding the higher-cost unsolved AND branch C first (Tie-breaker 2), or listing primitive nodes H, I, F, G.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial marked branch and Tie-breaker 2 (edge cost = 10)",
          "prompt": "With edge cost 10 per edge, S expands to OR A(80 -> 90) vs AND{B(10), C(15)} costing (10+10)+(15+10)=45. Which child of {B, C} expands first?",
          "type": "MCQ",
          "options": [
            {
              "text": "A — single OR-branch expands first",
              "ok": false
            },
            {
              "text": "H — primitive child of C",
              "ok": false
            },
            {
              "text": "C — Tie-breaker 2 picks the higher-cost unsolved AND-branch (15 > 10)",
              "ok": true
            },
            {
              "text": "B — alphabetical order picks B before C",
              "ok": false
            }
          ],
          "takeaway": "Expanding C adds primitive OR-children H(10), I(25) -> v(C) = min(20, 35) = 20 SOLVED, S = 50 < 90."
        },
        {
          "label": "Part (b) · Expanding B and checking against OR-branch A(90)",
          "prompt": "Next B expands to primitive AND-children F(10) and G(10), solving B at (10+10)+(10+10) = 40. Does S switch to A(90)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Yes — A must be expanded to verify optimality",
              "ok": false
            },
            {
              "text": "No — AO* expands primitive nodes F and G next",
              "ok": false
            },
            {
              "text": "No — S becomes (40+10)+(20+10) = 80 < 90 and terminates as SOLVED",
              "ok": true
            },
            {
              "text": "Yes — S becomes 95 > 90 and expands A",
              "ok": false
            }
          ],
          "takeaway": "Both B and C are SOLVED with total S = 80 < 90, so AO* terminates without expanding A or primitives."
        },
        {
          "label": "Part (c) · AO* expansion order",
          "prompt": "Enter the nodes expanded by AO* in order (comma-separated, no spaces).",
          "type": "SA",
          "accept": [
            "S,C,B",
            "C,B"
          ],
          "placeholder": "S,C,B",
          "takeaway": "The verified expansion order is S,C,B (key also accepts C,B)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-79",
      "term": "2025T2FN",
      "qnum": 79,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: values of S after each expansion",
      "module": "M13",
      "difficulty": "L1",
      "twistTag": "Edge cost = 10 per branch",
      "comp_img": "assets/img/2025T2FN/C078_080.jpg",
      "q_img": "assets/img/2025T2FN/Q079.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 10 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost",
      "q_txt": "Determine the value of the start node S after each node is expanded. Enter the value of S after each node is expanded. Enter a comma separated list of numbers. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 12,42,17",
      "accept": [
        "45,50,80",
        "50,80"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "45,50,80 or 50,80",
      "hints": [
        "Each edge costs 10 units, so an AND-arc {X, Y} adds +10 for X AND +10 for Y (+20 total).",
        "Compute S's updated value immediately after expanding S, then C, then B."
      ],
      "steps": [
        "Step 1 — After expanding S: AND-branch {B(10), C(15)} costs (10+10) + (15+10) = 20 + 25 = 45; OR-branch A(80) costs 80+10 = 90. Value of S = 45.",
        "Step 2 — After expanding C: C adds primitive OR-children H(10) and I(25), so v(C) = min(10+10, 25+10) = 20 (SOLVED). Propagate to S: {B, C} costs (10+10) + (20+10) = 20 + 30 = 50 (< 90). Value of S = 50.",
        "Step 3 — After expanding B: B adds primitive AND-children F(10) and G(10), so v(B) = (10+10) + (10+10) = 40 (SOLVED). Propagate to S: {B, C} costs (40+10) + (20+10) = 50 + 30 = 80 (< 90). S is now SOLVED at 80 => Final answer: 45,50,80 (or 50,80)."
      ],
      "trap": "Charging only 10 once for the AND-arc {B, C} instead of 10 per edge (yielding 35, 40, 60), or forgetting that edge cost is 10 here (unlike 2 in the afternoon paper).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Value of S after expanding S (edge cost 10 per edge)",
          "prompt": "Compute S's AND-branch {B(10), C(15)} cost = (10+10) + (15+10).",
          "type": "SA",
          "accept": [
            "45"
          ],
          "placeholder": "e.g. 45",
          "takeaway": "Both edges of the AND-arc cost 10 each, giving 20 + 25 = 45 (< 90)."
        },
        {
          "label": "Part (b) · Values of S after expanding C and B",
          "prompt": "C solves at min(10+10, 25+10) = 20, and B solves at (10+10)+(10+10) = 40. What two values propagate to S?",
          "type": "MCQ",
          "options": [
            {
              "text": "40 then 60",
              "ok": false
            },
            {
              "text": "55 then 80",
              "ok": false
            },
            {
              "text": "50 then 70",
              "ok": false
            },
            {
              "text": "50 then 80",
              "ok": true
            }
          ],
          "takeaway": "After C: (10+10)+(20+10)=50; after B: (40+10)+(20+10)=80 (< 90, SOLVED)."
        },
        {
          "label": "Part (c) · Full sequence of propagated S values",
          "prompt": "Enter the comma-separated list of values of S after each expansion.",
          "type": "SA",
          "accept": [
            "45,50,80",
            "50,80"
          ],
          "placeholder": "45,50,80",
          "takeaway": "The verified sequence is 45,50,80 (or 50,80)."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-80",
      "term": "2025T2FN",
      "qnum": 80,
      "type": "SA",
      "marks": "1 mark",
      "topic": "AO*: final value of S",
      "module": "M13",
      "difficulty": "L0",
      "twistTag": "Solved AND cost 80 < A's 90",
      "comp_img": "assets/img/2025T2FN/C078_080.jpg",
      "q_img": "assets/img/2025T2FN/Q080.jpg",
      "comp_txt": "PROBLEM DECOMPOSITION The figure shows an AND-OR graph that depicts how a problem S can be decomposed into one or more smaller problems. Nodes are uniquely identified by labels (S, A, B, …). The number in each node is the heuristic estimate of the cost of solving that node. Nodes shown in double lines are primitive nodes and their values are actual costs. Observe that a primitive node is added to the graph by its parent when the parent is expanded, and the primitive node is labeled as SOLVED and it will not be expanded subsequently. The cost of each edge is 10 units. Tie-breaker 1: If several nodes have the same cost then break the tie using node labels. Tie-breaker 2: For AND nodes, expand the unsolved branch with the highest cost",
      "q_txt": "What is the final value of the start node S computed by AO*? Enter a number. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: 17",
      "accept": [
        "80"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "80",
      "hints": [
        "Verify whether the solved AND-branch {B, C} stays below OR-branch A(80) + edge(10) = 90.",
        "Sum v(B)+10 and v(C)+10 using the solved values from Q79."
      ],
      "steps": [
        "Step 1 — C solves via primitive OR-child H(10) at v(C) = 10 + 10 = 20 (beating I's 25 + 10 = 35).",
        "Step 2 — B solves via primitive AND-children F(10) and G(10) at v(B) = (10 + 10) + (10 + 10) = 40.",
        "Step 3 — Propagating to S gives AND-branch cost (40 + 10) + (20 + 10) = 50 + 30 = 80. Since 80 < OR-branch cost A(80) + 10 = 90, S never switches to A and terminates as SOLVED at 80 => Final answer: 80."
      ],
      "trap": "Omitting the two +10 edge costs from S to B and C (writing 40+20=60), or misreading C's OR-edges to H and I as an AND-arc.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T05",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Propagating solved v(B)=40 and v(C)=20 to S",
          "prompt": "With edge cost 10 on each edge S->B and S->C, how is the final AND-branch cost at S computed?",
          "type": "MCQ",
          "options": [
            {
              "text": "40 + 20 + 10 = 70 (single edge cost for the AND-arc)",
              "ok": false
            },
            {
              "text": "(40 + 10) + (20 + 10) = 80 (< OR-branch A: 80+10 = 90)",
              "ok": true
            },
            {
              "text": "min(40+10, 20+10) = 30",
              "ok": false
            },
            {
              "text": "40 + 20 = 60 (omitting S->B and S->C edge costs)",
              "ok": false
            }
          ],
          "takeaway": "Each edge adds +10, yielding 50 + 30 = 80 < 90 so S solves without switching to A."
        },
        {
          "label": "Part (b) · Final value of S",
          "prompt": "Enter the final value of start node S computed by AO*.",
          "type": "SA",
          "accept": [
            "80"
          ],
          "placeholder": "e.g. 80",
          "takeaway": "AO* terminates with S SOLVED at 80."
        }
      ]
    },
    {
      "qid": "ai-2025T2FN-81",
      "term": "2025T2FN",
      "qnum": 81,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Rete: conflict set",
      "module": "M14",
      "difficulty": "L1",
      "twistTag": "Strict qty>0 blocks WMEs 2 & 8",
      "comp_img": "assets/img/2025T2FN/C081_083.jpg",
      "q_img": "assets/img/2025T2FN/Q081.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the sub-questions.",
      "q_txt": "Which of the following rule-data tuples occur in the conflict set?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": true,
          "text": "E"
        },
        {
          "ok": true,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C, D, E, F",
      "hints": [
        "Every alpha node A1..A7 tests qty > 0 strictly — check which WMEs have qty=0 and discard them immediately.",
        "Join surviving alpha memories on mid through B1, B2, B3, B4 and include the direct R3 match from A4."
      ],
      "steps": [
        "Step 1 — Filter all 10 WMEs through Alpha nodes (all require qty > 0): WME 1 (M3, piston, 4) -> A1; WME 2 (M3, spark-plug, 0) -> REJECTED (qty=0); WME 3 (M3, fuel-injector, 4) -> A3; WME 4 (M2, stator, 1) -> A6; WME 5 (M2, brush, 2) -> A7; WME 6 (M2, rotor, 1) -> A5; WME 7 (M1, piston, 4) -> A1; WME 8 (M1, fuel-injector, 0) -> REJECTED (qty=0); WME 9 (M4, impeller, 1) -> A4; WME 10 (M1, spark-plug, 4) -> A2.",
        "Step 2 — Perform Beta joins on mid: B1 (A1 ⋈ A2) matches 7 & 10 on M1 -> (R1, 7, 10); B2 (A1 ⋈ A3) matches 1 & 3 on M3 -> (R2, 1, 3); R3 directly from A4 -> (R3, 9); B3 (A5 ⋈ A6) matches 6 & 4 on M2 -> (R4, 4, 6); B4 (B3 ⋈ A7) joins (4,6) & 5 on M2 -> (R5, 4, 5, 6).",
        "Step 3 — Check options: A=(R1,1,2) fails (WME 2 has qty=0); B=(R2,7,8) fails (WME 8 has qty=0); C=(R1,7,10), D=(R5,4,5,6), E=(R2,1,3), and F=(R3,9) are all valid conflict-set tuples => Final answer: C, D, E, F."
      ],
      "trap": "Missing qty=0 on WME 2 (M3 spark-plug) and WME 8 (M1 fuel-injector), which share mid with valid pistons 1 and 7 to create decoy tuples A and B.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-82",
      "term": "2025T2FN",
      "qnum": 82,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Specificity winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "R5 wins with 3 WME conditions",
      "comp_img": "assets/img/2025T2FN/C081_083.jpg",
      "q_img": "assets/img/2025T2FN/Q082.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Specificity for conflict resolution then which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "D",
      "hints": [
        "Specificity selects the valid conflict-set tuple whose rule tests the greatest number of condition elements / joins.",
        "Compare the condition counts of R1, R2, R3, R4, and R5."
      ],
      "steps": [
        "Step 1 — Recall the valid conflict set from Q81: (R1, 7, 10), (R2, 1, 3), (R3, 9), (R4, 4, 6), and (R5, 4, 5, 6). Options A and B are not in the conflict set.",
        "Step 2 — Count condition elements (and beta joins) per rule: R3 has 1 alpha node (A4); R1, R2, and R4 each have 2 alpha nodes + 1 beta join; R5 (Brushed Motor) has 3 alpha nodes (A5, A6, A7) + 2 beta joins (B3, B4).",
        "Step 3 — R5 is uniquely the most specific matched rule, so (R5, 4, 5, 6) fires first => Final answer: D."
      ],
      "trap": "Choosing (R1, 7, 10) because it has the highest timestamp (that is Recency in Q83, not Specificity).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-83",
      "term": "2025T2FN",
      "qnum": 83,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "Rete: Recency winner",
      "module": "M14",
      "difficulty": "L0",
      "twistTag": "Max timestamp 10 wins Recency",
      "comp_img": "assets/img/2025T2FN/C081_083.jpg",
      "q_img": "assets/img/2025T2FN/Q083.jpg",
      "comp_txt": "RULE BASED EXPERT SYSTEMS A Rete Net for a rule based system to identify engines, turbines and motors is shown in the figure. BoM refers to Bill-of-Materials, which is a list of parts and their quantities needed for assembling a machine. The nodes in the network are uniquely identified by labels: A1,A2,... for Alpha nodes; B1,B2,... for beta nodes; R1,R2,... for rules. The Working Memory contains the following WMEs uniquely identified by timestamps (sequence numbers). Assume that WMEs reside in the appropriate Alpha node, and Beta nodes simply point to elements in the ancestor Alpha nodes. The sub-questions are based on the first Match-Resolve-Execute cycle. Determine the locations of the WMEs and compute the conflict set, then answer the sub-questions.",
      "q_txt": "If the Inference Engine uses Recency for conflict resolution which rule-data tuple will fire in the first round?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        }
      ],
      "has_textarea": false,
      "official_key": "C",
      "hints": [
        "Recency fires the valid conflict-set tuple containing the largest (most recent) WME timestamp.",
        "Compare the maximum timestamp of every valid tuple from Q81."
      ],
      "steps": [
        "Step 1 — Restrict to valid tuples in the conflict set (Q81): (R1, 7, 10), (R2, 1, 3), (R3, 9), (R4, 4, 6), (R5, 4, 5, 6).",
        "Step 2 — Compute the maximum timestamp of each valid tuple: (R1, 7, 10) -> max = 10; (R3, 9) -> max = 9; (R5, 4, 5, 6) -> max = 6; (R4, 4, 6) -> max = 6; (R2, 1, 3) -> max = 3.",
        "Step 3 — Tuple (R1, 7, 10) has the largest timestamp (10 > 9 > 6 > 3), so it wins under Recency => Final answer: C."
      ],
      "trap": "Picking (R3, 9) by misreading WME 10 as qty=0, or picking (R5, 4, 5, 6) by confusing Recency with Specificity.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T04",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-84",
      "term": "2025T2FN",
      "qnum": 84,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: applicable actions (FSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "FSSP precondition check on S0",
      "comp_img": "assets/img/2025T2FN/C084_087.jpg",
      "q_img": "assets/img/2025T2FN/Q084.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below.",
      "q_txt": "Which of the following are applicable actions in the start state?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": true,
          "text": "C"
        },
        {
          "ok": true,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": false,
          "text": "F"
        },
        {
          "ok": false,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "B, C, D",
      "hints": [
        "List all propositions true in S0 from the diagram: A on table, B on table, D on C (C on table), arm empty.",
        "Check Pre(a) ⊆ S0 for each option A..G."
      ],
      "steps": [
        "Step 1 — Read the exact start state S0 from the diagram: {ontable(A), clear(A), ontable(B), clear(B), ontable(C), on(D,C), clear(D), armempty}. Note clear(C) and all holding(X) are FALSE.",
        "Step 2 — Check unstack options: A=unstack(C,D) fails (on(C,D) and clear(C) are false); B=unstack(D,C) has Pre={on(D,C), clear(D), armempty} ⊆ S0 -> APPLICABLE.",
        "Step 3 — Check pickup options: C=pickup(A) has Pre={ontable(A), clear(A), armempty} ⊆ S0 -> APPLICABLE; D=pickup(B) has Pre={ontable(B), clear(B), armempty} ⊆ S0 -> APPLICABLE; E=pickup(C) fails because clear(C) is false (D sits on C).",
        "Step 4 — Check stack options: F=stack(A,D) fails (holding(A) false); G=stack(B,C) fails (holding(B) and clear(C) false) => Final answer: B, C, D."
      ],
      "trap": "Reversing the arguments of unstack(D,C) into unstack(C,D), or forgetting that block D sitting on C makes clear(C) false so pickup(C) is not applicable.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-85",
      "term": "2025T2FN",
      "qnum": 85,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Blocks world: relevant actions (BSSP)",
      "module": "M10",
      "difficulty": "L0",
      "twistTag": "BSSP relevance: adds goal, no clobber",
      "comp_img": "assets/img/2025T2FN/C084_087.jpg",
      "q_img": "assets/img/2025T2FN/Q085.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below.",
      "q_txt": "Which of the following are relevant actions in the goal state?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": false,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        },
        {
          "ok": false,
          "text": "E"
        },
        {
          "ok": true,
          "text": "F"
        },
        {
          "ok": true,
          "text": "G"
        }
      ],
      "has_textarea": false,
      "official_key": "F, G",
      "hints": [
        "Write out the exact goal state G from the diagram: A on D (D on table), B on C (C on table), arm empty.",
        "Check both BSSP relevance conditions: Add(a) ∩ G != ∅ AND Del(a) ∩ G = ∅."
      ],
      "steps": [
        "Step 1 — Read the exact goal state G: {ontable(D), on(A,D), clear(A), ontable(C), on(B,C), clear(B), armempty}.",
        "Step 2 — Check options A..E: unstack(C,D) adds {holding(C), clear(D)}; unstack(D,C) adds {holding(D), clear(C)}; pickup(A), pickup(B), pickup(C) add holding(X) only. None add ANY proposition in G (and all pickups delete armempty ∈ G) -> NOT RELEVANT.",
        "Step 3 — Check F=stack(A,D): Add={on(A,D), clear(A), armempty} (all 3 ∈ G), Del={holding(A), clear(D)} (disjoint from G) -> RELEVANT.",
        "Step 4 — Check G=stack(B,C): Add={on(B,C), clear(B), armempty} (all 3 ∈ G), Del={holding(B), clear(C)} (disjoint from G) -> RELEVANT => Final answer: F, G."
      ],
      "trap": "Selecting unstack(D,C) because it is needed earlier in the plan — BSSP relevance at G strictly tests whether the action can be the LAST step achieving part of G without deleting any goal fact.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T11",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-86",
      "term": "2025T2FN",
      "qnum": 86,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex action pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "Layer-1 action mutex + no-ops",
      "comp_img": "assets/img/2025T2FN/C084_087.jpg",
      "q_img": "assets/img/2025T2FN/Q086.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below.",
      "q_txt": "In the planning graph, which of the following are mutex action pairs in Layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "In Layer 1 (no Layer-0 mutexes), two actions are mutex iff they have Inconsistent Effects or Interference.",
        "Remember no-op[p] has Pre={p}, Add={p}, Del={}."
      ],
      "steps": [
        "Step 1 — Because Layer 0 has no mutex propositions, Competing Needs cannot occur in Layer 1; check Inconsistent Effects and Interference.",
        "Step 2 — Option A: (pickup(A), pickup(B)). pickup(A) deletes armempty, which is a precondition of pickup(B) (and vice versa) -> Interference => MUTEX.",
        "Step 3 — Option B: (unstack(D,C), no-op[clear(D)]). unstack(D,C) deletes clear(D), while no-op[clear(D)] requires and adds clear(D) -> Inconsistent Effects & Interference => MUTEX.",
        "Step 4 — Option C: (pickup(A), no-op[clear(D)]). pickup(A) only modifies {ontable(A), clear(A), armempty, holding(A)}, disjoint from clear(D) -> NOT mutex. Option D: (pickup(B), no-op[on(D,C)]). pickup(B) only modifies {ontable(B), clear(B), armempty, holding(B)}, disjoint from on(D,C) -> NOT mutex => Final answer: A, B."
      ],
      "trap": "Ignoring persistence (no-op) actions when checking mutexes (missing B), or assuming pickup(A) conflicts with clear(D).",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-87",
      "term": "2025T2FN",
      "qnum": 87,
      "type": "MSQ",
      "marks": "1 mark",
      "topic": "Planning graph: mutex proposition pairs",
      "module": "M12",
      "difficulty": "L1",
      "twistTag": "All-producer mutex check in Layer 1",
      "comp_img": "assets/img/2025T2FN/C084_087.jpg",
      "q_img": "assets/img/2025T2FN/Q087.jpg",
      "comp_txt": "AUTOMATED PLANNING The domain description of a Blocks World with a single one-armed robot is given below.",
      "q_txt": "In the planning graph, which of the following are mutex proposition pairs in Layer 1?",
      "accept": [],
      "multi": true,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": true,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        },
        {
          "ok": false,
          "text": "D"
        }
      ],
      "has_textarea": false,
      "official_key": "A, B",
      "hints": [
        "Two Layer-1 propositions are mutex iff every pair of their Layer-1 producers (including no-ops) is an action-mutex pair.",
        "Identify the unique producer of each proposition in Layer 1: real actions are {unstack(D,C), pickup(A), pickup(B)} plus no-ops for S0."
      ],
      "steps": [
        "Step 1 — Layer-1 actions are {unstack(D,C), pickup(A), pickup(B)} plus no-op[p] for every p ∈ S0.",
        "Step 2 — Option A (holding(A), holding(B)): unique producers are pickup(A) and pickup(B), which are mutex (Q86A, interference on armempty) => MUTEX.",
        "Step 3 — Option B (clear(C), armempty): clear(C) ∉ S0, so its ONLY Layer-1 producer is unstack(D,C); armempty's ONLY Layer-1 producer is no-op[armempty]. Since unstack(D,C) deletes armempty, (unstack(D,C), no-op[armempty]) are mutex => MUTEX.",
        "Step 4 — Option C (holding(A), clear(D)): producers pickup(A) and no-op[clear(D)] are NOT mutex (Q86C) -> NOT mutex. Option D (holding(B), on(D,C)): producers pickup(B) and no-op[on(D,C)] are NOT mutex (Q86D) -> NOT mutex => Final answer: A, B."
      ],
      "trap": "Thinking (clear(C), armempty) is not mutex because C can eventually be clear with an empty arm in Layer 2 (after putdown(D)) — in Layer 1, unstack(D,C) is the sole producer of clear(C) and destroys armempty.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T01",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-88",
      "term": "2025T2FN",
      "qnum": 88,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: arc consistency",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Verify all 6 directed arcs",
      "comp_img": "assets/img/2025T2FN/C088_090.jpg",
      "q_img": "assets/img/2025T2FN/Q088.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Is the given CSP arc consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Read the exact domains from the K_3 diagram: Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b} with A!=B, B!=C, A!=C.",
        "Check that every value in each domain has at least one distinct value in every adjacent variable's domain."
      ],
      "steps": [
        "Step 1 — Read the CSP from the diagram: three mutually adjacent regions A, B, C (A!=B, B!=C, A!=C) with Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Check arcs involving A: for A->B, A=g is supported by B=r (and b) and A=b by B=r; for B->A, B=r is supported by A=g (and b) and B=b by A=g. By symmetry (Dom(C)=Dom(B)), A->C and C->A are also fully supported.",
        "Step 3 — Check arcs between B and C: for B->C, B=r is supported by C=b and B=b by C=r; symmetrically C->B is fully supported.",
        "Step 4 — Every value in every domain has support across all 6 directed arcs, so the CSP IS arc consistent => Final answer: A (Yes)."
      ],
      "trap": "Rejecting arc consistency because A=b fails globally — pairwise arcs only require one consistent neighbor per edge, and A=b is pairwise supported by B=r and C=r.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-89",
      "term": "2025T2FN",
      "qnum": 89,
      "type": "MCQ",
      "marks": "1 mark",
      "topic": "CSP: path / 3-consistency",
      "module": "M15",
      "difficulty": "L1",
      "twistTag": "Pair (A=b, B=r) has no C",
      "comp_img": "assets/img/2025T2FN/C088_090.jpg",
      "q_img": "assets/img/2025T2FN/Q089.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Is the given CSP path consistent?",
      "accept": [],
      "multi": false,
      "options": [
        {
          "ok": true,
          "text": "A"
        },
        {
          "ok": false,
          "text": "B"
        },
        {
          "ok": false,
          "text": "C"
        }
      ],
      "has_textarea": false,
      "official_key": "A",
      "hints": [
        "Path consistency (3-consistency) requires EVERY consistent pair (X=x, Y=y) to have a compatible value z in the third variable Z.",
        "Test the allowed pair (A=b, B=r) against Dom(C) = {r, b}."
      ],
      "steps": [
        "Step 1 — Recall the CSP: K_3 inequality constraints on A, B, C with Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Consider the allowed pair (A=b, B=r), which satisfies A != B.",
        "Step 3 — Check Dom(C) = {r, b} for a value satisfying both C != A(=b) and C != B(=r): C=b violates C!=A, and C=r violates C!=B. No supporting value exists in Dom(C)! (Similarly (A=b, C=r) has no support in B.)",
        "Step 4 — Since an allowed pair cannot be extended to the third variable, the CSP is NOT path consistent => Final answer: A (No)."
      ],
      "trap": "Assuming Option A is 'Yes' without reading the options (here Option A is 'No'!), or checking only the pair (A=g, B=r) which happens to extend to C=b.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM"
    },
    {
      "qid": "ai-2025T2FN-90",
      "term": "2025T2FN",
      "qnum": 90,
      "type": "SA",
      "marks": "1 mark",
      "topic": "CSP: solution / count of solutions",
      "module": "M15",
      "difficulty": "L0",
      "twistTag": "Non-PC CSP still solvable",
      "comp_img": "assets/img/2025T2FN/C088_090.jpg",
      "q_img": "assets/img/2025T2FN/Q090.jpg",
      "comp_txt": "CONSTRAINT SATISFACTION",
      "q_txt": "Does the given CSP have a solution? Enter the solution for regions A,B,C as a comma separated list of colours. Enter NIL if there is no solution. NO SPACES, TABS, DOTS, BRACKETS OR EXTRANEOUS CHARACTERS. Answer format: r,b,r",
      "accept": [
        "g,r,b",
        "g,b,r"
      ],
      "multi": false,
      "options": [],
      "has_textarea": false,
      "official_key": "g,r,b or g,b,r",
      "hints": [
        "Remember that failing path consistency (Q89) does NOT imply there is no solution.",
        "Since B != C and both share {r, b}, they take both r and b, leaving only one valid color for A in Dom(A)={g, b}."
      ],
      "steps": [
        "Step 1 — Constraints are A!=B, B!=C, A!=C with Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b}.",
        "Step 2 — Because B != C and Dom(B)=Dom(C)={r,b}, one of B, C must be r and the other must be b, so {B, C} = {r, b}.",
        "Step 3 — Since A must differ from both B and C, A cannot be b (nor r), uniquely forcing A = g from Dom(A)={g,b}.",
        "Step 4 — Combining A=g with the two valid assignments for (B, C) yields (A,B,C) = (g,r,b) or (g,b,r) => Final answer: g,r,b or g,b,r."
      ],
      "trap": "Answering NIL because Q89 showed the CSP is not path consistent — eliminating the unsupported value A=b still leaves two valid solutions with A=g.",
      "modelAnswer": "",
      "keywords": [],
      "topicId": "T02",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Forcing region A's colour from B != C",
          "prompt": "With A!=B, B!=C, A!=C and Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b}, B and C must take {r, b} in some order. What value is forced for A?",
          "type": "MCQ",
          "options": [
            {
              "text": "A = b",
              "ok": false
            },
            {
              "text": "NIL (no solution because the CSP failed path consistency in Q89)",
              "ok": false
            },
            {
              "text": "A = r",
              "ok": false
            },
            {
              "text": "A = g (since b is used by B or C, and r is not in Dom(A))",
              "ok": true
            }
          ],
          "takeaway": "Eliminating the unsupported value A=b still leaves valid solutions with A=g."
        },
        {
          "label": "Part (b) · Valid colour assignment for A,B,C",
          "prompt": "Combine A=g with either ordering of {r,b} for (B,C). Enter one valid solution A,B,C.",
          "type": "SA",
          "accept": [
            "g,r,b",
            "g,b,r"
          ],
          "placeholder": "e.g. g,r,b",
          "takeaway": "Both g,r,b and g,b,r satisfy all three constraints."
        }
      ]
    }
  ],
  "2026T3Q2": [
    {
      "qid": "2026T3Q2-Q1",
      "qnum": 1,
      "section": "A",
      "module": "M04",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Symbolic Parametric Inequality",
      "prompt": "What are the valid values for r = a/b so that Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution? Express your answer as an inequality.",
      "accept": [
        "0<r<1/10",
        "0<r<0.1",
        "0 < r < 1/10",
        "0 < r < 0.1",
        "(0,0.1)",
        "(0,1/10)"
      ],
      "placeholder": "e.g. 0<r<1/10",
      "hints": [
        "List ALL simple paths from S to G and write their exact symbolic costs in terms of a and b.",
        "For S,A,B,C,G (cost a+2a+3a+4a = 10a) to be the STRICTLY UNIQUE minimum, it must be strictly cheaper than S->G (b), S->A->G (a+b), and S->A->B->G (3a+b)."
      ],
      "steps": [
        "Step 1 — Compute costs of all 4 S-to-G paths: (1) S-G = b; (2) S-A-G = a + b; (3) S-A-B-G = 3a + b; (4) S-A-B-C-G = a + 2a + 3a + 4a = 10a.",
        "Step 2 — Since a > 0, the tightest competitor to S-A-B-C-G is S-G with cost b (because b < a+b < 3a+b).",
        "Step 3 — For S-A-B-C-G to be the UNIQUE optimal solution, we require STRICT inequality: 10a < b => a/b < 1/10. Since a, b > 0, r = a/b > 0.",
        "Final Answer: 0 < r < 1/10 (or 0 < r < 0.1)."
      ],
      "trap": "NEVER equate an edge-weight label (4a) to the geometric circle radius (b)! Circle geometry gives heuristic h(n) ONLY; edge labels give path cost k(x,y) ONLY.",
      "comp_txt": "SEARCH: Consider a state space (with S as start and G as goal) with G at the center of a circle of radius b, and the remaining nodes (S, A, B, C) on its circumference. Edge costs: k(S,G)=b, k(A,G)=b, k(B,G)=b, k(C,G)=4a, k(S,A)=a, k(A,B)=2a, k(B,C)=3a, where a>0, b>0, r=a/b. Use alphabetical order where necessary. Take Euclidean Distance as the heuristic function. Determine the conditions under which Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution, and solve Q1–Q5 under those conditions.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q35A_V6.JPG"
      ],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Cost of Target Path S-A-B-C-G",
          "prompt": "Using edge labels ONLY (never equating edge labels to circle radius b!), sum the edge weights along S-A-B-C-G: a + 2a + 3a + 4a. Enter the total cost in terms of a. (No spaces)",
          "type": "SA",
          "accept": [
            "10a",
            "10*a"
          ],
          "placeholder": "e.g., 10a",
          "takeaway": "S-A-B-C-G has path cost 10a; the other three S-to-G paths cost b, a+b, and 3a+b."
        },
        {
          "label": "Part (b) · Tightest Competing Path",
          "prompt": "Since a > 0, compare the three rival S-to-G paths: S-G = b, S-A-G = a+b, and S-A-B-G = 3a+b. Which path is the tightest competitor to S-A-B-C-G?",
          "type": "SA",
          "accept": [
            "S-G",
            "S,G",
            "SG"
          ],
          "placeholder": "e.g., S-G",
          "takeaway": "Because b < a+b < 3a+b, beating S-G automatically beats all other paths."
        },
        {
          "label": "Part (c) · Strict Inequality for r = a/b",
          "prompt": "For S-A-B-C-G to be the ONLY unique optimal solution (with a, b > 0), enforce strict inequality 10a < b. Express the valid range for r = a/b.",
          "type": "SA",
          "accept": [
            "0<r<1/10",
            "0<r<0.1",
            "0 < r < 1/10",
            "0 < r < 0.1",
            "(0,0.1)",
            "(0,1/10)"
          ],
          "placeholder": "e.g., 0<r<1/10",
          "takeaway": "Dividing 0 < 10a < b by b gives 0 < r < 1/10 (or 0 < r < 0.1)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q2",
      "qnum": 2,
      "section": "A",
      "module": "M04",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Symbolic True Cost h*(B)",
      "prompt": "Under the Q1 condition (0 < r < 1/10), what is h*(B)?",
      "accept": [
        "7a",
        "7*a"
      ],
      "placeholder": "e.g. 7a",
      "hints": [
        "h*(B) means the TRUE minimum path cost from B to G — NOT the heuristic h(B)!",
        "Compare the two paths from B to G: direct B-G (cost b) vs B-C-G (cost 3a + 4a = 7a)."
      ],
      "steps": [
        "Step 1 — Path 1 from B to G: B -> G has cost b.",
        "Step 2 — Path 2 from B to G: B -> C -> G has cost k(B,C) + k(C,G) = 3a + 4a = 7a.",
        "Step 3 — Under Q1 (10a < b), we have 7a < 10a < b, so B -> C -> G is strictly cheaper than B -> G.",
        "Final Answer: h*(B) = 7a."
      ],
      "trap": "Students confuse heuristic h(B) = b (Euclidean radius) with true optimal cost-to-go h*(B) = 7a.",
      "comp_txt": "SEARCH: Consider a state space (with S as start and G as goal) with G at the center of a circle of radius b, and the remaining nodes (S, A, B, C) on its circumference. Edge costs: k(S,G)=b, k(A,G)=b, k(B,G)=b, k(C,G)=4a, k(S,A)=a, k(A,B)=2a, k(B,C)=3a, where a>0, b>0, r=a/b. Use alphabetical order where necessary. Take Euclidean Distance as the heuristic function. Determine the conditions under which Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution, and solve Q1–Q5 under those conditions.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q35A_V6.JPG"
      ],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Two Candidate Paths From B to G",
          "prompt": "From B to G, Path 1 (direct edge B->G) costs b, while Path 2 (B->C->G) costs k(B,C) + k(C,G) = 3a + 4a. What is the cost of B->C->G in terms of a?",
          "type": "SA",
          "accept": [
            "7a",
            "7*a"
          ],
          "placeholder": "e.g., 7a",
          "takeaway": "Path B->C->G has cost 7a, while direct edge B->G has cost b."
        },
        {
          "label": "Part (b) · Optimal Cost-to-Go h*(B)",
          "prompt": "Under Q1's condition (10a < b), we have 7a < 10a < b. Therefore what is the true optimal cost-to-go h*(B) (NOT the Euclidean heuristic h(B) = b!)?",
          "type": "SA",
          "accept": [
            "7a",
            "7*a"
          ],
          "placeholder": "e.g., 7a",
          "takeaway": "Always distinguish heuristic h(B) = b from true shortest-path cost h*(B) = min(b, 7a) = 7a."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q3",
      "qnum": 3,
      "section": "A",
      "module": "M04",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Rote Admissibility Trap",
      "prompt": "Is the Euclidean distance heuristic function admissible here? (Enter YES, NO, or UNDEFINED)",
      "accept": [
        "NO"
      ],
      "placeholder": "YES / NO / UNDEFINED",
      "hints": [
        "Admissible requires h(n) <= h*(n) for EVERY node n.",
        "Compare h(S) = b (Euclidean distance from circumference to center) against h*(S) = 10a."
      ],
      "steps": [
        "Step 1 — Every node on the circumference (S, A, B, C) lies at Euclidean distance b from center G, so h(S) = h(A) = h(B) = h(C) = b.",
        "Step 2 — Under Q1 (10a < b), the true optimal cost from S is h*(S) = 10a < b = h(S).",
        "Step 3 — Because h(S) > h*(S) (overestimates true cost), the heuristic is NOT admissible.",
        "Final Answer: NO."
      ],
      "trap": "NEVER recite 'Euclidean distance is always admissible' by rote! It is only admissible when actual edge costs >= Euclidean distances.",
      "comp_txt": "SEARCH: Consider a state space (with S as start and G as goal) with G at the center of a circle of radius b, and the remaining nodes (S, A, B, C) on its circumference. Edge costs: k(S,G)=b, k(A,G)=b, k(B,G)=b, k(C,G)=4a, k(S,A)=a, k(A,B)=2a, k(B,C)=3a, where a>0, b>0, r=a/b. Use alphabetical order where necessary. Take Euclidean Distance as the heuristic function. Determine the conditions under which Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution, and solve Q1–Q5 under those conditions.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q35A_V6.JPG"
      ],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compare h(S) vs h*(S)",
          "prompt": "Every circumference node (S, A, B, C) sits at Euclidean radius b from center G, so h(S) = b. Under Q1 (10a < b), how does h(S) = b compare to h*(S) = 10a?",
          "type": "MCQ",
          "options": [
            {
              "text": "h(S) = b > 10a = h*(S) — Euclidean distance strictly OVERESTIMATES the true optimal cost.",
              "ok": true
            },
            {
              "text": "h(S) <= h*(S) — Euclidean distance is always admissible in every graph.",
              "ok": false
            },
            {
              "text": "h(S) = h*(S) because S->G has edge weight b.",
              "ok": false
            }
          ],
          "takeaway": "Euclidean distance is admissible ONLY when edge costs >= Euclidean distances — here edge costs along the arc are cheaper!"
        },
        {
          "label": "Part (b) · Admissibility Verdict",
          "prompt": "Since h(S) > h*(S), is the Euclidean distance heuristic admissible here? (Enter YES, NO, or UNDEFINED)",
          "type": "SA",
          "accept": [
            "NO"
          ],
          "placeholder": "YES, NO, or UNDEFINED",
          "takeaway": "Overestimating h*(S) makes the Euclidean heuristic inadmissible => Answer: NO."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q4",
      "qnum": 4,
      "section": "A",
      "module": "M04",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Inadmissible A* Suboptimal Exit",
      "prompt": "What path is returned by the A* algorithm? (Comma-separated list)",
      "accept": [
        "S,G",
        "S, G"
      ],
      "placeholder": "e.g. S,G",
      "hints": [
        "Expand S first: its neighbors are A and G.",
        "Compare f(A) = g(A) + h(A) = a + b against f(G) = g(G) + h(G) = b + 0."
      ],
      "steps": [
        "Step 1 — Pop S (f = 0 + b = b). Generate neighbors A and G.",
        "Step 2 — f(A) = g(A) + h(A) = a + b; f(G) = g(G) + h(G) = b + 0 = b.",
        "Step 3 — Since a > 0, f(G) = b < a + b = f(A). So A* pops G immediately and terminates!",
        "Final Answer: S,G (suboptimal because h is inadmissible!)."
      ],
      "trap": "Students assume A* always finds the optimal path — it only guarantees optimality when h is admissible!",
      "comp_txt": "SEARCH: Consider a state space (with S as start and G as goal) with G at the center of a circle of radius b, and the remaining nodes (S, A, B, C) on its circumference. Edge costs: k(S,G)=b, k(A,G)=b, k(B,G)=b, k(C,G)=4a, k(S,A)=a, k(A,B)=2a, k(B,C)=3a, where a>0, b>0, r=a/b. Use alphabetical order where necessary. Take Euclidean Distance as the heuristic function. Determine the conditions under which Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution, and solve Q1–Q5 under those conditions.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q35A_V6.JPG"
      ],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compute f(A) and f(G) After Expanding S",
          "prompt": "Expanding S generates neighbors A and G. With g(A)=a, h(A)=b and g(G)=b, h(G)=0, what are f(A) and f(G) in A*?",
          "type": "MCQ",
          "options": [
            {
              "text": "f(A) = a and f(G) = b (so f(A) < f(G))",
              "ok": false
            },
            {
              "text": "f(A) = a + b and f(G) = b (so f(G) < f(A) since a > 0)",
              "ok": true
            },
            {
              "text": "f(A) = 10a and f(G) = b (so f(A) < f(G))",
              "ok": false
            }
          ],
          "takeaway": "Because h(A) = b overestimates h*(A) = 9a, f(G) = b is strictly smaller than f(A) = a + b."
        },
        {
          "label": "Part (b) · Path Returned by A*",
          "prompt": "Since f(G) = b < a + b = f(A), A* pops G immediately and terminates. Enter the returned path. (Format: X,Y, no spaces)",
          "type": "SA",
          "accept": [
            "S,G",
            "S, G"
          ],
          "placeholder": "e.g., S,G",
          "takeaway": "Inadmissible h breaks A*'s optimality guarantee, returning suboptimal path S,G (cost b > 10a)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q5",
      "qnum": 5,
      "section": "A",
      "module": "M06",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Weighted A* (W=2)",
      "prompt": "What path is returned by WA* (W=2)? (Comma-separated list)",
      "accept": [
        "S,G",
        "S, G"
      ],
      "placeholder": "e.g. S,G",
      "hints": [
        "For WA* with W=2, f(n) = g(n) + 2*h(n).",
        "Compare f(A) = a + 2b against f(G) = b + 2(0) = b."
      ],
      "steps": [
        "Step 1 — Expand S: generate A and G.",
        "Step 2 — f(A) = g(A) + 2*h(A) = a + 2b; f(G) = g(G) + 2*h(G) = b + 0 = b.",
        "Step 3 — Since a > 0 and b > 0, b < a + 2b, so G is popped immediately.",
        "Final Answer: S,G."
      ],
      "trap": "Notice W=2 makes h even more overestimated, pushing search even harder toward G directly.",
      "comp_txt": "SEARCH: Consider a state space (with S as start and G as goal) with G at the center of a circle of radius b, and the remaining nodes (S, A, B, C) on its circumference. Edge costs: k(S,G)=b, k(A,G)=b, k(B,G)=b, k(C,G)=4a, k(S,A)=a, k(A,B)=2a, k(B,C)=3a, where a>0, b>0, r=a/b. Use alphabetical order where necessary. Take Euclidean Distance as the heuristic function. Determine the conditions under which Branch-and-Bound returns S,A,B,C,G as the ONLY unique solution, and solve Q1–Q5 under those conditions.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q35A_V6.JPG"
      ],
      "topicId": "T03",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compute Weighted f-Values With W = 2",
          "prompt": "Expanding S under WA* (f(n) = g(n) + 2*h(n)) gives f(A) = a + 2b and f(G) = b + 2*0 = b. Which node has the smaller f-value?",
          "type": "SA",
          "accept": [
            "G"
          ],
          "placeholder": "A or G",
          "takeaway": "W = 2 inflates h(A) even further (a + 2b > b), pulling search even harder directly to G."
        },
        {
          "label": "Part (b) · Path Returned by WA* (W=2)",
          "prompt": "Since G is popped immediately from OPEN, enter the path returned by WA* (W=2). (No spaces)",
          "type": "SA",
          "accept": [
            "S,G",
            "S, G"
          ],
          "placeholder": "e.g., S,G",
          "takeaway": "WA* immediately pops G and returns S,G."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q6",
      "qnum": 6,
      "section": "B",
      "module": "M08",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Asymmetric Coin-Game Tree",
      "prompt": "The total number of game plays that end in WIN, DRAW, LOSS (for MAX), respectively, are ____. (Format: INT,INT,INT)",
      "accept": [
        "3,1,4",
        "3, 1, 4"
      ],
      "placeholder": "e.g. 3,1,4",
      "hints": [
        "Build the full tree from N=7: MAX picks 2 (to 5) or 3 (to 4); MIN picks 1 or 2.",
        "Check each of the 8 leaves A..H: if 0 coins handed to a player, THAT player loses; if 1 coin handed to MAX (who needs 2 or 3), it is a DRAW!"
      ],
      "steps": [
        "Step 1 — Left subtree (MAX picks 2 -> MIN has 5): MIN picks 1 -> MAX has 4 -> picks 2 (MIN has 2 -> picks 1 -> MAX gets 1: DRAW [A]; picks 2 -> MAX gets 0: LOSS [B]) OR picks 3 (MIN has 1 -> picks 1 -> MAX gets 0: LOSS [C]).",
        "Step 2 — Left-right (MIN has 5 -> picks 2 -> MAX has 3): MAX picks 2 (MIN gets 1 -> picks 1 -> MAX gets 0: LOSS [D]) OR MAX picks 3 (MIN gets 0 -> MIN loses => WIN [E]).",
        "Step 3 — Right subtree (MAX picks 3 -> MIN has 4): MIN picks 1 -> MAX has 3 -> picks 2 (MIN gets 1 -> picks 1 -> MAX gets 0: LOSS [F]) OR picks 3 (MIN gets 0 => WIN [G]). MIN picks 2 -> MAX has 2 -> picks 2 (MIN gets 0 => WIN [H]).",
        "Step 4 — Tally of A..H: WIN = {E, G, H} (3), DRAW = {A} (1), LOSS = {B, C, D, F} (4).",
        "Final Answer: 3,1,4."
      ],
      "trap": "Check the exact draw rule: 1 coin remaining on MAX's turn is a DRAW (not a loss!), because MAX can only pick 2 or 3.",
      "comp_txt": "GAMES: Two-player zero-sum full-information game starting with N=7 coins. MAX picks 2 or 3 coins; MIN picks 1 or 2 coins. MAX goes first. Draw when coins remain and no legal move exists; otherwise the player receiving the empty table loses (other wins). Move ordering: Pick 2, Pick 3 for MAX; Pick 1, Pick 2 for MIN. Numeric scale: WIN=2, DRAW=1, LOSS=0. Leaves labeled A..H left-to-right.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q37A_V6.JPG"
      ],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Tally Left Subtree Leaves A..E (MAX Picks 2 -> MIN(5))",
          "prompt": "With 7 coins (MAX picks 2 or 3; MIN picks 1 or 2; 1 coin on MAX's turn = DRAW, 0 = previous player wins): under MIN(5), leaves are A=DRAW (1 coin on MAX), B=LOSS, C=LOSS, D=LOSS, E=WIN (0 coins on MIN). Enter Left-subtree WIN,DRAW,LOSS counts. (Format: INT,INT,INT)",
          "type": "SA",
          "accept": [
            "1,1,3",
            "1, 1, 3"
          ],
          "placeholder": "e.g., 1,1,3",
          "takeaway": "Left subtree yields WIN={E} (1), DRAW={A} (1), LOSS={B,C,D} (3) — watch out: 1 coin on MAX's turn is DRAW, not LOSS!"
        },
        {
          "label": "Part (b) · Tally Right Subtree Leaves F..H (MAX Picks 3 -> MIN(4))",
          "prompt": "Under MIN(4): MIN picks 1 -> MAX(3) -> picks 2 (F=LOSS) or picks 3 (G=WIN); MIN picks 2 -> MAX(2) -> picks 2 (H=WIN). Enter Right-subtree WIN,DRAW,LOSS counts. (Format: INT,INT,INT)",
          "type": "SA",
          "accept": [
            "2,0,1",
            "2, 0, 1"
          ],
          "placeholder": "e.g., 2,0,1",
          "takeaway": "Right subtree yields WIN={G,H} (2), DRAW={} (0), LOSS={F} (1)."
        },
        {
          "label": "Part (c) · Total WIN, DRAW, LOSS Counts Across All 8 Plays",
          "prompt": "Sum the left (1,1,3) and right (2,0,1) subtrees to get total WIN,DRAW,LOSS for MAX. (Format: INT,INT,INT, no spaces)",
          "type": "SA",
          "accept": [
            "3,1,4",
            "3, 1, 4"
          ],
          "placeholder": "e.g., 3,1,4",
          "takeaway": "WIN={E,G,H} (3), DRAW={A} (1), LOSS={B,C,D,F} (4) => 3,1,4."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q7",
      "qnum": 7,
      "section": "B",
      "module": "M08",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Minimax Numeric Scale",
      "prompt": "Using WIN=2, DRAW=1, LOSS=0, what is the minimax value of the game?",
      "accept": [
        "2"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Evaluate leaves A..H as [1, 0, 0, 0, 2, 0, 2, 2].",
        "Back up bottom-up alternating MAX and MIN levels."
      ],
      "steps": [
        "Step 1 — Leaf values: A=1, B=0, C=0, D=0, E=2, F=0, G=2, H=2.",
        "Step 2 — Left subtree (MAX picks 2 -> MIN(5)): MAX(4) = max(min(1,0), 0) = 0; MAX(3) = max(0, 2) = 2 => MIN(5) = min(0, 2) = 0.",
        "Step 3 — Right subtree (MAX picks 3 -> MIN(4)): MAX(3) = max(0, 2) = 2; MAX(2) = 2 => MIN(4) = min(2, 2) = 2.",
        "Step 4 — Root MAX(7) = max(0, 2) = 2.",
        "Final Answer: 2."
      ],
      "trap": "Enter the numeric scale value (2), NOT the string 'WIN'.",
      "comp_txt": "GAMES: Two-player zero-sum full-information game starting with N=7 coins. MAX picks 2 or 3 coins; MIN picks 1 or 2 coins. MAX goes first. Draw when coins remain and no legal move exists; otherwise the player receiving the empty table loses (other wins). Move ordering: Pick 2, Pick 3 for MAX; Pick 1, Pick 2 for MIN. Numeric scale: WIN=2, DRAW=1, LOSS=0. Leaves labeled A..H left-to-right.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q37A_V6.JPG"
      ],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Left Subtree Value MIN(5)",
          "prompt": "Using WIN=2, DRAW=1, LOSS=0, leaves A..E are [1, 0, 0, 0, 2]. Compute MAX(4) = max(min(1,0), 0) = 0 and MAX(3) = max(0, 2) = 2, then MIN(5) = min(MAX(4), MAX(3)). (Single integer)",
          "type": "SA",
          "accept": [
            "0"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "MIN(5) = min(0, 2) = 0 (MIN forces a LOSS if MAX starts by picking 2)."
        },
        {
          "label": "Part (b) · Right Subtree Value MIN(4)",
          "prompt": "Leaves F..H are [0, 2, 2]. Compute MAX(3) = max(0, 2) = 2 and MAX(2) = 2, then MIN(4) = min(MAX(3), MAX(2)). (Single integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "MIN(4) = min(2, 2) = 2 (MAX wins regardless of whether MIN picks 1 or 2!)."
        },
        {
          "label": "Part (c) · Root Minimax Value MAX(7)",
          "prompt": "Combine Left=0 and Right=2 at root MAX(7) = max(0, 2). Enter the numeric minimax value (NOT the word 'WIN').",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Root MAX(7) = max(0, 2) = 2."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q8",
      "qnum": 8,
      "section": "B",
      "module": "M08",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Best Strategy Terminal Leaves",
      "prompt": "What are the terminal nodes in the best strategy for MAX? (Format: A,B,C)",
      "accept": [
        "G,H",
        "G, H"
      ],
      "placeholder": "e.g. G,H",
      "hints": [
        "A MAX strategy picks ONE move at each MAX node and includes ALL replies at each MIN node.",
        "At root MAX(7) choose right branch (Pick 3 -> MIN(4)); follow both MIN(4) children."
      ],
      "steps": [
        "Step 1 — Root MAX(7) picks right move (Pick 3 -> MIN(4), value 2).",
        "Step 2 — MIN(4) has two children: MAX(3) and MAX(2) — a strategy must cover BOTH.",
        "Step 3 — At MAX(3), MAX picks 3 -> leaf G (value 2). At MAX(2), MAX picks 2 -> leaf H (value 2).",
        "Final Answer: G,H."
      ],
      "trap": "Never include F (MAX chooses G over F at MAX(3)) and never omit H (MIN can force either branch).",
      "comp_txt": "GAMES: Two-player zero-sum full-information game starting with N=7 coins. MAX picks 2 or 3 coins; MIN picks 1 or 2 coins. MAX goes first. Draw when coins remain and no legal move exists; otherwise the player receiving the empty table loses (other wins). Move ordering: Pick 2, Pick 3 for MAX; Pick 1, Pick 2 for MIN. Numeric scale: WIN=2, DRAW=1, LOSS=0. Leaves labeled A..H left-to-right.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q37A_V6.JPG"
      ],
      "topicId": "T10",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · MAX's Optimal Root Choice & Opponent Branches",
          "prompt": "Root MAX(7) chooses its value-2 right child MIN(4). Because a MAX strategy must select 1 move at MAX and cover ALL moves at MIN, which two MAX sub-nodes under MIN(4) must the strategy cover?",
          "type": "MCQ",
          "options": [
            {
              "text": "Only MAX(2) [leaf H]",
              "ok": false
            },
            {
              "text": "Only MAX(3) [leaves F, G]",
              "ok": false
            },
            {
              "text": "BOTH MAX(3) [leaves F, G] and MAX(2) [leaf H]",
              "ok": true
            }
          ],
          "takeaway": "MIN can force either branch, so a valid MAX strategy MUST include one winning leaf from MAX(3) AND one from MAX(2)."
        },
        {
          "label": "Part (b) · Terminal Leaves of MAX's Best Strategy",
          "prompt": "At MAX(3) MAX picks G(2) over F(0); at MAX(2) MAX picks H(2). Enter the terminal nodes of MAX's best strategy. (Format: X,Y, no spaces)",
          "type": "SA",
          "accept": [
            "G,H",
            "G, H"
          ],
          "placeholder": "e.g., G,H",
          "takeaway": "Never include F (MAX avoids F) and never omit H (MIN can choose MAX(2)) => G,H."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q9",
      "qnum": 9,
      "section": "B",
      "module": "M08",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Alpha-Beta Interval Collapse Count",
      "prompt": "What is the total number of times the [alpha, beta] interval collapsed (alpha >= beta) during the CS3003 Alpha-Beta run?",
      "accept": [
        "4"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "CS3003 course pseudocode checks `if alpha >= beta: break` AFTER EVERY CHILD — including single children and last children!",
        "Trace the exact (alpha, beta) window at every single node from A through H and count every point where alpha >= beta holds."
      ],
      "steps": [
        "Step 1 — Root MAX(7) starts (-inf, +inf) -> MIN(5) -> MAX(4) -> MIN(2): sees A=1 (beta=1), B=0 (beta=0) => returns 0 to MAX(4), setting MAX(4)'s alpha=0.",
        "Step 2 — MAX(4) passes (0, +inf) to single-child MIN(1) over C: C=0 updates MIN(1)'s beta=0 => alpha=0 >= beta=0 -> COLLAPSE #1! (Even though C is the only child!)",
        "Step 3 — MAX(4) returns 0 to MIN(5), setting MIN(5)'s beta=0. MIN(5) passes (-inf, 0) to MAX(3) over D,E: D=0 updates MAX(3)'s alpha=0 => alpha=0 >= beta=0 -> COLLAPSE #2 (prunes leaf E!).",
        "Step 4 — MIN(5) returns 0 to root MAX(7) (alpha=0). MAX(7) passes (0, +inf) to MIN(4) -> MAX(3) -> MIN(1) over F: F=0 sets beta=0 => alpha=0 >= beta=0 -> COLLAPSE #3! MAX(3) continues to G=2 (alpha=2) and returns 2 to MIN(4) (beta=2).",
        "Step 5 — MIN(4) passes (0, 2) to MAX(2) over H: H=2 sets alpha=2 => alpha=2 >= beta=2 -> COLLAPSE #4! (Even though H is the only child!)",
        "Final Answer: 4."
      ],
      "trap": "Course Alpha-Beta checks alpha >= beta after EVERY child, even single/last children — don't only count collapses that physically skip a sibling!",
      "comp_txt": "GAMES: Two-player zero-sum full-information game starting with N=7 coins. MAX picks 2 or 3 coins; MIN picks 1 or 2 coins. MAX goes first. Draw when coins remain and no legal move exists; otherwise the player receiving the empty table loses (other wins). Move ordering: Pick 2, Pick 3 for MAX; Pick 1, Pick 2 for MIN. Numeric scale: WIN=2, DRAW=1, LOSS=0. Leaves labeled A..H left-to-right.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q37A_V6.JPG"
      ],
      "topicId": "T07",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Interval Collapses Inside Left Subtree MIN(5)",
          "prompt": "After MIN(2) returns 0 to MAX(4) (setting α=0), MAX(4) passes (0,+∞) to single-child MIN(1) over C=0 -> β=0 gives 0>=0 (COLLAPSE #1 even with 1 child!). Then MIN(5) (β=0) passes (-∞,0) to MAX(3) over D,E: D=0 sets α=0 -> 0>=0 (COLLAPSE #2, pruning E). How many collapses occurred in Left subtree?",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Left subtree triggers 2 collapses: C=0 (single child!) and D=0 (prunes E)."
        },
        {
          "label": "Part (b) · Interval Collapses Inside Right Subtree MIN(4)",
          "prompt": "Root MAX(7) (α=0) passes (0,+∞) to MIN(4) -> MAX(3) -> single-child MIN(1) over F=0 -> β=0 gives 0>=0 (COLLAPSE #3!). MAX(3) evaluates G=2 -> returns 2 to MIN(4) (β=2), which passes (0,2) to single-child MAX(2) over H=2 -> α=2 gives 2>=2 (COLLAPSE #4!). How many collapses occurred in Right subtree?",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Right subtree triggers 2 more collapses (at F=0 and at H=2 — BOTH on single children!)."
        },
        {
          "label": "Part (c) · Total Course Alpha-Beta Collapses",
          "prompt": "Sum the collapses across both subtrees under CS3003's `alpha >= beta` after-every-child rule. (Single integer)",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Total = 2 + 2 = 4 interval collapses (remember: count equality `alpha == beta` even on single/last children!)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q10",
      "qnum": 10,
      "section": "B",
      "module": "M09",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Pure Iterative SSS* + MIN-Level Leaves",
      "prompt": "Run pure iterative SSS* (DFS tie-breaking). Identify the SOLVED terminal nodes that are PRUNED from OPEN (not popped, but purged during pruning). (Format: A,B,C)",
      "accept": [
        "A,C,F",
        "A, C, F"
      ],
      "placeholder": "e.g. A,C,F",
      "hints": [
        "Start with (Root, LIVE, +inf). Expand MAX -> push ALL children LIVE; expand MIN -> push LEFTMOST child LIVE.",
        "Remember: when a MIN node (or MIN-level leaf like E, G, H) is popped SOLVED, it pushes its MAX parent SOLVED and PURGES all descendants of that MAX parent from OPEN!"
      ],
      "steps": [
        "Step 1 — Root(LIVE,+inf) -> MIN(5) & MIN(4) LIVE(+inf). Leftmost MIN(5) -> MAX(4) LIVE -> MIN(2) & MIN(1) LIVE -> A LIVE -> A SOLVED(1) enters OPEN.",
        "Step 2 — Next +inf node is MIN(1) over C -> C LIVE(+inf) -> C SOLVED(0) enters OPEN. Next +inf is MIN(4) -> MAX(3) LIVE -> MIN(1) over F & G LIVE(+inf) -> F LIVE -> F SOLVED(0) enters OPEN.",
        "Step 3 — G (a MIN-level leaf, child of MAX(3)!) is popped LIVE(+inf) -> becomes G SOLVED(2). Because h=2 is now the highest on OPEN, G SOLVED(2) is popped!",
        "Step 4 — Popping G SOLVED(2) (whose parent is MAX(3)) pushes MAX(3) SOLVED(2) AND PURGES all descendants of MAX(3) -> F SOLVED(0) is PURGED! (#1)",
        "Step 5 — MAX(3) SOLVED(2) (child of MIN(4)) moves sideways to right sibling MAX(2) LIVE(2) -> H LIVE(2) -> H SOLVED(2) -> MAX(2) SOLVED(2) -> MIN(4) SOLVED(2)!",
        "Step 6 — Popping MIN(4) SOLVED(2) (child of Root MAX(7)) pushes Root SOLVED(2) AND PURGES ALL remaining descendants of Root -> A SOLVED(1) and C SOLVED(0) are PURGED! (#2, #3)",
        "Final Answer: A,C,F. (B, D, E were never even queued!)"
      ],
      "trap": "Keep distinguishing the 3 leaf fates: Popped (G, H), SOLVED-then-Purged (A, C, F), and Never-Queued (B, D, E).",
      "comp_txt": "GAMES: Two-player zero-sum full-information game starting with N=7 coins. MAX picks 2 or 3 coins; MIN picks 1 or 2 coins. MAX goes first. Draw when coins remain and no legal move exists; otherwise the player receiving the empty table loses (other wins). Move ordering: Pick 2, Pick 3 for MAX; Pick 1, Pick 2 for MIN. Numeric scale: WIN=2, DRAW=1, LOSS=0. Leaves labeled A..H left-to-right.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q37A_V6.JPG"
      ],
      "topicId": "T09",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Initial +inf Expansions Onto OPEN",
          "prompt": "In pure iterative SSS* (DFS tie-break), expanding all +inf nodes evaluates leftmost leaves A->SOLVED(1), C->SOLVED(0), F->SOLVED(0), and G->SOLVED(2) onto OPEN (while B, D, E are never queued). Which SOLVED leaf has the highest h-value and gets popped first?",
          "type": "SA",
          "accept": [
            "G"
          ],
          "placeholder": "Single letter",
          "takeaway": "G SOLVED(2) sits at the head of OPEN ahead of A(1), C(0), F(0)."
        },
        {
          "label": "Part (b) · First Purge (Inside MAX(3))",
          "prompt": "Popping G SOLVED(2) (whose parent is MAX(3)) pushes MAX(3) SOLVED(2) and PURGES all descendants of MAX(3) from OPEN. Which SOLVED leaf is purged right here?",
          "type": "SA",
          "accept": [
            "F"
          ],
          "placeholder": "Single letter",
          "takeaway": "F SOLVED(0) is a descendant of MAX(3), so it is purged (#1); then MAX(3) moves sideways to MAX(2)->H SOLVED(2)->MIN(4) SOLVED(2)."
        },
        {
          "label": "Part (c) · Root Purge & All SOLVED-Then-Purged Leaves",
          "prompt": "Popping MIN(4) SOLVED(2) (child of Root MAX(7)) pushes Root SOLVED(2) and purges ALL remaining descendants of Root (A SOLVED(1) and C SOLVED(0)). Enter all SOLVED terminal nodes that were PURGED (not popped). (Format: X,Y,Z, no spaces)",
          "type": "SA",
          "accept": [
            "A,C,F",
            "A, C, F"
          ],
          "placeholder": "e.g., A,C,F",
          "takeaway": "Leaf fates: Popped = {G,H}, SOLVED-then-Purged = {A,C,F}, Never-Queued = {B,D,E} => Answer: A,C,F."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q11",
      "qnum": 11,
      "section": "C",
      "module": "M05",
      "difficulty": "L0",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "2D Grid Symmetry TSP Lower Bound",
      "prompt": "What is the estimated cost (Lower Bound) of the root node S0 in the TSP BnB search tree? (Enter an integer)",
      "accept": [
        "15"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "TSP BnB root LB = (1/2) * sum over all 12 cities of (cheapest incident edge + 2nd cheapest incident edge).",
        "Exploit column symmetry! All 3 columns of 4 cities are identical: check the 2 shortest distances for top, 2nd, 3rd, and bottom city in one column."
      ],
      "steps": [
        "Step 1 — In each 4-city vertical column (spacing 1, gaps to other columns >= 5): top city has 2 nearest neighbors at distances 1 and 2 (sum = 3); bottom city also 1 + 2 = 3.",
        "Step 2 — Each of the two middle cities has immediate neighbors above and below at distances 1 and 1 (sum = 2 each).",
        "Step 3 — Column sum = 3 + 2 + 2 + 3 = 10. Across 3 identical columns: total = 3 * 10 = 30.",
        "Step 4 — Root LB(S0) = 30 / 2 = 15.",
        "Final Answer: 15."
      ],
      "trap": "Never blank on TSP LB! In a 12-city grid, Baskaran intentionally builds column symmetry so 30/2 = 15 takes 15 seconds.",
      "comp_txt": "TSP: Figure shows 12 cities on a 2D grid (each square is 1x1): 3 vertical columns of 4 cities each (Col 1: A,B,C,D; Col 2: E,F,G,H; Col 3: I,J,K,L) separated horizontally by wide gaps (gap=5 between Col 1 & Col 2, gap=6 between Col 2 & Col 3; adjacent cities within a column are 1 unit apart). Use Euclidean Distance to compute the distance matrix.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q36A_V6.JPG"
      ],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Two-Cheapest-Edges Sum for One 4-City Column",
          "prompt": "Each vertical column has 4 cities spaced by 1 (and gaps to other columns >= 5): top and bottom cities have nearest neighbors at distances 1+2 = 3 each; the two middle cities have neighbors at 1+1 = 2 each. What is the sum for ONE column? (Integer)",
          "type": "SA",
          "accept": [
            "10"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "One column sums to 3 + 2 + 2 + 3 = 10; by symmetry all 3 identical columns sum to 3 * 10 = 30."
        },
        {
          "label": "Part (b) · Root Lower Bound LB(S0)",
          "prompt": "Compute LB(S0) = (1/2) * total sum = 30 / 2. (Single integer)",
          "type": "SA",
          "accept": [
            "15"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Exploit column symmetry for fast TSP BnB root lower bounds: 30 / 2 = 15."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q12",
      "qnum": 12,
      "section": "C",
      "module": "M05",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "12-City Geometric Optimal TSP Tour",
      "prompt": "What is the cost of the optimal Euclidean TSP tour across the 12 cities? (Exact optimum ~28.17; Baskaran accepted 28 / 28.17 and praised your 29.44 tour!)",
      "accept": [
        "28",
        "28.17",
        "28.165",
        "28.1655",
        "29.44",
        "28 to 28.2"
      ],
      "placeholder": "e.g. 28.17 or 28",
      "hints": [
        "Any tour must cross the left gap (width 5) at least twice and the right gap (width 6) at least twice, plus traverse vertical segments.",
        "Check diagonal jumps bridging Col 1 -> Col 2 -> Col 3 directly (e.g. two horizontal 5-unit crossings + two diagonal sqrt(6^2 + 1^2) = sqrt(37) crossings)."
      ],
      "steps": [
        "Step 1 — Any valid tour must visit all 3 columns: minimum vertical segments inside columns + at least 2 crossings of gap-5 and 2 crossings of gap-6.",
        "Step 2 — Horizontal rectangle crossing gives 2*(5+6) + vertical edges = 30 (all-integer tour).",
        "Step 3 — Using diagonal crossings across the 6-unit gap of height 1 (length sqrt(36+1) = sqrt(37) ≈ 6.0828) saves vertical segments inside Col 2/Col 3: 16 + 2*sqrt(37) ≈ 28.1655 (Held-Karp global optimum).",
        "Step 4 — Note: The tour 19 + sqrt(109) ≈ 29.44 beat Baskaran's original pre-exam key (34) and earned public praise + moderation credit!",
        "Final Answer: 28.17 (or 28; 29.44 moderated)."
      ],
      "trap": "Don't assume Manhattan/axis-aligned crossings are optimal in Euclidean TSP — slanted crossings of dy=1 barely increase gap length (6 -> 6.08) while saving 1 full vertical unit!",
      "comp_txt": "TSP: Figure shows 12 cities on a 2D grid (each square is 1x1): 3 vertical columns of 4 cities each (Col 1: A,B,C,D; Col 2: E,F,G,H; Col 3: I,J,K,L) separated horizontally by wide gaps (gap=5 between Col 1 & Col 2, gap=6 between Col 2 & Col 3; adjacent cities within a column are 1 unit apart). Use Euclidean Distance to compute the distance matrix.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q36A_V6.JPG"
      ],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Baseline Axis-Aligned (Horizontal Crossing) Tour",
          "prompt": "Any tour across all 3 columns must cross the gap-5 twice and gap-6 twice (2*(5+6) = 22) plus minimum vertical segments inside the columns. What is the all-integer axis-aligned rectangular tour cost? (Single integer)",
          "type": "SA",
          "accept": [
            "30"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Horizontal crossings give an easy upper bound of 30 — now check if Euclidean diagonals beat 30!"
        },
        {
          "label": "Part (b) · Why Slanted Diagonal Crossings Beat Horizontal Ones",
          "prompt": "Crossing the 6-unit horizontal gap with a vertical shift dy = 1 has Euclidean length sqrt(6^2 + 1^2) = sqrt(37) ≈ 6.0828. Why does this improve the tour?",
          "type": "MCQ",
          "options": [
            {
              "text": "It adds only ~0.0828 across the gap while eliminating a full 1.00 vertical edge inside the column (~0.92 net savings per diagonal!).",
              "ok": true
            },
            {
              "text": "Because sqrt(37) < 6.",
              "ok": false
            },
            {
              "text": "Because diagonal edges skip visiting middle cities.",
              "ok": false
            }
          ],
          "takeaway": "Two slanted gap-6 crossings give exact Held-Karp optimum 16 + 2*sqrt(37) ≈ 28.1655."
        },
        {
          "label": "Part (c) · Optimal Euclidean Tour Cost",
          "prompt": "Enter the optimal Euclidean TSP tour cost 16 + 2*sqrt(37) rounded to 2 decimal places (or nearest integer accepted by Baskaran).",
          "type": "SA",
          "accept": [
            "28.17",
            "28",
            "28.165",
            "28.1655",
            "29.44",
            "28 to 28.2"
          ],
          "placeholder": "e.g., 28.17",
          "takeaway": "16 + 2*sqrt(37) ≈ 28.17 (accepted: 28 / 28.17; 29.44 also moderated)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q13",
      "qnum": 13,
      "section": "C",
      "module": "M05",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Simultaneous Multi-Edge Exclusion LB",
      "prompt": "What is the estimated cost (Lower Bound) of node (S0, ~BC, ~FG, ~JK)? (Enter an integer)",
      "accept": [
        "18"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Start from LB(S0) = 15 (sum before halving = 30). Exclude ONLY the 3 middle vertical edges BC, FG, JK.",
        "Which cities lose one of their two cheapest edges? B, C, F, G, J, K (6 middle cities) each replace a length-1 edge with a length-2 edge!"
      ],
      "steps": [
        "Step 1 — In S0, each of the 6 middle cities (B, C, F, G, J, K) used its two unit neighbors (1 + 1 = 2).",
        "Step 2 — Excluding ~BC, ~FG, and ~JK removes ONE unit neighbor from each of those 6 cities. Their next cheapest allowed neighbor is 2 units away in the SAME column (still much cheaper than the gap of 5!).",
        "Step 3 — So each of the 6 middle cities increases its pair sum from 1+1 = 2 to 1+2 = 3 (+1 each, total +6). Top/bottom cities are unchanged (still 3 each).",
        "Step 4 — New sum across all 12 cities = 12 * 3 = 36 => LB = 36 / 2 = 18.",
        "Final Answer: 18."
      ],
      "trap": "NEVER add exclusions onto an upper-bound tour cost (29.44)! Lower bounds ALWAYS recompute (1/2)*sum(two cheapest ALLOWED edges per city).",
      "comp_txt": "TSP: Figure shows 12 cities on a 2D grid (each square is 1x1): 3 vertical columns of 4 cities each (Col 1: A,B,C,D; Col 2: E,F,G,H; Col 3: I,J,K,L) separated horizontally by wide gaps (gap=5 between Col 1 & Col 2, gap=6 between Col 2 & Col 3; adjacent cities within a column are 1 unit apart). Use Euclidean Distance to compute the distance matrix.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q36A_V6.JPG"
      ],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Per-City Increase From Excluding ~BC, ~FG, ~JK",
          "prompt": "Excluding edges BC, FG, and JK removes one unit-length neighbor from each of the 6 middle cities (B, C, F, G, J, K). Their next cheapest allowed neighbor lies 2 units away in the same column (1+1=2 rises to 1+2=3, +1 each). By how much does the total 12-city sum increase above 30?",
          "type": "SA",
          "accept": [
            "6",
            "+6"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "6 middle cities × (+1) = +6 (top/bottom cities stay at 3 each), raising the total sum from 30 to 36."
        },
        {
          "label": "Part (b) · Recomputed Lower Bound",
          "prompt": "Divide the new 12-city sum (36) by 2 to get LB(S0, ~BC, ~FG, ~JK). (Single integer)",
          "type": "SA",
          "accept": [
            "18"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Always recompute (1/2) * sum(2 cheapest ALLOWED edges) from scratch (never add onto an upper-bound tour!) => 36/2 = 18."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q14",
      "qnum": 14,
      "section": "C",
      "module": "M05",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "BnB Mandatory Refinement Theorem",
      "prompt": "Will the TSP BnB algorithm refine node (S0, ~BC, ~FG, ~JK) before termination? (YES / NO / UNDEFINED)",
      "accept": [
        "YES"
      ],
      "placeholder": "YES / NO / UNDEFINED",
      "hints": [
        "TSP BnB terminates when a complete tour (singleton node) of cost C* is popped from the head of OPEN.",
        "Compare LB(S0, ~BC, ~FG, ~JK) = 18 against C* ≈ 28.17."
      ],
      "steps": [
        "Step 1 — TSP BnB pops nodes from OPEN in ascending order of LB.",
        "Step 2 — Since LB(S0, ~BC, ~FG, ~JK) = 18 < 28.17 = C*, this node sits strictly AHEAD of the optimal tour in OPEN (assuming it is generated along the branch sequence).",
        "Step 3 — Therefore BnB MUST refine it before the optimal tour can reach the head of OPEN.",
        "Final Answer: YES."
      ],
      "trap": "Remember the clean inequality: LB(node) < C* => MUST refine; LB(node) > C* => NEVER refined!",
      "comp_txt": "TSP: Figure shows 12 cities on a 2D grid (each square is 1x1): 3 vertical columns of 4 cities each (Col 1: A,B,C,D; Col 2: E,F,G,H; Col 3: I,J,K,L) separated horizontally by wide gaps (gap=5 between Col 1 & Col 2, gap=6 between Col 2 & Col 3; adjacent cities within a column are 1 unit apart). Use Euclidean Distance to compute the distance matrix.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q36A_V6.JPG"
      ],
      "topicId": "T08",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Compare Node LB Against Optimal Tour Cost C*",
          "prompt": "From Q12 and Q13, LB(S0, ~BC, ~FG, ~JK) = 18 and optimal tour cost C* ≈ 28.17. How does LB compare to C*?",
          "type": "MCQ",
          "options": [
            {
              "text": "LB > C* — so it is pruned before ever being popped.",
              "ok": false
            },
            {
              "text": "LB = 18 < 28.17 = C* — so this node sits strictly AHEAD of the optimal singleton tour in OPEN.",
              "ok": true
            },
            {
              "text": "LB = C* — tie-breaking decides.",
              "ok": false
            }
          ],
          "takeaway": "TSP BnB pops OPEN in ascending LB order and halts only when the first singleton tour (cost C*) reaches the head."
        },
        {
          "label": "Part (b) · Refinement Verdict",
          "prompt": "Since LB(node) = 18 < C* ≈ 28.17, will TSP BnB refine node (S0, ~BC, ~FG, ~JK) before termination? (YES / NO / UNDEFINED)",
          "type": "SA",
          "accept": [
            "YES"
          ],
          "placeholder": "YES / NO / UNDEFINED",
          "takeaway": "Clean BnB rule: LB < C* => MUST refine (YES); LB > C* => NEVER refined (NO)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q15",
      "qnum": 15,
      "section": "D",
      "module": "M11",
      "difficulty": "L0",
      "type": "MSQ",
      "marks": "1 mark",
      "twistTag": "POP Fundamental Definitions",
      "prompt": "Select ALL statements that are TRUE about Partial Order Planning (POP).",
      "options": [
        "Every causal link introduces an ordering link.",
        "Every ordering link introduces a causal link.",
        "Causal links are used to resolve open goals.",
        "Ordering links are used to resolve threats."
      ],
      "correctIndices": [
        0,
        2,
        3
      ],
      "hints": [
        "Think about promotion/demotion: when you add an ordering link Ak < Ai to stop a threat, does Ak supply a precondition to Ai?",
        "Causal link Ai --p--> Aj ALWAYS implies Ai < Aj, resolves open goal p of Aj, and threats are resolved by adding ordering links!"
      ],
      "steps": [
        "Step 1 — Statement A (TRUE): A causal link Ai --p--> Aj requires Ai to execute before Aj, so it ALWAYS introduces ordering Ai < Aj.",
        "Step 2 — Statement B (FALSE!): Promotion (Aj < T) and Demotion (T < Ai) add pure ordering links WITHOUT any causal condition!",
        "Step 3 — Statement C (TRUE): Open goals (unsupported preconditions) are closed by establishing causal links from producers.",
        "Step 4 — Statement D (TRUE): Threats to causal links are resolved by adding ordering links (promotion or demotion).",
        "Final Answer: A, C, D."
      ],
      "trap": "Causal => Ordering, NEVER Ordering => Causal!",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T13",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Causal Links vs Pure Ordering Links (Statements A & B)",
          "prompt": "In Partial Order Planning (POP), evaluate: (A) Every causal link Ai --p--> Aj introduces ordering Ai < Aj; (B) Every ordering link introduces a causal link. Which statement is FALSE?",
          "type": "MCQ",
          "options": [
            {
              "text": "Both A and B are TRUE.",
              "ok": false
            },
            {
              "text": "A is FALSE — causal links do not imply ordering.",
              "ok": false
            },
            {
              "text": "B is FALSE — Promotion (Aj < T) and Demotion (T < Ai) add pure ordering links WITHOUT any causal condition!",
              "ok": true
            }
          ],
          "takeaway": "Lock in the one-way rule: Causal => Ordering (A true), NEVER Ordering => Causal (B false)!"
        },
        {
          "label": "Part (b) · Open Goals & Threat Resolution (Statements C & D)",
          "prompt": "How does POP fix its two flaw types: open goals (unsupported preconditions) and threats to causal links?",
          "type": "MCQ",
          "options": [
            {
              "text": "Open goals are closed by causal links (C true), and threats are resolved by ordering links via promotion/demotion (D true) => Final MSQ answer: A, C, D.",
              "ok": true
            },
            {
              "text": "Only statement B is true.",
              "ok": false
            },
            {
              "text": "Both open goals and threats are fixed only by deleting actions.",
              "ok": false
            }
          ],
          "takeaway": "Statements A, C, and D are TRUE; B is the lone FALSE trap."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q16",
      "qnum": 16,
      "section": "D",
      "module": "M11",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Threat Counting",
      "prompt": "How many threats are present in the given mid-flight partial plan (Q38B)? (Enter an integer)",
      "accept": [
        "2"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "A threat requires an ESTABLISHED causal link Ai --p--> Aj and another action T (T != Ai, T != Aj) that deletes p and can be ordered between Ai and Aj.",
        "Check the delete effects of Pickup(A) and Stack(A,B) against the causal links entering Unstack(B,A) from A0."
      ],
      "steps": [
        "Step 1 — List established causal links in Q38B: A0 --on(B,A)--> Unstack(B,A), A0 --clear(B)--> Unstack(B,A), A0 --armEmpty--> Unstack(B,A), Unstack(B,A) --holding(B)--> Putdown(B), A0 --onTable(A)--> Pickup(A), Pickup(A) --holding(A)--> Stack(A,B), Stack(A,B) --on(A,B)--> A_inf, Putdown(B) --onTable(B)--> A_inf.",
        "Step 2 — Threat #1: Pickup(A) deletes armEmpty, and is currently unordered relative to A0 --armEmpty--> Unstack(B,A) => threatens it!",
        "Step 3 — Threat #2: Stack(A,B) deletes clear(B), and is currently unordered relative to A0 --clear(B)--> Unstack(B,A) => threatens it!",
        "Step 4 — Note: An action NEVER threatens its own incoming causal link (so Unstack(B,A) does not threaten A0 -> Unstack).",
        "Final Answer: 2."
      ],
      "trap": "Only established CAUSAL LINKS can be threatened — open goals are NEVER counted as threatened!",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T13",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Threat #1 on Causal Link A0 --armEmpty--> Unstack(B,A)",
          "prompt": "In partial plan Q38B, which currently unordered action deletes armEmpty and therefore threatens the established causal link A0 --armEmpty--> Unstack(B,A)? (Note: Unstack(B,A) never threatens its own incoming link!)",
          "type": "SA",
          "accept": [
            "Pickup(A)"
          ],
          "placeholder": "e.g., Pickup(A)",
          "takeaway": "Pickup(A) deletes armEmpty and can currently interleave between A0 and Unstack(B,A) => Threat #1."
        },
        {
          "label": "Part (b) · Threat #2 on Causal Link A0 --clear(B)--> Unstack(B,A)",
          "prompt": "Which other unordered action in Q38B deletes clear(B) and threatens the established causal link A0 --clear(B)--> Unstack(B,A)?",
          "type": "SA",
          "accept": [
            "Stack(A,B)"
          ],
          "placeholder": "e.g., Stack(A,B)",
          "takeaway": "Stack(A,B) deletes clear(B) and is unordered relative to A0 -> Unstack(B,A) => Threat #2."
        },
        {
          "label": "Part (c) · Total Threats in Q38B",
          "prompt": "Confirming no self-threats and that open goals are NEVER threatened, how many threats exist in Q38B? (Single integer)",
          "type": "SA",
          "accept": [
            "2"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Exactly 2 threats: Pickup(A) on armEmpty and Stack(A,B) on clear(B)."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q17",
      "qnum": 17,
      "section": "D",
      "module": "M11",
      "difficulty": "L0",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Open Goal Counting",
      "prompt": "How many open goals are in the given mid-flight partial plan (Q38B)? (Enter an integer)",
      "accept": [
        "3"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "Check EVERY precondition of EVERY action box in Q38B (including A_inf) that does NOT yet have an incoming causal link arrow!",
        "Inspect Pickup(A) [3 preconds] and Stack(A,B) [2 preconds] carefully."
      ],
      "steps": [
        "Step 1 — Check Unstack(B,A): all 3 preconditions (on(B,A), clear(B), armEmpty) already have incoming arrows from A0 => 0 open.",
        "Step 2 — Check Putdown(B): precondition holding(B) has incoming arrow from Unstack(B,A) => 0 open.",
        "Step 3 — Check Pickup(A): onTable(A) is linked from A0, BUT clear(A) and armEmpty have NO incoming arrows => 2 open goals!",
        "Step 4 — Check Stack(A,B): holding(A) is linked from Pickup(A), BUT clear(B) has NO incoming arrow => 1 open goal!",
        "Step 5 — Check A_inf: all goal propositions linked => 0 open. Total open goals = 2 + 1 = 3.",
        "Final Answer: 3."
      ],
      "trap": "Count methodically box-by-box across EVERY precondition above every action so you never drop 1 of 3!",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T13",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Audit Preconditions Action-by-Action",
          "prompt": "Check every action in Q38B: Unstack(B,A) has 0 open, Putdown(B) has 0 open, A_inf has 0 open. Meanwhile Pickup(A) is missing incoming links for clear(A) and armEmpty (2 open), and Stack(A,B) is missing one incoming link. Which precondition of Stack(A,B) is open?",
          "type": "SA",
          "accept": [
            "clear(B)"
          ],
          "placeholder": "e.g., clear(B)",
          "takeaway": "Pickup(A) has 2 open goals {clear(A), armEmpty} and Stack(A,B) has 1 open goal {clear(B)}."
        },
        {
          "label": "Part (b) · Total Open Goals in Q38B",
          "prompt": "Sum the open preconditions across all actions in Q38B (2 + 1). (Single integer)",
          "type": "SA",
          "accept": [
            "3"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Methodical box-by-box checking gives 2 + 1 = 3 open goals."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q18",
      "qnum": 18,
      "section": "D",
      "module": "M11",
      "difficulty": "L2",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Mid-Flight Reuse Repair",
      "prompt": "Is it possible to resolve ALL flaws (3 open goals + 2 threats) in Q38B WITHOUT adding any new actions? (YES / NO / UNDEFINED)",
      "accept": [
        "YES"
      ],
      "placeholder": "YES / NO / UNDEFINED",
      "hints": [
        "Look at the ADD effects of the 4 actions ALREADY in the plan (Unstack(B,A), Putdown(B), Pickup(A), Stack(A,B)) plus A0!",
        "Link clear(A) from Unstack(B,A), armEmpty from Putdown(B) (NOT A0!), and clear(B) from A0 — check what happens to BOTH threats!"
      ],
      "steps": [
        "Step 1 — Open Goal 1: clear(A) of Pickup(A) <- link from Unstack(B,A) (which adds clear(A)). Implies Unstack(B,A) < Pickup(A).",
        "Step 2 — Open Goal 2: armEmpty of Pickup(A) <- link from Putdown(B) (which adds armEmpty!). Implies Putdown(B) < Pickup(A). Since Unstack(B,A) < Putdown(B) < Pickup(A), Threat #1 (Pickup vs A0--armEmpty-->Unstack) is AUTOMATICALLY DEMOTED!",
        "Step 3 — Open Goal 3: clear(B) of Stack(A,B) <- link from A0 (or Putdown(B)). Because Unstack < Putdown < Pickup < Stack, Threat #2 (Stack vs A0--clear(B)-->Unstack) is ALSO AUTOMATICALLY DEMOTED!",
        "Step 4 — Zero cycles, zero remaining threats, zero open goals, ZERO new actions added!",
        "Final Answer: YES."
      ],
      "trap": "Always check EXISTING actions in the plan before assuming a new action is needed — linking armEmpty from Putdown(B) instead of A0 solves everything cleanly!",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T13",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Close Pickup(A)'s Two Open Goals Using Existing Actions",
          "prompt": "In Q38B, link clear(A) of Pickup(A) from existing action Unstack(B,A) (which adds clear(A)). Which EXISTING action in the plan adds armEmpty to close Pickup(A)'s armEmpty open goal (avoiding A0)?",
          "type": "SA",
          "accept": [
            "Putdown(B)"
          ],
          "placeholder": "e.g., Putdown(B)",
          "takeaway": "Linking armEmpty from Putdown(B) enforces Unstack(B,A) < Putdown(B) < Pickup(A)!"
        },
        {
          "label": "Part (b) · Automatic Demotion of Both Threats",
          "prompt": "Closing Stack(A,B)'s open goal clear(B) from A0 (or Putdown(B)) leaves total order Unstack(B,A) < Putdown(B) < Pickup(A) < Stack(A,B). What happens to Threat #1 (Pickup vs A0->Unstack) and Threat #2 (Stack vs A0->Unstack)?",
          "type": "MCQ",
          "options": [
            {
              "text": "Linking Putdown(B) -> Pickup(A) introduces an ordering cycle.",
              "ok": false
            },
            {
              "text": "BOTH threats are automatically resolved (demoted after Unstack(B,A)) with zero cycles and zero new actions!",
              "ok": true
            },
            {
              "text": "Threat #2 still requires adding a new Putdown action.",
              "ok": false
            }
          ],
          "takeaway": "Because both Pickup(A) and Stack(A,B) are now forced strictly AFTER Unstack(B,A), neither can clobber A0 -> Unstack(B,A)!"
        },
        {
          "label": "Part (c) · Zero-New-Actions Verdict",
          "prompt": "Can all 3 open goals and 2 threats in Q38B be resolved WITHOUT adding any new actions? (YES / NO / UNDEFINED)",
          "type": "SA",
          "accept": [
            "YES"
          ],
          "placeholder": "YES / NO / UNDEFINED",
          "takeaway": "Always check existing producers in the plan first — all 5 flaws resolve cleanly => YES."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q19",
      "qnum": 19,
      "section": "D",
      "module": "M11",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "POP Makespan Dummy-Action Trap",
      "prompt": "What is the makespan of the optimal plan for the planning problem solved in Q38B? (Enter an integer)",
      "accept": [
        "4"
      ],
      "placeholder": "Enter integer",
      "hints": [
        "List the real Blocks World actions needed to transform Start (B on A, A on table) into Goal (A on B, B on table).",
        "CRITICAL RULE: Dummy actions A0 and A_inf are NEVER counted in makespan!"
      ],
      "steps": [
        "Step 1 — The single-arm optimal plan requires 4 real actions in strict sequence: Unstack(B,A) -> Putdown(B) -> Pickup(A) -> Stack(A,B).",
        "Step 2 — Dummy actions A0 (Initial State sentinel) and A_inf (Goal State sentinel) have 0 execution cost and are EXCLUDED from makespan.",
        "Final Answer: 4."
      ],
      "trap": "NEVER count A0 or A_inf in plan length or makespan!",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T13",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Sequential Real Actions in Optimal Plan",
          "prompt": "From Q18, the unique single-arm optimal plan executes Unstack(B,A) -> Putdown(B) -> Pickup(A) -> Stack(A,B). How many REAL STRIPS actions are in this sequence? (Single integer)",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "All 4 real actions are strictly serialized on a single arm."
        },
        {
          "label": "Part (b) · Optimal Plan Makespan (Exclude Sentinels!)",
          "prompt": "Remembering that POP dummy sentinels A0 and A_inf have 0 cost and are EXCLUDED from makespan, enter the optimal makespan. (Single integer)",
          "type": "SA",
          "accept": [
            "4"
          ],
          "placeholder": "Enter an integer",
          "takeaway": "Never add +2 for A0 and A_inf (don't write 6!) => Makespan = 4."
        }
      ]
    },
    {
      "qid": "2026T3Q2-Q20",
      "qnum": 20,
      "section": "D",
      "module": "M10",
      "difficulty": "L1",
      "type": "SA",
      "marks": "1 mark",
      "twistTag": "Infer Problem + GSP Optimality",
      "prompt": "Infer the planning problem from Q38B. Is there a subgoal ordering for which Goal Stack Planning (GSP) will find the optimal 4-action plan? (YES / NO / UNDEFINED)",
      "accept": [
        "YES"
      ],
      "placeholder": "YES / NO / UNDEFINED",
      "hints": [
        "From A0 outgoing links: Start = {on(B,A), onTable(A), clear(B), armEmpty}. From A_inf incoming links: Goal = {on(A,B), onTable(B)}.",
        "Try solving onTable(B) FIRST (Unstack(B,A), Putdown(B)), then on(A,B) (Pickup(A), Stack(A,B)) — does step 2 undo onTable(B)?"
      ],
      "steps": [
        "Step 1 — Inferred Start: {on(B,A), onTable(A), clear(B), armEmpty}; Goal: {onTable(B), on(A,B)}.",
        "Step 2 — Order Goal so onTable(B) is at the TOP of the stack (solved first): GSP executes Unstack(B,A) then Putdown(B). Now state is {onTable(A), onTable(B), clear(A), clear(B), armEmpty}.",
        "Step 3 — Next GSP solves on(A,B): executes Pickup(A) then Stack(A,B), which NEVER deletes onTable(B)!",
        "Step 4 — Total actions = 4 (optimal!).",
        "Final Answer: YES."
      ],
      "trap": "Unlike Sussman's Anomaly (3 blocks), this 2-block swap IS cleanly serializable when onTable(B) is solved before on(A,B).",
      "comp_txt": "AUTOMATED PLANNING: Single one-armed Blocks World robot. Partial Order Planner (POP) is in mid-flight processing the partial plan shown in Q38B (with domain description in Q38A). Dummy A0 provides Start State; dummy A_inf requires Goal State.",
      "comp_imgs": [
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38A_V6.JPG",
        "assets/img/2026T3Q2/CS3003T326Q2ANQDB2_Q38B_V6.JPG"
      ],
      "topicId": "T12",
      "examOrigin": "REAL EXAM",
      "breakdown": [
        {
          "label": "Part (a) · Choose the Serializable Subgoal Order for GSP",
          "prompt": "Q38B solves Start = {on(B,A), onTable(A), clear(B), armEmpty} -> Goal = {onTable(B), on(A,B)}. Which subgoal should be placed at the TOP of the Goal Stack (solved FIRST) so solving the second subgoal does NOT clobber it?",
          "type": "SA",
          "accept": [
            "onTable(B)"
          ],
          "placeholder": "e.g., onTable(B)",
          "takeaway": "Solving onTable(B) first runs Unstack(B,A) -> Putdown(B); then solving on(A,B) runs Pickup(A) -> Stack(A,B), which NEVER deletes onTable(B)!"
        },
        {
          "label": "Part (b) · Optimal GSP Solvability Verdict",
          "prompt": "Because that subgoal ordering yields the exact 4-action optimal plan with zero clobbering, does such a subgoal ordering exist for GSP? (YES / NO / UNDEFINED)",
          "type": "SA",
          "accept": [
            "YES"
          ],
          "placeholder": "YES / NO / UNDEFINED",
          "takeaway": "Unlike 3-block Sussman's Anomaly, this 2-block swap IS cleanly serializable => YES."
        }
      ]
    }
  ]
};
window.PAST_PAPERS_DEDUP = {
  "2026T2AN": [
    {
      "qnum": 22,
      "removedQid": "ai-2026T2AN-22",
      "keptPaper": "2026T2FN",
      "keptQid": "ai-2026T2FN-22",
      "summary": "Can GraphPlan solve the Sussman anomaly?"
    },
    {
      "qnum": 26,
      "removedQid": "ai-2026T2AN-26",
      "keptPaper": "2026T2FN",
      "keptQid": "ai-2026T2FN-26",
      "summary": "When is a CSP network considered to be i-Consistent? (≤64 words)"
    },
    {
      "qnum": 27,
      "removedQid": "ai-2026T2AN-27",
      "keptPaper": "2026T2FN",
      "keptQid": "ai-2026T2FN-27",
      "summary": "The Waltz Algorithm (Huffman-Clowes / 50+ labels / 2D objects)"
    }
  ],
  "2026T1AN": [
    {
      "qnum": 30,
      "removedQid": "ai-2026T1AN-30",
      "keptPaper": "2026T1FN",
      "keptQid": "ai-2026T1FN-30",
      "summary": "Tuples in R_AC: A = mod(2C, 3) on {1,2,3,4}"
    }
  ],
  "2025T3AN": [
    {
      "qnum": 19,
      "removedQid": "ai-2025T3AN-19",
      "keptPaper": "2025T3FN",
      "keptQid": "ai-2025T3FN-19",
      "summary": "GraphPlan actions a and b in layer n are mutex"
    }
  ]
};
