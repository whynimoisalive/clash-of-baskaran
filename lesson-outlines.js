// Each group is a heading followed by independent revision points.
window.lessonOutlines = {
  M01: [
    ["Model the problem",
      "A state describes one possible situation. A move connects two states.",
      "Specify the state format, Start, MoveGen and GoalTest.",
      "Generate neighbours as needed. Even the 8-puzzle has 9! = 362,880 arrangements.",
      "Planning: return the moves, as in a water-jug puzzle.",
      "Configuration: return a valid arrangement, as in N-Queens."],
    ["Trace OPEN and CLOSED",
      "Keep each node with its parent so you can recover the path.",
      "Take the head of OPEN. Test for the goal before adding anything to CLOSED.",
      "Put each expanded node at the left of CLOSED. Read it in reverse expansion order.",
      "RemoveSeen checks both lists when children are generated. This can change a DFS path."],
    ["Choose a search",
      "BFS explores by depth. Its frontier can grow to $O(b^d)$ nodes.",
      "DFID repeats DFS at limits 0, 1, 2, … and finds a shallowest goal.",
      "For branching factor b > 1, DFID takes $O(b^d)$ time and $O(bd)$ space.",
      "For reversible moves and a known goal, search from both ends. Balanced frontiers cost about $O(b^{d/2})$ each."]
  ],
  M02: [
    ["Score one candidate",
      "For Sudoku, SAT or N-Queens, evaluate the current arrangement rather than the route to it.",
      "Basic hill climbing keeps the current state instead of a full frontier.",
      "Simple hill climbing takes the first better neighbour. Steepest ascent takes the best one.",
      "Hill climbing exploits improvements. A random walk explores without preferring improvements."],
    ["Recognise why progress stops",
      "Local optimum: every neighbour is worse, but a better state exists elsewhere.",
      "Plateau: nearby scores are equal. A shoulder is a flat stretch with an uphill exit.",
      "Ridge: the useful direction may require changing several variables together."],
    ["Escape a local optimum",
      "Restart from another state to try a different basin.",
      "In VND, try larger moves after failure. Reset to MoveGen₁ after any improvement.",
      "Beam search keeps at most β candidates per layer. Even a good basin can be dropped.",
      "Tabu tenure temporarily blocks recent changes, so you can move downhill without immediately cycling back.",
      "In the September 2026 version, check aspiration on line 8 before the allowed move on line 10."]
  ],
  M03: [
    ["Simulated annealing · one candidate",
      "Accept improvements. For a loss of magnitude L, accept with probability $e^{-L/T}$.",
      "At high temperature, even worse moves are likely. This helps cross valleys.",
      "Lower the temperature over successive epochs. As T approaches zero, worse moves become rare."],
    ["Genetic algorithms · a population",
      "Selection gives fitter candidates more chances to become parents.",
      "Crossover combines pieces of two parents. Short, low-order patterns are called building blocks.",
      "Mutation introduces variation and can prevent the whole population becoming alike.",
      "For TSP, ordinary crossover can repeat cities. Use order crossover or ordinal encoding."],
    ["Ant colonies · shared trails",
      "Stigmergy means ants communicate indirectly by leaving pheromone on edges.",
      "Edge weight combines trail strength and visibility: $\\tau^\\alpha \\eta^\\beta$, where $\\eta=1/d$.",
      "Evaporation keeps a fraction $1-\\rho$ of the old trail.",
      "Each ant adds $Q/L_m$ to its tour edges. A shorter tour leaves a stronger trail."]
  ],
  M04: [
    ["Read a frontier entry",
      "g is the exact cost paid from Start. h estimates the cheapest remaining cost.",
      "Greedy best-first uses h alone. It can switch branches and miss the cheapest route.",
      "Uniform-cost search uses g alone. With positive costs it finds a cheapest route.",
      "A* combines the two: $f(n)=g(n)+h(n)$."],
    ["Check the heuristic",
      "Admissible means $0 \\le h(n) \\le h^*(n)$ at every node. The star denotes the true remaining cost.",
      "Use edge labels for path costs. Use geometry only for the estimate unless the question says otherwise.",
      "Between two admissible estimates, the larger one at every node is more informative.",
      "With positive costs on a finite graph and correct cost updates, admissible A* finds an optimal path."],
    ["Handle a cheaper route",
      "A non-consistent heuristic can lead to a cheaper route to a CLOSED node.",
      "In course Graph-A*, update its parent and g in place. Do not reopen it.",
      "Run PropagateImprovement down its descendants to update affected costs on OPEN."]
  ],
  M05: [
    ["Check whether a tour exists",
      "Visit every city exactly once, then return to the start.",
      "On a complete symmetric graph, fixing the start and ignoring reversal leaves $(n-1)!/2$ tours for n ≥ 3.",
      "A bipartite tour must alternate colours. Unequal colour counts rule it out.",
      "Example: an even D gives an odd number of vertices on a D × D grid of squares: $(D+1)^2$."],
    ["Estimate the cheapest possible tour",
      "Outgoing edges: sum each city’s cheapest outgoing cost.",
      "Degree two: sum each city’s two cheapest legal incident edges, then divide by two.",
      "Reduced matrix: add row reductions, then column reductions on the resulting matrix.",
      "1-tree: connect all but one city with an MST. Reattach that city with its two cheapest edges."],
    ["Branch and prune",
      "Branch on an edge: permanently include it (PI) or permanently exclude it (PE).",
      "Update forced edges and exclusions before computing the lower bound.",
      "Prune if the bound cannot beat the best complete tour and you need only one optimum.",
      "In best-first search, stop when the cheapest OPEN entry is a complete tour, not when one first appears."]
  ],
  M06: [
    ["Test consistency",
      "Set h(goal) = 0. For every edge, check $h(m) \\le k(m,n)+h(n)$.",
      "The estimate cannot drop by more than the cost of that step.",
      "With consistency, f never falls along a path. The first time A* pops a node, its g is optimal.",
      "Path-max raises a child’s f to at least its parent’s f. It fixes that path, not the whole graph."],
    ["Choose what to trade",
      "A* may store exponentially many nodes. Memory can run out before the search finishes.",
      "Weighted A* gives h extra influence. It may return a costlier solution.",
      "For admissible h with appropriate cost updates, weighting h by 1 + ε bounds the cost by $(1+\\varepsilon)C^*$."],
    ["Use depth-first memory",
      "IDA* repeats DFS with an increasing f limit. Keep nodes exactly on the limit.",
      "RBFS remembers the next-best alternative and backs up the cost when it leaves a subtree.",
      "DFBB holds a complete solution cost U. Prune f ≥ U when only a cheaper answer matters."]
  ],
  M07: [
    ["Decide what to keep",
      "A* stores CLOSED for duplicate checks and path recovery. A large grid can exhaust memory.",
      "IDA* and RBFS use less memory but may reach the same state by many different paths.",
      "With a consistent heuristic, SMGS can discard the interior of CLOSED."],
    ["Separate boundary from kernel",
      "Boundary: at least one neighbour is outside CLOSED. Keep the node.",
      "Kernel: every neighbour is already in CLOSED. Discard the node.",
      "On a square grid, a frontier may occupy $O(D)$ space instead of the full $O(D^2)$ area."],
    ["Recover the missing path",
      "Deleting a node also removes its parent pointer. The final cost alone cannot reconstruct the route.",
      "DC-BFHS and DCBSS save a middle layer. Later nodes remember their ancestor in that layer.",
      "When the goal is reached, recover Start → midpoint and midpoint → Goal separately."],
    ["Read the edit-distance grid",
      "Strings of lengths m and n give a grid of size (m + 1) × (n + 1).",
      "A diagonal step consumes both characters. A horizontal or vertical step introduces a gap.",
      "For k equal-length strings, the grid has $(L+1)^k$ states. Pairwise suffix costs give a sum-of-pairs lower bound."]
  ],
  M08: [
    ["Read the game tree",
      "In a zero-sum game, MAX wants a high terminal score. MIN wants a low one.",
      "Work upward from the leaves. Take the largest child value at MAX and the smallest at MIN.",
      "A MAX strategy chooses one move at MAX and covers all replies at MIN.",
      "The lowest leaf in that strategy is the score MAX can guarantee."],
    ["Carry the bounds downward",
      "Only MAX raises α. Only MIN lowers β.",
      "An α-cut happens at MIN when β ≤ α. A β-cut happens at MAX when α ≥ β.",
      "Good move ordering can reduce work from $O(b^d)$ to $O(b^{d/2})$ without changing the answer."],
    ["Count interval collapses",
      "Check α ≥ β after every child. Equality counts.",
      "Check the last child and even a node’s only child.",
      "A collapse and a skipped leaf are different counts. A final-child collapse skips nothing."]
  ],
  M09: [
    ["Understand the queue",
      "Alpha–beta explores depth first. Stockman’s SSS* chooses the most promising group of strategies first.",
      "Each OPEN entry contains a node, a LIVE or SOLVED status and an upper bound h.",
      "Keep OPEN in descending h order. The bound limits what a strategy in that group can achieve."],
    ["Follow a cluster",
      "At a LIVE MAX node, keep all moves. At a LIVE MIN node, start with the leftmost move.",
      "When a SOLVED MIN child is popped, solve its MAX parent and remove competing descendants.",
      "When a SOLVED MAX child is popped, try its next sibling or solve its MIN parent if none remain.",
      "SSS* can save leaf evaluations compared with alpha–beta, but OPEN may need $O(b^{d/2})$ space."]
  ],
  M10: [
    ["Describe the world with STRIPS",
      "Represent the state as facts with specific objects, such as On(A, B).",
      "Treat an omitted fact as false under the closed-world assumption.",
      "Preconditions say when an action is legal. Add and delete lists say what changes."],
    ["Choose a direction",
      "FSSP: progress from Start by applying legal actions.",
      "BSSP: regress from the goal to the conditions needed just before an action.",
      "GSP: stack the unmet goals, actions and preconditions. Work on the top item first."],
    ["Watch for interacting goals",
      "In the Sussman anomaly, completing one subgoal can obstruct another.",
      "You may have to interleave the actions for the two goals. Recheck the whole goal after acting."]
  ],
  M11: [
    ["Start a partial plan",
      "Plan-space search works on unfinished plans instead of complete world states.",
      "Start with dummy actions A₀ and A∞. They supply initial facts and require final goals.",
      "Least commitment means leaving independent actions unordered."],
    ["Repair one flaw at a time",
      "Open goal: find an existing action or add one to supply a missing fact.",
      "Causal link: connect the producer to the action that needs the fact.",
      "Threat: move a possible deleting action outside the protected interval.",
      "Reject an ordering that creates a cycle. Finish when no unsupported goals or threats remain."]
  ],
  M12: [
    ["Build the planning graph",
      "Alternate fact and action layers: P₀ → A₁ → P₁ → A₂ → P₂.",
      "Use a no-op to carry a fact into the next layer.",
      "A mutex link marks two facts or actions that cannot hold or occur together."],
    ["Extract a plan",
      "Start backward search when all goals appear in one layer with no pairwise mutex.",
      "Find compatible actions that achieve those goals. Regress to their preconditions.",
      "Save failed goal sets at their layers as no-goods so you can skip repeated failures."],
    ["Know when to stop",
      "Level-off requires identical fact sets and identical mutex pairs at consecutive fact layers.",
      "If extraction keeps failing after level-off and the relevant no-goods also stop changing, no plan exists."]
  ],
  M13: [
    ["Read an AND–OR graph",
      "An OR choice needs one successful alternative. An AND connector requires every linked subproblem.",
      "A solution can be a whole subgraph, not just one path.",
      "Two branches can share the same subproblem. Keep track of all its expanded parents."],
    ["Run an AO* iteration",
      "Start at the root and follow the marked best connectors.",
      "Choose one unsolved, unexpanded tip. A primitive node already has a known cost.",
      "Revise costs and SOLVED labels from children to parents, never the other way round.",
      "After a shared child changes, reconsider each expanded parent before revising their common ancestors."]
  ],
  M14: [
    ["Separate facts from rules",
      "A production rule describes what to do if its conditions match.",
      "Working memory holds the current facts. Each working memory element (WME) has a timestamp.",
      "Match rules, resolve the conflict set, then execute one rule’s right-hand side."],
    ["Reuse work in Rete",
      "Naive matching checks every combination again, even if only one fact changed.",
      "Alpha filters apply tests to one fact. Beta joins combine compatible partial matches.",
      "Share common tests across rules to avoid repeated work in the same cycle.",
      "Keep matches between cycles. Propagate additions and deletions only where they affect the result."]
  ],
  M15: [
    ["Remove choices that cannot work",
      "A variable has a finite domain. Constraints specify which values may coexist.",
      "Node consistency checks a single variable. Arc consistency checks support in a neighbour.",
      "Path consistency checks whether a consistent pair extends to a third variable.",
      "Apply these tests before or during search. Fewer remaining choices means less backtracking."],
    ["Diagnose a faulty system",
      "Compare observations with the output predicted when every component works.",
      "A conflict set contains components that cannot all be healthy given the observations.",
      "A hitting set contains at least one member of every conflict set.",
      "A minimal diagnosis is a hitting set from which no component can be removed while still hitting every conflict."]
  ],
  M16: [
    ["Turn a drawing into a CSP",
      "Variable: one junction in the drawing, including a T-junction without a corner dot.",
      "Domain: the legal entries for that junction type from the 16-entry Huffman–Clowes catalogue.",
      "Constraint: both endpoints of a shared edge must agree on its physical label."],
    ["Choose what to try",
      "MRV selects the smallest remaining domain. Break ties by degree among unassigned neighbours.",
      "LCV tries the value that leaves the most choices for neighbours.",
      "Forward checking updates nearby domains. MAC carries the consequences through further arcs."],
    ["Handle a dead end",
      "Use the conflict set to jump to the latest relevant decision instead of undoing unrelated choices.",
      "For a tree, filter domains from leaves to root, then assign from root to leaves.",
      "For a cyclic graph, fixing a suitable cutset can leave a forest of easier tree problems."]
  ]
};

// Expanded notes for compound examples that need more than sentence breaks.
window.lessonExamples = {
  "Constant-Space Greedy Search & Blocks World h1 vs h2 Terrain Design": [
    "Hill climbing discards OPEN and keeps only the current candidate.",
    "Stop when no neighbour is strictly better. This is not a goal test.",
    "In Blocks World, h₁ scores each block +1 for the right support and −1 for the wrong support.",
    "This can put A on E too soon, while E is still on F.",
    "Instead, h₂ scores a correct tower of height n by +n and an incorrect one by −n.",
    "In the lecture example, h₂ moves A to the table first and avoids the local peak."
  ],
  "TSP Savings Heuristic (n-2 Merges & Negative Savings) & 2/3-Edge Exchanges": [
    "Nearest neighbour: choose the nearest unused city. Avoid closing the tour early.",
    "Greedy: scan edges by increasing cost. Reject early cycles and degrees above two.",
    "Savings: make N − 1 trips n → a → n, each from the same base n. The initial cost is twice the sum of base distances.",
    "For each pair a < b, compute c(n,a) + c(n,b) − c(a,b). Sort from greatest saving to least.",
    "Join different tours only when both base edges still exist. Complete N − 2 merges, even if the last saving is negative.",
    "Two-city and two-edge exchanges each have C(n,2) candidate pairs. Edges directly affect cost.",
    "For a three-edge exchange, select one of C(n,3) triples. The course considers four reconnections."
  ],
  "Conway's Game of Life, Biosemiotics/Stigmergy & Dorigo's ACO Equations": [
    "Emergence: simple local rules create complex patterns, as in the Sierpinski triangle.",
    "In Conway’s Game of Life, a live cell survives with two or three live neighbours.",
    "A dead cell becomes live with exactly three live neighbours. Other cells die or stay dead.",
    "These rules produce stable blocks, oscillators and moving patterns.",
    "In Dorigo’s ant colony model, ants communicate indirectly through shared trails. This is stigmergy.",
    "Choose among unvisited cities using pheromone and inverse distance. For unit exponents, weight = τ × (1/d).",
    "After a tour of length L, add Q/L to each edge used. Shorter tours contribute more.",
    "New trail = (1 − ρ) × old trail + all deposits on that edge."
  ],
  "Dominance (More-Informedness) Proof Nuance: Why g1(L) <= g2(L), Not g*(L)": [
    "Suppose h₁(n) < h₂(n) ≤ h*(n) at every non-goal node. A₂ expands a subset of the nodes expanded by A₁.",
    "Induction: suppose A₁ has expanded all the ancestors A₂ expanded through depth k.",
    "Consider L at depth k + 1. A₁ has seen at least the paths to L that A₂ has seen.",
    "Therefore g₁(L) ≤ g₂(L), so g₁(L) + h₁(L) ≤ g₂(L) + h₁(L).",
    "Do not assume g₁(L) is optimal merely because L was expanded. That stronger step needs consistency."
  ],
  "CRITICAL DISTINCTION: Official Exam h-Beam Search vs. A* f-Beam Search": [
    "Assignment h-beam: rank by h and keep the best w entries. Keep duplicates from MoveGen(OPEN).",
    "This version has no CLOSED list or parent pointers.",
    "Continue only if the best new h strictly improves bestEver. In PA-3B, a tie at 50 ends the search with an empty path.",
    "Lecture f-beam: rank by g + h. Consistent f can rise with depth, so the h-beam stop rule is unsuitable.",
    "Retain w entries per layer until a goal is found. Storing the layers takes O(wd) space.",
    "The result may be suboptimal, but its cost U is an upper bound. Prune branches with a valid lower bound above U."
  ],
  "AI Game Milestones & Why Contract Bridge Remains an Open Challenge": [
    "1952: Arthur Samuel’s checkers program learned an evaluation function on the IBM 701.",
    "1997: Deep Blue beat Kasparov using roughly 8,000 evaluation features.",
    "Maven played Scrabble. TD-Gammon learned backgammon through 300,000 self-play games.",
    "2016: AlphaGo beat Lee Sedol. In 2017, AlphaGo Zero trained by self-play and beat AlphaGo 100–0.",
    "2019: Pluribus played six-player no-limit Texas hold’em, including bluffing.",
    "Bridge combines hidden cards, bidding, partner signals, deception and uncertain inference."
  ],
  "The O(b^(d/2)) Memory & Queue-Purging Caveat of SSS*": [
    "SSS* can evaluate fewer leaves, yet still require more memory and queue maintenance.",
    "OPEN stores competing clusters simultaneously, potentially $O(b^{d/2})$ terminal entries.",
    "Each update can require reordering the queue or purging descendants.",
    "Alpha–beta instead keeps a depth-first stack using $O(bd)$ space."
  ],
  "FSSP vs. BSSP: Applicability, Relevance & the 'Built-in Arrow of Time'": [
    "Forward: start from the complete state S₀. Every precondition of the chosen action must hold.",
    "Delete its negative effects, then add its positive effects. Append the action to the plan.",
    "Stop when the state satisfies all goals. Forward search may explore many irrelevant actions.",
    "Backward: begin with partial goals G. Choose an action that adds a goal and deletes none.",
    "Remove the goals it supplies, add its preconditions and put the action at the front of the plan.",
    "Stop when S₀ satisfies the regressed goals. Check consistency because regression can generate impossible requirements."
  ],
  "Partial Plan 4-Tuple <A, O, L, B> & Principle of Least Commitment": [
    "Plan-space search represents a partial plan as ⟨A, O, L, B⟩, not a sequence of world states.",
    "A: actions may have unbound variables, as in Stack(A, ?Y).",
    "O: ordering links specify which action must happen first.",
    "L: a causal link records who supplies a fact and who needs it. It also implies an ordering.",
    "B: binding constraints specify values or exclusions, such as ?X = A or ?X ≠ ?Y.",
    "Delay bindings and orderings until necessary. This flexibility helps with the Sussman anomaly."
  ],
  "Plan-Space Synonyms & Decoupling Action Selection from Scheduling": [
    "PSP, POP, non-linear planning and least-commitment planning describe the same approach here.",
    "Forward search picks the first action first. Backward search chooses the last action first.",
    "A goal stack can propose an action before scheduling the steps it needs.",
    "POP separates selecting an action from scheduling it. Any topological ordering of a valid plan works.",
    "Example: each sock must precede its own shoe. Either foot can go first.",
    "Independent actions can overlap. Real durations, such as time to boil water, add scheduling constraints."
  ],
  "Two-Stage Planning Revolution of the 1990s (Graphplan, SATPLAN, CPlan & HSP)": [
    "GraphPlan (Blum and Furst, 1995): first build the planning graph, then search inside it.",
    "The lecture compares earlier 10–20 action examples with GraphPlan examples of 100–200 actions.",
    "SATPLAN: encode a fixed plan length as SAT. Increase the length if the formula is unsatisfiable.",
    "CPlan: encode planning as a constraint satisfaction problem.",
    "Heuristic planners: estimate remaining work by solving a relaxed problem at each state."
  ],
  "AO* Algorithm Mechanics: Explicit Graph G, Futility & Forward/Backward Phases": [
    "AO* works on the explicit graph, without separate OPEN and CLOSED lists.",
    "Continue while the start is unsolved and its estimate is below the futility bound.",
    "Follow marked connectors to unexpanded live tips. Prioritise the most expensive eligible tip.",
    "Expand one tip. Discard looping children and mark primitive children solved.",
    "Begin backward revision with the modified nodes. Process the deepest one first.",
    "For each connector, add all child costs and edge costs. Mark the cheapest connector.",
    "Mark the node solved only if every child on that connector is solved.",
    "If its cost or status changes, add all expanded parents to the revision set."
  ],
  "AO* Edge-Cost Sensitivity: Overestimation (c=1) vs Underestimation (c=10) & W9 PA Tapes": [
    "Keep the same graph and initial root estimate of 21. Change only the edge cost.",
    "At c = 1, an estimate of 10 can exceed the true remaining cost of 1.",
    "Root trace: 21 → 11 → 8 → 12 → 11 → 8.",
    "AO* finishes quickly on the right at cost 8 without checking the better left branch.",
    "At c = 10, the same estimates are now lower bounds.",
    "Root trace: 21 → 29 → 44 → 33 → 53 → 59 → 66 → 70 → 69 → 70.",
    "The search switches left at 33 and right at 69. It does more work to prove optimality.",
    "Compare this example with the Week 9 assignment traces for c = 2 and c = 10."
  ],
  "Rule-Based Expert Systems: Separating Knowledge & Control, Non-Monotonicity & OPS5/R1": [
    "A production makes a move explicit: if the pattern matches, execute the action.",
    "The knowledge base stores rules. The inference engine controls which rule fires.",
    "An explanation module describes how a conclusion was reached.",
    "Examples: MYCIN and McDermott’s R1/XCON, an OPS5 system for configuring VAX computers.",
    "Adding facts to classical first-order logic does not invalidate previous conclusions.",
    "A production can instead modify or delete facts in working memory, much like a STRIPS action.",
    "Charles Forgy’s OPS5 is a Turing-complete production language that influenced SOAR."
  ],
  "Closing Synthesis: Sense-Deliberate-Act, First-Principles Search vs ML & Complexity Walls": [
    "Sense → deliberate → act: a system observes the world, chooses an action and carries it out.",
    "Mars rovers need autonomy because communication can take minutes. Cars and warehouse robots face similar real-time decisions.",
    "Search handles new situations, such as a unique bridge deal or changing traffic.",
    "Rules, past cases and trained networks reuse knowledge for recurring tasks.",
    "AlphaZero combines Monte Carlo tree search with reinforcement learning from self-play.",
    "Basic STRIPS plan existence is PSPACE-complete. Durations and preferences add further modelling challenges.",
    "First-order deduction can require very long proofs."
  ],
  "Three Forms of Reasoning (Deduction, Induction, Abduction), Epistemic Logic & Ship Boiler Puzzle": [
    "Deduction: given P and P → Q, conclude Q. The conclusion follows if both premises hold.",
    "Induction: infer a general rule from examples. A counterexample can overturn it.",
    "Abduction: observe Q and propose P as one explanation. Other causes may also fit.",
    "Epistemic logic reasons about what others know, as in the three-caps puzzle.",
    "Qualitative reasoning tracks how quantities change without needing precise numbers.",
    "Boiler example: warmer inlet water boils sooner, so steam moves through the superheater faster.",
    "Less time in the superheater can mean a lower outlet temperature."
  ],
  "State Space vs Reachable Subspace vs Search Tree": [
    "State space: all possible states in the model.",
    "Reachable subspace: states you can reach from Start.",
    "The 8-puzzle has 9! arrangements in two components. A Rubik’s Cube has 12 components.",
    "A search tree shows paths. The same state can occur on different branches.",
    "Chess and tic-tac-toe have directed moves because turns alternate."
  ],
  "Five Classical Search World Assumptions & First-Principles vs Knowledge-Based": [
    "First-principles search uses a model and tries moves.",
    "Case-based reasoning uses past experience. Machine learning uses learned parameters.",
    "Assumption 1: the world stays still while the agent decides.",
    "Assumption 2: the agent knows the whole world.",
    "Assumption 3: only one agent acts, except in adversarial games.",
    "Assumption 4: actions are deterministic and do not fail.",
    "Assumption 5: a symbolic representation is already available."
  ],
  "Configuration vs Planning, Implicit State Space, Irreversibility & Disjoint Components": [
    "Configuration: find a valid state, as in SAT, Sudoku, N-Queens or map colouring.",
    "Planning: find a sequence of moves, as in a jug puzzle, river crossing or the 8-puzzle.",
    "MoveGen defines the implicit graph. The algorithm builds a separate search tree.",
    "Moves need not be reversible. In the 8–5–3 jug problem, (3,2,3) → (0,5,3) has no direct reverse pour.",
    "The graph may be disconnected: the 8-puzzle has 2 components and a Rubik’s Cube has 12."
  ],
  "SimpleSearch 1/2/3 Evolution & Single-Line Difference Between DFS and BFS": [
    "SS1 uses OPEN alone. A cycle such as S → A → S can repeat forever.",
    "SS2 excludes CLOSED nodes but may leave duplicates on OPEN.",
    "SS3 removes neighbours already in either OPEN or CLOSED.",
    "Line 12: DFS puts new pairs before the remaining OPEN entries. BFS puts them after.",
    "Without duplicate checks, DFS can loop. BFS still finds a finite-depth goal with finite branching."
  ],
  "Exact Asymptotic Ratios N_BFS/N_DFS & Frontier Space Complexity": [
    "Assume constant branching factor b > 1 and a goal at depth d.",
    "Average DFS inspections: approximately $b^d/2$.",
    "Average BFS inspections: approximately $b^d(b+1)/(2(b-1))$.",
    "BFS to DFS ratio: $(b+1)/(b-1)$. At b = 10 this is 11/9.",
    "DFS adds b − 1 entries per level: $O(bd)$ space. You can also undo moves on one board.",
    "BFS multiplies the frontier by b each level: $O(b^d)$ space.",
    "With finite branching, BFS finds the shallowest goal. DFS can follow an infinite branch."
  ],
  "Why DFID-N Fails Shortest-Path Optimality on Graphs with Cycles": [
    "DFID-N can miss a shorter path if a node first appears at the depth limit.",
    "At limit 3, S → A → C → D puts D into CLOSED without expanding it.",
    "Later, B at depth 1 could reach D at depth 2, but RemoveSeen rejects D.",
    "This hides S → B → D → G. DFID-N finds a length-4 path on the next pass.",
    "DFID-C changes line 21 to RemoveSeen(neighbours, OPEN, []).",
    "A node in CLOSED can now be tried at a shallower depth. See Practice Problem 7."
  ],
  "previousCount === count Halting & SkipTo(parent, CLOSED, depth - 1)": [
    "Initialise the previous count to −1. Start each depth-limited pass at 0.",
    "Add the number of new pairs generated in each expansion.",
    "Stop on a solution or when the new count equals the previous count.",
    "In DFID-C, B can appear at depths 3 and 1 in CLOSED.",
    "To reconstruct the path, match both the parent and depth − 1 in SkipTo."
  ],
  "DFID Overhead Formula b/(b-1), Anytime Chess Origin & CombEx": [
    "DFID combines DFS memory with a shallowest-goal search by repeating depth-limited passes.",
    "In a full b-ary tree with I internal nodes, the leaf count is L = (b − 1)I + 1.",
    "The visit ratio is approximately (L + I)/L ≈ b/(b − 1).",
    "For b = 10, repeated visits add about 11% work.",
    "Chess programs can use the last completed depth’s move when the clock runs out."
  ],
  "Cons (:) vs Append (++), Tuple Selectors & Auto-Grader Node Order Trap": [
    "Lists: head returns one element. Tail returns the remaining list.",
    "Tuples: first, second and third select individual fields.",
    "Cons (:) adds one element: [a,b,c] : [d,e] = [[a,b,c],d,e].",
    "Append (++) joins lists: [a,b,c] ++ [d,e] = [a,b,c,d,e].",
    "Use nodePair : CLOSED. The newest pair goes at the head."
  ],
  "Strict 3-Tier Priority: Aspiration -> Non-Worsening Allowed -> Frequency Penalty": [
    "Line 8 · Aspiration: if the best neighbour beats bestEver, take it even if tabu.",
    "Line 10 · Improvement: take the best allowed move if it is at least as good as the current state.",
    "Apply no frequency penalty in either case above.",
    "Line 12 · Diversification: use this only if every allowed move is worse.",
    "For each allowed move, subtract Penalty(F(i)) from value(i). Choose the best adjusted value."
  ],
  "Basin Footprints, 2-SAT in P vs 3-SAT NP-Complete & m/n ≈ 4.3 Phase Transition": [
    "Iterated hill climbing makes N independent starts. One start in the global optimum’s basin is enough.",
    "2-SAT has at most two literals per clause and is solvable in polynomial time.",
    "3-SAT is NP-complete.",
    "In random 3-SAT, satisfiability often drops sharply near 4.3 clauses per variable.",
    "Many deterministic solvers take longest around this transition."
  ],
  "Single Random Neighbor & Sigmoid Acceptance 1/(1 + e^(-ΔE/T)) vs Metropolis": [
    "Random walk, stochastic hill climbing and simulated annealing sample one neighbour per step.",
    "For maximisation, ΔE = neighbour score − current score.",
    "Lecture sigmoid: $P=1/(1+e^{-\\Delta E/T})$. Accept when the random draw is below P.",
    "At ΔE = 0, the sigmoid accepts with probability 0.5. Standard Metropolis accepts with probability 1.",
    "With finite positive T, the sigmoid can reject even an improvement. Check which rule the question gives."
  ],
  "Frontier Memory Scaling (Area vs Perimeter / O(b^(d/2)))": [
    "A* stores the explored area: $O(D^2)$ on the grid or $O(b^d)$ on a uniform tree.",
    "Frontier search stores a cross-section. The midpoint diagonal contains D + 1 of the $(D+1)^2$ vertices.",
    "In k dimensions, compare $O(L^{k-1})$ frontier space with $O(L^k)$ volume."
  ],
  "Needleman-Wunsch DP Recurrence & k-Sequence Admissible Heuristic": [
    "Initialise DP[i][0] = i × gap cost and DP[0][j] = j × gap cost.",
    "Diagonal: DP[i−1][j−1] + cost(X[i], Y[j]).",
    "Up: DP[i−1][j] + gap cost.",
    "Left: DP[i][j−1] + gap cost.",
    "Store the minimum of these three values in DP[i][j].",
    "For k sequences, add optimal suffix costs for all k(k−1)/2 pairs.",
    "For sum-of-pairs scoring, this supplies an admissible and consistent A* heuristic."
  ],
  "Static Evaluation Functions: Shannon Weights, Tic-Tac-Toe, Zugzwang & Poisoned Rook": [
    "A static evaluation scores a board at the search horizon. Positive values favour MAX on a −1 to +1 scale.",
    "Shannon’s material weights: king 200, queen 9, rook 5, bishop or knight 3, pawn 1.",
    "For tic-tac-toe, subtract MIN’s open winning lines from MAX’s.",
    "Position also matters: check mobility, centre control, pawn structure and king safety.",
    "Look for doubled rooks, bishop pairs, forks and pins.",
    "Zugzwang: having to move is a disadvantage, so check whose turn it is.",
    "Poisoned rook: Deep Thought took a rook, broke its eight-pawn fortress and lost a drawn position."
  ],
  "Horizon Effect & Secondary / Quiescence Search": [
    "A search stopping at depth k cannot see a loss just beyond k.",
    "Example: delaying moves with a knight push an unavoidable queen loss out of view.",
    "Run a secondary search to check whether the score falls after the cutoff.",
    "Quiescence search extends forcing sequences of checks and captures until the position settles."
  ],
  "Stockman's Dominance Theorem: SSS* Never Evaluates More Leaves Than Alpha-Beta": [
    "SSS* refines the highest-bound cluster first. Alpha–beta follows its specified move order.",
    "Weak dominance allows a tie: SSS* need not evaluate fewer leaves every time.",
    "Compare SSS* vs left-to-right alpha–beta leaf counts:",
    "Pearl Fig. 8.2: 7 vs 7. Fig. 8.6: 8 vs 12.",
    "Slide 67: 9 vs 13. Reversed alpha–beta took 10.",
    "Slide 68: 18 vs 25. Slide 110: 12 vs 20.",
    "2023 practice assignment: 7 vs 8."
  ],
  "Mid-Flight GSP Stack Reverse-Engineering (2026T2 Q16–Q17)": [
    "An empty plan means no action has executed. The current state still equals the start state.",
    "Locate the compound precondition block for action k on the downward-growing stack.",
    "A missing precondition below it was already true and popped before the first false one.",
    "The false precondition triggered the next action.",
    "Backtracking may still occur. An action on the stack does not prove its own preconditions hold."
  ],
  "Real-World AND-OR Graphs: Symbolic Integration, Towers of Hanoi, DENDRAL & Game-Tree Duality": [
    "Hanoi: move n − 1 disks aside, move disk n, then move n − 1 disks onto it.",
    "Integration: substituting x = sin y in ∫ x⁴/(1 − x²)^(5/2) dx gives ∫ tan⁴ y dy.",
    "Integration by parts creates smaller subgoals. Avoid cycles such as tan ↔ cot.",
    "Stanford’s DENDRAL and CONGEN used domain constraints to infer structures such as C₆H₁₃NO₂ and C₅H₁₂.",
    "Share identical C₂H₅ subproblems instead of copying them. Rank candidates by predicted spectra.",
    "In an alternating game tree, a MAX strategy needs one MAX move (OR) and every MIN reply (AND)."
  ],
  "Specificity (Default Reasoning & Bridge), Recency & CMU OPS5 MEA": [
    "Specificity: count the attribute tests on the rule’s left side. A specific exception can override a default.",
    "Example: birds normally fly, but penguins, injured birds and caged birds are exceptions.",
    "Bridge: a balanced hand with 15–17 points and no prior bid can override Pass with a 1NT opening.",
    "Recency: prioritise the most recent matching working memory element.",
    "In OPS5, MEA groups rules by the first condition on the left side.",
    "Use recency on that first condition, then specificity inside the selected group."
  ],
  "The Rete Algorithm: Structural Similarity (Intra-Cycle) vs Temporal Redundancy (Inter-Cycle)": [
    "Charles Forgy named Rete after the Latin word for a net in the late 1970s.",
    "Later variants include Rete 2 for large working memories, Rete 3 in Blaze Advisor and Rete-NT in OPSJ.",
    "Matching 100 rules with five patterns against 10,000 facts is expensive if repeated from scratch.",
    "Within one cycle: test a shared pattern once, such as the student header in two grading rules.",
    "Across cycles: if one of 1,200 grading instances changes, reuse the 1,199 unchanged matches.",
    "Translate added or removed facts into changes to the conflict set."
  ],
  "Rete Net Internals: Alpha Memory, Beta/1-Parent Join Nodes, +/- Tokens & Negated Patterns": [
    "The alpha network first tests the class, then attributes. Attribute order does not matter.",
    "Store a fact in alpha memory. Later matches can reference it instead of copying it.",
    "A one-parent beta node passes a match along. A join combines inputs on shared variables such as <x>.",
    "Rules attach to beta nodes. Trace the pyramid, cylinder, wand and dome example this way.",
    "A +WME adds valid matches. A −WME removes matches that are no longer valid.",
    "A negated pattern succeeds only when no working memory element matches that path."
  ],
  "Conflict Resolution in Rete, Is-A Inheritance & Rules vs Search in Games": [
    "Refractoriness: remove a fired instance from the conflict set.",
    "Recency: put rules triggered by the same incoming fact in one bucket.",
    "Specificity: add the discrimination-path lengths for all facts in the match.",
    "Examples of inheritance: square → rhombus → quadrilateral, and isosceles triangle → triangle.",
    "Four right angles alone do not establish a rectangle. An eight-sided polygon can also have four right angles.",
    "Rules can replace lookahead for familiar positions such as chess openings or king and rook versus king."
  ],
  "Waltz / Huffman-Clowes Line Labeling (Trihedral Polyhedra)": [
    "Start with a 2D drawing of a solid. In a trihedral model, three faces meet at each vertex.",
    "The basic catalogue assumes a general viewpoint and no cracks or shadows. Waltz relaxed those assumptions.",
    "Plus (+): a convex crease with both faces visible.",
    "Minus (−): a concave crease with both faces visible.",
    "Arrow (→): an occluding boundary. Walk along the arrow with the solid on your right."
  ],
  "Line Labeling as CSP & David Waltz's Propagation ('The Missing AC-2')": [
    "Each junction is a variable. Its domain contains the permitted label tuples.",
    "A shared edge imposes equality. In the cheese-wedge example, V5[1] = V6[3].",
    "Arc consistency leaves V4 with {+++, −−−}: a convex cube or a concave corner.",
    "Waltz added cracks, shadows and vertices with more than three edges, such as a pyramid apex.",
    "The catalogue grew from four edge labels to over 50 and from 18 vertex tuples to thousands.",
    "Propagate restrictions between adjacent vertices to eliminate unsupported labels.",
    "The lecture example narrows over 80 combinations to one or two and separates object edges from cracks and shadows."
  ]
};
