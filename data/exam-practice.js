// Exam practice: retain IDs and keyed positions so saved attempts and study sets remain valid.
// Applied after standalone setup; official exams and assignments are not part of this set.
(() => {
  const revisions = {
    "LECT-M01-3": {
      "prompt": "DFID-C can close a state more than once. Each record is (state, parent, depth). During reconstruction the current record is (X, P, 4). CLOSED contains several records named P.\n\nWhich lookup rule identifies the correct level of the parent?",
      "options": [
        "Match P at the depth one less than the child’s.",
        "Match P at the greatest depth in CLOSED.",
        "Match P at the most recent position in CLOSED.",
        "Match P at the same depth as the child."
      ],
      "steps": [
        "A parent-to-child edge increases depth by one.",
        "For a child at depth 4, a P at depth 3 fits; a P at depth 5 cannot be its parent.",
        "DFID-C permits repeat visits. Recency and depth order need not agree."
      ],
      "hint": [
        "Write down how depth changes along a single edge."
      ]
    },
    "LECT-M10-1": {
      "prompt": "In a one-arm Blocks World, the current backward goal is {on(B,C), holding(A), clear(B)}. Consider Stack(B,C) with these lists:\n\n• Requires: holding(B), clear(C)\n• Adds: on(B,C), armEmpty\n• Deletes: holding(B), clear(C)\n\nApply the add/delete relevance test first, then compute the regressed goal. Which description is correct?",
      "options": [
        "Irrelevant · both holding facts remain, infeasible",
        "Relevant · both holding facts remain, feasible",
        "Relevant · both holding facts remain, infeasible",
        "Irrelevant · only holding(B) remains, feasible"
      ],
      "steps": [
        "Stack(B,C) adds a required fact, on(B,C), and deletes no current goal. It passes the syntactic relevance test.",
        "Remove on(B,C) and add the preconditions. The result is {holding(A), clear(B), holding(B), clear(C)}.",
        "A single arm cannot hold both A and B. A syntactically relevant action can lead to an impossible predecessor."
      ],
      "hint": [
        "Regression removes achieved facts, not unrelated goals. Check arm capacity separately."
      ]
    },
    "LECT-M12-2": {
      "prompt": "A planner must get from home to a shop across a river. It first selects CrossBridge because being on the wrong bank is the largest difference. It then plans three steps to reach the bridge and one step after crossing to reach the shop.\n\nWhich planning rule explains the first operator selected?",
      "options": [
        "BSSP · select the last action first",
        "FSSP · select the first action first",
        "MEA · select the numerical midpoint first",
        "MEA · select a difference-reducing action first"
      ],
      "steps": [
        "The planner chooses CrossBridge to eliminate the region mismatch. It need not be executable yet.",
        "The planner creates a subgoal to reach the bridge, executes the crossing, then handles the remaining distance.",
        "This is means-ends analysis. The chosen operator can occur inside the plan without being the exact middle step."
      ],
      "hint": [
        "Compare the order in which actions are selected with the order in which they execute."
      ]
    },
    "LECT-M13-2": {
      "prompt": "In AO*, the backward-update set M contains S and its child B. S has a marked AND connector to {B,C} and an unmarked alternative to A. Updating B will mark B SOLVED. C is not solved, and the best connector will not change.\n\nWhich member of M is processed first, and what is S’s label after backup?",
      "options": [
        "Update B first · S remains unsolved",
        "Update S first · S remains unsolved",
        "Update B first · S becomes solved",
        "Update S first · S becomes solved"
      ],
      "steps": [
        "B is a descendant of S, so settle its backup before recomputing S.",
        "The marked connector requires B and C. A solved B is not sufficient while C remains unsolved.",
        "Once both are solved, S can be marked SOLVED even if the unmarked alternative is unfinished. Propagate cost or label changes upward."
      ],
      "hint": [
        "Consider the dependency order of the backups, then the meaning of the marked AND connector."
      ]
    },
    "LECT-M14-2": {
      "prompt": "Use an OPS5 MEA policy that ranks by first-pattern recency, then by specificity. Larger time tags mean newer facts. All four instances are eligible. Each row gives (first-pattern tag, second-pattern tag, specificity score); larger scores mean more specific.\n\n• R1: (8, 14, 6)\n• R2: (11, 13, 8)\n• R3: (15, 20, 4)\n• R4: (15, 12, 5)\n\nWhich instance fires?",
      "options": [
        "R1",
        "R2",
        "R3",
        "R4"
      ],
      "steps": [
        "Compare first-pattern time tags first. R1 and R2 lose because 8 and 11 are older than 15.",
        "R3 and R4 share the same most recent context. Within that tie the more specific rule wins, so choose R4.",
        "The newest second-pattern tag belongs to R3. Using it to define the context changes the policy."
      ],
      "hint": [
        "Filter by the context pattern before comparing specificity scores."
      ]
    },
    "M01-EX02": {
      "prompt": "BFS and DFS both remove the head of OPEN. After expanding A, the remaining OPEN is [B, C]. MoveGen returns [D, E], both unseen.\n\nEach algorithm inserts the new list as one block, preserving its internal order. What is OPEN immediately after insertion, head first?",
      "options": [
        "BFS: B, C, D, E · DFS: D, E, B, C",
        "BFS: D, E, B, C · DFS: B, C, D, E",
        "BFS: B, C, D, E · DFS: E, D, B, C",
        "BFS: B, C, E, D · DFS: D, E, B, C"
      ],
      "steps": [
        "BFS appends the new list after the waiting nodes: [B,C] ++ [D,E].",
        "DFS places the new list at the front: [D,E] ++ [B,C].",
        "Pushing D and then E separately onto a stack would reverse them. The specified list operation does not."
      ],
      "hint": [
        "Decide which block goes first. Then check the order within each block."
      ],
      "trap": "Inserting one list at the front differs from pushing its elements one at a time."
    },
    "M01-EX07": {
      "prompt": "OPEN = [(C,A),(D,A)] and CLOSED = [(A,S),(S,Nil)]. The operator : prepends one element, head selects from a list and first selects from a pair.\n\nUsing the original lists, which two expressions produce the updated CLOSED with (C,A) prepended, and the state name C, respectively?",
      "options": [
        "head(OPEN) : CLOSED ; first(head(OPEN))",
        "[head(OPEN)] : CLOSED ; first(head(OPEN))",
        "head(OPEN) : CLOSED ; head(first(OPEN))",
        "[head(OPEN)] : CLOSED ; head(first(OPEN))"
      ],
      "steps": [
        "head(OPEN) gives the pair (C,A). The operator : prepends exactly one element.",
        "[head(OPEN)] wraps that pair in a list. That would work with ++, not with : here.",
        "first extracts the state C from the pair. Applying it directly to OPEN gives it a list instead."
      ],
      "hint": [
        "Write the type of each intermediate result: list, pair or state."
      ]
    },
    "M01-EX10": {
      "prompt": "Graph 1 is finite and cyclic, with no reachable goal. SS2 ignores successors already in CLOSED.\n\nGraph 2 has two routes: S → A → C → D → G and S → B → D → G. DFS tries A before B. Each iteration starts fresh and tests goals on removal. Nodes at the limit enter CLOSED but are not expanded.\n\nDFID-N filters successors against OPEN and CLOSED. DFID-C filters against OPEN only.\n\nDoes SS2 terminate on Graph 1? Which variants reach G at limit 3 on Graph 2?",
      "options": [
        "SS2 terminates. At limit 3 only DFID-C finds G.",
        "SS2 may loop. At limit 3 only DFID-C finds G.",
        "SS2 terminates. At limit 3 both searches find G.",
        "SS2 may loop. At limit 3 both searches find G."
      ],
      "steps": [
        "On Graph 1, CLOSED blocks repeated generation around cycles. SS2 eventually empties OPEN.",
        "On Graph 2, D first appears at depth 3. The limit prevents expanding it to G.",
        "Via B, D is at depth 2. DFID-N rejects this occurrence because D is closed.",
        "DFID-C checks OPEN but not CLOSED. It expands D at depth 2 and reaches G at depth 3."
      ],
      "hint": [
        "Trace the two visits to D. How many moves remain each time?"
      ],
      "trap": "The same state can have a different remaining depth budget on another route."
    },
    "M01-Q1": {
      "prompt": "SimpleSearch2 starts at S on a finite directed graph. It repeatedly removes a state from OPEN, tests for a goal and otherwise adds it to CLOSED. It inserts successors not in CLOSED into OPEN. Both lists store state names only.\n\nIf G is unreachable, does the search terminate? If G is found, does the order of expansion in CLOSED always give the route to G (apart from G itself)?",
      "options": [
        "Search may loop without G; CLOSED records the route to a goal.",
        "Search halts without G; CLOSED need not record the route.",
        "Search may loop without G; CLOSED need not record the route.",
        "Search halts without G; CLOSED records the route to a goal."
      ],
      "steps": [
        "Every newly generated state has a generating ancestor chain. No state can repeat on that chain: its earlier occurrence would already be in CLOSED. On a finite graph, only finitely many such chains exist.",
        "If G is unreachable, the frontier eventually empties. If reachable, G will be found.",
        "Try S → A, S → B, A → G with BFS. CLOSED can read S, A, B in expansion order even though B is not on the route to G.",
        "Parent links would recover S → A → G. Expansion order alone cannot."
      ],
      "hint": [
        "Consider two branches from S, only one of which leads to G.",
        "Which states can a cycle put back in OPEN?"
      ]
    },
    "M01-Q2": {
      "prompt": "Consider the full arrangement graphs of the 8-puzzle and a standard 3×3 Rubik’s Cube with fixed centers. Include arrangements unreachable from the solved state. For N-queens, a solution is a board with N mutually non-attacking queens.\n\nWhich statements about these state-space models and graph search are true? Select all that apply.",
      "options": [
        "The full 8-puzzle graph has 2 connected components and the fixed-center cube has 12.",
        "Two placement orders leading to the same final N-queens board count as distinct solutions.",
        "In a game model, a move can change the side to play as well as the board position.",
        "Without reopening, recording each expansion once makes the size of CLOSED the expansion count."
      ],
      "steps": [
        "Legal 8-puzzle moves preserve a parity class. The full arrangement graph has two components. The cube has 3 twist classes × 2 flip classes × 2 parity classes = 12.",
        "In the final-board version of N-queens, changing placement order does not change the solution. A water-jug plan, by contrast, may ask for the moves themselves.",
        "A game state must contain enough information to determine whose actions are legal next.",
        "If each expansion creates exactly one permanent CLOSED record, counting records counts expansions. OPEN is the pending list."
      ],
      "hint": [
        "Separate a path from its final state. Also distinguish the entire graph from one reachable component."
      ],
      "trap": "Two action sequences can end in the same configuration."
    },
    "M02-EX02": {
      "prompt": "On a diagonal crest, X scores 10. Its four axis neighbors score 8, 9, 8 and 9. A northeast step scores 12.\n\nVariable Neighborhood Descent maximizes score here. It tries N1 (axis steps), then N2 (diagonal steps), and moves northeast. Which obstacle stopped ordinary axis-only hill climbing, and which neighborhood does VND try next?",
      "options": [
        "Ridge; try N1 next.",
        "Shoulder; try N2 next.",
        "Ridge; try N2 next.",
        "Shoulder; try N1 next."
      ],
      "steps": [
        "Every axis move goes downhill, yet the diagonal goes uphill. This is a ridge relative to N1.",
        "A shoulder would allow a sideways step of equal score.",
        "Variable Neighborhood Descent resets to the first neighborhood after an improvement. N2 was needed to escape, not necessarily to continue."
      ],
      "hint": [
        "Look for equal-score moves. Then decide whether a successful move resets the neighborhood index."
      ]
    },
    "M02-EX03": {
      "prompt": "Select all true statements for these independent cases:\n\n• Tabu search maximizes score. The allowed moves score 16 and 18. No aspiration override applies. Tenure 2 forbids a move for the next two rounds.\n• Hill climbing starts at 20 and scans scores 19, 21, 25 in order.\n• Generate-and-test draws from four equally likely candidates with replacement. A repeat means any candidate appears more than once.",
      "options": [
        "Tabu search can choose an allowed move scoring 18 from a current score of 20.",
        "A move made in round 4 with tenure 2 becomes eligible again in round 7.",
        "First-improvement and steepest-ascent choose scores 21 and 25 respectively.",
        "After three independent uniform draws from four candidates, the chance of a repeat is 1/4."
      ],
      "steps": [
        "The best permitted move scores 18. Tabu search can accept it even though 18 < 20.",
        "The next two rounds are 5 and 6. Round 7 is the first eligible one without aspiration.",
        "First improvement stops at 21; steepest ascent checks the entire list and finds 25.",
        "The chance of three different candidates is 1 × 3/4 × 2/4 = 3/8. A repeat occurs with probability 5/8. The value 1/4 only compares two specified draws."
      ],
      "hint": [
        "Draw a short tenure timeline. For repeated sampling, try counting outcomes with no repeats first."
      ],
      "trap": "A tabu move’s tenure starts after the current round; random sampling need not remember earlier draws."
    },
    "M02-EX06": {
      "prompt": "The goal is A on E with E on the table. Initially A is on the table and E is on F. A and E are clear. Move A onto E.\n\nFor each block, h1 gives +1 for its correct immediate support and −1 otherwise. h2 rewards a block only if the entire chain beneath it is correct; otherwise it gives a penalty.\n\nWhat is the change in total h1, and how does h2 score A after this move?",
      "options": [
        "Change in h1: −2. Under h2: penalty.",
        "Change in h1: +2. Under h2: reward.",
        "Change in h1: +2. Under h2: penalty.",
        "Change in h1: −2. Under h2: reward."
      ],
      "steps": [
        "Before moving, A is on the table, not on E. Its h1 term is −1.",
        "After moving, its term is +1. No other support changes, so Δh1 = 1 − (−1) = 2.",
        "E still sits on F, not on the table. A’s entire support chain is wrong, so h2 penalizes A.",
        "To repair E you must first lift A off it. That loses the h1 gain, which can trap a strictly improving search."
      ],
      "hint": [
        "Compare A’s contribution before and after. Then trace the supports all the way to the table."
      ]
    },
    "M02-Q1": {
      "prompt": "A search maximizes score. From S (5), the two highest-scoring neighbors are A (9) and B (8). All moves from A score below 9. B leads to a state scoring 15.\n\nSteepest-ascent hill climbing examines b neighbors one at a time, with no restarts. What happens, and how does the minimum extra storage in states scale with b?",
      "options": [
        "Move to A; keep B as a fallback; linear storage.",
        "Move to A; stop there; constant storage.",
        "Move to A; stop there; linear storage.",
        "Move to A; keep B as a fallback; constant storage."
      ],
      "steps": [
        "A scores 9, so it beats both S and B.",
        "At A, no successor improves the score. Steepest ascent stops even though B could lead higher.",
        "A greedy best-first frontier could retain B. Hill climbing discards it.",
        "While scanning b successors, only the current state, current candidate and best so far are needed: O(1) states. A random walk instead samples a neighbor without ranking it."
      ],
      "hint": [
        "Does the method keep an OPEN list? What must be remembered while comparing candidates?"
      ],
      "trap": "A high score two moves away cannot rescue a search that discards the route to it."
    },
    "M03-EX03": {
      "prompt": "Four chromosomes have fitness 10, 20, 30 and 40. Roulette-wheel selection draws four parents independently with replacement.\n\nFor the fittest chromosome, find its probability p on one draw and its expected number of copies among the four parents.",
      "options": [
        "p = 0.40; expected copies = 0.8704",
        "p = 0.25; expected copies = 1.0000",
        "p = 0.40; expected copies = 1.6000",
        "p = 0.25; expected copies = 0.6836"
      ],
      "steps": [
        "Total fitness = 10 + 20 + 30 + 40 = 100. The fittest chromosome gets probability 40/100 = 0.40, not the uniform 1/4.",
        "Each of four draws contributes 0.40 expected copies. The total is 4 × 0.40 = 1.60.",
        "1 − 0.60⁴ = 0.8704 answers a different question: the probability of at least one copy. It counts a draw sequence with three copies just once."
      ],
      "hint": [
        "Separate the chance of one hit from the expected count in four draws."
      ],
      "trap": "Expected counts can exceed one. Probabilities cannot."
    },
    "M03-EX07": {
      "prompt": "Select all true statements for the following cases:\n\n• A genetic algorithm decodes bit strings for evaluation. It replaces the four weakest of twelve parents with four offspring.\n• Two cells in Conway’s Game of Life each have two live neighbors. One cell is alive and the other is dead.\n• Simulated annealing minimizes cost. The current cost is 10, a proposed neighbor costs 12 and the temperature is 4.",
      "options": [
        "Replacing the four weakest parents leaves eight original parents in the population.",
        "With two live neighbors, a live cell survives but a dead cell stays dead.",
        "Crossover changes the encoding; the decoded candidate supplies its fitness.",
        "The probability of accepting the cost increase is exp(−2)."
      ],
      "steps": [
        "Twelve parents minus four replacements leaves eight original parents, regardless of the offspring’s scores.",
        "In Conway’s Game of Life a live cell survives with two or three neighbors, but a dead cell needs exactly three for birth.",
        "In an encoded GA, crossover operates on the genotype. The decoded phenotype is evaluated for fitness.",
        "For minimization the cost increase is 2 and T = 4. Acceptance is exp(−2/4) = exp(−0.5), about 0.607, not exp(−2)."
      ],
      "hint": [
        "Track surviving parents separately from offspring. For annealing, identify both the sign and scale of the cost change."
      ],
      "trap": "In simulated annealing, a random proposal is not a steepest-ascent scan. The acceptance calculation depends on temperature."
    },
    "M04-EX02": {
      "prompt": "OPEN contains exactly these entries, written as (cost so far g, estimated remaining cost h):\n\n• A: (8, 1)\n• B: (3, 3)\n• C: (1, 7)\n\nStarting from this same OPEN, which node does each method remove next? Use least-cost branch-and-bound (BnB).",
      "options": [
        "Greedy: C · BnB: A · A*: B",
        "Greedy: A · BnB: C · A*: B",
        "Greedy: A · BnB: B · A*: C",
        "Greedy: B · BnB: C · A*: A"
      ],
      "steps": [
        "Greedy best-first minimizes h: 1, 3, 7. It takes A.",
        "Branch-and-bound here minimizes g: 8, 3, 1. It takes C.",
        "A* minimizes g + h: 9, 6, 8. It takes B.",
        "These are three separate runs on the same OPEN, not three consecutive removals."
      ],
      "hint": [
        "Make three columns: g, h and g + h. Mark each minimum."
      ],
      "trap": "The lowest cost so far and the lowest remaining estimate need not belong to the same node."
    },
    "M04-Q1": {
      "prompt": "The only states are A, B, C and goal G. In that order their true remaining costs and estimates are:\n\n• h* = (6, 4, 2, 0)\n• h1 = (3, 3, 1, 0)\n• h2 = (5, 3, 2, 0)\n• h3 = (6, 5, 2, 0)\n\nWhich of h1 and h2 dominates the other, and is h3 admissible?",
      "options": [
        "h1 dominates h2; h3 is admissible.",
        "h2 dominates h1; h3 is admissible.",
        "h1 dominates h2; h3 is inadmissible.",
        "h2 dominates h1; h3 is inadmissible."
      ],
      "steps": [
        "At A, B and C both h1 and h2 are at most h*. Both vanish at G.",
        "Compare h2 with h1 column by column: 5 ≥ 3, 3 = 3, 2 ≥ 1. That is dominance even with a tie.",
        "At B, h3 = 5 exceeds the true cost 4. One overestimate is enough to fail admissibility."
      ],
      "hint": [
        "Compare estimates at the same state. An average over states is not the test."
      ],
      "trap": "Dominance allows equality. Admissibility does not allow even one overestimate."
    },
    "M04-Q2": {
      "prompt": "The only edges are S → G (9), S → A (2) and A → G (2). Estimates are h(S) = 4, h(A) = 2 and h(G) = 0. Start at S. Test goals on removal and replace an OPEN entry when a cheaper route to that state is found.\n\nWhich statements are true? Select all that apply.",
      "options": [
        "Greedy best-first returns the direct edge of cost 9.",
        "An admissible heuristic makes the first goal generated by A* optimal here.",
        "A* removes A before G and returns a path of cost 4.",
        "Uniform-cost search first removes G with path cost 4."
      ],
      "steps": [
        "The estimates are admissible: the true remaining costs at S, A and G are 4, 2 and 0.",
        "Greedy ranks by h. The direct goal has h = 0, beating A with h = 2, even though the route costs 9.",
        "Generating G gives a candidate, not a certificate. A* ranks A at 2 + 2 = 4 ahead of G at 9.",
        "Expanding A improves the pending G to 4. Uniform-cost search also expands A first since 2 < 9."
      ],
      "hint": [
        "Write the priority of each OPEN entry immediately after S is expanded. Use h, g + h and g in separate runs."
      ],
      "trap": "Distinguish finding a route from proving it cheapest."
    },
    "M05-EX02": {
      "options": [
        "360 symmetric · 720 directed · ABDEGCF",
        "720 symmetric · 720 directed · ABDEGCFA",
        "360 symmetric · 720 directed · AFCGEDB",
        "720 symmetric · 720 directed · ABDEGCF"
      ],
      "steps": [
        "Fix A to remove rotations. The remaining six cities give 6! = 720 orders.",
        "In the symmetric case, each order and its reverse describe one tour: 720/2 = 360.",
        "The neighbors of A are B and F. Start toward B by reversing the given tour; omit the final A to get ABDEGCF."
      ]
    },
    "M05-Q1": {
      "prompt": "In a symmetric four-city TSP, the sums of the two cheapest incident edges at A, B, C and D are 9, 11, 13 and 15 respectively.\n\nWhat lower bound does the two-edge method give, and what justifies the factor used?",
      "options": [
        "48; the two smallest incident edges may lead to different cities.",
        "24; each tour can be traversed in either direction.",
        "48; the two edges are distinct within each city’s row.",
        "24; each tour edge contributes at both endpoints."
      ],
      "steps": [
        "The four row minima sum to 9 + 11 + 13 + 15 = 48.",
        "The two edges of a tour incident on each city cost at least that city’s row minimum sum.",
        "Adding the actual tour incidences counts edge AB at A and at B. Therefore 2 × tour cost ≥ 48, so tour cost ≥ 24.",
        "Reversing a tour changes how many tours we count, not this cost inequality."
      ],
      "hint": [
        "Write a tour A–B–C–D–A. Count the appearances of AB when listing two incident tour edges per city."
      ]
    },
    "M06-EX02": {
      "prompt": "The whole graph is S → A (cost 2), A → G (cost 3), with G the only goal.\n\nA student checks only h(u) ≤ cost(u,v) + h(v) on each directed edge and concludes that h must be admissible. Which row passes both edge checks but disproves that conclusion?",
      "options": [
        "h(S) = 5, h(A) = 3, h(G) = 0",
        "h(S) = 6, h(A) = 4, h(G) = 0",
        "h(S) = 6, h(A) = 4, h(G) = 1",
        "h(S) = 5, h(A) = 2, h(G) = 1"
      ],
      "steps": [
        "True costs at S, A, G are 5, 3, 0. The first row is exact, so it cannot disprove the claim.",
        "Row B fails at A → G: 4 > 3 + 0. Row D fails at S → A: 5 > 2 + 2.",
        "Row C satisfies both inequalities: 6 ≤ 2 + 4 and 4 ≤ 3 + 1. Yet it overestimates at every node.",
        "The missing condition is h(G) = 0. Without it, adding a constant to all exact costs preserves edge differences."
      ],
      "hint": [
        "For each candidate check both edges, then compare h(S) with the actual cost of S → A → G."
      ]
    },
    "M06-Q2": {
      "prompt": "The only edges are S → A (1), A → G (3), S → B (2), B → G (2). Estimates are h(S) = 4, h(A) = 1, h(B) = 2 and h(G) = 0.\n\nIs h admissible? Is it consistent? What f does Path-Max assign to A when S generates it?",
      "options": [
        "Inadmissible · inconsistent · corrected f(A) = 4",
        "Inadmissible · inconsistent · corrected f(A) = 2",
        "Admissible · inconsistent · corrected f(A) = 4",
        "Admissible · consistent · corrected f(A) = 2"
      ],
      "steps": [
        "The true remaining costs at S, A, B and G are 4, 3, 2 and 0. None of the given estimates exceeds its true cost.",
        "Check S → A: 4 > 1 + 1, so h is inconsistent even though it is admissible.",
        "Raw f(A) = 1 + 1 = 2. Path-Max gives max(f(S), f(A)) = max(4, 2) = 4."
      ],
      "hint": [
        "Test each node against its true remaining cost, then each directed edge against its cost plus the child estimate."
      ]
    },
    "M07-EX03": {
      "prompt": "A search space is a four-dimensional grid. Each coordinate ranges from 0 to 100 inclusive. Estimate full CLOSED storage by the entire grid and frontier storage by one cross-section with a single coordinate fixed. Each stored state has the same size.\n\nBy what factor is the full estimate larger?",
      "options": [
        "10,201 times",
        "4 times",
        "101 times",
        "100 times"
      ],
      "steps": [
        "There are 101 positions along each axis, counting both endpoints.",
        "The volume model gives 101⁴, while a single boundary slice has 101³ states.",
        "Divide to get 101. Dropping two dimensions would give 10,201; counting moves instead of positions gives 100."
      ],
      "hint": [
        "How many integer positions lie on one axis, including both endpoints?"
      ],
      "trap": "Count positions, not moves. The estimate compares one slice with the full volume."
    },
    "M07-EX05": {
      "prompt": "In a four-neighbor grid search, the visited region is approximately an n by n square and the frontier follows its perimeter.\n\nWhich region accounts for quadratic storage, and how can frontier search prevent moves back into the discarded interior?",
      "options": [
        "Interior grows as n²; store one global set of expanded states.",
        "Boundary grows as n²; store the incoming move at each tip.",
        "Interior grows as n²; store barred directions at each tip.",
        "Boundary grows as n²; store barred directions at each tip."
      ],
      "steps": [
        "An n by n square has n² cells, but its perimeter has only 4n − 4 for n ≥ 2.",
        "A frontier node can touch several already expanded cells. Recording only the parent move may allow a return through another neighbor.",
        "Frontier search records those barred directions locally. A global set of all expanded cells would recreate CLOSED."
      ],
      "hint": [
        "Compare area with perimeter. Can a boundary node have more than one expanded neighbor?"
      ]
    },
    "M08-EX02": {
      "options": [
        "Minimax 8 · Alpha-beta 16",
        "Minimax 4 · Alpha-beta 7",
        "Minimax 8 · Alpha-beta 8",
        "Minimax 4 · Alpha-beta 8"
      ],
      "steps": [
        "Write the budget as 65,536 = 16⁴.",
        "Minimax needs 16ᵈ ≤ 16⁴, so d ≤ 4.",
        "For the given alpha-beta estimate the exponent is d/2. Thus d/2 ≤ 4 and d ≤ 8.",
        "The exact boundary is allowed because the budget says at most. These are model estimates, not exact leaf counts."
      ]
    },
    "M08-EX06": {
      "prompt": "Consider a game with a random die roll and an opponent’s concealed cards. Separately, a chess engine stops just after winning a piece, one move before a forced recapture.\n\nWhich sources of uncertainty are present in the first game, and how should the chess engine address this horizon effect?",
      "options": [
        "Hidden information only; extend the exchange.",
        "Chance and hidden information; evaluate at the cutoff.",
        "Chance only; replace minimax with fixed-depth alpha-beta.",
        "Chance and hidden information; extend the exchange."
      ],
      "steps": [
        "The next die roll is uncertain due to chance. A card already dealt face down is part of the current state but hidden.",
        "A cutoff just after a capture can miss a forced recapture. Quiescence search extends volatile lines until they settle.",
        "Alpha-beta with the same leaves and evaluation returns the same value as minimax, so pruning alone does not fix the horizon effect."
      ],
      "hint": [
        "Distinguish an unknown future outcome from an unobserved current fact. Would pruning change the depth of the recapture?"
      ]
    },
    "M08-Q1": {
      "prompt": "A MIN node receives α = 5 and β = +∞. Its leaf children are visited in order 8, 5, 2. Check α ≥ β after every child.\n\nSelect all true statements about this alpha-beta trace.",
      "options": [
        "MIN cuts after inspecting the first two leaves.",
        "The cutoff leaves one terminal value uninspected.",
        "The event is a β-cut because MIN lowered β.",
        "Changing the leaf order to 2, 5, 8 would save one more inspection."
      ],
      "steps": [
        "After 8, β = 8 and the interval remains open. After 5, β = 5 equals α, so MIN stops.",
        "The last leaf, 2, is skipped. There is one interval collapse and one skipped leaf.",
        "This is an α-cut: MAX’s existing alternative of 5 is enough to reject the branch.",
        "With 2 first, β falls below α immediately and two leaves are skipped. The order changes work, not the root minimax value."
      ],
      "hint": [
        "Record the running minimum after each inspected leaf. Name the cut by the opposing bound."
      ],
      "trap": "The bound a node updates is not the bound its cut is named after."
    },
    "M08-Q2": {
      "prompt": "A MIN node enters with α = 5 and β = +∞. Its only child returns 5. The implementation tests α ≥ β after every child, including the last.\n\nFor this node alone, how many interval collapses and skipped children do you count, and which cutoff is recorded?",
      "options": [
        "1 collapse · 0 skipped · β-cut",
        "0 collapses · 0 skipped · no cut",
        "1 collapse · 1 skipped · α-cut",
        "1 collapse · 0 skipped · α-cut"
      ],
      "steps": [
        "MIN sets β = min(+∞, 5) = 5.",
        "Now α = β = 5. The test succeeds even on the last child, so count one collapse.",
        "At MIN this is an α-cut. The only child has already been visited, so zero children are skipped."
      ],
      "hint": [
        "Make separate tally columns for successful cutoff tests and unvisited children."
      ]
    },
    "M09-EX02": {
      "prompt": "In pure iterative SSS*, a MAX node P has three terminal children L, M and N. The head entry (L, SOLVED, 7) is popped. Entries for M and N are still in OPEN.\n\nWhat happens to this part of OPEN next?",
      "options": [
        "Insert the next sibling as LIVE; keep the other entries.",
        "Reinsert L as SOLVED; keep the other entries.",
        "Insert P as SOLVED; keep both sibling entries.",
        "Insert P as SOLVED; purge both sibling entries."
      ],
      "steps": [
        "The entry was already SOLVED. Evaluating a LIVE leaf again is not the next operation.",
        "Since P is MAX, L is on a MIN level. The SOLVED MIN-level rule (Γ4) backs 7 up to P.",
        "Remove the outstanding descendants of P. The siblings are purged from OPEN, not popped for evaluation."
      ],
      "hint": [
        "Use the alternating level of L and its current status. Is L still LIVE?"
      ]
    },
    "M09-EX05": {
      "prompt": "In a finite deterministic game tree, a fixed MAX strategy leaves three terminal payoffs possible: 3, 6 and 9, all measured for MAX. One particular fixed MIN strategy leads to 6.\n\nHow many leaves are in the intersection of these two strategies? What value does this MAX strategy guarantee against optimal MIN play?",
      "options": [
        "1 leaf · value 6",
        "1 leaf · value 9",
        "3 leaves · value 3",
        "1 leaf · value 3"
      ],
      "steps": [
        "MAX has fixed one move wherever it acts. MIN’s fixed replies now determine a single play, ending at 6.",
        "For the value guaranteed by MAX’s strategy, allow MIN to choose its best response instead.",
        "MIN can force the smallest payoff: min(3, 6, 9) = 3. The selected play and the guaranteed payoff are different quantities."
      ],
      "hint": [
        "First fix both players’ moves. Then keep MAX fixed and allow MIN to change its replies."
      ]
    },
    "M09-Q1": {
      "prompt": "In SSS*, a MAX root has two MIN children. Each MIN node has two terminal replies. Start with the leftmost reply wherever a reply must be chosen.\n\nWhich branches does the initial cluster of MAX strategies retain, and what kind of bound does its h give?",
      "options": [
        "One MAX child, both MIN replies · upper bound",
        "One MAX child, both MIN replies · lower bound",
        "Both MAX children, leftmost MIN reply each · lower bound",
        "Both MAX children, leftmost MIN reply each · upper bound"
      ],
      "steps": [
        "A fixed MAX strategy chooses one move at MAX and must face every MIN reply. The initial cluster instead keeps both MAX choices and just the leftmost reply at each MIN node.",
        "Considering only one MIN reply may miss a worse outcome for MAX. Adding more replies can lower the minimum, not raise it.",
        "The cluster’s h is therefore an upper bound for the represented MAX strategies."
      ],
      "hint": [
        "Compare fixing a move for MAX with fixing one reply for MIN."
      ]
    },
    "M10-EX10": {
      "prompt": "Initially C is on A, A and B are on the table and one arm is empty. The goal is A on B and B on C. Count Pickup, Putdown, Stack and Unstack as one action each.\n\nFor linear planning, finish each subgoal before the next and put obstructions on the table. GSP additionally rechecks the compound goal after each pass, repairing undone facts in the original order.\n\n• I. Solving each goal once and discarding the compound goal fails here.\n• II. GSP takes 10 actions A-on-B first, but only 6 B-on-C first.\n• III. Breadth-first forward state-space search can find an optimal 6-action plan.\n• IV. Backward state-space search with consistency checks can find a 6-action plan.\n\nWhich claims are true?",
      "options": [
        "I and IV only",
        "I, III and IV only",
        "III and IV only",
        "I, II, III and IV"
      ],
      "steps": [
        "Achieving A on B first blocks the next move of B. Achieving B on C first leaves A under C. Discarding the compound goal misses these interactions.",
        "With rechecks, A-first takes 4 + 4 + 2 = 10 actions. B-first takes 2 to stack B, 6 to clear A and stack it on B, then 4 + 2 to restore both goals: 14.",
        "An interleaved solution is Unstack(C,A), Putdown(C), Pickup(B), Stack(B,C), Pickup(A), Stack(A,B). Each block must be lifted and placed, so six is minimal.",
        "Breadth-first forward search can find that shortest plan. Regressing the same valid sequence in reverse gives a feasible backward route."
      ],
      "hint": [
        "After stacking B on C, check what now sits above A. Which actions must be undone?"
      ]
    },
    "M10-Q5": {
      "prompt": "Initially C is on A, A and B are on the table and the arm is empty. Goal Stack Planning tries on(A,B) first, then on(B,C).\n\nFinish one subgoal before starting the next. Put obstructions on the table. Count each Pickup, Putdown, Stack or Unstack as one action. After each pass check the whole goal and repair any undone fact.\n\nHow many actions and end-of-pass checks are needed, including the successful check?",
      "options": [
        "8 actions · 1 full-goal check",
        "10 actions · 2 full-goal checks",
        "6 actions · 1 full-goal check",
        "12 actions · 2 full-goal checks"
      ],
      "steps": [
        "Clear A by unstacking C and putting it down. Pick up A and stack it on B: 4 actions.",
        "Clear B by unstacking A and putting it down. Pick up B and stack it on C: 4 more.",
        "First full check: B is on C, but A is on the table. Pick up A and stack it on B: 2 more.",
        "The second full check succeeds. Total = 4 + 4 + 2 = 10. The six-action interleaving would require a different order."
      ],
      "hint": [
        "Draw the stacks after each subgoal. On the next pass, what still needs repair?"
      ]
    },
    "M11-EX07": {
      "options": [
        "Repeated action instances can create distinct partial plans.",
        "Plans reaching the same world state share one POP search node.",
        "The number of possible actions bounds the number of plan steps.",
        "Two instances of the same action induce an ordering cycle."
      ],
      "steps": [
        "POP nodes describe partial plans including action instances, ordering constraints and links.",
        "Pickup(A), Putdown(A) returns to the same configuration, yet appending another such pair creates new action instances.",
        "There is no fixed upper bound on the number of instances. Finite configurations alone therefore do not prove that failure search terminates."
      ],
      "hint": [
        "Do two plans that reach the same physical state necessarily contain the same steps?"
      ]
    },
    "M11-Q2": {
      "prompt": "In a partial-order plan, A supplies p to C via a causal link. B requires q, but no action has been linked to that requirement. D deletes q. A0 and A∞ are the dummy start and finish actions.\n\nWhich statement is FALSE?",
      "options": [
        "C may consume p and delete it as an effect.",
        "D already threatens the open condition (B, q).",
        "A0 and A∞ add no real-action layers to the makespan.",
        "A0 can supply initial facts; A∞ requires the final goals."
      ],
      "steps": [
        "A causal link protects p between its producer and consumer. C needs p before its effects, so C may delete p itself.",
        "B still needs q, but no producer has been chosen. There is no protected interval for D to threaten yet.",
        "Once a producer is linked to B, check whether D can occur between them.",
        "A0 and A∞ mark the initial and goal conditions. Neither counts as a real action."
      ],
      "hint": [
        "Identify the existing links and the open conditions separately."
      ]
    },
    "M12-EX02": {
      "prompt": "P0 contains onTable(A), clear(A) and armEmpty, all true together. At A1, Pickup(A) requires those facts, adds holding(A) and deletes onTable(A). NoOp(onTable(A)) requires and preserves onTable(A).\n\nThese actions are the only respective achievers of holding(A) and onTable(A) in P1. Which action mutex rules apply to the pair, and why are the two P1 facts mutex?",
      "options": [
        "Inconsistent effects and interference · negation",
        "Inconsistent effects and interference · inconsistent support",
        "Inconsistent effects and competing needs · inconsistent support",
        "Interference and competing needs · negation"
      ],
      "steps": [
        "Pickup deletes onTable(A), while persistence adds that same fact. These effects conflict.",
        "Persistence also requires onTable(A), so Pickup interferes with a precondition. No P0 facts are mutex, ruling out competing needs.",
        "The only achievers of holding(A) and onTable(A) are mutex. The facts have inconsistent support, not complementary names."
      ],
      "hint": [
        "Check the delete list against both the other action’s effects and its preconditions."
      ]
    },
    "M12-Q1": {
      "prompt": "GraphPlan builds proposition layers P0, P1, … with intervening action layers, including persistence actions. Select all true statements.",
      "options": [
        "If an action deletes p, p must be absent from the next proposition layer.",
        "The persistence action for p can be mutex with a real action.",
        "A valid, fully specified starting layer has no pair of mutex facts.",
        "Two goals may both appear at a layer without a plan achieving them together there.",
        "An unchanged proposition set alone is insufficient to establish level-off."
      ],
      "steps": [
        "A planning graph represents alternatives. A persistence action can carry p forward even when another action deletes p.",
        "That delete can make the real action and the persistence action mutex.",
        "All facts in a valid initial state hold together. Later layers combine possibilities from different plans.",
        "Check compatible support and plan extraction, not just whether the two goal names appear.",
        "Level-off also requires an unchanged proposition mutex set."
      ],
      "hint": [
        "Think about a fact supported by a No-Op and deleted by a different action at the same layer."
      ],
      "trap": "A proposition layer collects alternatives. It is not the result of executing every listed action together."
    },
    "M13-EX06": {
      "prompt": "After expanding S, AO* has three alternatives. Each child is listed as (edge cost, heuristic).\n\n• A alone: A (5, 38)\n• B and C together: B (3, 17), C (2, 25)\n• D and E together: D (2, 20), E (2, 21)\n\nWhich tip is expanded next, and what is the backed-up cost of S just before that expansion?",
      "options": [
        "C · 47",
        "A · 43",
        "B · 20",
        "E · 45"
      ],
      "steps": [
        "A alone costs 5 + 38 = 43.",
        "B and C together cost (3 + 17) + (2 + 25) = 47. D and E together cost (2 + 20) + (2 + 21) = 45.",
        "AO* marks the cheapest connector, so A is the next tip. Taking B alone for 20 would ignore its required sibling.",
        "Like A*, branch-and-bound and SSS*, AO* uses bounds to decide which partial solution to refine."
      ],
      "hint": [
        "Compute a separate total for each complete alternative."
      ]
    },
    "M13-Q1": {
      "prompt": "AO* expands S. It can solve either A alone or both B and C together. Each individual edge costs 2. The estimates are h(A) = 9, h(B) = 4, h(C) = 3.\n\nBreak equal connector costs by the alphabetically first child. What is the revised cost of S, and which connector is marked?",
      "options": [
        "9 · mark AND(B,C)",
        "11 · mark AND(B,C)",
        "9 · mark OR(A)",
        "11 · mark OR(A)"
      ],
      "steps": [
        "Via A, the estimate is 2 + 9 = 11.",
        "Via B and C, both edges must be paid: (2 + 4) + (2 + 3) = 11. Charging once for the pair would give 9.",
        "The totals tie. The stated tie-break marks the connector to A."
      ]
    },
    "M13-Q7": {
      "options": [
        "True cost via D: 10 · returned solution suboptimal",
        "True cost via D: 17 · returned solution optimal",
        "True cost via D: 8 · returned solution suboptimal",
        "True cost via D: 14 · returned solution optimal"
      ],
      "steps": [
        "The estimated route via D costs 2 + 15 = 17. That explains why it could be overlooked.",
        "Its true cost is 2 + 8 = 10. Using 8 alone omits the edge from S.",
        "Since 10 < 14, the returned solution is suboptimal. The bound failed at D even though D was never expanded."
      ],
      "prompt": "AO* marks S SOLVED via child A at cost 14. The only other alternative at S is an OR edge of cost 2 to D. D was never expanded. Its estimate was 15, but its true remaining cost is 8.\n\nWhat is the true route cost via D, and was the returned solution optimal?"
    },
    "M14-EX02": {
      "prompt": "Start with Overload in working memory. The rules are Overload ⇒ Alert and Alert ⇒ Ticket. One eligible instance fires per cycle. A fired instance cannot repeat on the same facts. There are no other rules or changes.\n\nTo derive all consequences of incoming facts, which chaining direction fits, and after which firing cycle are there no eligible instances left?",
      "options": [
        "Forward · stop after cycle 2",
        "Forward · stop after cycle 1",
        "Backward · stop after cycle 2",
        "Backward · stop after cycle 1"
      ],
      "steps": [
        "The task starts with incoming facts and asks for all consequences, so use forward chaining.",
        "Cycle 1 adds Alert. A newly eligible rule can now fire, even though the original instance cannot repeat.",
        "Cycle 2 adds Ticket. No eligible instance remains, so the system halts with facts still in memory."
      ],
      "hint": [
        "Write the facts after each firing, then check for newly eligible matches."
      ],
      "trap": "An empty conflict set is different from an empty working memory."
    },
    "M14-EX05": {
      "options": [
        "Eva 3 · Anil 4",
        "Eva 4 · Anil 4",
        "Eva 4 · Anil 5",
        "Eva 4 · Anil 3"
      ],
      "steps": [
        "The first pattern matched Eva, so r is bound to 3. The second matched Anil with r2 = 4.",
        "The first update writes r + 1 = 4 to Eva.",
        "The second writes the original r = 3 to Anil. Updating Eva did not change the binding for this firing."
      ],
      "hint": [
        "Write the binding for r before either update. What do the numbers 1 and 2 refer to?"
      ],
      "prompt": "A rule matches two students with equal scores. The first pattern binds Eva’s rank to r = 3. The second binds Anil’s rank to r2 = 4. The right-hand side runs these updates in one firing:\n\n• modify 1: set rank to r + 1\n• modify 2: set rank to r\n\nWhat ranks do Eva and Anil have after the firing?"
    },
    "M14-Q1": {
      "prompt": "A system has rules D ⇒ X, (B AND C) ⇒ X, and E ⇒ Y. Testing an unknown premise costs money. The only query is whether X follows.\n\nWhich strategy starts from that query, and what condition at the leaves would prove X?",
      "options": [
        "Backward · D OR (B AND C)",
        "Forward · D OR (B AND C)",
        "Backward · D AND (B OR C)",
        "Forward · D AND (B OR C)"
      ],
      "steps": [
        "Start from X and find rules concluding X. This is backward chaining.",
        "Either rule is sufficient, so the rule alternatives form an OR.",
        "The second rule needs both B and C. If D is already known true, no test for B or C is needed."
      ],
      "hint": [
        "Distinguish alternative rules from multiple premises within one rule."
      ],
      "trap": "Do not pay for E: it cannot contribute to a proof of X."
    },
    "M14-Q2": {
      "prompt": "Two Rete rules share the conditions Device(x) and Reading(x,t) with t > 30. They have different conclusions. Device(A), Device(B) and Reading(A,35) are already in memory. Reading(B,32) arrives.\n\nWhich statements about matching are true? Select all that apply.",
      "options": [
        "The two rules can share the test that selects high temperatures.",
        "Adding a reading for B need not recompute the existing match for A.",
        "An alpha test can reject a reading of 25 before joining it to a device.",
        "The beta join must check that the two input records name the same device."
      ],
      "steps": [
        "Both rules test the same reading condition, so a shared path can filter once.",
        "Stored matches allow a new reading to be processed incrementally without rematching unaffected records.",
        "The temperature threshold is local to a single reading. It is an alpha test.",
        "Equality of device IDs compares bindings across records. It belongs in the beta join."
      ],
      "hint": [
        "Separate tests on one record from tests that need values from two records."
      ],
      "trap": "Path sharing saves work across rules. Stored partial matches save work across cycles."
    },
    "M14-Q7": {
      "prompt": "A Rete network has the following five matches in its conflict set:\n\n• R1(201,202)\n• R1(203,204)\n• R1(203,206)\n• R2(203,206)\n• R3(203,205,206)\n\nWorking-memory element 206 is deleted. Nothing else changes. Before any further conflict filtering, how does Rete update the matches, and how many remain?",
      "options": [
        "Incremental retraction · 2 remain",
        "Incremental retraction · 1 remains",
        "Full rematch · 2 remain",
        "Full rematch · 1 remains"
      ],
      "steps": [
        "Cross out R1(203,206), R2(203,206) and R3(203,205,206). Each depends on 206.",
        "R1(201,202) and R1(203,204) survive. Sharing 203 with a removed match is not a reason to remove a tuple.",
        "Rete propagates a deletion through the stored matches. It does not rebuild the entire network."
      ],
      "hint": [
        "Mark each tuple that actually contains the deleted identifier."
      ]
    },
    "M15-EX03": {
      "prompt": "AC-3 is processing its last queued arc, X → Y. The only constraints are X = Y and X = Z. Domains are X: {1,2}, Y: {2}, Z: {1,2}.\n\nRevise(X,Y) removes 1 from X. Using the AC-3 rule that skips the immediate reverse arc, which arcs go back on the empty queue?",
      "options": [
        "Requeue Y → X only.",
        "Requeue Y → X and Z → X.",
        "Requeue Z → X only.",
        "Requeue X → Z only."
      ],
      "steps": [
        "Before deletion, X = 1 had no support in Y. It therefore supplied no support to Y either.",
        "But Z = 1 relied on X = 1 because Z must equal X. That support just disappeared.",
        "Revising Z → X checks Z against the smaller domain of X. Reversing the arrow would check the wrong domain."
      ],
      "hint": [
        "Which neighbor could have been relying on the deleted value? In Revise(U,V), whose domain can shrink?"
      ]
    },
    "M15-Q2": {
      "prompt": "A, B and C form a triangle. Each has the domain {Red, Blue}, and adjacent vertices must differ.\n\nApply arc consistency (AC) before assigning any vertex. What does AC delete, is the original network 3-consistent, and how many complete colorings exist?",
      "options": [
        "AC deletes nothing · 3-consistent · 2 solutions",
        "AC deletes nothing · not 3-consistent · 0 solutions",
        "AC empties a domain · not 3-consistent · 0 solutions",
        "AC deletes nothing · 3-consistent · 0 solutions"
      ],
      "steps": [
        "For each directed edge, Red has Blue as support and Blue has Red. Arc consistency removes nothing.",
        "Set A = Red and B = Blue. This is consistent on AB, but C cannot differ from both.",
        "Swapping the colors leaves the same obstruction. The pair cannot be extended, so 3-consistency fails and there is no solution."
      ]
    },
    "M16-EX03": {
      "prompt": "A tree CSP is a chain R — M — L rooted at R. Use the tree algorithm’s single consistency pass before assigning from the root. Revise(U,V) removes unsupported values of U.\n\nIn what order are the parent domains revised? Separately, on a satisfiable CSP, is bounded-step min-conflicts guaranteed to find a solution?",
      "options": [
        "Revise M then R · guaranteed to find a solution",
        "Revise R then M · guaranteed to find a solution",
        "Revise M then R · can miss a solution",
        "Revise R then M · can miss a solution"
      ],
      "steps": [
        "Work from the leaf up: first Revise(M,L), then Revise(R,M). The updated M domain must be ready when R is checked.",
        "If all domains survive, assign R, then M, then L. For a tree this can be done without backtracking in O(nd²) overall.",
        "Min-conflicts instead repairs a complete assignment. A finite step budget may run out even when a solution exists."
      ],
      "hint": [
        "Which domain must already be updated when the root is checked? Distinguish having a complete assignment from having a solution."
      ]
    },
    "M16-Q2": {
      "options": [
        "X2 · eliminate fewer neighbor values",
        "X4 · eliminate more neighbor values",
        "X3 · eliminate fewer neighbor values",
        "X3 · eliminate more neighbor values"
      ],
      "steps": [
        "X2, X3 and X5 each have two values. X4 has three, so it loses the MRV comparison.",
        "Count only unassigned neighbors: X2 has 2, X3 has 3 and X5 has 2. Choose X3.",
        "For value ordering, least-constraining value prefers the smaller loss of options. Unlike MRV, it aims to leave more choices open."
      ]
    },
    "MOCK1-Q23": {
      "prompt": "A binary CSP has X, Y and Z, each with domain {0,1}. The constraints are X = Y, Y = Z and X ≠ Z. Count each constraint in both directions.\n\nHow many directed arcs initially have support for every value in their source domain? How many complete assignments satisfy all three constraints?",
      "options": [
        "4 directed arcs · 2 complete assignments",
        "6 directed arcs · 0 complete assignments",
        "4 directed arcs · 0 complete assignments",
        "6 directed arcs · 2 complete assignments"
      ],
      "steps": [
        "X = Y and Y = Z each contribute two directed arcs with support for both values. X ≠ Z also has both directions supported when checked alone.",
        "That gives six supported arcs, not four. The two equalities force X = Z, contradicting X ≠ Z.",
        "This network is arc-consistent but has no solution."
      ],
      "hint": [
        "Test each direction using only its own constraint. Then combine all three constraints."
      ],
      "trap": "A value supporting one arc need not agree with the choices made for another arc."
    },
    "trap-19": {
      "prompt": "In a one-arm goal-stack plan, the compound goal is {on(A,B), on(B,C)}. After eight actions, B is on C, A is on the table, A and B are clear and the arm is empty. The planner retains and rechecks the compound goal.\n\nHow many additional Pickup, Putdown, Stack or Unstack actions are needed for the shortest repair, and how many actions does this run take in total?",
      "options": [
        "2 more · 10 total",
        "4 more · 12 total",
        "0 more · 8 total",
        "6 more · 14 total"
      ],
      "steps": [
        "B on C is true. A on B was undone, so the retained compound goal fails its first check.",
        "A and B are clear. Pickup(A) and Stack(A,B) repair the missing fact without disturbing B on C.",
        "This run takes 8 + 2 = 10 actions. Six is possible with a different interleaved plan, not by erasing actions already taken."
      ],
      "hint": [
        "Compare the current facts with each conjunct. Which blocks still need to move?"
      ]
    },
    "trap-20": {
      "prompt": "Two robot arms share a Blocks World. Stack(r2,C,A) requires only holding(r2,C) and clear(A). Block A must not serve as a support while r1 holds it. No additional preconditions may be added.\n\nWhich actions by r1 must delete clear(A) to enforce this rule: Pickup(r1,A) from the table, Unstack(r1,A,Y) from another block, both or neither?",
      "options": [
        "Both Pickup and Unstack",
        "Neither Pickup nor Unstack",
        "Pickup only",
        "Unstack only"
      ],
      "steps": [
        "If r2 holds C, its Stack action checks holding(r2,C) and clear(A). It does not check armEmpty(r1).",
        "Either Pickup or Unstack can leave A in r1’s grip. Leaving clear(A) true in either case would permit an unintended stack onto a held block.",
        "Delete clear(A) on both ways of lifting A. Restore it when A is placed."
      ],
      "hint": [
        "List the preconditions checked by r2 after each way r1 can acquire A."
      ]
    },
    "trap-23": {
      "prompt": "A one-arm planning graph starts at P0 with A and B both clear and on the table, and the arm empty. Pickup(A) and Pickup(B) each require and delete armEmpty. They are the only ways to add holding(A) and holding(B) respectively in P1.\n\nClassify the pair onTable(A), onTable(B) in P0 and the pair holding(A), holding(B) in P1.",
      "options": [
        "P0: mutex · P1: mutex",
        "P0: compatible · P1: compatible",
        "P0: compatible · P1: mutex",
        "P0: mutex · P1: compatible"
      ],
      "steps": [
        "The two onTable facts hold together in the given initial state. Neither requires an earlier placement action in the graph.",
        "The two Pickup actions both need armEmpty and each deletes it. They interfere.",
        "The only supports for the two holding facts are therefore mutex. Both facts appear in P1, but they cannot hold together."
      ],
      "hint": [
        "Are you testing whether facts can coexist or whether actions can execute together?"
      ]
    },
    "trap-27": {
      "prompt": "A Waltz line-labeling problem asks for a consistent labeling of a drawing fragment using the supplied junction catalog.\n\n• L uses legal entries everywhere and agrees on every shared edge, but looks like part of a floating object.\n• M looks physically stable and uses legal entries at each junction, but one shared edge is labeled convex at one end and concave at the other.\n\nWhich labelings satisfy the task?",
      "options": [
        "Reject both labelings.",
        "Accept L only.",
        "Accept both labelings.",
        "Accept M only."
      ],
      "steps": [
        "L satisfies every specified junction and shared-edge constraint. The fragment need not be a complete unsupported solid.",
        "M assigns incompatible types to one shared edge. Locally legal junctions do not make the global assignment valid.",
        "Check the printed constraints before applying assumptions about an unseen scene."
      ],
      "hint": [
        "Check each junction, then compare both ends of each shared edge."
      ]
    },
    "trap-28": {
      "prompt": "In a Waltz drawing, a vertical stem descending from above ends against a continuous horizontal bar. There is no black dot at the T. The foreground surface lies below the bar. Use the solid-on-the-right arrow convention.\n\nDoes the T catalog apply, and what does it imply for the bar?",
      "options": [
        "No T constraint · retain both bar directions",
        "T constraint · arrow points to the right",
        "No T constraint · retain convex and concave labels",
        "T constraint · arrow points to the left"
      ],
      "steps": [
        "The missing dot means that the apparent contact is a virtual junction, not that its catalog restriction disappears.",
        "The continuous bar is the occluding edge. Follow it so that the foreground is on your right.",
        "Walking to the right along a horizontal line puts the lower region on your right. The arrow therefore points right."
      ],
      "hint": [
        "Imagine walking along the bar in each direction. Which side contains the foreground?"
      ]
    },
    "trap-32": {
      "prompt": "A matching diagram has exactly two allowed A–B edges: (a1,b1) and (a2,b2). Variable C has values c1 and c2. Value c1 connects to a1 and b1 only. Value c2 connects to a2 and b2 only.\n\nFor the 3-consistency check from A–B to C, which allowed pairs can be extended to C?",
      "options": [
        "Both pairs extend to C.",
        "Neither pair extends to C.",
        "Only (a1,b1) extends to C.",
        "Only (a2,b2) extends to C."
      ],
      "steps": [
        "For (a1,b1), c1 completes the triangle since it is adjacent to both endpoints.",
        "For (a2,b2), c2 completes the other triangle.",
        "The test asks for some common neighbor for each pair. The witness may depend on the pair. This checks the specified direction only."
      ],
      "hint": [
        "For each edge separately, intersect the two endpoints’ sets of neighbors in C."
      ]
    },
    "trap-6": {
      "prompt": "BFS stores these (node, parent) pairs: (S, nil), (P, S), (T, S), (Q, P), (R, Q), (G, R).\n\nThe exam asks for the path from S to G. Format example: A,B,C (no spaces or brackets). Which entry should you submit?",
      "options": [
        "P,Q,R",
        "S,P,Q,R,G",
        "G,R,Q,P,S",
        "S,P,Q,R"
      ],
      "steps": [
        "Trace parents from G: G, R, Q, P, S.",
        "Reverse that chain for a start-to-goal path. Include both S and G.",
        "The example specifies separators, not a three-node limit. Enter S,P,Q,R,G."
      ],
      "hint": [
        "Follow parent links, not expansion order. Check the requested direction."
      ]
    },
    "trap-8": {
      "prompt": "A width-2 beam maximizes score and replaces the beam each round. One seed lies in each of two basins. The basin containing the global optimum G produces successors scoring 6 and 5. The other produces 9 and 8. No moves cross between basins.\n\nWhich scores survive the first round, and can this beam still reach G?",
      "options": [
        "9 and 8 · G’s basin is lost",
        "9 and 6 · G’s basin survives",
        "8 and 6 · G’s basin survives",
        "9 and 8 · G’s basin survives"
      ],
      "steps": [
        "Combine all four successors and rank them: 9, 8, 6, 5.",
        "Both available slots go to the second basin. Beam search does not reserve one slot per starting state.",
        "With no moves between basins, the search cannot return to G’s basin. Seeding every basin did not guarantee success."
      ],
      "hint": [
        "Does selection compare successors per parent or across the whole beam?"
      ]
    }
  };
  for (const [id, revision] of Object.entries(revisions)) {
    window.STANDALONE[id] = { ...window.STANDALONE[id], ...revision };
  }
})();
