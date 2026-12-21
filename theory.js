// Short, course-specific revision notes. Full explanations stay in the curriculum.
window.theoryPointers = {
  M01: {
    idea: "Search starts with a state. The rule for picking the next state determines which path you find.",
    terms: [
      ["State vs path", "In N-Queens you need a valid board. In the 8-puzzle you need the moves that get you there."],
      ["OPEN vs CLOSED", "OPEN holds nodes waiting to be explored. CLOSED holds nodes already expanded."],
      ["BFS vs DFS", "BFS explores level by level and finds a path with the fewest moves. DFS follows one branch deeply and may find a longer path first."],
      ["DFID", "Run depth-limited DFS with limits 0, 1, 2, … to find a shallowest goal with less memory than BFS."]
    ],
    task: "Trace one expansion",
    steps: [
      "Take the first node from OPEN. If it passes GoalTest, stop.",
      "Put the non-goal node at the front of CLOSED. Generate its children in the given order.",
      "Remove children already in OPEN or CLOSED. Add the rest at the back for BFS or the front for DFS."
    ],
    trap: "If you expand S, then A, then find goal G, write CLOSED as [A, S]. The goal never enters CLOSED."
  },
  M02: {
    idea: "Local search improves one candidate by looking at nearby alternatives. The best nearby option may still be far from the global best.",
    terms: [
      ["Hill climbing", "Simple hill climbing takes the first improvement. Steepest ascent checks all neighbours and takes the best improvement."],
      ["Local optimum vs plateau", "At a strict local peak, every move is worse. On a plateau, nearby states have the same score."],
      ["Variable neighbourhood descent", "If one-bit flips fail, try larger moves. After an improvement, return to the first neighbourhood."],
      ["Beam search", "Keep only the best β candidates at each level. A promising branch can disappear permanently."]
    ],
    task: "Choose a tabu move",
    steps: [
      "List the neighbours and mark moves still forbidden by their tabu tenure.",
      "Check aspiration first: a tabu move that beats the best score ever seen can override the ban.",
      "Otherwise take the best allowed move, even if it is worse than the current state. Update the tabu list and best score."
    ],
    trap: "Aspiration compares against the best state ever seen. Improving only on the current state is not enough."
  },
  M03: {
    idea: "Randomness helps search escape a local optimum. Each algorithm controls that randomness differently.",
    terms: [
      ["Simulated annealing", "A high temperature makes worse moves easier to accept. Cooling gradually favours improvements."],
      ["Genetic algorithms", "Select parents by fitness, combine them by crossover and introduce variation by mutation."],
      ["Schemas", "Order counts fixed positions. Defining length measures the distance from the first fixed position to the last."],
      ["Ant colony optimisation", "Ants favour strong pheromone trails and attractive edges. Evaporation removes old information."]
    ],
    task: "Decide whether to accept a move",
    steps: [
      "Check whether the objective is to minimise cost or maximise reward. Accept improvements.",
      "For a worse move, measure the loss as a positive number. A cost increase from 8 to 11 means a loss of 3.",
      "Compute p = exp(−loss / T). Accept if the supplied random number is below p."
    ],
    trap: "A probability above 1 means the sign is wrong. For a worse move at positive temperature, the exponent must be negative."
  },
  M04: {
    idea: "A* balances what you have already paid against what you expect to pay to reach the goal.",
    terms: [
      ["g and h", "g is the path cost so far. h estimates the remaining cost. A* chooses the smallest f = g + h."],
      ["Greedy vs uniform cost", "Greedy ranks by h alone. Uniform-cost search ranks by g alone."],
      ["Admissibility", "At every node, h must be at most the true cheapest remaining cost. One overestimate breaks the guarantee."],
      ["Dominance", "Of two admissible heuristics, one dominates the other if it is at least as large everywhere."]
    ],
    task: "Compare two paths",
    steps: [
      "For A with g = 4 and h = 6, calculate f = 10. For B with g = 7 and h = 2, calculate f = 9.",
      "A* picks B first. Uniform-cost search picks A because its cost so far is smaller.",
      "If a cheaper path reaches a CLOSED node, course Graph-A* updates its parent and cost, then propagates the improvement to descendants."
    ],
    trap: "Generating a goal only puts it on OPEN. In the course A* trace, stop when the goal comes off the front."
  },
  M05: {
    idea: "A travelling salesperson tour visits every city once and returns to the start. A lower bound tells you which partial tours cannot win.",
    terms: [
      ["Lower vs upper bound", "A lower bound is an optimistic cost for a branch. A complete tour gives an upper bound on the optimum."],
      ["Degree-two bound", "In a symmetric tour, two edges touch each city. Add the two cheapest permitted edges per city, respecting forced edges, then halve the total."],
      ["Matrix reduction", "Subtract row minima first, then column minima from the reduced matrix. Add all amounts subtracted, once per row or column."],
      ["1-tree", "Remove one city, find a minimum spanning tree on the rest, then reconnect the city with its two cheapest distinct edges."]
    ],
    task: "Refine a branch",
    steps: [
      "Mark the selected edge as included in one branch and excluded in the other.",
      "Apply degree constraints and forbid premature cycles. Repeat until no edge changes status.",
      "Recompute the bound. If it cannot beat your best tour, prune the branch when looking for a strictly cheaper tour."
    ],
    trap: "In the symmetric bound, each edge contributes at both endpoints. A sum of 48 gives a bound of 24, not 48."
  },
  M06: {
    idea: "When A* runs out of memory, you can repeat a depth-first search or remember the cost of the best alternative.",
    terms: [
      ["Consistency", "Across each edge, h at the parent cannot exceed the edge cost plus h at the child. This keeps f from falling along a path."],
      ["Weighted A*", "Giving h more weight can favour speed over optimality. Check which weight convention the question uses."],
      ["RBFS", "Follow the best child until it exceeds the smaller of the inherited limit and the next-best alternative. Save its revised cost."],
      ["Depth-first branch and bound", "Keep the cost of the best complete solution. Discard paths whose lower bound cannot improve it."]
    ],
    task: "Set the next IDA* threshold",
    steps: [
      "Start with the root’s f as the threshold. Run DFS, cutting off only nodes above it.",
      "Record the smallest f that exceeded the threshold during the entire pass.",
      "If the limit was 8 and the cutoffs were 12, 11 and 15, restart with 11."
    ],
    trap: "IDA* still explores f equal to the threshold. A branch-and-bound search seeking a strictly cheaper solution can prune equality."
  },
  M07: {
    idea: "You can find a path’s cost without storing every node. Recovering the actual path takes an extra step.",
    terms: [
      ["Boundary", "A CLOSED node stays on the boundary if even one neighbour is outside CLOSED."],
      ["Kernel", "All neighbours are in CLOSED. With a consistent heuristic, sparse memory graph search can discard these interior nodes."],
      ["Divide and conquer", "Save a midpoint on the solution path. Reconstruct the two halves separately to recover missing parent links."],
      ["Sequence alignment", "Each grid position records how much of each sequence you have consumed. The cheapest path gives the minimum alignment cost."]
    ],
    task: "Fill one alignment cell",
    steps: [
      "Initialise the first row and column with the cost of successive gaps.",
      "Compare three routes: diagonal plus match or substitution cost, above plus gap cost, and left plus gap cost.",
      "Write the smallest total. Keep the winning direction if you need to reconstruct the alignment."
    ],
    trap: "A node is not in the kernel just because its parent is CLOSED. Check every neighbour, including nodes still in OPEN."
  },
  M08: {
    idea: "Minimax asks what MAX can guarantee against the best possible reply from MIN.",
    terms: [
      ["MAX vs MIN", "MAX keeps the largest child value. MIN keeps the smallest. Evaluate the tree from the leaves upward."],
      ["Strategy", "Choose one move at each MAX node and cover every possible MIN response."],
      ["Alpha and beta", "α is the lower bound MAX can secure. β is the upper bound MIN can enforce."],
      ["Move order", "Trying strong moves first can save work. It does not change the root’s minimax value."]
    ],
    task: "Trace an alpha–beta cutoff",
    steps: [
      "Carry the parent’s bounds into the child. At the root, start with α = −∞ and β = +∞ unless given other bounds.",
      "After each child, raise α at MAX or lower β at MIN.",
      "Stop examining siblings when α ≥ β. At MIN this is an α-cut; at MAX it is a β-cut."
    ],
    trap: "Count a bound collapse even on the last child if asked for collapses. It may prune zero remaining children."
  },
  M09: {
    idea: "SSS* tests the most promising group of game strategies first. OPEN tells you which entry to process next.",
    terms: [
      ["Cluster", "Keep every branch at MAX but only one at MIN. A single MAX strategy makes the opposite choices."],
      ["LIVE vs SOLVED", "LIVE means the entry still needs exploration. SOLVED means its result is ready to process when popped."],
      ["Priority", "Remove the highest merit h first. Break ties in left-to-right depth-first order."]
    ],
    task: "Process one OPEN entry",
    steps: [
      "For a LIVE internal node, insert all children at MAX or just the first child at MIN. Pass on h.",
      "For a LIVE leaf, reinsert it as SOLVED with the smaller of h and its evaluation.",
      "A popped SOLVED MIN child solves its MAX parent. Purge the parent’s other descendants from OPEN.",
      "A popped SOLVED MAX child starts its next sibling, if any. Otherwise solve its MIN parent. Stop when the SOLVED root is popped."
    ],
    trap: "Do not back up a leaf as soon as you evaluate it. Another entry may outrank its new score."
  },
  M10: {
    idea: "Planning can move forward from facts you know or backward from facts you want to make true.",
    terms: [
      ["STRIPS", "An action has preconditions, facts it adds and facts it deletes. Under the closed-world assumption, absent facts are false."],
      ["Forward search", "Check all preconditions in the current state. Remove the delete list, then include the add list."],
      ["Backward search", "Choose an action that helps achieve the goal. Replace the goals it supplies with its preconditions."],
      ["Goal stack", "Work on the top item first. Before finishing, recheck the whole goal because a later action can undo earlier work."]
    ],
    task: "Check a backward planning move",
    steps: [
      "Relevance: does the action add at least one required goal?",
      "Safety: does the action delete any required goal? If so, reject it.",
      "Consistency: remove achieved goals, add preconditions and check that the new requirements can hold together."
    ],
    trap: "An unmet precondition rules out immediate execution, but a backward planner may still choose the action and plan how to satisfy it."
  },
  M11: {
    idea: "Partial-order planning orders actions only when necessary. Independent actions can stay unordered.",
    terms: [
      ["Open goal", "A precondition that still needs support. Two actions needing the same fact have two separate needs."],
      ["Causal link", "A producer supplies a fact to a consumer. The producer must come first, but an ordering alone does not supply a fact."],
      ["Threat", "A different action could delete the fact between producer and consumer. The consumer does not threaten its own incoming link."],
      ["Makespan", "For unit actions, count real actions on the longest required chain. Leave out dummy Start and Finish."]
    ],
    task: "Protect a causal link",
    steps: [
      "Suppose A creates a fact that B needs. Check whether a deleting action C could occur between them.",
      "Promotion in this course: put C before A. Demotion: put C after B.",
      "Choose an ordering that does not create a cycle. If neither works, reconsider the link."
    ],
    trap: "Count the longest chain, not the total actions. If A and B run together before C, the makespan is 2, not 3."
  },
  M12: {
    idea: "GraphPlan first finds what might be reachable together, then works backward to prove a plan exists.",
    terms: [
      ["Layers", "P₀ contains the initial facts. Actions in A₁ produce P₁. A no-op carries a fact to the next layer."],
      ["Action mutex", "Two actions cannot run together if their effects conflict, one disrupts the other’s preconditions, or their preconditions are mutually exclusive."],
      ["Fact mutex", "Two facts conflict if they negate each other or every pair of actions supporting them is mutually exclusive."],
      ["Level-off", "Both the facts and the mutex pairs must stay unchanged between consecutive proposition layers."]
    ],
    task: "Extract a plan backward",
    steps: [
      "Find a layer containing all goals with no mutually exclusive goal pair.",
      "Choose compatible actions that jointly supply the goals. Their preconditions become the goals one layer earlier.",
      "Repeat until P₀. If a choice fails, try other supporters or extend the graph."
    ],
    trap: "Seeing all goals in one layer does not prove a plan exists. Even pairwise compatibility can fail during backward extraction."
  },
  M13: {
    idea: "AO* finds the cheapest way to solve a problem that can split into several required subproblems.",
    terms: [
      ["OR choice", "Compare alternative connectors and keep the cheapest one."],
      ["AND group", "Solve every child in the connector. Add each child’s estimated cost and the cost of reaching it."],
      ["Marked graph", "Follow the chosen connectors from the root. A node is solved when all children on its chosen connector are solved."]
    ],
    task: "Choose the next expansion",
    steps: [
      "Suppose an AND group has child estimates 3 and 5, with edge costs 2 each. Its total is (3 + 2) + (5 + 2) = 12.",
      "If the alternative costs 15, mark the AND group. Among its unsolved children, the course rule picks the highest estimate first: 5.",
      "After expansion, update costs from children to parents. For a shared child, update every already-expanded parent."
    ],
    trap: "Choose the cheapest connector, but expand the costliest unsolved child within a marked AND group. These are two different decisions."
  },
  M14: {
    idea: "Rete speeds up rule matching by sharing tests and remembering partial matches between cycles.",
    terms: [
      ["Forward vs backward", "Forward chaining starts from facts and fires rules. Backward chaining starts from a goal and looks for facts that prove it."],
      ["Alpha network", "Test one working-memory fact at a time, such as whether its colour is red."],
      ["Beta network", "Join partial matches whose shared variables agree. Two matching facts on the left and three on the right can form six pairs."],
      ["Conflict set", "Each candidate is a rule plus the specific facts that satisfy it. One rule can have several matches."]
    ],
    task: "Trace a rule cycle",
    steps: [
      "Match: list all rule instances supported by the current facts.",
      "Resolve: exclude previously fired instances when refractoriness applies, then use the stated tie-breaker.",
      "Execute one instance. Update the changed facts and the matches that depend on them."
    ],
    trap: "For a test like colour <> red, a missing colour fails. The attribute must exist and have a different value."
  },
  M15: {
    idea: "A constraint satisfaction problem assigns each variable a value while satisfying all constraints. Consistency checks remove impossible choices early.",
    terms: [
      ["Domain", "The values still available for a variable. A unary constraint filters that variable’s own domain."],
      ["Arc consistency", "For X → Y, each remaining value of X needs at least one compatible value in Y."],
      ["Path consistency", "A consistent pair must extend to each third variable. Strong k-consistency also requires all lower levels."],
      ["Diagnosis", "A conflict set cannot be entirely healthy. A candidate diagnosis must include at least one component from every conflict set."]
    ],
    task: "Revise an arc in AC-3",
    steps: [
      "Take X → Y with X < Y, where X has {1, 2, 3} and Y has {2, 3}.",
      "Remove 3 from X because no value in Y is larger. Leave Y unchanged.",
      "If X shrinks, requeue arcs into X from its other neighbours. An empty domain means failure."
    ],
    trap: "Arc consistency does not guarantee a solution. In a triangle with two colours, every edge has support but the whole triangle cannot be coloured."
  },
  M16: {
    idea: "Choose a constrained variable first, rule out impossible values early and jump back to the decision that caused a failure.",
    terms: [
      ["MRV and degree", "Choose the variable with the fewest legal values. Break ties by counting constraints with other unassigned variables."],
      ["Least constraining value", "Try the value that removes the fewest options from neighbours."],
      ["Forward checking vs MAC", "Forward checking filters immediate neighbours. Maintaining arc consistency propagates the effects of smaller domains further."],
      ["Backjumping", "Jump to the most recently assigned variable in the conflict set. Merge the other causes into that variable’s conflict set."]
    ],
    task: "Solve a Waltz labelling question",
    steps: [
      "Classify each junction as L, Y, W or T. List its permitted catalogue entries.",
      "Start with a small domain, often Y or W. Eliminate labels that disagree along a shared edge.",
      "Repeat until nothing changes. If choices remain, try one and propagate again. Backtrack if any domain becomes empty."
    ],
    trap: "Rotate catalogue entries in the plane, but do not mirror them. A T-junction still counts even without a marked corner."
  }
};
