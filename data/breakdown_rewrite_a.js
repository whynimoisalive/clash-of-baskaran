// Generated from parts-a/rewrite-spec.cjs; seed 20261216.
// Past-paper guided parts only. SA parts and main questions are unchanged.
window.BREAKDOWN_REWRITE = Object.assign(window.BREAKDOWN_REWRITE || {}, {
  "ai-2026T1AN-3": [
    {
      "label": "Part (a) · Depth-1 pours from 212",
      "prompt": "With jug capacities (a=5, b=3, c=2) and start state 212, which set contains all valid Depth-1 BFS states?",
      "type": "MCQ",
      "options": [
        {
          "text": "Depth 1: {032, 302, 500, 230}",
          "ok": false
        },
        {
          "text": "Depth 1: {032, 302, 410, 230}",
          "ok": true
        },
        {
          "text": "Depth 1: {032, 410, 401, 230}",
          "ok": false
        },
        {
          "text": "Depth 1: {122, 302, 410, 230}",
          "ok": false
        }
      ],
      "takeaway": "The four one-step pours a→b, b→a, c→a and c→b give {032,302,410,230}. States 401 and 500 need another pour; 122 is not one move from 212."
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
  ],
  "ai-2026T1AN-4": [
    {
      "label": "Part (a) · Move 1 encoding (212 -> 410)",
      "prompt": "Pouring 2L from c (has 2L) into a (cap 5L, becomes 4L) empties c without topping up a. Which move code applies?",
      "type": "MCQ",
      "options": [
        {
          "text": "Move code: cEa",
          "ok": true
        },
        {
          "text": "Move code: cETa",
          "ok": false
        },
        {
          "text": "Move code: aEc",
          "ok": false
        },
        {
          "text": "Move code: cTa",
          "ok": false
        }
      ],
      "takeaway": "cEa means c empties into a without filling a. Here a ends at 4L, below its 5L capacity; cETa would require both c empty and a full."
    },
    {
      "label": "Part (b) · Move 2 and Move 3 encodings",
      "prompt": "For 410 -> 401 (1L from b to c, cap 2) and 401 -> 131 (3L from a to b, cap 3), what are Moves 2 and 3?",
      "type": "MCQ",
      "options": [
        {
          "text": "Move sequence: bEc, aTb",
          "ok": true
        },
        {
          "text": "Move sequence: bTc, aEb",
          "ok": false
        },
        {
          "text": "Move sequence: bETc, aTb",
          "ok": false
        },
        {
          "text": "Move sequence: bEc, aETb",
          "ok": false
        }
      ],
      "takeaway": "410→401 empties b without filling c, giving bEc. 401→131 fills b while 1L remains in a, giving aTb. The sequence is bEc,aTb."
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
  ],
  "ai-2026T1AN-8": [
    {
      "label": "Part (a) · Can MIN alpha-cut MAX_R?",
      "prompt": "The subtree root is MIN with (alpha=1, beta=3) over MAX_L(A,B) and MAX_R(C,D) using unique values {1,2,3,4}. Why can MIN never alpha-cut?",
      "type": "MCQ",
      "options": [
        {
          "text": "MIN cannot alpha-cut because a starting beta=3 rules out every cutoff.",
          "ok": false
        },
        {
          "text": "MIN cannot alpha-cut because max(A,B) is at least 2, exceeding alpha=1.",
          "ok": true
        },
        {
          "text": "MIN cannot alpha-cut because the cutoff test applies only to MAX nodes.",
          "ok": false
        },
        {
          "text": "MIN cannot alpha-cut because it raises alpha instead of lowering beta.",
          "ok": false
        }
      ],
      "takeaway": "With distinct A,B in {1,2,3,4}, max(A,B)≥2. MIN's beta therefore never falls to alpha=1. MIN does lower beta and can alpha-cut in other instances."
    },
    {
      "label": "Part (b) · Values of A and C for maximum pruning",
      "prompt": "MAX_L and MAX_R each inherit (alpha=1, beta=3). Which set must {A, C} take so both trigger beta-cuts (alpha >= beta) and prune B and D?",
      "type": "MCQ",
      "options": [
        {
          "text": "Required values: {1,2}",
          "ok": false
        },
        {
          "text": "Required values: {2,3}",
          "ok": false
        },
        {
          "text": "Required values: {3,4}",
          "ok": true
        },
        {
          "text": "Required values: {4,1}",
          "ok": false
        }
      ],
      "takeaway": "Both first leaves must reach beta=3. Equality counts in alpha≥beta, so A and C must take 3 and 4 in either order. Requiring a strict inequality would incorrectly reject 3."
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
  ],
  "ai-2026T1AN-9": [
    {
      "label": "Part (a) · Evaluate MAX_L and MAX_R",
      "prompt": "For any optimal assignment from Q8 ({A,C}={3,4}, {B,D}={1,2}), what unordered pair of values do MAX_L = max(A,B) and MAX_R = max(C,D) return?",
      "type": "MCQ",
      "options": [
        {
          "text": "Returned values: {1,2}",
          "ok": false
        },
        {
          "text": "Returned values: {1,4}",
          "ok": false
        },
        {
          "text": "Returned values: {2,3}",
          "ok": false
        },
        {
          "text": "Returned values: {3,4}",
          "ok": true
        }
      ],
      "takeaway": "Each MAX child returns its first leaf, 3 or 4, while its remaining leaf has value 1 or 2. The unordered pair is {3,4}."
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
  ],
  "ai-2026T1AN-10": [
    {
      "label": "Part (a) · Cut type at MAX_L and MAX_R",
      "prompt": "When A in {3,4} and C in {3,4} satisfy alpha >= beta = 3 inside MAX_L and MAX_R, what kind of cuts occur?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cut counts: two beta-cuts and zero alpha-cuts.",
          "ok": true
        },
        {
          "text": "Cut counts: one alpha-cut and one beta-cut.",
          "ok": false
        },
        {
          "text": "Cut counts: zero beta-cuts and zero alpha-cuts.",
          "ok": false
        },
        {
          "text": "Cut counts: two alpha-cuts and zero beta-cuts.",
          "ok": false
        }
      ],
      "takeaway": "A cutoff inside a MAX node against an inherited beta bound is a beta-cut. Both MAX children cut; the parent MIN never lowers beta to alpha=1."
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
  ],
  "ai-2026T1AN-11": [
    {
      "label": "Part (a) · Which leaves are actually evaluated?",
      "prompt": "Under the optimal assignment ({A,C}={3,4}), which leaves are inspected before the beta-cuts fire?",
      "type": "MCQ",
      "options": [
        {
          "text": "Evaluated leaves: A, B, C",
          "ok": false
        },
        {
          "text": "Evaluated leaves: A alone",
          "ok": false
        },
        {
          "text": "Evaluated leaves: A and B",
          "ok": false
        },
        {
          "text": "Evaluated leaves: A and C",
          "ok": true
        }
      ],
      "takeaway": "MAX_L evaluates A and skips B. MIN still visits MAX_R, which evaluates C and skips D. Exactly A and C are inspected."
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
  ],
  "ai-2026T1AN-12": [
    {
      "label": "Part (a) · Phase 1 (h = infinity) SOLVED leaves",
      "prompt": "In the depth-4 tree (R MAX -> M1,M2,M3 MIN -> X1,X2,X3 MAX -> Y1..Y6 MIN -> A..J), which leaves get SOLVED during Phase 1 before any finite-h node is popped?",
      "type": "MCQ",
      "options": [
        {
          "text": "SOLVED leaves: A(5), C(4), E(3), G(6), I(2), J(1)",
          "ok": true
        },
        {
          "text": "SOLVED leaves: A(5), C(4), E(3), H(7), I(2), J(1)",
          "ok": false
        },
        {
          "text": "SOLVED leaves: A(5), B(0), C(4), G(6), I(2), J(1)",
          "ok": false
        },
        {
          "text": "SOLVED leaves: A(5), B(0), C(4), D(9), E(3), F(8)",
          "ok": false
        }
      ],
      "takeaway": "Phase 1 expands every MAX child but only the leftmost child of each LIVE MIN node. Its SOLVED leaves are A,C,E,G,I,J, not all leaves and not every right sibling."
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
  ],
  "ai-2026T1AN-13": [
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
          "text": "Published purge set: {A,E,I,J}",
          "ok": true
        },
        {
          "text": "Published purge set: {A,E,G,H}",
          "ok": false
        },
        {
          "text": "Published purge set: {B,D,F,J}",
          "ok": false
        },
        {
          "text": "Published purge set: {A,C,E,I,J}",
          "ok": false
        }
      ],
      "takeaway": "The published key lists A,E,I,J. Strict SSS* would also purge C, giving {A,C,E,I,J}; this part explicitly asks for the published key, not that corrected trace."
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
  ],
  "ai-2026T1AN-14": [
    {
      "label": "Part (a) · Initial expansion of S",
      "prompt": "With edge cost 2 per edge and OR-children A(16), B(20), C(14), which child does S mark first and what is h(S)?",
      "type": "MCQ",
      "options": [
        {
          "text": "Marked child B; root estimate h(S)=22.",
          "ok": false
        },
        {
          "text": "Marked child C; root estimate h(S)=14.",
          "ok": false
        },
        {
          "text": "Marked child A; root estimate h(S)=18.",
          "ok": false
        },
        {
          "text": "Marked child C; root estimate h(S)=16.",
          "ok": true
        }
      ],
      "takeaway": "Add cost 2 to each OR-child: A gives 18, B gives 22 and C gives 16. Mark C and set h(S)=16; 14 omits the edge cost."
    },
    {
      "label": "Part (b) · Re-marking cascade across C, A, B",
      "prompt": "After expanding C (AND(F=8, H=10) -> h(C)=22, S->C=24), A (AND(D=14, E=10) -> h(A)=28, S->A=30), and B (3-way AND(E,H,F) -> h(B)=34, S->B=36), which tip is expanded next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next expanded tip: H below C.",
          "ok": false
        },
        {
          "text": "Next expanded tip: D below A.",
          "ok": false
        },
        {
          "text": "Next expanded tip: F below C.",
          "ok": true
        },
        {
          "text": "Next expanded tip: E below B.",
          "ok": false
        }
      ],
      "takeaway": "After re-marking, S→C costs 24 and beats 30 and 36. Primitive H is already SOLVED, so F is the only unsolved tip on the marked solution graph."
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
  ],
  "ai-2026T1AN-15": [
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
          "text": "Root values: 22 then 24",
          "ok": true
        },
        {
          "text": "Root values: 28 then 34",
          "ok": false
        },
        {
          "text": "Root values: 24 then 28",
          "ok": false
        },
        {
          "text": "Root values: 20 then 22",
          "ok": false
        }
      ],
      "takeaway": "After A, S=min(30,22,24)=22. After B, S=min(30,36,24)=24. Back up the minimum root-branch cost, not the expanded child's own value."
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
  ],
  "ai-2026T1AN-29": [
    {
      "label": "Part (a) · Parallelism in one-armed Blocks World",
      "prompt": "Why does GraphPlan's plan length (layers) equal the minimum sequential action count in a one-armed Blocks World?",
      "type": "MCQ",
      "options": [
        {
          "text": "Any two real actions are mutex through their armEmpty/holding(X) requirements.",
          "ok": true
        },
        {
          "text": "Any two real actions are mutex through the presence of persistence no-ops.",
          "ok": false
        },
        {
          "text": "Any two real actions are mutex through a domain-independent GraphPlan rule.",
          "ok": false
        },
        {
          "text": "Any two real actions are mutex through their conflicting clear(X) effects.",
          "ok": false
        }
      ],
      "takeaway": "The single arm makes distinct real Blocks World actions mutually exclusive through armEmpty/holding requirements and effects. No-ops may share a layer; GraphPlan allows parallel real actions in other domains."
    },
    {
      "label": "Part (b) · Optimal first move from holding(D)",
      "prompt": "Starting with holding(D), on(C,A), and clear(E), what first action avoids wasting a Putdown+Pickup cycle?",
      "type": "MCQ",
      "options": [
        {
          "text": "First action: Unstack(C,A); then move A above D and E.",
          "ok": false
        },
        {
          "text": "First action: Putdown(D); then retrieve D and build the tower.",
          "ok": false
        },
        {
          "text": "First action: Pickup(A); then arrange A above D and E.",
          "ok": false
        },
        {
          "text": "First action: Stack(D,E); then move C away and A onto D.",
          "ok": true
        }
      ],
      "takeaway": "Stack(D,E) is immediately applicable and avoids putting down and picking up D again. Follow it with Unstack(C,A), Putdown(C), Pickup(A), Stack(A,D). Pickup(A) lacks clear(A); Unstack cannot run while holding D."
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
  ],
  "ai-2026T1AN-34": [
    {
      "label": "Part (a) · Check AC-3 surviving tuple against constraints",
      "prompt": "From Q33's AC-3 fixed point, the candidate (A,B,C) = (2,4,1) survives. Which check confirms all three constraints R_AC: mod(2C,3)=A, R_BA: mod(2A,7)=B, R_CB: mod(2B,7)=C?",
      "type": "MCQ",
      "options": [
        {
          "text": "R_AC: 2=2; R_BA: 4=4; R_CB: 2≠1.",
          "ok": false
        },
        {
          "text": "R_AC: 2=2; R_BA: 1≠4; R_CB: 1=1.",
          "ok": false
        },
        {
          "text": "R_AC: 2=2; R_BA: 1≠4; R_CB: 2≠1.",
          "ok": false
        },
        {
          "text": "R_AC: 2=2; R_BA: 4=4; R_CB: 1=1.",
          "ok": true
        }
      ],
      "takeaway": "mod(2,3)=2, mod(4,7)=4 and mod(8,7)=1, so every constraint holds for (2,4,1). The wrong checks miscompute a remainder rather than expose a real conflict."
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
  ],
  "ai-2026T1FN-3": [
    {
      "label": "Part (a) · Depth-1 pours from 320",
      "prompt": "With capacities (a=5, b=3, c=2) and start state 320, what is Depth 1 in BFS?",
      "type": "MCQ",
      "options": [
        {
          "text": "Depth 1: {230,122,500,302}",
          "ok": true
        },
        {
          "text": "Depth 1: {230,122,410,302}",
          "ok": false
        },
        {
          "text": "Depth 1: {032,122,500,302}",
          "ok": false
        },
        {
          "text": "Depth 1: {230,131,500,302}",
          "ok": false
        }
      ],
      "takeaway": "The valid one-step pours from 320 give {230,122,500,302}. States 131 and 410 are later-depth states; 032 cannot result from a single pour here."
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
  ],
  "ai-2026T1FN-4": [
    {
      "label": "Part (a) · Moves 1 and 2 (320 -> 122 -> 131)",
      "prompt": "In 320->122 (2L from a into empty c, cap 2) and 122->131 (1L from c into b, cap 3), neither source empties while both destinations fill. What are Moves 1 and 2?",
      "type": "MCQ",
      "options": [
        {
          "text": "Move sequence: aEc, cEb",
          "ok": false
        },
        {
          "text": "Move sequence: aETc, cTb",
          "ok": false
        },
        {
          "text": "Move sequence: aTc, cTb",
          "ok": true
        },
        {
          "text": "Move sequence: aTc, cETb",
          "ok": false
        }
      ],
      "takeaway": "Both moves fill their destination without emptying their source. Thus 320→122 is aTc and 122→131 is cTb, not an E or ET move."
    },
    {
      "label": "Part (b) · Move 3 (131 -> 401)",
      "prompt": "Pouring 3L from b (has 3L) into a (has 1L, cap 5L -> reaches 4L) empties b without topping up a. Which move code is correct?",
      "type": "MCQ",
      "options": [
        {
          "text": "Move code: bETa",
          "ok": false
        },
        {
          "text": "Move code: bTa",
          "ok": false
        },
        {
          "text": "Move code: aEb",
          "ok": false
        },
        {
          "text": "Move code: bEa",
          "ok": true
        }
      ],
      "takeaway": "Pouring 3L empties b but leaves a at 4L, below capacity 5L. The code is bEa; reversing the jugs or claiming a top-up changes the move."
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
  ],
  "ai-2026T1FN-8": [
    {
      "label": "Part (a) · Can MAX beta-cut MIN_R?",
      "prompt": "The subtree root is MAX with (alpha=2, beta=4) over MIN_L(A,B) and MIN_R(C,D) with unique values {1,2,3,4}. Why is a beta-cut at MAX impossible?",
      "type": "MCQ",
      "options": [
        {
          "text": "MAX cannot beta-cut because min(A,B) must be 4 whenever A is 4.",
          "ok": false
        },
        {
          "text": "MAX cannot beta-cut because alpha=2 must start equal to beta=4.",
          "ok": false
        },
        {
          "text": "MAX cannot beta-cut because the beta-cut test applies only to MIN.",
          "ok": false
        },
        {
          "text": "MAX cannot beta-cut because min(A,B) is at most 3, below beta=4.",
          "ok": true
        }
      ],
      "takeaway": "Distinct A,B in {1,2,3,4} imply min(A,B)≤3. MAX never raises alpha to beta=4, although beta-cuts generally occur at MAX nodes."
    },
    {
      "label": "Part (b) · Values of A and C for two alpha-cuts",
      "prompt": "MIN_L and MIN_R inherit (alpha=2, beta=4). Which values must {A, C} take so both trigger alpha-cuts (beta <= alpha = 2) and prune B and D?",
      "type": "MCQ",
      "options": [
        {
          "text": "Required values: {2,3}",
          "ok": false
        },
        {
          "text": "Required values: {3,4}",
          "ok": false
        },
        {
          "text": "Required values: {1,4}",
          "ok": false
        },
        {
          "text": "Required values: {1,2}",
          "ok": true
        }
      ],
      "takeaway": "Each first MIN leaf must be ≤alpha=2. Equality triggers the inclusive cutoff, so A and C take {1,2}; treating 2 as non-cutting loses one cut."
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
  ],
  "ai-2026T1FN-9": [
    {
      "label": "Part (a) · Values of MIN_L and MIN_R",
      "prompt": "With {A,C}={1,2} and {B,D}={3,4}, what unordered pair of values do MIN_L = min(A,B) and MIN_R = min(C,D) return?",
      "type": "MCQ",
      "options": [
        {
          "text": "Returned values: {1,2}",
          "ok": true
        },
        {
          "text": "Returned values: {2,3}",
          "ok": false
        },
        {
          "text": "Returned values: {3,4}",
          "ok": false
        },
        {
          "text": "Returned values: {1,4}",
          "ok": false
        }
      ],
      "takeaway": "Each MIN child returns its first leaf, either 1 or 2, because its second leaf is 3 or 4. The unordered pair is {1,2}."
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
  ],
  "ai-2026T1FN-10": [
    {
      "label": "Part (a) · Cut type inside MIN_L and MIN_R",
      "prompt": "When A in {1,2} and C in {1,2} reduce beta <= alpha = 2 inside MIN_L and MIN_R (while MAX keeps alpha=2 < beta=4), what cuts occur?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cut counts: two alpha-cuts and zero beta-cuts.",
          "ok": true
        },
        {
          "text": "Cut counts: zero alpha-cuts and zero beta-cuts.",
          "ok": false
        },
        {
          "text": "Cut counts: one alpha-cut and one beta-cut.",
          "ok": false
        },
        {
          "text": "Cut counts: zero alpha-cuts and two beta-cuts.",
          "ok": false
        }
      ],
      "takeaway": "Both cutoffs occur at MIN children against inherited alpha=2, so there are two alpha-cuts. The root MAX cannot reach beta=4 and makes no beta-cut."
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
  ],
  "ai-2026T1FN-11": [
    {
      "label": "Part (a) · Evaluated vs skipped leaves",
      "prompt": "Under MAX(2,4) -> MIN_L(A,B) and MIN_R(C,D) with {A,C}={1,2}, which leaves are skipped?",
      "type": "MCQ",
      "options": [
        {
          "text": "Skipped leaves: A and C",
          "ok": false
        },
        {
          "text": "Skipped leaves: none here",
          "ok": false
        },
        {
          "text": "Skipped leaves: B and D",
          "ok": true
        },
        {
          "text": "Skipped leaves: C and D",
          "ok": false
        }
      ],
      "takeaway": "A and C are evaluated and each triggers an alpha-cut in its own MIN node. Their siblings B and D are skipped; the root still visits the right MIN subtree."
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
  ],
  "ai-2026T1FN-12": [
    {
      "label": "Part (a) · Phase 1 leftmost descent at MIN nodes",
      "prompt": "In the FN depth-4 tree, M1->(X1,X2), M2->(X3->(Y3,Y4)), M3->(X4,X5). Why are X2 (C=9,D=8) and X5 (I=3,J=1) NOT queued in Phase 1?",
      "type": "MCQ",
      "options": [
        {
          "text": "X2 and X5 are omitted because depth-3 entries cannot be inserted as LIVE.",
          "ok": false
        },
        {
          "text": "X2 and X5 are omitted because their leaf values exceed the finite bound.",
          "ok": false
        },
        {
          "text": "X2 and X5 are omitted because a LIVE MIN inserts its leftmost child only.",
          "ok": true
        },
        {
          "text": "X2 and X5 are omitted because a LIVE MAX inserts its leftmost child only.",
          "ok": false
        }
      ],
      "takeaway": "M1 and M3 are MIN nodes: Phase 1 inserts only their leftmost children X1 and X4. A LIVE MAX instead inserts all children. The initial bound is infinity, so finite leaf values do not explain the omissions."
    },
    {
      "label": "Part (b) · Popping the highest-h SOLVED leaf",
      "prompt": "With OPEN = [(F,S,7), (E,S,5), (A,S,4), (G,S,2)], what happens when (F,S,7) pops?",
      "type": "MCQ",
      "options": [
        {
          "text": "F solves Y4 at bound 7, then X2 is inserted to inspect C(9).",
          "ok": false
        },
        {
          "text": "F solves Y4 at bound 7, then G is inserted as its next sibling.",
          "ok": false
        },
        {
          "text": "F solves Y4, X3, M2 and R at bound 7; the search terminates.",
          "ok": true
        },
        {
          "text": "F solves Y4 at bound 7, but E(5) is selected before X3 solves.",
          "ok": false
        }
      ],
      "takeaway": "F is Y4's sole child; X3 is M2's sole child. These solved backups reach R at 7 without selecting a lower-bound leaf or inventing a sibling of F."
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
  ],
  "ai-2026T1FN-13": [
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
          "text": "Purged leaves: G alone",
          "ok": false
        },
        {
          "text": "Purged leaves: A, F, G",
          "ok": false
        },
        {
          "text": "Purged leaves: A and G",
          "ok": true
        },
        {
          "text": "Purged leaves: B, C, D",
          "ok": false
        }
      ],
      "takeaway": "When R solves, OPEN's remaining SOLVED leaves are A(4) and G(2). F was popped earlier, while never-inserted leaves cannot be purged."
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
  ],
  "ai-2026T1FN-14": [
    {
      "label": "Part (a) · Initial choice from S",
      "prompt": "With edge cost 2 and OR-children A(16), B(14), C(18), which branch does S mark first?",
      "type": "MCQ",
      "options": [
        {
          "text": "Marked child A; root estimate h(S)=18.",
          "ok": false
        },
        {
          "text": "Marked child B; root estimate h(S)=16.",
          "ok": true
        },
        {
          "text": "Marked child B; root estimate h(S)=14.",
          "ok": false
        },
        {
          "text": "Marked child C; root estimate h(S)=20.",
          "ok": false
        }
      ],
      "takeaway": "The OR costs are A:18, B:16 and C:20 after adding the edge cost 2. Mark B at 16; 14 is its child estimate before the edge cost."
    },
    {
      "label": "Part (b) · Switching across B -> A -> C -> F",
      "prompt": "Expanding B (3-way AND(E=10,H=10,F=8) -> h(B)=34, S->B=36) switches S to A (18). Expanding A (AND(D=14,E=10) -> h(A)=28, S->A=30) switches S to C (20). After expanding C (AND(F,H) -> S->C=24), what is expanded next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next expanded tip: E below B.",
          "ok": false
        },
        {
          "text": "Next expanded tip: D below A.",
          "ok": false
        },
        {
          "text": "Next expanded tip: H below C.",
          "ok": false
        },
        {
          "text": "Next expanded tip: F below C.",
          "ok": true
        }
      ],
      "takeaway": "S remains marked to C at 24, below A's 30 and B's 36. H is primitive and already SOLVED, leaving F as the unsolved tip. Expanding F solves the marked solution."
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
  ],
  "ai-2026T1FN-15": [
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
          "text": "Root values: 22 then 24",
          "ok": false
        },
        {
          "text": "Root values: 24 then 28",
          "ok": false
        },
        {
          "text": "Root values: 20 then 24",
          "ok": true
        },
        {
          "text": "Root values: 20 then 22",
          "ok": false
        }
      ],
      "takeaway": "After A, S=min(30,36,20)=20. After C, S=min(30,36,24)=24. Backup uses the cheapest root branch at each stage."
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
  ],
  "ai-2026T1FN-27": [
    {
      "label": "Part (a) · Critical missing literal in P1",
      "prompt": "In this exam's Blocks World table, Putdown(C) adds ONLY {armEmpty, onTable(C)}, and S0 lacks clear(C). Is clear(C) in P1?",
      "type": "MCQ",
      "options": [
        {
          "text": "clear(C) enters P1 through a persistence no-op from P0.",
          "ok": false
        },
        {
          "text": "clear(C) stays outside P1; neither P0 nor an A1 add list has it.",
          "ok": true
        },
        {
          "text": "clear(C) enters P1 through the add list of Stack(C,D).",
          "ok": false
        },
        {
          "text": "clear(C) enters P1 through the add list of Putdown(C).",
          "ok": false
        }
      ],
      "takeaway": "Use the printed operator table: Putdown(C) adds armEmpty and onTable(C), not clear(C). No initial clear(C) exists for a no-op to preserve, and no A1 action adds it."
    },
    {
      "label": "Part (b) · Checking Options B, C, and D in Layer 2",
      "prompt": "Which of Putdown(C) [B], Unstack(D,A) [C], and Unstack(E,B) [D] have all preconditions present and pairwise non-mutex in P1?",
      "type": "MCQ",
      "options": [
        {
          "text": "Applicable set: {B,C,D}",
          "ok": true
        },
        {
          "text": "Applicable set: {B} only",
          "ok": false
        },
        {
          "text": "Applicable set: {B,C}",
          "ok": false
        },
        {
          "text": "Applicable set: {C,D}",
          "ok": false
        }
      ],
      "takeaway": "Putdown(C), Unstack(D,A) and Unstack(E,B) all have present, pairwise non-mutex preconditions in P1. Pickup(C) is excluded because clear(C) is absent."
    }
  ],
  "ai-2026T1FN-28": [
    {
      "label": "Part (a) · Precondition needed for goal on(B,C)",
      "prompt": "Goal literal on(B,C) can only be added by Stack(B,C). Which missing precondition blocks Stack(B,C) from S0?",
      "type": "MCQ",
      "options": [
        {
          "text": "Missing fact: onTable(B)",
          "ok": false
        },
        {
          "text": "Missing fact: clear(C)",
          "ok": true
        },
        {
          "text": "Missing fact: clear(D)",
          "ok": false
        },
        {
          "text": "Missing fact: armEmpty",
          "ok": false
        }
      ],
      "takeaway": "Stack(B,C) requires holding(B) and clear(C). The critical unreachable precondition is clear(C); the other listed facts do not substitute for a clear destination."
    },
    {
      "label": "Part (b) · Circular deadlock on clear(C)",
      "prompt": "In the given operator table, ONLY Unstack(X,C) adds clear(C), which requires on(X,C), which only Stack(X,C) adds, which requires clear(C). Does a plan exist?",
      "type": "MCQ",
      "options": [
        {
          "text": "No plan exists; clear(C) remains absent in every reachable state.",
          "ok": true
        },
        {
          "text": "Plan existence is undecided until at least ten layers are generated.",
          "ok": false
        },
        {
          "text": "A plan exists; Stack(C,D) first establishes the missing clear(C).",
          "ok": false
        },
        {
          "text": "A plan exists; Putdown(C) first establishes the missing clear(C).",
          "ok": false
        }
      ],
      "takeaway": "The only way to add clear(C) needs on(X,C), and establishing on(X,C) already needs clear(C). With no initial clear(C), this cycle has no seed. The exam's Stack and Putdown lists do not add clear(C)."
    }
  ],
  "ai-2026T1FN-29": [
    {
      "label": "Part (a) · Planning-graph behavior when on(B,C) is unreachable",
      "prompt": "Since clear(C) never enters any proposition layer P_k, how does GraphPlan terminate?",
      "type": "MCQ",
      "options": [
        {
          "text": "GraphPlan returns an empty plan although on(B,C) is not initially true.",
          "ok": false
        },
        {
          "text": "GraphPlan levels off without on(B,C) and reports that no plan exists.",
          "ok": true
        },
        {
          "text": "GraphPlan keeps adding distinct layers and never reaches a fixed point.",
          "ok": false
        },
        {
          "text": "GraphPlan inserts textbook clear(C) and extracts a five-action plan.",
          "ok": false
        }
      ],
      "takeaway": "In a finite STRIPS domain the proposition and mutex layers eventually stabilize. Since on(B,C) never appears, GraphPlan reports failure instead of inventing an operator effect or returning an empty plan."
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
  ],
  "ai-2026T1FN-34": [
    {
      "label": "Part (a) · Verify surviving AC-3 assignment (2,2,1)",
      "prompt": "Check R_AC: mod(2C,3)=A, R_BA: mod(3A,4)=B, R_CB: mod(2B,3)=C on (A=2, B=2, C=1). Is A=B=2 allowed?",
      "type": "MCQ",
      "options": [
        {
          "text": "Yes; every remainder matches, and no all-different rule is given.",
          "ok": true
        },
        {
          "text": "No; the R_BA remainder is 1, conflicting with the assigned B=2.",
          "ok": false
        },
        {
          "text": "No; equal A and B violate a required all-different constraint.",
          "ok": false
        },
        {
          "text": "No; the R_CB remainder is 2, conflicting with the assigned C=1.",
          "ok": false
        }
      ],
      "takeaway": "mod(2,3)=2, mod(6,4)=2 and mod(4,3)=1. Thus (2,2,1) satisfies all three relations. CSP variables need not have distinct values unless a constraint requires it."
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
  ],
  "ai-2026T2AN-3": [
    {
      "label": "Part (a) · Parity of Grid Node Count",
      "prompt": "A D×D plane with ODD integer side length D is tiled by 1m×1m unit squares, producing (D+1) nodes per side and N = (D+1)^2 total nodes. Is N EVEN or ODD?",
      "type": "MCQ",
      "options": [
        {
          "text": "N has variable parity: the cases D≡1 and D≡3 (mod 4) differ.",
          "ok": false
        },
        {
          "text": "N has even parity: an odd D makes the squared factor D+1 even.",
          "ok": true
        },
        {
          "text": "N has odd parity: an odd D gives an odd square for the count.",
          "ok": false
        }
      ],
      "takeaway": "There are D+1 nodes per side, not D, so N=(D+1)^2. An odd D makes D+1 even regardless of D mod 4; the checkerboard classes then have equal size."
    },
    {
      "label": "Part (b) · Hamiltonian Snake Cycle Verdict",
      "prompt": "For an m×m grid with even m = D+1 >= 2, traversing column 0 down and snaking horizontally across columns 1..D through all even rows returns to (0, D). Is a grid-edge TSP tour possible?",
      "type": "MCQ",
      "options": [
        {
          "text": "No tour exists: the unit-edge side length D must itself be even.",
          "ok": false
        },
        {
          "text": "A tour exists: the snake closes on an even-by-even node grid.",
          "ok": true
        },
        {
          "text": "No tour exists: bipartite grids cannot contain a spanning cycle.",
          "ok": false
        }
      ],
      "takeaway": "The node-grid side length is m=D+1, which is even. The described snake visits each node once and closes via a grid edge; bipartite graphs permit even cycles. The unit-square count D is not the node count."
    }
  ],
  "ai-2026T2AN-5": [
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
          "text": "Path-cost growth: O(D^2), like the squared heuristic.",
          "ok": false
        },
        {
          "text": "Path-cost growth: O(D), proportional to the step count.",
          "ok": false
        },
        {
          "text": "Path-cost growth: O(e^(-D)), decreasing toward zero.",
          "ok": false
        },
        {
          "text": "Path-cost growth: O(1), bounded independently of D.",
          "ok": true
        }
      ],
      "takeaway": "The total lies between fixed positive constants e^(-1) and 0.851, so its tight growth classification is constant, O(1). The portal writes 0(1). This is cost growth, not search runtime or number of steps."
    }
  ],
  "ai-2026T2AN-6": [
    {
      "label": "Part (a) · Counterexample One Step From Goal",
      "prompt": "Test node X = (D-1, D), 1m West of G = (D, D). Here h(X) = 1^2 + 0^2 = 1, while the direct edge costs k(X, G) = e^(-|h(X)-h(G)|) = e^(-1) ≈ 0.368. How does h(X) compare to h*(X)?",
      "type": "MCQ",
      "options": [
        {
          "text": "Comparison: h(X)=1>e^(-1)≥h*(X), using that final edge.",
          "ok": true
        },
        {
          "text": "Comparison: h(X)=1=h*(X), with the final edge costing 1.",
          "ok": false
        },
        {
          "text": "Comparison: h(X)=1≤h*(X), with the final edge costing e^(-1).",
          "ok": false
        }
      ],
      "takeaway": "The direct edge provides an upper bound h*(X)≤e^(-1)≈0.368. Since h(X)=1, it overestimates the optimal remaining cost even if another route is cheaper."
    },
    {
      "label": "Part (b) · Admissibility Verdict",
      "prompt": "Since h(X) > h*(X) at X = (D-1, D) (and dramatically at S), what is the classification of this heuristic?",
      "type": "MCQ",
      "options": [
        {
          "text": "Classification: not admissible for this graph.",
          "ok": true
        },
        {
          "text": "Classification: an admissible heuristic here.",
          "ok": false
        },
        {
          "text": "Classification: a consistent heuristic here.",
          "ok": false
        }
      ],
      "takeaway": "A single state with h(X)>h*(X) disproves admissibility. With h(G)=0, consistency would imply admissibility, so the heuristic is not consistent either."
    }
  ],
  "ai-2026T2AN-8": [
    {
      "label": "Part (a) · Two-Ply Recurrence",
      "prompt": "On leaves 0, 1, ..., 2^k - 1 left-to-right, MAX (height k) always picks its right child (+2^(k-1)) and MIN (height k-1) always picks its left child (+0). Which recurrence holds for V_max(k)?",
      "type": "MCQ",
      "options": [
        {
          "text": "Recurrence: V_max(k)=2^k+V_max(k-1).",
          "ok": false
        },
        {
          "text": "Recurrence: V_max(k)=2^(k-2)+V_max(k-2).",
          "ok": false
        },
        {
          "text": "Recurrence: V_max(k)=2^(k-1)+V_max(k-2).",
          "ok": true
        }
      ],
      "takeaway": "MAX's right choice adds 2^(k-1), and the following MIN left choice adds zero. Two plies are removed, yielding V_max(k)=2^(k-1)+V_max(k-2)."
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
  ],
  "ai-2026T2AN-12": [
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
          "text": "Yes; the marked value 42 being below 46 proves global optimality.",
          "ok": false
        },
        {
          "text": "No; overestimated unexpanded branches concealed the cheaper cost 24.",
          "ok": true
        },
        {
          "text": "Yes; AO* guarantees the optimum without any admissibility condition.",
          "ok": false
        }
      ],
      "takeaway": "The returned cost 42 is greater than the known cost-24 solution through B AND C. Admissibility is required globally, including unexpanded branches, not merely along the marked graph."
    }
  ],
  "ai-2026T2AN-13": [
    {
      "label": "Part (a) · Why B1 (R1) and B2 (R2) Fail to Match",
      "prompt": "After routing WMEs 201–206 through the Alpha net: A7={201(2Y),206(1X)}, A8={204(2Y)}, A16={203(1X)}, and A17 (school=YES) is empty. Why do neither R1 nor R2 enter the conflict set?",
      "type": "MCQ",
      "options": [
        {
          "text": "R1 consumes 201 at A7 before A8; R2 lacks a WME in A17.",
          "ok": false
        },
        {
          "text": "R1 rejects 204's extra floor field; R2 lacks a WME in A17.",
          "ok": false
        },
        {
          "text": "R1 fails its shared-pno join; R2 lacks a matching WME in A17.",
          "ok": true
        }
      ],
      "takeaway": "R1 needs one common pno across A7, A8 and A16, but 2Y and 1X cannot join. R2 has empty A17. Extra attributes are harmless, and a WME may match multiple alpha leaves."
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
  ],
  "ai-2026T2AN-16": [
    {
      "label": "Part (a) · Decode ACTION-2 and ACTION-3 From Stack Preconditions",
      "prompt": "Reading the stack bottom-to-top: ACTION-2 pushes preconditions {armEmpty, clear(B), on(B,D)} (to achieve holding(B)), and ACTION-3 pushes {holding(A)} (to achieve armEmpty). What are ACTION-2 and ACTION-3?",
      "type": "MCQ",
      "options": [
        {
          "text": "ACTION-2: Unstack(B,D); ACTION-3: Putdown(A).",
          "ok": true
        },
        {
          "text": "ACTION-2: Pickup(B); ACTION-3: Stack(A,B).",
          "ok": false
        },
        {
          "text": "ACTION-2: Stack(B,D); ACTION-3: Pickup(A).",
          "ok": false
        }
      ],
      "takeaway": "armEmpty, clear(B), on(B,D) identify Unstack(B,D). The single precondition holding(A), with the goal armEmpty, identifies Putdown(A). Neither Pickup nor Stack has that precondition pattern."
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
  ],
  "ai-2026T2AN-17": [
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
          "text": "No; holding(B) must be supplied initially in addition to holding(A).",
          "ok": false
        },
        {
          "text": "No; armEmpty must be supplied initially in addition to holding(A).",
          "ok": false
        },
        {
          "text": "Yes; each preceding action supplies the next missing precondition.",
          "ok": true
        }
      ],
      "takeaway": "With clear(B), on(B,D) and clear(C) already true, holding(A) enables Putdown(A), which adds armEmpty. Unstack(B,D) then adds holding(B), enabling Stack(B,C). Intermediate facts need not be initial triggers."
    }
  ],
  "ai-2026T2AN-18": [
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
          "text": "Blocked pair: Unstack(A,B) and Stack(A,B).",
          "ok": false
        },
        {
          "text": "Blocked pair: Unstack(B,C) and Stack(D,B).",
          "ok": true
        },
        {
          "text": "Blocked pair: none of the candidate actions.",
          "ok": false
        },
        {
          "text": "Blocked pair: Pickup(D) and Putdown(D).",
          "ok": false
        }
      ],
      "takeaway": "Unstack(B,C) needs the mutex pair armEmpty/clear(B); Stack(D,B) needs the mutex pair holding(D)/clear(B). Their preconditions are present but not pairwise compatible."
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
  ],
  "ai-2026T2AN-19": [
    {
      "label": "Part (a) · Exclude Blocked Actions and Existing P_k Propositions",
      "prompt": "Why are holding(B), clear(C), on(D,B), and on(A,B) ALL invalid answers for NEW propositions in P_(k+1) \\ P_k?",
      "type": "MCQ",
      "options": [
        {
          "text": "The first three lack allowed producers; on(A,B) was already in P_k.",
          "ok": true
        },
        {
          "text": "The first three were in P_k; on(A,B) is newly deleted from P_k.",
          "ok": false
        },
        {
          "text": "The first three cannot be add effects; on(A,B) lacks any producer.",
          "ok": false
        }
      ],
      "takeaway": "holding(B), clear(C) and on(D,B) would require blocked Unstack(B,C) or Stack(D,B). on(A,B) already belongs to P_k. New propositions must come from allowed actions and survive the set difference P_(k+1)P_k."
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
  ],
  "ai-2026T2AN-21": [
    {
      "label": "Part (a) · Forward-Phase Necessary Condition",
      "prompt": "Before GraphPlan even attempts solution extraction at layer P_k, what MUST hold for the goal propositions in P_k?",
      "type": "MCQ",
      "options": [
        {
          "text": "All goals must appear in P_k, and every goal pair must be non-mutex.",
          "ok": true
        },
        {
          "text": "All goals must appear in P_k, and the graph must have reached level-off.",
          "ok": false
        },
        {
          "text": "All goals must appear in P_k, with no condition on their pairwise mutexes.",
          "ok": false
        }
      ],
      "takeaway": "Goal presence plus pairwise non-mutex status is necessary before extraction. Level-off is not required, and pairwise compatibility alone is not sufficient: backward extraction must also succeed."
    },
    {
      "label": "Part (b) · Backward-Phase Sufficient Condition",
      "prompt": "What must succeed during backward extraction from P_k down to P_0 for GraphPlan to return a valid plan?",
      "type": "MCQ",
      "options": [
        {
          "text": "Choose supports covering only the final layer's subgoals; require the final mutex set to be entirely empty.",
          "ok": false
        },
        {
          "text": "Choose exactly one real support for each level's subgoals; regress its preconditions to P0, excluding no-ops.",
          "ok": false
        },
        {
          "text": "Choose non-mutex supports covering each level's subgoals; regress their preconditions to P0, allowing no-ops.",
          "ok": true
        }
      ],
      "takeaway": "Extraction needs a pairwise non-mutex action set at every level, covering the active subgoals. Its preconditions become the next subgoals, until they hold in P0. No-ops are legitimate supports; unrelated mutexes need not disappear."
    }
  ],
  "ai-2026T2AN-23": [
    {
      "label": "Part (a) · Enumerate Relations Over the Domains",
      "prompt": "Given D_A = D_B = {0,2,4,6}, D_C = {2,4,6}, R_AB: B = mod(3A,4), and R_CA: A = mod(2C,3). Notice C=2 gives mod(4,3)=1 (not in D_A!). What is the allowed set of A values appearing in R_CA?",
      "type": "MCQ",
      "options": [
        {
          "text": "Allowed A values in R_CA: {0,1,2}",
          "ok": false
        },
        {
          "text": "Allowed A values in R_CA: {0,2,4,6}",
          "ok": false
        },
        {
          "text": "Allowed A values in R_CA: {0,2}",
          "ok": true
        }
      ],
      "takeaway": "C=2 gives A=1, outside D_A, so that tuple is excluded. C=4 gives A=2 and C=6 gives A=0; R_CA={(4,2),(6,0)}."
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
          "text": "Undecidable; testing 3-consistency requires a fourth variable.",
          "ok": false
        },
        {
          "text": "Yes; some pairs extending to C are enough for 3-consistency.",
          "ok": false
        },
        {
          "text": "No; the consistent pair (4,0) has no extension to variable C.",
          "ok": true
        }
      ],
      "takeaway": "3-consistency extends every consistent assignment on two variables to any third variable. Pair (4,0) is consistent in R_AB but cannot extend to C, so the property fails despite existing solutions."
    }
  ],
  "ai-2026T2AN-24": [
    {
      "label": "Part (a) · Filter C ∈ {2, 4, 6} Through R_CA and R_CB",
      "prompt": "Using R_CA = R_CB = {(4,2), (6,0)} (since C=2 yields 1 ∉ D_A), what (A, B) pairs are forced by C = 4 and C = 6?",
      "type": "MCQ",
      "options": [
        {
          "text": "For C=4: (A,B)=(2,2); for C=6: (A,B)=(0,0).",
          "ok": true
        },
        {
          "text": "For C=4: (A,B)=(1,1); for C=6: (A,B)=(2,2).",
          "ok": false
        },
        {
          "text": "For C=4: (A,B)=(4,0); for C=6: (A,B)=(6,2).",
          "ok": false
        }
      ],
      "takeaway": "R_CA and R_CB both give 2 at C=4 and 0 at C=6. C=2 would produce 1, outside D_A and D_B, so it is not a surviving candidate."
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
  ],
  "ai-2026T2AN-25": [
    {
      "label": "Part (a) · Constraint Graph Topology for 8-Queens",
      "prompt": "Modeling 8-Queens with 8 column variables Q_1..Q_8, each distinct pair {Q_i, Q_j} shares one binary no-attack constraint (Q_i != Q_j and |Q_i - Q_j| != |i - j|). What is the constraint graph?",
      "type": "MCQ",
      "options": [
        {
          "text": "Topology: an 8-by-8 grid, with one constraint per board square.",
          "ok": false
        },
        {
          "text": "Topology: an undirected K8, with one binary constraint per pair.",
          "ok": true
        },
        {
          "text": "Topology: a directed K8, with two separately counted arcs per pair.",
          "ok": false
        }
      ],
      "takeaway": "Every unordered pair of column variables shares one no-attack relation, making the graph K8. Its row and diagonal restrictions belong to that one relation; directed representations do not double the constraint count."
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
  ],
  "ai-2026T2FN-3": [
    {
      "label": "Part (a) · Fencepost Parity of Node Count N",
      "prompt": "Here side length D is an EVEN integer, and tiling with 1m×1m squares creates (D+1) nodes per side, so N = (D+1)^2. Is N EVEN or ODD?",
      "type": "MCQ",
      "options": [
        {
          "text": "N has even parity: the even side length D is squared for the node count.",
          "ok": false
        },
        {
          "text": "N has variable parity: even D≡0 and D≡2 (mod 4) give different results.",
          "ok": false
        },
        {
          "text": "N has odd parity: the node-side length D+1 is odd and is then squared.",
          "ok": true
        }
      ],
      "takeaway": "D unit intervals create D+1 nodes per side. Thus even D gives odd D+1 and odd N=(D+1)^2, independent of the value of D mod 4."
    },
    {
      "label": "Part (b) · Bipartite Cycle Length Constraint",
      "prompt": "Coloring every grid node (x, y) by (x + y) mod 2 makes the 2D grid bipartite (every edge flips color). What must the length of ANY closed cycle in a bipartite graph be?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cycle-length parity: even, returning to the starting colour.",
          "ok": true
        },
        {
          "text": "Cycle-length parity: unrestricted, for any length at least 3.",
          "ok": false
        },
        {
          "text": "Cycle-length parity: odd, returning to the starting colour.",
          "ok": false
        }
      ],
      "takeaway": "Every edge flips the bipartite colour. Returning to the start therefore takes an even number of edges, so an odd-node grid cannot have a Hamiltonian cycle."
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
  ],
  "ai-2026T2FN-4": [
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
          "text": "Last boundary midpoint: West, at (0,D/2).",
          "ok": false
        },
        {
          "text": "Last boundary midpoint: South, at (D/2,0).",
          "ok": true
        },
        {
          "text": "Last boundary midpoint: North, at (D/2,D).",
          "ok": false
        },
        {
          "text": "Last boundary midpoint: East, at (D,D/2).",
          "ok": false
        }
      ],
      "takeaway": "FIFO BFS preserves the East, North, West, South generation order at that depth, placing the South midpoint last among the four boundary midpoints."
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
  ],
  "ai-2026T2FN-5": [
    {
      "label": "Part (a) · Step Cost & A* Optimality Guarantee",
      "prompt": "With (u,v) = (D-x, D-y), S=(D/2, D/2), G=(0,0), and h(u,v) = u^2 + v^2, moving 1m East from u to u-1 has edge cost k = e^(|Δh|) = e^(2u-1). Why is A* guaranteed to find an optimal monotonic path?",
      "type": "MCQ",
      "options": [
        {
          "text": "Optimality follows from assigning the same cost e^(D^2) to every generated grid edge.",
          "ok": false
        },
        {
          "text": "Optimality follows from e^t>t: each edge dominates the change in h, so h is consistent.",
          "ok": true
        },
        {
          "text": "Optimality follows from A*'s priority rule even when h overestimates the remaining cost.",
          "ok": false
        }
      ],
      "takeaway": "Let t=|h(X)−h(Y)|. Since k=e^t>t, h(X)≤k+h(Y) on every edge. With h(G)=0, consistency implies admissibility and the A* optimality guarantee; the edge costs are not uniform."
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
  ],
  "ai-2026T2FN-6": [
    {
      "label": "Part (a) · Edge-by-Edge Inequality",
      "prompt": "On every grid edge (X, Y), k(X, Y) = e^(|h(X) - h(Y)|). Using the calculus inequality e^t > t for all t >= 0, how does |h(X) - h(Y)| compare to k(X, Y)?",
      "type": "MCQ",
      "options": [
        {
          "text": "On every edge: the ordering of |h(X)−h(Y)| and k(X,Y) needs D.",
          "ok": false
        },
        {
          "text": "On edges with u≥2: |h(X)−h(Y)| > k(X,Y), since t exceeds e^t.",
          "ok": false
        },
        {
          "text": "On every edge: |h(X)−h(Y)| < k(X,Y), since e^t>t for t≥0.",
          "ok": true
        }
      ],
      "takeaway": "Substitute t=|h(X)−h(Y)|≥0 into e^t>t. The change in heuristic is strictly below k(X,Y), independently of D, establishing the required consistency inequality."
    },
    {
      "label": "Part (b) · Admissibility Verdict",
      "prompt": "Summing 2m - 1 < e^(2m-1) along any path from X=(u,v) to G=(0,0) gives h(X) = u^2 + v^2 <= h*(X) everywhere (with h(G)=0). What is the heuristic?",
      "type": "MCQ",
      "options": [
        {
          "text": "h is admissible for the stated grid costs at every scale.",
          "ok": true
        },
        {
          "text": "h is admissible for the stated grid costs only at small D.",
          "ok": false
        },
        {
          "text": "h is inadmissible for the stated grid costs at all scales.",
          "ok": false
        }
      ],
      "takeaway": "The pathwise inequality gives h(X)≤h*(X) everywhere, with h(G)=0, so h is admissible for every allowed D. Here the edgewise proof also establishes consistency."
    }
  ],
  "ai-2026T2FN-9": [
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
          "text": "M1 must inspect F because its alpha remains 60, below its beta of 80.",
          "ok": true
        },
        {
          "text": "M1 must inspect F because a leaf child is exempt from beta-cut pruning.",
          "ok": false
        },
        {
          "text": "M1 must inspect F because each subtree is allowed only one cutoff total.",
          "ok": false
        }
      ],
      "takeaway": "N1's cutoff removes N1's remaining children D and E, not M1's sibling child F. Returning 35, or the clipped bound 60, leaves M1's alpha=max(60,35)=60<80, so M1 cannot beta-cut F."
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
  ],
  "ai-2026T2FN-10": [
    {
      "label": "Part (a) · Tracing Left-Left MAX Node L1",
      "prompt": "From Q = [(R, L, 20)], R pushes L & Ri; DFS pops MIN L -> pushes L1 -> MAX L1 pushes BOTH A and B into Q. A(12) becomes (A, S, 12), then B(42) becomes (B, S, 20) and solves L1, purging A and pushing right sibling L2. Did A and B enter Q?",
      "type": "MCQ",
      "options": [
        {
          "text": "Only A entered Q as LIVE before the first leaf was evaluated.",
          "ok": false
        },
        {
          "text": "Both A and B entered Q as LIVE before either leaf was evaluated.",
          "ok": true
        },
        {
          "text": "Neither A nor B entered Q as LIVE before L1 became SOLVED.",
          "ok": false
        }
      ],
      "takeaway": "Expanding LIVE MAX L1 inserts both children at once. A and B entered the queue even though A was later purged when B solved L1."
    },
    {
      "label": "Part (b) · Tracing Left-Right MAX Node L2 (Crucial Trap!)",
      "prompt": "When (L2, L, 20) (a MAX node with leaves C(54), D(18), E(36)) is popped, SSS* pushes ALL three children (C, L, 20), (D, L, 20), (E, L, 20) onto Q before C(54) pops and solves L2 -> L -> R. Did D and E make it to the queue?",
      "type": "MCQ",
      "options": [
        {
          "text": "Only D entered Q; C solved L2 before the insertion of E.",
          "ok": false
        },
        {
          "text": "Neither D nor E entered Q; C solved L2 before their insertion.",
          "ok": false
        },
        {
          "text": "Both D and E entered Q; L2 inserted them before C was popped.",
          "ok": true
        }
      ],
      "takeaway": "A LIVE MAX inserts all its children, C,D,E, before any is popped. D and E were queued and later purged; they are not examples of never-queued nodes."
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
  ],
  "ai-2026T2FN-12": [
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
          "text": "Yes; admissibility on the explored branch alone certifies the optimum.",
          "ok": false
        },
        {
          "text": "No; overestimates on unexpanded A and B hid the cheaper cost-30 solution.",
          "ok": true
        },
        {
          "text": "Yes; the returned cost 42 being below 50 certifies the global optimum.",
          "ok": false
        }
      ],
      "takeaway": "The returned 42 exceeds the known cost-30 optimum. Admissibility must hold on unexplored alternatives too; admissible estimates on C,F,G alone cannot guarantee AO* optimality."
    }
  ],
  "ai-2026T2FN-16": [
    {
      "label": "Part (a) · Decode ACTION-2 and ACTION-3 From the FN Stack",
      "prompt": "In the 10-line FN stack, ACTION-2 sits beneath {armEmpty, clear(D), on(D,C)} (achieving clear(C)) and ACTION-3 sits beneath {holding(A)} (achieving armEmpty). Identify ACTION-2 and ACTION-3.",
      "type": "MCQ",
      "options": [
        {
          "text": "ACTION-2: Stack(D,C); ACTION-3: Pickup(A).",
          "ok": false
        },
        {
          "text": "ACTION-2: Unstack(D,C); ACTION-3: Putdown(A).",
          "ok": true
        },
        {
          "text": "ACTION-2: Unstack(B,C); ACTION-3: Putdown(D).",
          "ok": false
        }
      ],
      "takeaway": "armEmpty, clear(D), on(D,C) uniquely specify Unstack(D,C); holding(A) with the goal armEmpty specifies Putdown(A). Keep the lifted block and supporting block in that order."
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
  ],
  "ai-2026T2FN-17": [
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
          "text": "The cascade runs because Putdown(A) adds armEmpty to the other satisfied preconditions.",
          "ok": true
        },
        {
          "text": "The cascade runs only if armEmpty is also included among the initial trigger facts.",
          "ok": false
        },
        {
          "text": "The cascade runs because Unstack(D,C) has no armEmpty precondition to establish.",
          "ok": false
        }
      ],
      "takeaway": "Putdown(A) establishes armEmpty; clear(D) and on(D,C) were already true, so Unstack(D,C) executes next. The stack then pauses at holding(B). Only holding(A) is the required current-state trigger."
    }
  ],
  "ai-2026T2FN-18": [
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
          "text": "Both survive because FN action insertion ignores all pairwise precondition mutexes.",
          "ok": false
        },
        {
          "text": "Both survive because FN blocks holding(D)/clear(B) but permits their use in Stack.",
          "ok": false
        },
        {
          "text": "Both survive because neither action has a mutex pair within its own preconditions.",
          "ok": true
        }
      ],
      "takeaway": "In FN, holding(D) and clear(B) are non-mutex. The mutex involving on(D,A) is with clear(A), not clear(D) or armEmpty. Each action's own precondition set is compatible; do not import AN's graph."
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
  ],
  "ai-2026T2FN-19": [
    {
      "label": "Part (a) · Avoid the Two FN Traps (on(D,A) and holding(B))",
      "prompt": "Why are BOTH on(D,A) and holding(B) WRONG answers for NEW propositions added to FN layer P_(k+1)?",
      "type": "MCQ",
      "options": [
        {
          "text": "on(D,A) was already in P_k; holding(B) has only a blocked producer here.",
          "ok": true
        },
        {
          "text": "on(D,A) and holding(B) are both deleted by Putdown(A), so neither persists.",
          "ok": false
        },
        {
          "text": "on(D,A) and holding(B) are both invalid predicates in this Blocks World.",
          "ok": false
        }
      ],
      "takeaway": "New means in P_(k+1) but not P_k. on(D,A) was already present, while holding(B) would require the blocked Unstack(B,C). Deleting effects do not remove propositions from the monotone planning graph."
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
  ],
  "ai-2026T2FN-20": [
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
          "text": "Twice N: 2^(2^k−k)",
          "ok": false
        },
        {
          "text": "Twice N: 2^(2^(k+1))",
          "ok": false
        },
        {
          "text": "Twice N: 2^(2^k+1)",
          "ok": true
        }
      ],
      "takeaway": "Multiplying by 2 adds 1 to the whole exponent: 2·2^(2^k)=2^(2^k+1). By contrast, 2^(2^(k+1)) equals N squared, and subtracting k divides N by 2^k."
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
  ],
  "ai-2026T2FN-21": [
    {
      "label": "Part (a) · Exact Planning-Graph Level-Off Definition",
      "prompt": "Because proposition sets grow monotonically and mutex sets shrink monotonically on finite STRIPS domains, the graph must eventually level off at some layer k. What defines level-off?",
      "type": "MCQ",
      "options": [
        {
          "text": "Level-off: identical proposition sets, even if their mutex sets still differ.",
          "ok": false
        },
        {
          "text": "Level-off: identical proposition sets and identical proposition-mutex sets.",
          "ok": true
        },
        {
          "text": "Level-off: an empty mutex set, even if new propositions enter the next layer.",
          "ok": false
        }
      ],
      "takeaway": "Both P_k=P_(k+1) and Mutex(P_k)=Mutex(P_(k+1)) are required. Proposition equality alone can precede later mutex relaxation; the final mutex set need not be empty."
    },
    {
      "label": "Part (b) · Both Unsolvability Termination Cases",
      "prompt": "Once the graph levels off at layer k, under which conditions does GraphPlan report that NO plan exists?",
      "type": "MCQ",
      "options": [
        {
          "text": "Failure: a fixed graph contains none of the goals; partial goal absence and persistent no-goods cannot prove it.",
          "ok": false
        },
        {
          "text": "Failure: fixed graph has missing/mutex goals, or failed extraction reaches a stable no-good set after level-off.",
          "ok": true
        },
        {
          "text": "Failure: the first extraction attempt fails with present goals, even before the graph or no-good sets stabilize.",
          "ok": false
        }
      ],
      "takeaway": "At graph level-off, missing goals or a mutex goal pair already prove failure. If goals are present and non-mutex, extraction failure must persist to stabilization of the memoized no-good sets; one failed extraction is not enough."
    }
  ],
  "ai-2026T2FN-23": [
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
          "text": "Undecidable; 3-consistency needs a fourth variable outside this network.",
          "ok": false
        },
        {
          "text": "No; the consistent R_AB pair (6,0) has no extension to the third variable C.",
          "ok": true
        },
        {
          "text": "Yes; two other R_AB pairs extending to C suffice for the whole relation.",
          "ok": false
        }
      ],
      "takeaway": "Every consistent pair must extend to any third variable. Failure for (6,0) disproves 3-consistency even though (0,0) and (2,2) extend; no fourth variable is required."
    }
  ],
  "ai-2026T2FN-24": [
    {
      "label": "Part (a) · Enumerate Over C ∈ {2, 4, 6}",
      "prompt": "From Q23, R_CA = R_CB = {(4,2), (6,0)} (C=2 gives mod(4,3)=1 ∉ D_A). Which two candidate triples (A, B, C) survive R_CA and R_CB?",
      "type": "MCQ",
      "options": [
        {
          "text": "Surviving triples: (2,2,4) and (0,0,6).",
          "ok": true
        },
        {
          "text": "Surviving triples: (1,1,2) and (2,2,4).",
          "ok": false
        },
        {
          "text": "Surviving triples: (6,0,6) and (2,2,4).",
          "ok": false
        }
      ],
      "takeaway": "C=4 forces A=B=2; C=6 forces A=B=0. C=2 would force 1 outside the domains, and A=6 has no supporting tuple in R_CA."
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
  ],
  "ai-2026T2FN-25": [
    {
      "label": "Part (a) · Solvability by CSP Algorithms (Option A vs B)",
      "prompt": "Having fewer than C(n, 2) binary constraints simply means the constraint graph is sparse (some variable pairs are unconstrained). Can standard CSP algorithms (backtracking, AC-3, FC) still solve such a network?",
      "type": "MCQ",
      "options": [
        {
          "text": "Standard solvers apply to sparse networks only when their topology is an acyclic tree.",
          "ok": false
        },
        {
          "text": "Standard solvers require a complete graph, with a binary relation for every variable pair.",
          "ok": false
        },
        {
          "text": "Standard solvers apply to sparse networks, whether their topology is cyclic or acyclic.",
          "ok": true
        }
      ],
      "takeaway": "A sparse constraint graph is a valid CSP input: missing edges mean unconstrained variable pairs. Backtracking, AC-3 and forward checking still apply. Solver applicability is not a promise that a satisfying assignment exists."
    },
    {
      "label": "Part (b) · Satisfiability Guarantee (Options C, D, E)",
      "prompt": "Does having fewer than nC2 constraints guarantee a solution always exists (D) or never exists (E), or can it be either satisfiable or unsatisfiable (C)?",
      "type": "MCQ",
      "options": [
        {
          "text": "Sparsity permits either outcome: the remaining constraints may or may not be satisfiable.",
          "ok": true
        },
        {
          "text": "Sparsity guarantees satisfiability: fewer constraints always leave a valid assignment.",
          "ok": false
        },
        {
          "text": "Sparsity guarantees unsatisfiability: missing constraints rule out every assignment.",
          "ok": false
        }
      ],
      "takeaway": "Constraint count alone cannot determine satisfiability. For example, an isolated variable plus an uncolourable two-colour triangle is sparse yet unsatisfiable; compatible sparse networks also exist."
    }
  ],
  "ai-2026T2FN-26": [
    {
      "label": "Part (a) · Exact Index & Consistency Qualifier",
      "prompt": "In the formal definition of i-Consistency (1-node, 2-arc, 3-path, ..., i), how many variables are in the starting partial assignment, and what condition must that partial assignment already satisfy?",
      "type": "MCQ",
      "options": [
        {
          "text": "Start with any consistent assignment on any i variables, then extend it.",
          "ok": false
        },
        {
          "text": "Start with any arbitrary assignment on any i−1 variables, then extend it.",
          "ok": false
        },
        {
          "text": "Start with any consistent assignment on any i−1 variables, then extend it.",
          "ok": true
        }
      ],
      "takeaway": "i-consistency starts with any consistent assignment to any i−1 variables and extends it to any additional i-th variable. Dropping consistency or shifting the starting set to i variables changes the definition."
    },
    {
      "label": "Part (b) · Extension Condition to the i-th Variable",
      "prompt": "What must exist for ANY distinct i-th variable X_i to make the CSP i-consistent?",
      "type": "MCQ",
      "options": [
        {
          "text": "Some domain value must satisfy all constraints among the selected i variables.",
          "ok": true
        },
        {
          "text": "Some domain value must satisfy constraints with just one selected prior variable.",
          "ok": false
        },
        {
          "text": "Every domain value must satisfy all constraints among the selected i variables.",
          "ok": false
        }
      ],
      "takeaway": "At least one value for the chosen i-th variable must extend the assignment consistently with every selected prior variable. It need not be every value, and support for only one prior variable is insufficient."
    }
  ],
  "ai-2026T2FN-27": [
    {
      "label": "Part (a) · Waltz vs Huffman–Clowes Capabilities",
      "prompt": "Waltz extended Huffman–Clowes from 4 edge labels and trihedral (<=3-edge) shadow-free objects to 50+ edge labels and K/X/M/Peak junctions. Which statements are TRUE about Waltz?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cracks/shadows: excluded; non-trihedral vertices: excluded; detection/removal: unsupported.",
          "ok": false
        },
        {
          "text": "Cracks/shadows: handled; non-trihedral vertices: handled; detection/removal: supported.",
          "ok": true
        },
        {
          "text": "Cracks/shadows: handled; non-trihedral vertices: handled; detection/removal: unsupported.",
          "ok": false
        }
      ],
      "takeaway": "Waltz extends Huffman–Clowes to cracks, shadows and non-trihedral junctions, and supports detecting/removing cracks and shadows. Shadow-free trihedral restrictions belong to the earlier system."
    },
    {
      "label": "Part (b) · Why Time Complexity Option F (log(E) + log(V)) Is False",
      "prompt": "Why can Waltz's constraint-propagation algorithm NEVER run in O(log(E) + log(V)) time?",
      "type": "MCQ",
      "options": [
        {
          "text": "A full run must enumerate every labelling, so every drawing takes exponential time in V.",
          "ok": false
        },
        {
          "text": "A full run must inspect junctions and edges, so reading the input alone requires Ω(V+E).",
          "ok": true
        },
        {
          "text": "A full run need only read junctions, so edge count E cannot affect its input-reading bound.",
          "ok": false
        }
      ],
      "takeaway": "Processing the complete explicit drawing requires reading its junctions and edges, giving an Ω(V+E) lower bound. Constraint propagation does not require enumerating every global labelling on every figure, and edges are essential inputs."
    }
  ],
  "ai-2025T3AN-3": [
    {
      "label": "Part (a) · Manhattan heuristic choice after expanding S",
      "prompt": "With G at (3,3), S(0,2) expands to A(1,1) with h=4 and B(1,3) with h=2. Which node does Best-First Search pick next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next step: expand B using its lower h value.",
          "ok": true
        },
        {
          "text": "Next step: expand A and B in one iteration.",
          "ok": false
        },
        {
          "text": "Next step: expand A using its alphabetic rank.",
          "ok": false
        },
        {
          "text": "Next step: expand A using its edge cost.",
          "ok": false
        }
      ],
      "takeaway": "Greedy Best-First Search uses h alone: h(B)=2 beats h(A)=4. Edge cost and alphabetical order cannot override a strict heuristic advantage."
    },
    {
      "label": "Part (b) · Tie at h=2 after expanding B",
      "prompt": "Expanding B adds C(h=2) and D(h=2) to OPEN = [C(2), D(2), A(4)]. What happens next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Pop A at h=4; bypass the tied h=2 entries.",
          "ok": false
        },
        {
          "text": "Pop D at h=2; generate F, not the goal G.",
          "ok": false
        },
        {
          "text": "Pop C at h=2; generate E but not the goal.",
          "ok": false
        },
        {
          "text": "Pop C at h=2; generate the goal G at h=0.",
          "ok": true
        }
      ],
      "takeaway": "Alphabetical tie-breaking chooses C before D, and C generates G(0). D also connects directly to G, so the alternate tie choice still reaches the goal without a detour."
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
  ],
  "ai-2025T3AN-4": [
    {
      "label": "Part (a) · f-values from S and B",
      "prompt": "S expands to B(g=2, h=2, f=4) and A(g=1, h=4, f=5). After picking B(f=4), what are the f-values of its new neighbors C and D?",
      "type": "MCQ",
      "options": [
        {
          "text": "C: g=4, h=4, f=8; D: g=3, h=2, f=5.",
          "ok": false
        },
        {
          "text": "C: g=2, h=2, f=4; D: g=1, h=2, f=3.",
          "ok": false
        },
        {
          "text": "C: g=3, h=2, f=5; D: g=4, h=2, f=6.",
          "ok": false
        },
        {
          "text": "C: g=4, h=2, f=6; D: g=3, h=2, f=5.",
          "ok": true
        }
      ],
      "takeaway": "Accumulate g from S through B, then add each child's h: C has g=4,h=2,f=6 and D has g=3,h=2,f=5. A and D tie at f=5; alphabetical order then selects A."
    },
    {
      "label": "Part (b) · Why A* misses the cost-4 path S,A,E,F,G",
      "prompt": "Expanding A(g=1) generates E(g=2, h=4, f=6). Then expanding D(g=3, f=5) generates G(g=5, h=0, f=5). What happens next?",
      "type": "MCQ",
      "options": [
        {
          "text": "G with f=5 is popped before E with f=6.",
          "ok": true
        },
        {
          "text": "G with f=5 is postponed until OPEN empties.",
          "ok": false
        },
        {
          "text": "A lowers D to f=4 before G can be popped.",
          "ok": false
        },
        {
          "text": "E with f=6 is popped before G with f=5.",
          "ok": false
        }
      ],
      "takeaway": "A* pops the least f entry, so G(5) precedes E(6) and ends the search. Manhattan h(E)=4 overestimates the true remaining cost 2, concealing the cheaper route through E."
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
  ],
  "ai-2025T3AN-5": [
    {
      "label": "Part (a) · Minimum-cost partial paths up to g=3",
      "prompt": "BnB extends strictly by path cost g (ignoring h). Extending S->(S,A,1),(S,B,2) then (S,A)->(S,A,E,2) yields which two g=3 paths?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cost-3 paths: (S,A,E) and (S,B,D).",
          "ok": false
        },
        {
          "text": "Cost-3 paths: (S,B,C) and (S,A,D).",
          "ok": false
        },
        {
          "text": "Cost-3 paths: (S,B,D) and (S,A,E,F).",
          "ok": true
        },
        {
          "text": "Cost-3 paths: (S,B,D,G) and (S,A,E,F).",
          "ok": false
        }
      ],
      "takeaway": "Adding path weights gives g(S,B,D)=3 and g(S,A,E,F)=3. S,A,E has cost 2, and including G after D raises the path cost rather than leaving it at 3."
    },
    {
      "label": "Part (b) · Termination rule when (S,B,D,G, g=5) is generated",
      "prompt": "Extending (S,B,D, g=3) generates (S,B,D,G, g=5), while extending (S,A,E,F, g=3) generates (S,A,E,F,G, g=4). Why doesn't BnB stop at g=5?",
      "type": "MCQ",
      "options": [
        {
          "text": "BnB stops on the first generated goal, without comparing queued paths.",
          "ok": false
        },
        {
          "text": "BnB waits for all goal paths to be generated before selecting any goal.",
          "ok": false
        },
        {
          "text": "BnB stops on a goal popped as the minimum-cost path currently in OPEN.",
          "ok": true
        },
        {
          "text": "BnB ranks goal paths by edge count rather than by their total weights.",
          "ok": false
        }
      ],
      "takeaway": "Generating the cost-5 goal does not terminate BnB. The cost-4 goal enters OPEN and is popped first because the queue is ordered by path cost, not edge count."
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
  ],
  "ai-2025T3AN-8": [
    {
      "label": "Part (a) · Tightest alpha/beta bounds at N's parent",
      "prompt": "Along root-MAX path [5, 17, 7, 11, 9, N], depth-4 MAX (eval 9) is N's parent. What (alpha, beta) bounds does depth-4 MAX hold before evaluating N?",
      "type": "MCQ",
      "options": [
        {
          "text": "Parent bounds: alpha=9, beta=17.",
          "ok": false
        },
        {
          "text": "Parent bounds: alpha=7, beta=11.",
          "ok": false
        },
        {
          "text": "Parent bounds: alpha=9, beta=11.",
          "ok": true
        },
        {
          "text": "Parent bounds: alpha=5, beta=17.",
          "ok": false
        }
      ],
      "takeaway": "Take the maximum of MAX bounds, max(5,7,9)=9, and the minimum of MIN bounds, min(17,11)=11. Keep player-specific bound updates separate."
    },
    {
      "label": "Part (b) · Cutoff inequality at depth-4 MAX",
      "prompt": "When child N returns eval(N) to depth-4 MAX (alpha=9, beta=11), what condition prunes N's remaining siblings?",
      "type": "MCQ",
      "options": [
        {
          "text": "Sibling cutoff test: eval(N) ≥ 11.",
          "ok": true
        },
        {
          "text": "Sibling cutoff test: eval(N) ≥ 17.",
          "ok": false
        },
        {
          "text": "Sibling cutoff test: eval(N) > 11.",
          "ok": false
        },
        {
          "text": "Sibling cutoff test: eval(N) ≤ 9.",
          "ok": false
        }
      ],
      "takeaway": "The MAX parent cuts when max(9,eval(N))≥beta=11, equivalently eval(N)≥11. Equality counts; 17 is an older, weaker beta bound."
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
  ],
  "ai-2025T3AN-10": [
    {
      "label": "Part (a) · Why OPEN never branches in this tree",
      "prompt": "In C010_011, every MAX node (squares R, M1, M2) has out-degree 1, while branching occurs at MIN nodes (m1, m2, m3). What does OPEN contain after reaching A=11?",
      "type": "MCQ",
      "options": [
        {
          "text": "OPEN contains only [(B,L,∞)].",
          "ok": false
        },
        {
          "text": "OPEN contains only [(A,S,11)].",
          "ok": true
        },
        {
          "text": "OPEN contains only [(D,S,54)].",
          "ok": false
        },
        {
          "text": "OPEN contains only [(M2,L,∞)].",
          "ok": false
        }
      ],
      "takeaway": "LIVE MIN nodes insert only their first child, and every MAX node has one child. No competing subtree is queued, so after reaching A, OPEN is exactly [(A,S,11)]."
    },
    {
      "label": "Part (b) · What happens to siblings B=70, C=48, D=54?",
      "prompt": "When (A,S,11) pops, its parent m2 is MIN with right sibling B=70 (and later M1's MIN parent m1 has right sibling M2->m3->{C,D}). Does SSS* skip B, C, or D?",
      "type": "MCQ",
      "options": [
        {
          "text": "SOLVED set: A alone; larger sibling values are skipped.",
          "ok": false
        },
        {
          "text": "SOLVED set: A and B; the right subtree is skipped.",
          "ok": false
        },
        {
          "text": "SOLVED set: A and C; B and D never become SOLVED.",
          "ok": false
        },
        {
          "text": "SOLVED set: A, B, C, D; later leaves use bound 11.",
          "ok": true
        }
      ],
      "takeaway": "MIN verifies each next sibling at the inherited bound 11. B,C,D all become SOLVED at min(11,leaf value)=11; their larger raw values do not justify skipping them."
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
  ],
  "ai-2025T3AN-11": [
    {
      "label": "Part (a) · Queue size when MAX ancestors solve",
      "prompt": "Because every MAX node (R, M1, M2) has out-degree 1, how many other entries sit in OPEN whenever M1, M2, or R becomes SOLVED?",
      "type": "MCQ",
      "options": [
        {
          "text": "Other OPEN entries: one.",
          "ok": false
        },
        {
          "text": "Other OPEN entries: zero.",
          "ok": true
        },
        {
          "text": "Other OPEN entries: two.",
          "ok": false
        },
        {
          "text": "Other OPEN entries: three.",
          "ok": false
        }
      ],
      "takeaway": "The queue has at most one entry throughout this trace. A popped SOLVED node leaves no competing entries for its degree-one MAX parent to purge."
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
  ],
  "ai-2025T3AN-12": [
    {
      "label": "Part (a) · First two expansions and Tie-breaker 2",
      "prompt": "S expands to OR-branch A (8+2=10) vs B&C ((8+2)+(4+2)=16), marking A. Expanding A marks AND-branch D(2)&E(1) (cost 7 < primitive I=10). Which unsolved child of A expands next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next tip: I, expanding the primitive OR alternative first.",
          "ok": false
        },
        {
          "text": "Next tip: E, taking the smaller h on the marked AND branch.",
          "ok": false
        },
        {
          "text": "Next tip: D, taking the larger h on the marked AND branch.",
          "ok": true
        },
        {
          "text": "Next tip: B, after re-marking S to its alternative branch.",
          "ok": false
        }
      ],
      "takeaway": "S stays marked to A, and A stays marked to D AND E. Tie-breaker 2 chooses the larger-cost unsolved child D(2), not E(1). Primitive I is already SOLVED and is not expanded."
    },
    {
      "label": "Part (b) · Flip at A after expanding E",
      "prompt": "Expanding E->H(1)&I(8) gives cost(E) = (1+2)+(8+2) = 13, pushing A's D&E branch to (3+2)+(13+2) = 20. What does A do next?",
      "type": "MCQ",
      "options": [
        {
          "text": "A keeps D AND E at 20; S remains LIVE at cost 22.",
          "ok": false
        },
        {
          "text": "S marks B AND C at 16; B must be expanded next.",
          "ok": false
        },
        {
          "text": "A marks primitive I at 10; I must be expanded next.",
          "ok": false
        },
        {
          "text": "A marks primitive I at 10; S becomes SOLVED at 12.",
          "ok": true
        }
      ],
      "takeaway": "A's D AND E branch rises to 20, above primitive I's cost 8+2=10. Re-marking to that SOLVED child solves A, then S at 12, below the alternative 16."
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
  ],
  "ai-2025T3AN-13": [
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
          "text": "Root values: 10 then 12",
          "ok": true
        },
        {
          "text": "Root values: 8 then 10",
          "ok": false
        },
        {
          "text": "Root values: 10 then 16",
          "ok": false
        },
        {
          "text": "Root values: 11 then 12",
          "ok": false
        }
      ],
      "takeaway": "After D solves, A's branch costs 8 and S=10. After E expands, A flips to the SOLVED primitive alternative at 10, so S=12 and terminates."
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
  ],
  "ai-2025T3AN-24": [
    {
      "label": "Part (a) · Producer sets of holding(A) and armEmpty",
      "prompt": "Among applicable layer k+1 actions {nop-1..6, Pickup(B), Putdown(A), Stack(A,B)}, what are the exact producer sets of holding(A) and armEmpty?",
      "type": "MCQ",
      "options": [
        {
          "text": "holding(A): {nop-2}; armEmpty: {nop-3,Putdown(A),Stack(A,B)}.",
          "ok": true
        },
        {
          "text": "holding(A): {nop-2,Pickup(A)}; armEmpty: {nop-3,Putdown(A)}.",
          "ok": false
        },
        {
          "text": "holding(A): {nop-2}; armEmpty: {nop-3,Putdown(A),Pickup(B)}.",
          "ok": false
        },
        {
          "text": "holding(A): {nop-2}; armEmpty: {nop-3,Pickup(B),Unstack(A,B)}.",
          "ok": false
        }
      ],
      "takeaway": "holding(A) is produced only by nop-2. armEmpty is produced by nop-3, Putdown(A) and Stack(A,B). Pickup(B) deletes armEmpty, and Pickup(A) is not among the applicable actions."
    },
    {
      "label": "Part (b) · Required mutex producer pairs",
      "prompt": "To prove holding(A) and armEmpty are mutex in layer k+1, ALL 1 x 3 producer pairs must be mutex. Which options list those exact pairs?",
      "type": "MCQ",
      "options": [
        {
          "text": "Required mutex pairs: nop-2/Putdown(A) and nop-2/Stack(A,B).",
          "ok": false
        },
        {
          "text": "Required mutex pairs: nop-2/nop-3, nop-2/Putdown(A), nop-2/Pickup(B).",
          "ok": false
        },
        {
          "text": "Required mutex pairs: nop-2/nop-3 and nop-2/Pickup(B).",
          "ok": false
        },
        {
          "text": "Required mutex pairs: nop-2/nop-3, nop-2/Putdown(A), nop-2/Stack(A,B).",
          "ok": true
        }
      ],
      "takeaway": "The one holding(A) producer must be mutex with all three armEmpty producers. The exact three pairs use nop-3, Putdown(A), Stack(A,B); Pickup(B) is not an armEmpty producer."
    }
  ],
  "ai-2025T3AN-27": [
    {
      "label": "Part (a) · Eliminate dead-end pair (A=2, B=6)",
      "prompt": "From R_AB = {(2,6), (3,5)}, why does (A=2, B=6) fail to extend to a solution?",
      "type": "MCQ",
      "options": [
        {
          "text": "The pair fails because A=2 lies outside the assigned domain of A.",
          "ok": false
        },
        {
          "text": "The pair fails because R_AC requires C=8 while R_BC requires C=7.",
          "ok": true
        },
        {
          "text": "The pair fails because C has no value supporting any R_AB pair.",
          "ok": false
        },
        {
          "text": "The pair fails because (2,6) is absent from the allowed R_AB tuples.",
          "ok": false
        }
      ],
      "takeaway": "The pair (2,6) is allowed by R_AB, but its required C values conflict: 8 from R_AC and 7 from R_BC. This is an extension failure, not a domain or R_AB-membership failure."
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
  ],
  "ai-2025T3FN-3": [
    {
      "label": "Part (a) · Greedy step from S(h=4)",
      "prompt": "Even though edge S-A=1 < S-B=4, S expands to A(h=4) and B(h=2). Which node does Best-First Search pick?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next node: D, chosen directly from S's children.",
          "ok": false
        },
        {
          "text": "Next node: A, chosen by its lower edge cost.",
          "ok": false
        },
        {
          "text": "Next node: B, chosen by its lower h value.",
          "ok": true
        },
        {
          "text": "Next node: A, chosen by its earlier alphabetic rank.",
          "ok": false
        }
      ],
      "takeaway": "Greedy Best-First Search compares h, so B(2) precedes A(4) despite the cheaper S→A edge. Alphabetical order resolves ties only; D is generated later from B."
    },
    {
      "label": "Part (b) · Tie-break at h=2 between D and E",
      "prompt": "With OPEN = [D(2), E(2), A(4)], both D and E connect directly to G(0). What path does alphabetical tie-breaking find?",
      "type": "MCQ",
      "options": [
        {
          "text": "Returned path: S,A,C,F,G",
          "ok": false
        },
        {
          "text": "Returned path: S,B,D,G",
          "ok": true
        },
        {
          "text": "Returned path: S,B,D,F,G",
          "ok": false
        },
        {
          "text": "Returned path: S,A,D,G",
          "ok": false
        }
      ],
      "takeaway": "Among D(2), E(2), A(4), alphabetical order pops D, which generates G(0). Thus the path is S,B,D,G. Choosing E on the tie instead would give S,B,E,G."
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
  ],
  "ai-2025T3FN-4": [
    {
      "label": "Part (a) · First two pops in A*",
      "prompt": "From S(g=0, h=4, f=4): A has g=1, h=4, f=5 and B has g=4, h=2, f=6. Popping A(f=5) generates C(g=2, h=4, f=6) and D(g=3, h=2, f=5). Which node pops next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next pop: D, using its smaller f value.",
          "ok": true
        },
        {
          "text": "Next pop: B, using its alphabetic rank.",
          "ok": false
        },
        {
          "text": "Next pop: C, using its smaller g value.",
          "ok": false
        },
        {
          "text": "Next pop: F, reached through C first.",
          "ok": false
        }
      ],
      "takeaway": "A* orders OPEN by f. D(5) strictly precedes B(6) and C(6); F has not yet been generated. Neither g alone nor alphabetic rank overrides a lower f."
    },
    {
      "label": "Part (b) · Why A* halts before expanding C",
      "prompt": "Popping D(g=3, f=5) generates G(g=5, h=0, f=5). Why doesn't A* find the cheaper cost-4 path S,A,C,F,G?",
      "type": "MCQ",
      "options": [
        {
          "text": "C stays at f=6 behind G at f=5, so G is popped and terminates the search.",
          "ok": true
        },
        {
          "text": "C has already entered CLOSED before D, so the cheaper route cannot be extended.",
          "ok": false
        },
        {
          "text": "C's next edge to F costs 5, so the route through C is more costly than claimed.",
          "ok": false
        },
        {
          "text": "G is popped first, but A* must continue until it proves the cheaper route through C.",
          "ok": false
        }
      ],
      "takeaway": "h(C)=4 exceeds h*(C)=2, keeping f(C)=6 above G's f=5. A* stops when it pops G and returns S,A,D,G; C was not closed, and the cheaper route is hidden by the overestimate."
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
  ],
  "ai-2025T3FN-5": [
    {
      "label": "Part (a) · Partial paths at g=3 in BnB",
      "prompt": "Starting from S(0): (S,A,1)->(S,A,C,2),(S,A,D,3); then (S,A,C,2)->(S,A,C,F,3). Which two g=3 paths generate goal candidates?",
      "type": "MCQ",
      "options": [
        {
          "text": "S,A,D yields goal cost 4; S,A,C,F yields goal cost 5.",
          "ok": false
        },
        {
          "text": "S,A,D yields goal cost 5; S,A,C,F yields goal cost 4.",
          "ok": true
        },
        {
          "text": "S,B,D yields goal cost 5; S,A,D yields goal cost 4.",
          "ok": false
        },
        {
          "text": "S,A,D yields goal cost 5; S,A,C,F yields no goal candidate.",
          "ok": false
        }
      ],
      "takeaway": "The g=3 partial paths S,A,D and S,A,C,F extend to cost-5 and cost-4 goals respectively. BnB compares these in OPEN instead of stopping at the first generated goal."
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
  ],
  "ai-2025T3FN-8": [
    {
      "label": "Part (a) · Alpha/beta bounds at N's MIN parent",
      "prompt": "Along root-MAX path [2, 14, 4, 10, N], depth-3 MIN (eval 10) is N's parent. What tightest (alpha, beta) bounds does depth-3 MIN hold before evaluating N?",
      "type": "MCQ",
      "options": [
        {
          "text": "Parent bounds: alpha=4, beta=14.",
          "ok": false
        },
        {
          "text": "Parent bounds: alpha=2, beta=10.",
          "ok": false
        },
        {
          "text": "Parent bounds: alpha=2, beta=14.",
          "ok": false
        },
        {
          "text": "Parent bounds: alpha=4, beta=10.",
          "ok": true
        }
      ],
      "takeaway": "MAX ancestors contribute alpha=max(2,4)=4. MIN ancestors contribute beta=min(14,10)=10. Retaining an older bound loses the tightest interval."
    },
    {
      "label": "Part (b) · Cutoff inequality at depth-3 MIN",
      "prompt": "When child N returns eval(N) to depth-3 MIN (alpha=4, beta=10), which condition triggers an alpha-cut pruning N's siblings?",
      "type": "MCQ",
      "options": [
        {
          "text": "Sibling cutoff test: eval(N) ≤ 2.",
          "ok": false
        },
        {
          "text": "Sibling cutoff test: eval(N) ≤ 4.",
          "ok": true
        },
        {
          "text": "Sibling cutoff test: eval(N) < 4.",
          "ok": false
        },
        {
          "text": "Sibling cutoff test: eval(N) ≥ 10.",
          "ok": false
        }
      ],
      "takeaway": "At the MIN parent, beta=min(10,eval(N)). An alpha-cut occurs when beta≤alpha=4, equivalently eval(N)≤4. Equality is sufficient; the old alpha=2 is not the active bound."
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
  ],
  "ai-2025T3FN-10": [
    {
      "label": "Part (a) · Why (B,S,70) does not stop expansion of the right subtree",
      "prompt": "After R pushes (m1,L,+inf) and (m2,L,+inf), descending m1->M1 solves A(11) and B(70). What is the highest-h node remaining in OPEN?",
      "type": "MCQ",
      "options": [
        {
          "text": "Highest-priority entry: (m2,L,∞), ahead of the finite-bound leaves.",
          "ok": true
        },
        {
          "text": "Highest-priority entry: (B,S,70), ahead of the infinite-bound node.",
          "ok": false
        },
        {
          "text": "Highest-priority entry: (A,S,11), ahead of the infinite-bound node.",
          "ok": false
        },
        {
          "text": "Highest-priority entry: (R,S,70), after solving M1 alone.",
          "ok": false
        }
      ],
      "takeaway": "SSS* takes the highest h entry. LIVE m2 at infinity outranks SOLVED B at 70; solving M1 alone does not place an already SOLVED R in OPEN."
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
  ],
  "ai-2025T3FN-11": [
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
          "text": "Purged leaves: {} only",
          "ok": false
        },
        {
          "text": "Purged leaves: {C,D}",
          "ok": true
        },
        {
          "text": "Purged leaves: {B,C,D}",
          "ok": false
        },
        {
          "text": "Purged leaves: {D} only",
          "ok": false
        }
      ],
      "takeaway": "B was popped to solve M1 and is no longer in OPEN. When R solves, the remaining SOLVED descendant leaves are C(48) and D(54), so those two are purged."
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
  ],
  "ai-2025T3FN-12": [
    {
      "label": "Part (a) · Initial marked branch and Tie-breaker 2 at S",
      "prompt": "With edge cost 2, S has OR-branch A(30 -> 32) vs AND-branch B(6)&C(12) ((6+2)+(12+2)=22). Which unsolved node in B&C expands first?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next tip: K, expanding a SOLVED primitive before live tips.",
          "ok": false
        },
        {
          "text": "Next tip: C, taking the larger h on the marked AND branch.",
          "ok": true
        },
        {
          "text": "Next tip: B, taking the smaller h on the marked AND branch.",
          "ok": false
        },
        {
          "text": "Next tip: A, preferring a single-child OR branch at the root.",
          "ok": false
        }
      ],
      "takeaway": "S marks B AND C at 22 rather than A at 32. Tie-breaker 2 selects C(12) before B(6). Primitive K is already SOLVED and is not an expandable tip."
    },
    {
      "label": "Part (b) · Expanding B and Tie-breaker 2 on {F, G}",
      "prompt": "Expanding B marks AND(F=1, G=3) (cost 8 < primitive K=10), raising S to 26. Tie-breaker 2 picks G(3) > F(1). What happens after expanding G -> AND(J=6, K=8)?",
      "type": "MCQ",
      "options": [
        {
          "text": "B keeps F AND G at 23; F is selected as the next live tip.",
          "ok": false
        },
        {
          "text": "B re-marks primitive K at 10; S becomes SOLVED at 28.",
          "ok": true
        },
        {
          "text": "B remains LIVE at 23; S re-marks A at 32 and expands A.",
          "ok": false
        },
        {
          "text": "G solves at 8; B keeps F AND G and S remains LIVE at 26.",
          "ok": false
        }
      ],
      "takeaway": "G costs (6+2)+(8+2)=18, making F AND G cost 23. B instead chooses primitive K at 10 and is SOLVED; S then costs (10+2)+(14+2)=28<32 and terminates without expanding F."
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
  ],
  "ai-2025T3FN-13": [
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
          "text": "Root values: 26 then 32",
          "ok": false
        },
        {
          "text": "Root values: 25 then 28",
          "ok": false
        },
        {
          "text": "Root values: 26 then 28",
          "ok": true
        },
        {
          "text": "Root values: 24 then 28",
          "ok": false
        }
      ],
      "takeaway": "After B, S=(8+2)+(14+2)=26. After G forces B to choose its SOLVED primitive branch at 10, S=(10+2)+(14+2)=28."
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
  ],
  "ai-2025T3FN-22": [
    {
      "label": "Part (a) · Pairwise precondition mutex check on Unstack(B,C)",
      "prompt": "All three preconditions {armEmpty, clear(B), on(B,C)} of Unstack(B,C) appear in layer k. Why is Unstack(B,C) (Option D) still NOT applicable in layer k+1?",
      "type": "MCQ",
      "options": [
        {
          "text": "Blocked reason: armEmpty is mutex with clear(B).",
          "ok": true
        },
        {
          "text": "Blocked reason: on(B,C) is absent from layer P_k.",
          "ok": false
        },
        {
          "text": "Blocked reason: clear(B) is mutex with on(B,C).",
          "ok": false
        },
        {
          "text": "Blocked reason: Unstack cannot coexist with Putdown.",
          "ok": false
        }
      ],
      "takeaway": "Every precondition is present, but armEmpty and clear(B) form a mutex pair. Action insertion tests the compatibility of its own preconditions, not whether another action also appears in the layer."
    },
    {
      "label": "Part (b) · Which actions ARE applicable in layer k+1?",
      "prompt": "Checking Putdown(A) [A], Stack(A,B) [B], and Unstack(A,B) [C] against layer k mutexes {(on(A,B),holding(A)), (on(A,B),clear(B)), (armEmpty,clear(B)), (armEmpty,holding(A))}: which are applicable?",
      "type": "MCQ",
      "options": [
        {
          "text": "Applicable set: {A,C}",
          "ok": false
        },
        {
          "text": "Applicable set: {A,B}",
          "ok": false
        },
        {
          "text": "Applicable set: {A,B,C}",
          "ok": true
        },
        {
          "text": "Applicable set: {A,B,C,D}",
          "ok": false
        }
      ],
      "takeaway": "Putdown(A), Stack(A,B) and Unstack(A,B) each have present, pairwise non-mutex preconditions. Unstack(B,C) is excluded by armEmpty/clear(B); layer membership does not mean all included actions can execute together."
    }
  ],
  "ai-2025T3FN-24": [
    {
      "label": "Part (a) · Why Option A (nop-3 and nop-4) fails",
      "prompt": "Producers of armEmpty are {nop-3, Putdown(A), Stack(A,B)} and of clear(B) are {nop-4, Unstack(A,B)}. Why is Option A ('nop-3 and nop-4 are non mutex') FALSE?",
      "type": "MCQ",
      "options": [
        {
          "text": "nop-3/nop-4 are mutex because nop-3 deletes the fact clear(B).",
          "ok": false
        },
        {
          "text": "nop-3/nop-4 are mutex because nop-4 lacks a precondition in P_k.",
          "ok": false
        },
        {
          "text": "nop-3/nop-4 are mutex because every pair of no-ops is incompatible.",
          "ok": false
        },
        {
          "text": "nop-3/nop-4 are mutex because their P_k preconditions are mutex.",
          "ok": true
        }
      ],
      "takeaway": "nop-3 requires armEmpty and nop-4 requires clear(B), a mutex pair in P_k. Their action mutex is competing needs, not a delete effect or a blanket prohibition on no-ops."
    },
    {
      "label": "Part (b) · Identifying the single non-mutex producer pair",
      "prompt": "Check Putdown(A) (pre={holding(A)}, add={armEmpty,onTable(A)}, del={holding(A)}) against nop-4 (pre={clear(B)}, add={clear(B)}, del={}). Which option explains why armEmpty and clear(B) become non-mutex?",
      "type": "MCQ",
      "options": [
        {
          "text": "Non-mutex support pair: nop-3 and nop-4.",
          "ok": false
        },
        {
          "text": "Non-mutex support pair: Stack(A,B) and nop-4.",
          "ok": false
        },
        {
          "text": "Non-mutex support pair: Putdown(A) and nop-4.",
          "ok": true
        },
        {
          "text": "Non-mutex support pair: none can emerge later.",
          "ok": false
        }
      ],
      "takeaway": "Putdown(A) and nop-4 have no competing needs, interference or inconsistent effects. One compatible producer pair makes armEmpty and clear(B) non-mutex. Stack(A,B) deletes clear(B), while nop-3/nop-4 retain competing needs."
    }
  ],
  "ai-2025T3FN-26": [
    {
      "label": "Part (a) · Pass 1 deletions in Arc Consistency",
      "prompt": "Starting with R_AB={(2,6),(3,5)}, R_AC={(2,7),(2,8)}, R_BC={(4,7),(5,7),(6,8)}, which tuples lack support on Pass 1?",
      "type": "MCQ",
      "options": [
        {
          "text": "Pass-1 deletions: (2,6) from R_AB and (2,8) from R_AC.",
          "ok": false
        },
        {
          "text": "Pass-1 deletions: (2,7) from R_AC and (4,7) from R_BC.",
          "ok": false
        },
        {
          "text": "Pass-1 deletions: (3,5) from R_AB and (5,7) from R_BC.",
          "ok": false
        },
        {
          "text": "Pass-1 deletions: (3,5) from R_AB and (4,7) from R_BC.",
          "ok": true
        }
      ],
      "takeaway": "Using the starting relations, (3,5) has no A=3 support in R_AC, and (4,7) has no B=4 support in R_AB. Deleting them later removes (5,7), then (2,7); do not confuse initial unsupported tuples with the cascade."
    },
    {
      "label": "Part (b) · Cascading AC fixed point and path consistency test",
      "prompt": "Looping AC deletes (5,7) from R_BC (no B=5 in R_AB={(2,6)}), then deletes (2,7) from R_AC (no C=7 in R_BC={(6,8)}). At fixed point R_AB={(2,6)}, R_AC={(2,8)}, R_BC={(6,8)}, is it path consistent?",
      "type": "MCQ",
      "options": [
        {
          "text": "Yes; every remaining pair extends to the triple (2,6,8).",
          "ok": true
        },
        {
          "text": "No; remaining pair (5,7) in R_BC cannot extend to A.",
          "ok": false
        },
        {
          "text": "No; the fixed point has empty domains and no triples.",
          "ok": false
        },
        {
          "text": "No; remaining pair (2,7) in R_AC cannot extend to B.",
          "ok": false
        }
      ],
      "takeaway": "At the full AC fixed point the only pairs are (2,6), (2,8) and (6,8). Each extends consistently to (2,6,8), so the reduced CSP is path consistent. The cited C=7 pairs have already been deleted."
    }
  ],
  "ai-2025T3FN-27": [
    {
      "label": "Part (a) · Reading the unique solution from AC fixed point",
      "prompt": "From Q26's fixed point R_AB={(2,6)}, R_AC={(2,8)}, R_BC={(6,8)}, why is C=7 NOT part of a solution?",
      "type": "MCQ",
      "options": [
        {
          "text": "C=7 fails because the original pair (2,7) is absent from R_AC.",
          "ok": false
        },
        {
          "text": "C=7 fails because the required pair (6,7) is absent from R_BC.",
          "ok": true
        },
        {
          "text": "C=7 fails because B=6 has no membership in Dom(B).",
          "ok": false
        },
        {
          "text": "C=7 fails because A=2 has no membership in Dom(A).",
          "ok": false
        }
      ],
      "takeaway": "A=2 and B=6 are valid and (2,7) was originally in R_AC. But R_BC lacks (6,7), so C=7 cannot join them. The only surviving triple is (2,6,8)."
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
  ],
  "ai-2025T2AN-80": [
    {
      "label": "Part (a) · First greedy expansion from S(0,5) toward G(8,5)",
      "prompt": "S expands to B(1,3) with Manhattan h(B)=9 and C(3,6) with h(C)=6. Despite edge w(S,B)=4 < w(S,C)=6, which node does Best-First Search pick?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next node: B, chosen by its alphabetic rank.",
          "ok": false
        },
        {
          "text": "Next node: C, chosen by its lower h value.",
          "ok": true
        },
        {
          "text": "Next node: D, chosen from S's direct children.",
          "ok": false
        },
        {
          "text": "Next node: B, chosen by its lower edge cost.",
          "ok": false
        }
      ],
      "takeaway": "Greedy search picks C with h=6 over B with h=9. Edge cost is not part of this priority; D is generated only after expanding C."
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
  ],
  "ai-2025T2AN-81": [
    {
      "label": "Part (a) · Early A* expansions and improving D via B",
      "prompt": "Popping S(f=8) adds C(g=6,h=6,f=12) and B(g=4,h=9,f=13). C adds F(14,4,18) and D(16,6,22). When B(13) pops next, what happens to D?",
      "type": "MCQ",
      "options": [
        {
          "text": "G is inserted in OPEN at f=20 directly via B.",
          "ok": false
        },
        {
          "text": "D remains in OPEN at g=16 and f=22 via C.",
          "ok": false
        },
        {
          "text": "D is improved in OPEN to g=10 and f=16 via B.",
          "ok": true
        },
        {
          "text": "D is improved in OPEN to g=12 and f=18 via B.",
          "ok": false
        }
      ],
      "takeaway": "The route through B lowers D's g from 16 to 10; h(D)=6 gives f=16. A is also added at g=8,h=10,f=18. An existing OPEN entry must be updated when a cheaper parent is found."
    },
    {
      "label": "Part (b) · Crucial g(E) update at A before G(f=22) pops",
      "prompt": "Tie at f=18 pops A(g=8, f=18) before F(f=18). What key update occurs at A, and why does it beat G(f=22) generated by F?",
      "type": "MCQ",
      "options": [
        {
          "text": "E improves to f=19; E then improves G to cost 20 before G pops.",
          "ok": true
        },
        {
          "text": "A generates G directly at f=20, bypassing any update through E.",
          "ok": false
        },
        {
          "text": "F generates G at f=22; that generation immediately ends the search.",
          "ok": false
        },
        {
          "text": "E remains at f=23; G keeps cost 22 and is popped before E.",
          "ok": false
        }
      ],
      "takeaway": "A lowers E to g=12,f=19. E therefore precedes the queued G(22) and improves G to g=f=20, giving S,B,A,E,G. A* stops on a goal pop, not its generation."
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
  ],
  "ai-2025T2AN-82": [
    {
      "label": "Part (a) · Comparing candidate complete paths to G by total weight",
      "prompt": "Extending lowest-cost non-cyclic paths from S(0) yields three leading routes to G: S,B,A,E,G; S,C,F,G; and S,B,D,E,G. What are their exact edge-weight sums?",
      "type": "MCQ",
      "options": [
        {
          "text": "Costs: S,B,A,E,G=22; S,C,F,G=20; S,B,D,E,G=24.",
          "ok": false
        },
        {
          "text": "Costs: S,B,A,E,G=20; S,C,F,G=22; S,B,D,E,G=24.",
          "ok": true
        },
        {
          "text": "Costs: S,B,A,E,G=20; S,C,F,G=18; S,B,D,E,G=22.",
          "ok": false
        },
        {
          "text": "Costs: S,B,A,E,G=20; S,C,F,G=20; S,B,D,E,G=20.",
          "ok": false
        }
      ],
      "takeaway": "The three weighted path totals are 20,22,24 in the stated order. S,B,A,E,G costs 4+4+4+8=20; fewer edges do not imply a lower total weight."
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
  ],
  "ai-2025T2AN-85": [
    {
      "label": "Part (a) · 2nd and 3rd nodes refined after a1 (358)",
      "prompt": "Refining a1(358) puts {b1(358), b2(363)} in OPEN. Refining b1(358) adds {c1(358), c2(376)}. Which two nodes are the 2nd and 3rd refined?",
      "type": "MCQ",
      "options": [
        {
          "text": "Refinements: b1(358) then b2(363).",
          "ok": false
        },
        {
          "text": "Refinements: b1(358) then c2(376).",
          "ok": false
        },
        {
          "text": "Refinements: b2(363) then b1(358).",
          "ok": false
        },
        {
          "text": "Refinements: b1(358) then c1(358).",
          "ok": true
        }
      ],
      "takeaway": "Best-first BnB selects b1(358), then its child c1(358), each below the other OPEN lower bounds. The root a1 was the first refinement."
    },
    {
      "label": "Part (b) · 4th and 5th nodes refined after c1 adds d1(368), d2(361)",
      "prompt": "Now OPEN = {d2(361), b2(363), d1(368), c2(376)}. Which two nodes are refined 4th and 5th?",
      "type": "MCQ",
      "options": [
        {
          "text": "Refinements: d2(361) then d1(368).",
          "ok": false
        },
        {
          "text": "Refinements: d1(368) then d2(361).",
          "ok": false
        },
        {
          "text": "Refinements: d2(361) then b2(363).",
          "ok": true
        },
        {
          "text": "Refinements: b2(363) then d2(361).",
          "ok": false
        }
      ],
      "takeaway": "d2(361) is selected fourth. Its new children have bounds 368 and 369, so b2(363) is still the smallest OPEN entry and is selected fifth."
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
  ],
  "ai-2025T2AN-86": [
    {
      "label": "Part (a) · 6th and 7th refinements after b2(363)",
      "prompt": "After b2(363) adds c3(366) and c4(365), OPEN = {c4(365), c3(366), d1(368), e1(368), e2(369), c2(376)}. Refining c4(365) adds d5(366) and d6(378). How is the 366 tie between c3 and d5 broken?",
      "type": "MCQ",
      "options": [
        {
          "text": "Seventh refinement: d5(366), choosing the deeper tied node.",
          "ok": false
        },
        {
          "text": "Seventh refinement: e1(368), choosing the deepest OPEN node.",
          "ok": false
        },
        {
          "text": "Seventh refinement: d1(368), choosing the earlier OPEN insertion.",
          "ok": false
        },
        {
          "text": "Seventh refinement: c3(366), choosing the alphabetically first tie.",
          "ok": true
        }
      ],
      "takeaway": "c3 and d5 tie at the minimum bound 366; alphabetical order chooses c3. Its children have bounds at least 373, leaving d5(366) as the next minimum."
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
  ],
  "ai-2025T2AN-87": [
    {
      "label": "Part (a) · Distinguishing root bound vs complete-tour cost",
      "prompt": "Root a1 has lower bound 358, while optimal complete-tour leaf d5 has cost 366 (and all other open bounds are >= 368). Which number is the optimal tour cost?",
      "type": "MCQ",
      "options": [
        {
          "text": "Tour cost: 358, taken from the initial root bound.",
          "ok": false
        },
        {
          "text": "Tour cost: 366, taken from the complete-tour leaf.",
          "ok": true
        },
        {
          "text": "Tour cost: 368, taken from the next OPEN bound.",
          "ok": false
        },
        {
          "text": "Tour cost: NIL, not established by the leaf bound.",
          "ok": false
        }
      ],
      "takeaway": "d5 is a complete tour of cost 366, and all other OPEN bounds are at least 368. Its actual cost is optimal; the root's 358 is only a relaxation lower bound."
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
  ],
  "ai-2025T2AN-88": [
    {
      "label": "Part (a) · Minimum cities from edge labels",
      "prompt": "The tree edges (AC, BE, CE, AB, BC, DE, AE) mention cities A, B, C, D, E, so n >= 5. What constraints hold at complete-tour leaf d5?",
      "type": "MCQ",
      "options": [
        {
          "text": "Path constraints: {¬AD,¬AE,¬BE}",
          "ok": false
        },
        {
          "text": "Path constraints: {¬AC,BC,¬DE}",
          "ok": false
        },
        {
          "text": "Path constraints: {AC,BE,¬CE}",
          "ok": false
        },
        {
          "text": "Path constraints: {¬AC,¬BC,AE}",
          "ok": true
        }
      ],
      "takeaway": "Trace the path a1→b2→c4→d5: exclude AC, exclude BC, then include AE. These three branch decisions are distinct from degree-forced edges."
    },
    {
      "label": "Part (b) · Why n >= 6 is impossible for leaf d5",
      "prompt": "Each city needs degree 2 in a tour. If a 6th city F existed (n >= 6), excluding only AC and BC would leave city C with at least 3 edges (CD, CE, CF). What does that prove?",
      "type": "MCQ",
      "options": [
        {
          "text": "The leaf forces n=6, because seven edge labels occur in the tree.",
          "ok": false
        },
        {
          "text": "The leaf forces n=4, despite edges naming five different cities.",
          "ok": false
        },
        {
          "text": "The leaf forces n=5; with n≥6, C retains too many possible edges.",
          "ok": true
        },
        {
          "text": "The leaf permits n=5 or n=6; its tour would be unique in either case.",
          "ok": false
        }
      ],
      "takeaway": "The labels establish at least five cities. With a sixth city, excluding AC and BC leaves C at least CD,CE,CF, requiring another tour decision; d5 could not already be a complete-tour leaf. Thus n=5."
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
  ],
  "ai-2025T2AN-89": [
    {
      "label": "Part (a) · Degree-2 forcing at cities C and E",
      "prompt": "On 5 cities {A,B,C,D,E} with d5 constraints {not-AC, not-BC, AE}, city C loses AC and BC (leaving 2 edges), which then fills city E's degree 2. Which edges are forced IN and OUT?",
      "type": "MCQ",
      "options": [
        {
          "text": "Forced IN: {CD,DE}; forced OUT: {AE,BE}, using E's degree limit.",
          "ok": false
        },
        {
          "text": "Forced IN: {CD}; forced OUT: {BE}; E still needs a second edge.",
          "ok": false
        },
        {
          "text": "Forced IN: {CD,CE}; forced OUT: {BE,DE}, using E's degree limit.",
          "ok": true
        },
        {
          "text": "Forced IN: {AC,BC}; forced OUT: {AB,BD}, using C's degree limit.",
          "ok": false
        }
      ],
      "takeaway": "C has only CD and CE after excluding AC and BC, so both are forced. E then has AE and CE, forcing BE and DE out. B is left with AB and BD, which are also forced in."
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
  ],
  "ai-2025T2AN-91": [
    {
      "label": "Part (a) · Evaluating M1's subtree in full Minimax",
      "prompt": "Under M1(MIN), left leaf is A=5 and right child is X1(MAX) with B=5 and N1(MIN)=min(C=7, D=6)=6. Which child does MAX node X1 choose in true Minimax?",
      "type": "MCQ",
      "options": [
        {
          "text": "X1 selects N1, of value 6, instead of the child B.",
          "ok": true
        },
        {
          "text": "X1 selects B, of value 5, instead of the child N1.",
          "ok": false
        },
        {
          "text": "X1 selects D directly, of value 6, instead of N1.",
          "ok": false
        },
        {
          "text": "X1 selects C directly, of value 7, instead of N1.",
          "ok": false
        }
      ],
      "takeaway": "N1=min(7,6)=6, so X1 chooses N1 over B=5. A MIN node's responses C and D both belong to the strategy; true minimax does not replace this choice with an alpha-beta bound."
    },
    {
      "label": "Part (b) · Choosing the winning root child among M1, M2, M3",
      "prompt": "Comparing M1=5, M2=min(E=3, max(F=1, min(G=4,H=9)))=3, and M3=min(I=4, max(J=8,K=2))=4, which branch wins at root R (MAX)?",
      "type": "MCQ",
      "options": [
        {
          "text": "Root choice: M2 at 3, with strategy leaves {E,G,H}.",
          "ok": false
        },
        {
          "text": "Root choice: M1 at 5, with strategy leaves {A,C,D}.",
          "ok": true
        },
        {
          "text": "Root choice: M3 at 4, with strategy leaves {I,J}.",
          "ok": false
        },
        {
          "text": "Root choice: M1 at 5, with strategy leaves {A,B}.",
          "ok": false
        }
      ],
      "takeaway": "MAX chooses M1(5) over M3(4) and M2(3). Its strategy covers both MIN replies A and X1; X1 chooses N1, which requires covering C and D. {A,B} is not the optimal strategy."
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
  ],
  "ai-2025T2AN-92": [
    {
      "label": "Part (a) · Beta-cut inside M1 -> X1",
      "prompt": "M1 inspects A=5 (setting beta=5) and enters X1(MAX, alpha=-inf, beta=5). After X1 inspects B=5 (setting alpha=5), what happens to N1 (leaves C, D)?",
      "type": "MCQ",
      "options": [
        {
          "text": "At X1: beta-cut on 5≥5; both C and D are skipped.",
          "ok": true
        },
        {
          "text": "At X1: evaluate C first; only D is subsequently skipped.",
          "ok": false
        },
        {
          "text": "At M1: alpha-cut before B; both C and D are skipped.",
          "ok": false
        },
        {
          "text": "At X1: no cut on equality; both C and D are evaluated.",
          "ok": false
        }
      ],
      "takeaway": "After B=5, X1 has alpha=beta=5. The inclusive beta-cut at this MAX node skips all of N1, including C and D, and returns the bound 5."
    },
    {
      "label": "Part (b) · Alpha-cuts at M2 and M3",
      "prompt": "Root R passes (alpha=5, beta=+inf) into M2 and M3. After inspecting E=3 in M2 and I=4 in M3, what happens?",
      "type": "MCQ",
      "options": [
        {
          "text": "M2 alpha-cuts after E; M3 alpha-cuts after inspecting I.",
          "ok": true
        },
        {
          "text": "M2 alpha-cuts after E; M3 is skipped before inspecting I.",
          "ok": false
        },
        {
          "text": "M2 alpha-cuts after E; M3 continues through J and K.",
          "ok": false
        },
        {
          "text": "M2 and M3 do not cut; their starting betas are infinite.",
          "ok": false
        }
      ],
      "takeaway": "M2 lowers beta to E=3≤alpha=5 and skips F,G,H. M3 lowers beta to I=4≤5 and skips J,K. Infinite starting beta does not prevent later alpha-cuts."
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
  ],
  "ai-2025T2AN-93": [
    {
      "label": "Part (a) · Phase 1 (h = infinity) SOLVED leaves",
      "prompt": "R pushes M1, M2, M3 (d=1, h=inf). Deepest-then-leftmost descent solves each MIN node's leftmost child first. What is OPEN after all h=inf nodes finish?",
      "type": "MCQ",
      "options": [
        {
          "text": "OPEN=[(A,S,5),(E,S,3),(I,S,4)].",
          "ok": false
        },
        {
          "text": "OPEN=[(A,S,5),(I,S,4),(E,S,3)].",
          "ok": true
        },
        {
          "text": "OPEN=[(A,S,5),(C,S,7),(D,S,6)].",
          "ok": false
        },
        {
          "text": "OPEN=[(B,S,5),(I,S,4),(E,S,3)].",
          "ok": false
        }
      ],
      "takeaway": "LIVE MIN expansion chooses each leftmost leaf, giving A(5),E(3),I(4). OPEN is then sorted by decreasing h: A,I,E. Right siblings are not Phase-1 leaves."
    },
    {
      "label": "Part (b) · Solving B and purging N1 at MAX node X1",
      "prompt": "Popping (A,S,5) queues sibling (X1,L,5), which pushes BOTH (B,L,5) and (N1,L,5) at depth 3. Leftmost picks B -> (B,S,5). What happens when (B,S,5) pops?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next: N1 pops ahead of B; C and D become SOLVED at 5.",
          "ok": false
        },
        {
          "text": "Next: B becomes SOLVED at 6; X1 raises its bound to 6.",
          "ok": false
        },
        {
          "text": "Next: I(4) pops ahead of X1; root R remains unsolved.",
          "ok": false
        },
        {
          "text": "Next: X1 solves at 5 and purges N1; M1 and R then solve.",
          "ok": true
        }
      ],
      "takeaway": "SOLVED B at 5 solves its MAX parent X1 and purges LIVE N1. M1 then solves R at 5. C and D never enter the queue; that differs from N1 itself, which was queued then purged."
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
  ],
  "ai-2025T2AN-94": [
    {
      "label": "Part (a) · Initial marked branch and Tie-breaker 2",
      "prompt": "With edge cost 2, S expands to AND{A(12), B(18)} costing (12+2)+(18+2)=34 vs OR C(58) costing 60. Which unsolved child of {A, B} expands first?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next tip: A, taking alphabetical order on the marked AND branch.",
          "ok": false
        },
        {
          "text": "Next tip: B, taking the larger h on the marked AND branch.",
          "ok": true
        },
        {
          "text": "Next tip: F, expanding a primitive child before its live parent.",
          "ok": false
        },
        {
          "text": "Next tip: C, preferring the OR alternative over an AND branch.",
          "ok": false
        }
      ],
      "takeaway": "S marks A AND B at 34 rather than C at 60. Tie-breaker 2 selects the higher-cost unsolved child B(18) before A(12). F is primitive and already SOLVED."
    },
    {
      "label": "Part (b) · Final expansion and termination",
      "prompt": "With B SOLVED and S = 37 (< C's 60), A is the sole unsolved node in {A,B}. Expanding A adds primitive AND-children D(15) and E(12). Does S switch to C?",
      "type": "MCQ",
      "options": [
        {
          "text": "S switches to C at 60; the AND-branch cost has risen to 62.",
          "ok": false
        },
        {
          "text": "S stays on A AND B at 56; both children are SOLVED, so it halts.",
          "ok": true
        },
        {
          "text": "S stays on A AND B at 56; primitive D and E expand next.",
          "ok": false
        },
        {
          "text": "S switches to C at 60; alternative expansion is compulsory.",
          "ok": false
        }
      ],
      "takeaway": "A=(15+2)+(12+2)=31 and B=21 are both SOLVED. S=(31+2)+(21+2)=56<60, so the marked AND solution is complete. Primitives are not expanded to reconfirm it."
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
  ],
  "ai-2025T2AN-95": [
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
          "text": "Root values: 39 then 56",
          "ok": false
        },
        {
          "text": "Root values: 37 then 60",
          "ok": false
        },
        {
          "text": "Root values: 35 then 52",
          "ok": false
        },
        {
          "text": "Root values: 37 then 56",
          "ok": true
        }
      ],
      "takeaway": "After B, S=(12+2)+(21+2)=37. After A, S=(31+2)+(21+2)=56, still below the OR alternative 60. Include both root edges."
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
  ],
  "ai-2025T2AN-96": [
    {
      "label": "Part (a) · Adding edge costs when propagating solved children to S",
      "prompt": "With v(A)=31 (SOLVED) and v(B)=21 (SOLVED), how do we compute the AND-branch cost at S with edge cost 2 per edge?",
      "type": "MCQ",
      "options": [
        {
          "text": "Root AND cost: 31+21+2=54, adding a single root edge.",
          "ok": false
        },
        {
          "text": "Root AND cost: 31+21=52, omitting both root edges.",
          "ok": false
        },
        {
          "text": "Root AND cost: min(31+2,21+2)=23, choosing one child.",
          "ok": false
        },
        {
          "text": "Root AND cost: (31+2)+(21+2)=56, adding each root edge.",
          "ok": true
        }
      ],
      "takeaway": "An AND connector incurs both edge costs, even when its children are already SOLVED. The total is 33+23=56, not 52,54 or the OR minimum 23."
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
  ],
  "ai-2025T2AN-106": [
    {
      "label": "Part (a) · Forcing region A's colour from B != C",
      "prompt": "All three regions are pairwise different (A!=B, B!=C, A!=C) with Dom(A)={r,g}, Dom(B)={r,b}, Dom(C)={r,b}. Since {B,C} must use both r and b, what colour is forced for A?",
      "type": "MCQ",
      "options": [
        {
          "text": "Forced colour for A: none.",
          "ok": false
        },
        {
          "text": "Forced colour for A: r.",
          "ok": false
        },
        {
          "text": "Forced colour for A: b.",
          "ok": false
        },
        {
          "text": "Forced colour for A: g.",
          "ok": true
        }
      ],
      "takeaway": "B and C must occupy r and b in some order. A cannot use r and its domain excludes b, leaving g. A failed partial pair does not make the entire CSP unsatisfiable."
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
  ],
  "ai-2025T2FN-64": [
    {
      "label": "Part (a) · First greedy step from S(0,5) toward G(8,7)",
      "prompt": "S expands to D(3,4) with h=8, E(3,7) with h=5, and F(2,1) with h=12. Which node does Best-First Search pick?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next node: D, using h=8.",
          "ok": false
        },
        {
          "text": "Next node: C, a child of S.",
          "ok": false
        },
        {
          "text": "Next node: E, using h=5.",
          "ok": true
        },
        {
          "text": "Next node: F, using h=12.",
          "ok": false
        }
      ],
      "takeaway": "Among generated children D(8),E(5),F(12), greedy search selects E. C is not a direct S child; it enters OPEN after expanding E."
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
  ],
  "ai-2025T2FN-65": [
    {
      "label": "Part (a) · Why A* does NOT stop when C generates G(f=21)",
      "prompt": "Popping S(10)->E(11)->C(15) generates B(g=18,f=25) and G(g=21,h=0,f=21). Why doesn't A* terminate immediately on S,E,C,G?",
      "type": "MCQ",
      "options": [
        {
          "text": "D at f=16 and F at f=18 remain ahead of G at f=21 in the OPEN queue.",
          "ok": true
        },
        {
          "text": "G must wait because a goal heuristic is nonzero until the goal is popped.",
          "ok": false
        },
        {
          "text": "The search cannot reach G because the edge C→G is absent from the graph.",
          "ok": false
        },
        {
          "text": "The search stops as soon as C generates G, without another OPEN pop.",
          "ok": false
        }
      ],
      "takeaway": "A* terminates on a goal pop, not goal generation. OPEN still has D(16) and F(18), both below G(21), and either expansion may reveal a cheaper route."
    },
    {
      "label": "Part (b) · Double re-parenting of B and winning route through A",
      "prompt": "D(16) improves B to g=14, f=21. Then F(g=6, f=18) pops. What happens to B, A, and G?",
      "type": "MCQ",
      "options": [
        {
          "text": "After F: B=(g=11,f=18); A is bypassed; G improves directly to cost 19.",
          "ok": false
        },
        {
          "text": "After F: B=(g=11,f=18); A=(g=16,f=20); G improves to cost 20.",
          "ok": true
        },
        {
          "text": "After F: B=(g=13,f=20); A=(g=18,f=22); G stays at cost 21.",
          "ok": false
        },
        {
          "text": "After F: B=(g=14,f=21); A=(g=19,f=23); G stays at cost 21.",
          "ok": false
        }
      ],
      "takeaway": "F re-parents B from D, lowering g(B) from 14 to 11 and f(B) to 18. B adds A at g=16,f=20, which pops before G(21) and lowers G to 20. Existing improvements do not freeze a node's parent."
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
  ],
  "ai-2025T2FN-66": [
    {
      "label": "Part (a) · Comparing total weights of leading BnB goal paths",
      "prompt": "BnB extends strictly by path cost g (avoiding cycles). Compare the two cheapest goal paths S,F,B,A,G and S,E,C,G.",
      "type": "MCQ",
      "options": [
        {
          "text": "BnB selects S,E,C,G ahead of S,F,B,A,G by total edge count.",
          "ok": false
        },
        {
          "text": "BnB selects S,D,B,A,G ahead of S,F,B,A,G by total path cost.",
          "ok": false
        },
        {
          "text": "BnB selects S,F,B,A,G ahead of S,E,C,G by total path cost.",
          "ok": true
        },
        {
          "text": "BnB selects S,E,C,G ahead of S,F,B,A,G by total path cost.",
          "ok": false
        }
      ],
      "takeaway": "BnB compares total weights, not edge counts. In the original scan S,F,B,A,G costs 6+6+4+4=20 and S,E,C,G costs 16+8+4=28, so the first wins. The source's 'two cheapest' wording is inaccurate: S,D,B,A,G costs 24 and also beats the second listed route."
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
  ],
  "ai-2025T2FN-69": [
    {
      "label": "Part (a) · 2nd and 3rd nodes refined after a1 (424)",
      "prompt": "a1(424) adds b1(424) and b2(426). Refining b1(424) adds c1(439) and c2(424). Which nodes are refined 2nd and 3rd?",
      "type": "MCQ",
      "options": [
        {
          "text": "Refinements: b2(426) then b1(424).",
          "ok": false
        },
        {
          "text": "Refinements: b1(424) then c2(424).",
          "ok": true
        },
        {
          "text": "Refinements: b1(424) then c1(439).",
          "ok": false
        },
        {
          "text": "Refinements: b1(424) then b2(426).",
          "ok": false
        }
      ],
      "takeaway": "After a1, b1 has the lowest bound 424. Refining it adds c2(424), which precedes b2(426) and c1(439); hence the second and third refinements are b1,c2."
    },
    {
      "label": "Part (b) · 4th and 5th nodes refined after c2 adds d1(436), d2(439)",
      "prompt": "Now OPEN = {b2(426), d1(436), c1(439), d2(439)}. Refining b2(426) adds c3(428) and c4(439). Which nodes are refined 4th and 5th?",
      "type": "MCQ",
      "options": [
        {
          "text": "Refinements: b2(426) then d1(436).",
          "ok": false
        },
        {
          "text": "Refinements: b2(426) then c3(428).",
          "ok": true
        },
        {
          "text": "Refinements: b2(426) then c4(439).",
          "ok": false
        },
        {
          "text": "Refinements: d1(436) then b2(426).",
          "ok": false
        }
      ],
      "takeaway": "b2(426) is the fourth refinement. Its child c3(428) beats d1(436) and all 439 entries, so c3 is fifth; re-evaluate the global OPEN minimum after inserting children."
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
  ],
  "ai-2025T2FN-70": [
    {
      "label": "Part (a) · Active frontier after refining c3(428)",
      "prompt": "Refining c3(428) adds d3(434) and d4(439), making OPEN = {d3(434), d1(436), c1(439), c4(439), d2(439), d4(439)}. Which node is selected next?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next selected node: c3, with stored bound 428.",
          "ok": false
        },
        {
          "text": "Next selected node: c1, with stored bound 439.",
          "ok": false
        },
        {
          "text": "Next selected node: d3, with stored bound 434.",
          "ok": true
        },
        {
          "text": "Next selected node: d1, with stored bound 436.",
          "ok": false
        }
      ],
      "takeaway": "c3 has already been refined and is no longer in the active frontier. Among current OPEN entries, d3(434) is strictly smallest and is a complete-tour leaf, so it terminates BnB."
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
  ],
  "ai-2025T2FN-71": [
    {
      "label": "Part (a) · Reading the cost at termination leaf d3",
      "prompt": "Root a1 has bound 424, parent c3 has bound 428, and optimal complete-tour leaf d3 has cost 434 (below all other open bounds >= 436). What is the optimal tour cost?",
      "type": "MCQ",
      "options": [
        {
          "text": "Optimal tour cost: 428",
          "ok": false
        },
        {
          "text": "Optimal tour cost: 424",
          "ok": false
        },
        {
          "text": "Optimal tour cost: 434",
          "ok": true
        },
        {
          "text": "Optimal tour cost: 436",
          "ok": false
        }
      ],
      "takeaway": "The complete-tour leaf d3 has actual cost 434, below every remaining OPEN bound. The smaller numbers 424 and 428 are earlier partial-tour lower bounds, not complete-tour costs."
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
  ],
  "ai-2025T2FN-72": [
    {
      "label": "Part (a) · Constraints along optimal leaf path d3",
      "prompt": "Tree edges (AD, CE, BC, AE, BE) reference cities A..E (so n >= 5). What are the 3 path constraints from a1 -> b2 -> c3 -> d3?",
      "type": "MCQ",
      "options": [
        {
          "text": "Path constraints: {¬AC,¬BC,AE}",
          "ok": false
        },
        {
          "text": "Path constraints: {¬AD,AE,BE}",
          "ok": false
        },
        {
          "text": "Path constraints: {AD,¬CE,BC}",
          "ok": false
        },
        {
          "text": "Path constraints: {¬AD,¬AE,¬BE}",
          "ok": true
        }
      ],
      "takeaway": "The three edges along a1→b2→c3→d3 exclude AD, AE and BE. Preserve the exclusion on each edge rather than reading an absent edge as an inclusion."
    },
    {
      "label": "Part (b) · Why d3 being a complete-tour leaf forces n = 5",
      "prompt": "For n = 5, ~AD and ~AE leave A with only 2 edges {AB, AC}, and ~AE and ~BE leave E with only {CE, DE}, uniquely fixing the tour. What if n >= 6?",
      "type": "MCQ",
      "options": [
        {
          "text": "With n≥6, every city retains at least three edges, so further tour choices remain.",
          "ok": true
        },
        {
          "text": "With n≥6, the three exclusions force n=4 rather than the five named cities.",
          "ok": false
        },
        {
          "text": "With n≥6, the extra city is automatically linked and the complete tour stays unique.",
          "ok": false
        },
        {
          "text": "With n≥6, the three exclusions uniquely force n=6 and a complete tour.",
          "ok": false
        }
      ],
      "takeaway": "At n=5 the exclusions force degree-two edges at A and E and uniquely complete the tour. At n≥6 every city retains at least three possible incident edges, so the path cannot already identify a singleton complete tour."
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
  ],
  "ai-2025T2FN-73": [
    {
      "label": "Part (a) · Forced edges from {~AD, ~AE, ~BE} on {A,B,C,D,E}",
      "prompt": "Excluding ~AD and ~AE at city A forces {AB, AC}. Excluding ~AE and ~BE at city E forces {CE, DE}. Which 5th edge is then forced to complete degree 2 everywhere?",
      "type": "MCQ",
      "options": [
        {
          "text": "Fifth forced edge: BC.",
          "ok": false
        },
        {
          "text": "Fifth forced edge: CD.",
          "ok": false
        },
        {
          "text": "Fifth forced edge: BD.",
          "ok": true
        },
        {
          "text": "Fifth forced edge: AD.",
          "ok": false
        }
      ],
      "takeaway": "A forces AB and AC; E forces CE and DE. C is then full, excluding BC and CD, so B and D must connect through BD. The tour edges are AB,BD,DE,CE,AC."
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
  ],
  "ai-2025T2FN-75": [
    {
      "label": "Part (a) · True Minimax choice inside M1",
      "prompt": "Under M1(MIN), left leaf is A=6 and right child is X1(MAX) with leaves B=6 and C=7. Which leaf does MAX node X1 select in true Minimax?",
      "type": "MCQ",
      "options": [
        {
          "text": "X1 selects C at 7; M1 returns 6.",
          "ok": true
        },
        {
          "text": "X1 selects B and C; M1 returns 6.",
          "ok": false
        },
        {
          "text": "X1 selects A at 6; M1 returns 6.",
          "ok": false
        },
        {
          "text": "X1 selects B at 6; M1 returns 6.",
          "ok": false
        }
      ],
      "takeaway": "X1 is MAX and chooses C=7 over B=6; A is not its child. M1 then returns min(A=6,X1=7)=6. A MAX strategy commits to one child, even if alpha-beta skipped that child's evaluation."
    },
    {
      "label": "Part (b) · Comparing M1, M2, and M3 at root MAX",
      "prompt": "With M1=6, M2=min(D=4, max(E=1, min(F=5,G=9)))=4, and M3=min(H=5, max(I=4, min(J=8,K=2)))=4, which root branch wins?",
      "type": "MCQ",
      "options": [
        {
          "text": "Root choice: M2 at 4; strategy leaves {D,F,G}.",
          "ok": false
        },
        {
          "text": "Root choice: M3 at 4; strategy leaves {H,I}.",
          "ok": false
        },
        {
          "text": "Root choice: M1 at 6; strategy leaves {A,C}.",
          "ok": true
        },
        {
          "text": "Root choice: M1 at 6; strategy leaves {A,B}.",
          "ok": false
        }
      ],
      "takeaway": "M1=6 beats M2=4 and M3=4. At M1 the strategy covers A and X1, where MAX chooses C=7; thus the optimal leaf set is {A,C}, not the alpha-beta-evaluated set {A,B}."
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
  ],
  "ai-2025T2FN-76": [
    {
      "label": "Part (a) · Beta-cut inside M1 -> X1",
      "prompt": "M1 inspects A=6 (beta=6), then enters X1(MAX, alpha=-inf, beta=6) and inspects B=6 (alpha=6). What happens to leaf C?",
      "type": "MCQ",
      "options": [
        {
          "text": "At X1: return 7 to M1; root R receives 7.",
          "ok": false
        },
        {
          "text": "At M1: alpha-cut before B; C is skipped.",
          "ok": false
        },
        {
          "text": "At X1: beta-cut on 6≥6; C is skipped.",
          "ok": true
        },
        {
          "text": "At X1: no cut on equality; C is evaluated.",
          "ok": false
        }
      ],
      "takeaway": "Inspecting B sets X1's alpha to beta=6. Inclusive alpha≥beta triggers a beta-cut at X1, skips C, and returns 6 through M1 to the root."
    },
    {
      "label": "Part (b) · Alpha-cuts at M2 and M3",
      "prompt": "With alpha=6 passed from root R, M2 inspects D=4 (beta=4 <= 6) and M3 inspects H=5 (beta=5 <= 6). What is pruned?",
      "type": "MCQ",
      "options": [
        {
          "text": "M2 skips {E,F,G}; M3 is skipped before inspecting H.",
          "ok": false
        },
        {
          "text": "M2 skips no leaves; M3 skips no leaves after H.",
          "ok": false
        },
        {
          "text": "M2 skips {E,F,G}; M3 skips no leaves after H.",
          "ok": false
        },
        {
          "text": "M2 skips {E,F,G}; M3 skips {I,J,K} after H.",
          "ok": true
        }
      ],
      "takeaway": "D=4 lowers M2's beta below alpha=6, skipping E,F,G. H=5 does the same at M3, skipping I,J,K. H is evaluated to trigger the second alpha-cut; M3 is not skipped wholesale."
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
  ],
  "ai-2025T2FN-77": [
    {
      "label": "Part (a) · Phase 1 SOLVED leaves in OPEN",
      "prompt": "Popping (R,L,inf) pushes M1, M2, M3 (d=1, h=inf). Deepest-then-leftmost descent solves each MIN node's leftmost leaf first. What is OPEN after Phase 1?",
      "type": "MCQ",
      "options": [
        {
          "text": "OPEN node order: A(SOLVED), D(SOLVED), H(SOLVED).",
          "ok": false
        },
        {
          "text": "OPEN node order: C(SOLVED), H(SOLVED), D(SOLVED).",
          "ok": false
        },
        {
          "text": "OPEN node order: B(SOLVED), H(SOLVED), D(SOLVED).",
          "ok": false
        },
        {
          "text": "OPEN node order: A(SOLVED), H(SOLVED), D(SOLVED).",
          "ok": true
        }
      ],
      "takeaway": "Phase 1 solves the leftmost MIN leaves A,D,H and sorts them by decreasing h, giving A,H,D. The original scan uses 54,48,36; the source guide uses 6,5,4, which has the same order. B and C are not Phase-1 leaves."
    },
    {
      "label": "Part (b) · Popping (A,S,6) and purging C at MAX node X1",
      "prompt": "Popping (A,S,6) queues sibling (X1,L,6), which pushes (B,L,6) and (C,L,6). Leftmost pops (B,L,6) -> (B,S,6). What happens when (B,S,6) pops?",
      "type": "MCQ",
      "options": [
        {
          "text": "C is popped next and becomes SOLVED at the inherited bound 6.",
          "ok": false
        },
        {
          "text": "H at 5 is popped before X1 can become SOLVED at bound 6.",
          "ok": false
        },
        {
          "text": "X1 solves at 6 and purges C; M1 and R then solve at 6.",
          "ok": true
        },
        {
          "text": "X1 inspects C and solves at 7; M1 and R then solve at 7.",
          "ok": false
        }
      ],
      "takeaway": "Popping SOLVED B(6) solves MAX X1 and purges LIVE C. The backup solves M1 then R at 6, and R purges H and D. C was queued, but never evaluated or marked SOLVED."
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
  ],
  "ai-2025T2FN-78": [
    {
      "label": "Part (a) · Initial marked branch and Tie-breaker 2 (edge cost = 10)",
      "prompt": "With edge cost 10 per edge, S expands to OR A(80 -> 90) vs AND{B(10), C(15)} costing (10+10)+(15+10)=45. Which child of {B, C} expands first?",
      "type": "MCQ",
      "options": [
        {
          "text": "Next tip: A, preferring the single-child OR branch at S.",
          "ok": false
        },
        {
          "text": "Next tip: H, expanding a primitive child before its parent.",
          "ok": false
        },
        {
          "text": "Next tip: C, taking the larger h on the marked AND branch.",
          "ok": true
        },
        {
          "text": "Next tip: B, taking alphabetical order on the AND branch.",
          "ok": false
        }
      ],
      "takeaway": "S marks B AND C at 45 instead of A at 90. Tie-breaker 2 chooses C(15) before B(10); primitive H is already SOLVED and cannot be the next expansion."
    },
    {
      "label": "Part (b) · Expanding B and checking against OR-branch A(90)",
      "prompt": "Next B expands to primitive AND-children F(10) and G(10), solving B at (10+10)+(10+10) = 40. Does S switch to A(90)?",
      "type": "MCQ",
      "options": [
        {
          "text": "S switches to A at 90; checking the alternative is compulsory.",
          "ok": false
        },
        {
          "text": "S stays at 80; B and C are SOLVED, so the search terminates.",
          "ok": true
        },
        {
          "text": "S switches to A at 90; the AND-branch cost has risen to 95.",
          "ok": false
        },
        {
          "text": "S stays at 80; its primitive children F and G must expand next.",
          "ok": false
        }
      ],
      "takeaway": "B=40 and C=20 are both SOLVED. Adding each root edge gives S=(40+10)+(20+10)=80<90, so S solves without expanding A or any primitive."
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
  ],
  "ai-2025T2FN-79": [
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
          "text": "Root values: 40 then 60",
          "ok": false
        },
        {
          "text": "Root values: 50 then 80",
          "ok": true
        },
        {
          "text": "Root values: 55 then 80",
          "ok": false
        },
        {
          "text": "Root values: 50 then 70",
          "ok": false
        }
      ],
      "takeaway": "After C, S=(10+10)+(20+10)=50. After B, S=(40+10)+(20+10)=80. Each branch has its own root-edge cost 10."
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
  ],
  "ai-2025T2FN-80": [
    {
      "label": "Part (a) · Propagating solved v(B)=40 and v(C)=20 to S",
      "prompt": "With edge cost 10 on each edge S->B and S->C, how is the final AND-branch cost at S computed?",
      "type": "MCQ",
      "options": [
        {
          "text": "Root AND cost: min(40+10,20+10)=30, choosing one child.",
          "ok": false
        },
        {
          "text": "Root AND cost: 40+20=60, omitting both root-edge costs.",
          "ok": false
        },
        {
          "text": "Root AND cost: (40+10)+(20+10)=80, adding each root edge.",
          "ok": true
        },
        {
          "text": "Root AND cost: 40+20+10=70, adding only one root edge.",
          "ok": false
        }
      ],
      "takeaway": "Add cost 10 independently for S→B and S→C. The AND total is 50+30=80, below the OR alternative A at 90. Solved children do not eliminate their incoming edge costs."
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
  ],
  "ai-2025T2FN-90": [
    {
      "label": "Part (a) · Forcing region A's colour from B != C",
      "prompt": "With A!=B, B!=C, A!=C and Dom(A)={g,b}, Dom(B)={r,b}, Dom(C)={r,b}, B and C must take {r, b} in some order. What value is forced for A?",
      "type": "MCQ",
      "options": [
        {
          "text": "Forced colour for A: none.",
          "ok": false
        },
        {
          "text": "Forced colour for A: b.",
          "ok": false
        },
        {
          "text": "Forced colour for A: r.",
          "ok": false
        },
        {
          "text": "Forced colour for A: g.",
          "ok": true
        }
      ],
      "takeaway": "B and C take r and b in opposite orders, so A cannot be b. Its domain excludes r, leaving g. Deleting the unsupported A=b branch does not rule out the surviving A=g solutions."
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
  ],
  "2026T3Q2-Q3": [
    {
      "label": "Part (a) · Compare h(S) vs h*(S)",
      "prompt": "Every circumference node (S, A, B, C) sits at Euclidean radius b from center G, so h(S) = b. Under Q1 (10a < b), how does h(S) = b compare to h*(S) = 10a?",
      "type": "MCQ",
      "options": [
        {
          "text": "h(S)=b≤10a=h*(S): the estimate does not exceed the optimum.",
          "ok": false
        },
        {
          "text": "h(S)=b>10a=h*(S): the estimate exceeds the optimal cost.",
          "ok": true
        },
        {
          "text": "h(S)=b=10a=h*(S): the estimate equals the optimal cost.",
          "ok": false
        }
      ],
      "takeaway": "The premise 10a<b directly gives h(S)>h*(S). Geometric distance need not be admissible when the graph's edge weights are smaller than geometric travel distances."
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
  ],
  "2026T3Q2-Q4": [
    {
      "label": "Part (a) · Compute f(A) and f(G) After Expanding S",
      "prompt": "Expanding S generates neighbors A and G. With g(A)=a, h(A)=b and g(G)=b, h(G)=0, what are f(A) and f(G) in A*?",
      "type": "MCQ",
      "options": [
        {
          "text": "A* scores: f(A)=a+b; f(G)=b; select G first.",
          "ok": true
        },
        {
          "text": "A* scores: f(A)=a; f(G)=b; select A first.",
          "ok": false
        },
        {
          "text": "A* scores: f(A)=10a; f(G)=b; select A first.",
          "ok": false
        }
      ],
      "takeaway": "Use f=g+h: f(A)=a+b and f(G)=b+0=b. Since a>0, G pops first. The arc's true residual cost is not A's supplied heuristic h(A)=b."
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
  ],
  "2026T3Q2-Q8": [
    {
      "label": "Part (a) · MAX's Optimal Root Choice & Opponent Branches",
      "prompt": "Root MAX(7) chooses its value-2 right child MIN(4). Because a MAX strategy must select 1 move at MAX and cover ALL moves at MIN, which two MAX sub-nodes under MIN(4) must the strategy cover?",
      "type": "MCQ",
      "options": [
        {
          "text": "Cover MAX(2), and no other MAX sub-node.",
          "ok": false
        },
        {
          "text": "Cover MAX(3), and no other MAX sub-node.",
          "ok": false
        },
        {
          "text": "Cover MAX(3) and MAX(2), the two sub-nodes.",
          "ok": true
        }
      ],
      "takeaway": "A MAX strategy must cover every possible MIN reply. Therefore both child sub-nodes under MIN(4) are required; inside MAX(3), select one leaf, while MAX(2) contributes H."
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
  ],
  "2026T3Q2-Q12": [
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
          "text": "The diagonal replaces a 6-unit crossing by the strictly shorter sqrt(37) edge.",
          "ok": false
        },
        {
          "text": "The diagonal lowers cost by omitting the intervening cities within the column.",
          "ok": false
        },
        {
          "text": "The diagonal adds about 0.083 across the gap but removes a 1-unit column edge.",
          "ok": true
        }
      ],
      "takeaway": "sqrt(37)−6≈0.0828 is an extra crossing cost, not a saving by itself. Removing a full vertical unit edge yields a net saving about 0.9172 per diagonal, while every city remains visited."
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
  ],
  "2026T3Q2-Q14": [
    {
      "label": "Part (a) · Compare Node LB Against Optimal Tour Cost C*",
      "prompt": "From Q12 and Q13, LB(S0, ~BC, ~FG, ~JK) = 18 and optimal tour cost C* ≈ 28.17. How does LB compare to C*?",
      "type": "MCQ",
      "options": [
        {
          "text": "LB=18=C*: tie-breaking determines which node pops first.",
          "ok": false
        },
        {
          "text": "LB=18>C*: the node is pruned before its first pop.",
          "ok": false
        },
        {
          "text": "LB=18<C*: the node precedes the optimal singleton in OPEN.",
          "ok": true
        }
      ],
      "takeaway": "18 is strictly below C*≈28.17. Ascending-lower-bound OPEN ordering therefore places this partial node before the optimal singleton tour, so it is refined rather than pruned on that comparison."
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
  ],
  "2026T3Q2-Q15": [
    {
      "label": "Part (a) · Causal Links vs Pure Ordering Links (Statements A & B)",
      "prompt": "In Partial Order Planning (POP), evaluate: (A) Every causal link Ai --p--> Aj introduces ordering Ai < Aj; (B) Every ordering link introduces a causal link. Which statement is FALSE?",
      "type": "MCQ",
      "options": [
        {
          "text": "Causal→ordering holds; ordering→causal also holds.",
          "ok": false
        },
        {
          "text": "Causal→ordering holds; ordering→causal does not hold.",
          "ok": true
        },
        {
          "text": "Causal→ordering fails; ordering→causal does hold.",
          "ok": false
        }
      ],
      "takeaway": "A causal link imposes its producer-before-consumer ordering. Promotion or demotion can add a pure ordering link with no causal condition, so the converse claim is false."
    },
    {
      "label": "Part (b) · Open Goals & Threat Resolution (Statements C & D)",
      "prompt": "How does POP fix its two flaw types: open goals (unsupported preconditions) and threats to causal links?",
      "type": "MCQ",
      "options": [
        {
          "text": "Open goals: add causal support; threats: add protecting order constraints.",
          "ok": true
        },
        {
          "text": "Open goals: add pure order constraints; threats: add only causal support.",
          "ok": false
        },
        {
          "text": "Open goals: delete their actions; threats: delete their threatening actions.",
          "ok": false
        }
      ],
      "takeaway": "POP supports an open precondition with a causal link. Promotion/demotion protects a threatened link by ordering the threat outside its protected interval. Pure order alone does not establish an open precondition."
    }
  ],
  "2026T3Q2-Q18": [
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
          "text": "The new order is cyclic; the two threats cannot both be resolved.",
          "ok": false
        },
        {
          "text": "The new order is acyclic; both threats are resolved without new actions.",
          "ok": true
        },
        {
          "text": "The new order is acyclic; the second threat still needs a new Putdown.",
          "ok": false
        }
      ],
      "takeaway": "Both threatening actions now lie strictly after Unstack(B,A), outside the A0→Unstack protected interval. Both threats disappear with no ordering cycle and no additional action."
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
});
