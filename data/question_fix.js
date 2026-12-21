// Worked solutions corrected against the original exam screenshots and option text.
// Official keys are preserved; explicit source ambiguities are marked keyDisputed.
window.QUESTION_FIX = {
  "ai-2025T2AN-84": {
    "steps": [
      "Step 1 - Use Manhattan h(n) = |x(n)-x(G)| + |y(n)-y(G)|. Reading the unit grid gives h(S,B,A,C,D,E,F,G) = (8,9,10,6,6,7,4,0).",
      "Step 2 - Compute shortest weighted distances back from G: h*(S,B,A,C,D,E,F,G) = (20,16,12,16,14,8,8,0). For example, A-E-G costs 4+8=12.",
      "Step 3 - Every node satisfies h(n) <= h*(n), including A: 10<=12 and E: 7<=8. Thus Manhattan distance never overestimates the remaining cost.",
      "Step 4 - Admissibility is a property of this fixed heuristic over the whole graph, not something that alternates between cases as option C suggests; the supplied graph contains enough information. => Official answer: A (Heuristic is admissible.)"
    ],
    "hints": [
      "Admissibility requires h(n) <= h*(n) for every node, where h* is the true shortest weighted cost to G.",
      "Use the grid for Manhattan estimates, but use the printed edge weights to compute shortest costs backward from G."
    ],
    "trap": "Do not select option C about being admissible in some cases; test the fixed heuristic on all nodes of this graph."
  },
  "ai-2025T2AN-90": {
    "steps": [
      "Step 1 - Squares are MAX nodes and circles are MIN nodes. A MAX strategy keeps exactly one child at each reached MAX node and every child at each reached MIN node.",
      "Step 2 - A = {I,K}: choose the right branch at the root; its MIN node keeps I and the lower MAX node, where MAX chooses K instead of J. This is a complete strategy.",
      "Step 3 - C = {E,F}: choose the middle branch at the root; its MIN node keeps E and the lower MAX node, where MAX chooses F instead of the subtree {G,H}. This is a complete strategy.",
      "Step 4 - B = {E,F,G} retains both choices at the lower MAX node and also omits H from the MIN subtree {G,H}. D = {I,J,K} retains both J and K at a MAX node. Reject both. => Official answer: A, C (A: I,K; C: E,F)"
    ],
    "hints": [
      "Identify the player at each square and circle before tracing any proposed leaf set.",
      "Cover every possible MIN reply, while committing to just one branch at each reached MAX decision; optimality is not required."
    ],
    "trap": "A strategy need not be optimal: check the one-MAX/all-MIN branching rule, not the largest leaf payoff."
  },
  "ai-2025T2AN-97": {
    "steps": [
      "Step 1 - BoM facts 104 and 106 reach A8 (part=alternator); Energy fact 105 reaches A7 (source=wind); Fuel facts 102 and 101 reach A11 (liquid) and A13 (solid), respectively.",
      "Step 2 - B1 joins 105 and 104 because both have item N48, yielding (Windmill,105,104). A8 also feeds R2 directly, yielding (Generator,104) and (Generator,106).",
      "Step 3 - The official key treats fact 107 with part CD-nozzle as satisfying A12, whose printed test is part=nozzle, yielding (Rocket,107) through R7. Literal equality would reject this match: this is a source/key ambiguity.",
      "Step 4 - The proposed liquid-fuel join fails because fact 102 has item N26 but 107 has N15. The solid-fuel join fails because 107 has N15 but 101 has N59. No blade or stream match adds another listed activation.",
      "Step 5 - Under the stated official nozzle interpretation, the listed conflict-set tuples are Windmill(105,104), Generator(104), Generator(106), and Rocket(107). => Official answer: C, D, E, F (C: (Windmill, 105, 104); D: (Generator, 104); E: (Generator, 106); F: (Rocket, 107))"
    ],
    "hints": [
      "A WME must pass its class and attribute tests; a beta join then requires equal item values for the shared variable <x>.",
      "Check both joined rules and rules fed directly by a single alpha memory when forming the conflict set."
    ],
    "trap": "Matching parts cannot overcome unequal item identifiers; CD-nozzle versus nozzle is an explicit official-key caveat.",
    "keyDisputed": true
  },
  "ai-2025T2AN-98": {
    "steps": [
      "Step 1 - Windmill matches facts 105 and 104 on item N48; Generator matches 104 and 106 separately. The listed liquid- and solid-fuel tuples fail their equal-item joins and cannot enter conflict resolution.",
      "Step 2 - Windmill (R1) requires both Energy(source=wind) and BoM(part=alternator), joined at B1. Generator (R2) and Rocket (R7) each require only one WME pattern, so they are less specific.",
      "Step 3 - Windmill is the unique most-specific matched rule. This winner is unchanged whether or not CD-nozzle is interpreted as nozzle; timestamps are irrelevant to Specificity. => Official answer: C ((Windmill, 105, 104))"
    ],
    "hints": [
      "Discard incomplete rule matches before comparing the specificity of eligible rules.",
      "Count antecedent patterns and their joins; do not rank rules by the largest WME timestamp."
    ],
    "trap": "Choosing the newest fact uses Recency, not Specificity; only fully matched rules are eligible."
  },
  "ai-2025T2AN-99": {
    "steps": [
      "Step 1 - Using the official key's CD-nozzle-as-nozzle interpretation, the valid tuples are Windmill(105,104), Generator(104), Generator(106), and Rocket(107); the two proposed fuel joins fail on item values.",
      "Step 2 - Their newest timestamps are 105, 104, 106, and 107, respectively. Recency compares the newest timestamps, not timestamp sums or the number of antecedents.",
      "Step 3 - With literal equality at A12, fact 107 would not match part=nozzle, and Generator(106) would instead be newest. The official choice therefore depends on the stated source/key ambiguity.",
      "Step 4 - Under the official interpretation, 107 is strictly the largest timestamp, so the Rocket activation fires first. => Official answer: F ((Rocket, 107))"
    ],
    "hints": [
      "First form the conflict set using all alpha tests and equal-item beta joins; unmatched options are not candidates.",
      "Sort a candidate's timestamps newest-first and compare candidates lexicographically, starting with their largest timestamp."
    ],
    "trap": "A listed fuel tuple does not become eligible merely because it mentions timestamp 107; its join must actually match.",
    "keyDisputed": true
  },
  "ai-2025T2AN-100": {
    "steps": [
      "Step 1 - Read S0 = {onTable(A),onTable(B),onTable(C),clear(D),clear(E),clear(C),on(D,A),on(E,B),armEmpty}. No block is held; A and B are not clear.",
      "Step 2 - Unstack(X,Y) needs armEmpty, clear(X), and on(X,Y). B = Unstack(D,A) and C = Unstack(E,B) each have all three preconditions in S0.",
      "Step 3 - D = Pickup(C) needs armEmpty, clear(C), and onTable(C), all present. E = Pickup(A) fails because clear(A) is absent: D sits on A.",
      "Step 4 - A = Putdown(D) fails because holding(D) is absent. F = Stack(A,B) and G = Stack(B,C) fail because holding(A) and holding(B) are absent. Only the two unstack actions and Pickup(C) are applicable. => Official answer: B, C, D (B: Unstack(D,A); C: Unstack(E,B); D: Pickup(C))"
    ],
    "hints": [
      "Write the true start-state facts directly from the diagram, including which blocks are clear and whether the arm is empty.",
      "An action is applicable only when every precondition holds; Pickup also requires the lifted block to be on the table."
    ],
    "trap": "Unstack(X,Y) lifts X off Y; a bottom block with another block on it is not clear and cannot be picked up."
  },
  "ai-2025T2AN-101": {
    "steps": [
      "Step 1 - The goal description is exactly G = {on(B,C),on(A,B)}. Do not add onTable(C), clear(A), armEmpty, or positions for D and E.",
      "Step 2 - Relevance requires Add(a) to contain a goal fact and Del(a) to contain none. F = Stack(A,B) adds on(A,B), deleting only holding(A) and clear(B), neither a goal fact.",
      "Step 3 - G = Stack(B,C) adds on(B,C), deleting only holding(B) and clear(C), neither a goal fact. A = Putdown(D), B/C = Unstack, and D/E = Pickup add no required on relation.",
      "Step 4 - Only the two listed Stack actions satisfy both relevance tests. Backward relevance is judged against the partial goal, not by applicability in the start state. => Official answer: F, G (F: Stack(A,B); G: Stack(B,C))"
    ],
    "hints": [
      "Use the literal goal-description set, not every fact that could be true in the illustrated completed tower.",
      "Compare each add/delete list with the goal; backward relevance does not require its preconditions to hold initially."
    ],
    "trap": "Inventing clear, onTable, or armEmpty goals changes this question; the goal box specifies only two on relations."
  },
  "ai-2025T2AN-102": {
    "steps": [
      "Step 1 - A1 contains Unstack(D,A), Unstack(E,B), and Pickup(C), plus no-ops for S0 facts. Stack(A,B) and Stack(B,C) are absent because their holding preconditions are absent from S0.",
      "Step 2 - A pairs Unstack(D,A) with Pickup(C). Both require armEmpty and both delete it, so each deletes a precondition of the other: interference makes the pair mutex.",
      "Step 3 - B pairs Unstack(D,A) with Unstack(E,B). They have the same interference on armEmpty, so this pair is also mutex.",
      "Step 4 - C and D each include a Stack action not present in A1. They are not action-node pairs in this layer and therefore are not selected as Layer-1 mutex pairs. => Official answer: A, B (A: Unstack(D,A), Pickup(C); B: Unstack(D,A), Unstack(E,B))"
    ],
    "hints": [
      "Generate the first action layer from actions whose preconditions are all present in the initial proposition layer.",
      "Deleting another action's precondition causes interference even when the actions move different blocks."
    ],
    "trap": "Check layer membership first: the Stack actions in C and D are absent from A1, not intrinsically compatible with Pickup."
  },
  "ai-2025T2AN-103": {
    "steps": [
      "Step 1 - At P1, clear(A) has the sole producer Unstack(D,A); clear(B) and holding(E) each have the sole producer Unstack(E,B). clear(C) and on(D,A) can persist through their no-ops.",
      "Step 2 - A = {clear(A),holding(E)} has only the support pair Unstack(D,A)/Unstack(E,B). These actions interfere on armEmpty, so every support pair is mutex.",
      "Step 3 - B = {clear(A),clear(B)} has the same sole support pair, so it is also mutex by inconsistent support.",
      "Step 4 - C has compatible supports nop(clear(C))/nop(on(D,A)). D has compatible supports nop(clear(C))/Unstack(E,B). The latter action does not delete clear(C); neither proposition pair is mutex. => Official answer: A, B (A: clear(A), holding(E); B: clear(A), clear(B))"
    ],
    "hints": [
      "Check whether each proposition was already true in S0 and can therefore have a persistence action as a producer.",
      "List all producers: propositions are mutex only if every producer pair is mutex; one compatible support pair suffices to refute mutex."
    ],
    "trap": "Use the supplied operators: Pickup and Unstack do not delete clear(X), and no-op support must be included."
  },
  "ai-2025T2FN-68": {
    "steps": [
      "Step 1 - Read Manhattan estimates from the unit grid: h(S,F,D,E,B,C,A,G) = (10,12,8,5,7,3,4,0).",
      "Step 2 - Compute shortest weighted distances backward from G: h*(S,F,D,E,B,C,A,G) = (20,14,16,12,8,4,4,0). For example, B-A-G costs 4+4=8 and E-C-G costs 8+4=12.",
      "Step 3 - Every node satisfies h(n) <= h*(n). Equality at A, 4=4, is allowed; all other non-goal estimates are also lower bounds.",
      "Step 4 - Hence the heuristic is admissible on this entire graph. Option C about being admissible in some cases does not describe this fixed graph/heuristic pair, and the information is sufficient. => Official answer: A (Heuristic is admissible.)"
    ],
    "hints": [
      "Admissibility means the estimate never exceeds the true shortest remaining cost; equality is permitted.",
      "Read the printed edge weights carefully and compute costs backward from G rather than inferring them from grid distances."
    ],
    "trap": "Equality h(A)=h*(A) is allowed; admissibility is a global property, not something that switches between cases."
  },
  "ai-2025T2FN-74": {
    "steps": [
      "Step 1 - Squares are MAX and circles are MIN. A MAX strategy keeps exactly one child at every reached MAX node and all children at every reached MIN node.",
      "Step 2 - C = {D,E,F}: choose the middle branch at the root. Its MIN node keeps D and the lower MAX node; MAX chooses the MIN subtree whose two replies E and F are both kept.",
      "Step 3 - D = {H,I}: choose the right branch at the root. Its MIN node keeps H and the lower MAX node, where MAX chooses I instead of the subtree {J,K}.",
      "Step 4 - A = {D,E,F,G} retains both the {E,F} subtree and G at a MAX node. B = {H,I,J,K} retains both I and the {J,K} subtree at a MAX node. Both violate the one-child rule. => Official answer: C, D (C: D,E,F; D: H,I)"
    ],
    "hints": [
      "Identify which player controls each square and circle; a proposed leaf list describes a subtree, not a single path.",
      "Keep all replies at MIN nodes but only one choice at MAX nodes, including nested decisions below the root."
    ],
    "trap": "A valid strategy need not be optimal; nested MAX decisions still require one choice rather than all descendants."
  },
  "ai-2025T2FN-81": {
    "steps": [
      "Step 1 - Fuel 101 reaches A7 (diesel) and 102 reaches A9 (petrol); 103 lacks either type. BoM 107 reaches A8 (crankshaft), 104/106 reach A12 (armature), and Power 105 reaches A11 (lines=1).",
      "Step 2 - A8 feeds Engine (R2) directly, giving (Engine,107). A12 feeds Motor (R7) directly, giving (Motor,104) and (Motor,106).",
      "Step 3 - B4 joins Power 105 and BoM 104 because both have item M48, giving (Single-Phase-Motor,105,104). The proposed Diesel join fails M59!=M15; the Petrol join fails M15!=M26.",
      "Step 4 - No blades or three-line power facts complete other rules. The listed valid activations are Engine(107), Single-Phase-Motor(105,104), Motor(104), and Motor(106). => Official answer: C, D, E, F (C: (Engine, 107); D: (Single-Phase-Motor, 105, 104); E: (Motor, 104); F: (Motor, 106))"
    ],
    "hints": [
      "Apply class and attribute tests first; beta joins require the same item value for the shared variable <x>.",
      "Include direct single-alpha rule activations as well as joined activations, and reject facts missing a required attribute."
    ],
    "trap": "Facts 103 and 106 share item M37, but 103 lacks a diesel/petrol type; equal item values alone do not satisfy all tests."
  },
  "ai-2025T2FN-82": {
    "steps": [
      "Step 1 - Eligible tuples are Engine(107), Single-Phase-Motor(105,104), Motor(104), and Motor(106). The listed Diesel/Petrol tuples fail their equal-item beta joins.",
      "Step 2 - Single-Phase-Motor (R6) requires a Power(lines=1) WME and a BoM(part=armature) WME with the same item, joined at B4. Engine (R2) and Motor (R7) each require only one WME pattern.",
      "Step 3 - The joined two-pattern Single-Phase-Motor rule is uniquely most specific and therefore fires first, irrespective of which tuple has the newest timestamp. => Official answer: D ((Single-Phase-Motor, 105, 104))"
    ],
    "hints": [
      "Only fully matched rule-data tuples enter conflict resolution; filter the options before ranking them.",
      "Specificity compares the number of antecedent patterns/tests, not WME recency."
    ],
    "trap": "A newer timestamp can win under Recency but cannot outweigh a more specific rule under Specificity."
  },
  "ai-2025T2FN-83": {
    "steps": [
      "Step 1 - Form the valid conflict set: Engine(107), Single-Phase-Motor(105,104), Motor(104), and Motor(106). The two listed fuel/crankshaft joins have unequal item values.",
      "Step 2 - Compare newest timestamps: Engine has 107, Single-Phase-Motor has 105, and the two Motor activations have 104 and 106. Recency uses the largest timestamp, not the sum.",
      "Step 3 - Timestamp 107 is strictly newest, so the Engine activation fires first. The more-specific motor rule would win a different conflict-resolution policy, not Recency. => Official answer: C ((Engine, 107))"
    ],
    "hints": [
      "Discard tuples that do not fully match their alpha tests and equal-item joins before applying Recency.",
      "Compare timestamps newest-first within each eligible tuple; never sum them or substitute antecedent count."
    ],
    "trap": "Do not confuse Recency with Specificity or rank an unmatched option simply because it contains a large timestamp."
  },
  "ai-2025T2FN-84": {
    "steps": [
      "Step 1 - Read S0 = {onTable(B),onTable(A),onTable(E),clear(D),clear(C),clear(E),on(D,B),on(C,A),armEmpty}. No block is held; A and B are not clear.",
      "Step 2 - B = Unstack(D,B) has armEmpty, clear(D), and on(D,B). C = Unstack(C,A) has armEmpty, clear(C), and on(C,A). Both are applicable.",
      "Step 3 - D = Pickup(E) has armEmpty, clear(E), and onTable(E). E = Pickup(A) fails because clear(A) is absent: C sits on A.",
      "Step 4 - A = Putdown(D) lacks holding(D). F = Stack(B,A) and G = Stack(A,C) lack holding(B) and holding(A), respectively. Only the two listed Unstack actions and Pickup(E) are applicable. => Official answer: B, C, D (B: Unstack(D, B); C: Unstack(C, A); D: Pickup(E))"
    ],
    "hints": [
      "List the initial on, onTable, clear, and armEmpty facts exactly as shown; check which lower blocks are covered.",
      "Test every precondition: Unstack needs its top block clear, Pickup needs an on-table block, and Stack/Putdown need a held block."
    ],
    "trap": "Unstack(X,Y) removes the top block X from Y; a block underneath another block cannot be picked up initially."
  },
  "ai-2025T2FN-85": {
    "steps": [
      "Step 1 - The stated partial goal is exactly G = {on(A,C),on(B,A)}. It does not specify onTable(C), clear(B), armEmpty, or positions for D and E.",
      "Step 2 - F = Stack(B,A) adds on(B,A), and deletes only holding(B) and clear(A). Its add list intersects G and its delete list does not.",
      "Step 3 - G = Stack(A,C) adds on(A,C), and deletes only holding(A) and clear(C), again deleting no goal fact. Putdown, Unstack, and Pickup options A-E add no goal on relation.",
      "Step 4 - Only the two listed Stack actions are relevant in backward state-space search. Their start-state applicability is not the relevance test. => Official answer: F, G (F: Stack(B, A); G: Stack(A , C))"
    ],
    "hints": [
      "Use only the predicates inside the goal-description braces, not a fully specified physical final state.",
      "A relevant action adds at least one required fact and deletes none of the required facts; initial applicability is a separate question."
    ],
    "trap": "Do not reject a backward-relevant action merely because it cannot yet execute in S0, or invent extra goal predicates."
  },
  "ai-2025T2FN-86": {
    "steps": [
      "Step 1 - A1 contains Unstack(D,B), Unstack(C,A), and Pickup(E), plus no-ops for S0 facts. Stack(B,A) and Stack(A,C) are absent because no holding precondition is true in S0.",
      "Step 2 - A pairs Unstack(D,B) with Pickup(E). Both need armEmpty and both delete it, so they interfere by deleting each other's precondition.",
      "Step 3 - B pairs Unstack(D,B) with Unstack(C,A), which likewise require and delete armEmpty. This pair is mutex for the same interference reason.",
      "Step 4 - C and D contain Stack actions absent from A1, so they are not action-node pairs in this layer and cannot be selected as its mutex pairs. => Official answer: A, B (A: Unstack(D, B), Pickup(E); B: Unstack(D, B), Unstack(C, A))"
    ],
    "hints": [
      "Before testing mutex, include only actions whose preconditions are all in the initial proposition layer.",
      "Different blocks do not guarantee compatible actions: a deleted shared arm precondition can cause interference."
    ],
    "trap": "Layer membership matters: the Stack actions in C and D are unavailable at A1; do not claim their pairs are intrinsically non-mutex."
  },
  "ai-2025T2FN-87": {
    "steps": [
      "Step 1 - At P1, clear(B) has the sole producer Unstack(D,B); holding(C) and clear(A) each have the sole producer Unstack(C,A). clear(E) and on(D,B) can persist through their no-ops.",
      "Step 2 - A = {clear(B),holding(C)} has only the support pair Unstack(D,B)/Unstack(C,A). Both actions require and delete armEmpty, so that pair is mutex.",
      "Step 3 - B = {clear(B),clear(A)} has the same sole support pair and is therefore also mutex by inconsistent support.",
      "Step 4 - C has compatible supports nop(clear(E))/nop(on(D,B)). D has compatible supports nop(clear(E))/Unstack(D,B), because the unstack action does not delete clear(E). Neither pair is mutex. => Official answer: A, B (A: clear(B), holding(C); B: clear(B), clear(A))"
    ],
    "hints": [
      "An initially true proposition has a no-op producer; a newly added proposition may have only one real-action producer.",
      "Proposition mutex requires every pair of supporting actions to be mutex; find a compatible pair to rule it out."
    ],
    "trap": "Do not infer proposition mutex from one conflicting support; all possible producer pairs, including no-ops, must conflict."
  }
};
