# Knowledge Base Log

Append-only chronological audit trail. Format: `## [YYYY-MM-DD] <ingest|write|query|lint|init> | <Description>`.

## [2026-12-04] init | Initialized LLM-driven Recursive TOC blog
- Configured flat `wiki/tocs/` (non-leaf) and `wiki/notes/` (leaf) layout with `raw/` inputs.

## [2026-12-04] write | Created Cryptography root topic TOC
- Created: [[Cryptography]]
- Updated: `wiki/index.md`

## [2026-12-04] write | Updated root index heading
- Updated: `wiki/index.md` (replaced placeholder intro with `## Topics`)

## [2026-12-04] write | Scaffolded Cryptography subtopic TOCs
- Created: [[foundations-and-security-models]], [[symmetric-cryptography]], [[hash-functions-and-macs]], [[asymmetric-cryptography]], [[cryptographic-protocols]], [[zero-knowledge-proofs]], [[mpc-and-threshold-cryptography]], [[post-quantum-cryptography]], [[cryptanalysis-and-implementation-security]]
- Updated: [[Cryptography]] (link-only TOC style)

## [2026-12-04] write | RSA cryptosystem and number-theory prerequisites
- Created: [[number-theory]], [[euclidean-algorithm]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]], [[chinese-remainder-theorem]], [[rsa-cryptosystem]]
- Updated: [[foundations-and-security-models]], [[asymmetric-cryptography]]

## [2026-12-04] write | Converted math notes to LaTeX and enabled KaTeX
- Updated: [[euclidean-algorithm]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]], [[chinese-remainder-theorem]], [[rsa-cryptosystem]]
- Configured KaTeX rendering in `site/` and recorded LaTeX style in `AGENTS.md` and `wiki/templates/note.md`

## [2026-12-04] write | Streamlined notes to inline links only
- Updated: [[euclidean-algorithm]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]], [[chinese-remainder-theorem]], [[rsa-cryptosystem]] (removed explicit connection and `## Related` sections)
- Recorded inline-only linking rule in `AGENTS.md` and `wiki/templates/note.md`

## [2026-12-04] write | Replaced foundations TOC with direct Cryptography subtopics
- Deleted: `wiki/tocs/foundations-and-security-models.md`
- Created: [[algebra-and-elliptic-curves]], [[provable-security-and-assumptions]]
- Updated: [[Cryptography]] (moved [[number-theory]] directly under Cryptography)

## [2026-12-04] write | Algebraic structure hierarchy from magma to abelian group
- Created: [[algebraic-structure]], [[magma]], [[semigroup]], [[monoid]], [[group]], [[abelian-group]]
- Updated: [[algebra-and-elliptic-curves]]

## [2026-12-04] write | Tightened algebraic structure notes to atomic scope
- Updated: [[algebraic-structure]], [[magma]], [[semigroup]], [[monoid]], [[group]], [[abelian-group]] (kept each note strictly focused on its own concept with prerequisite-only inline links)
- Recorded atomic single-concept rule in `AGENTS.md` and `wiki/templates/note.md`

## [2026-12-04] write | Simplified examples in algebraic structure notes
- Updated: [[algebraic-structure]], [[magma]], [[semigroup]], [[monoid]], [[group]], [[abelian-group]] (replaced advanced examples like elliptic curves and power sets with elementary, intuitive ones)

## [2026-12-05] write | Split Euclidean Algorithm and added Bézout's Identity
- Created: [[bezouts-identity]], [[extended-euclidean-algorithm]]
- Updated: [[euclidean-algorithm]], [[number-theory]], [[chinese-remainder-theorem]], [[rsa-cryptosystem]]

## [2026-12-05] write | Added step-by-step proofs to theorem and algorithm notes
- Updated: [[euclidean-algorithm]], [[bezouts-identity]], [[extended-euclidean-algorithm]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]], [[chinese-remainder-theorem]]
- Recorded proof/derivation requirement in `AGENTS.md` and `wiki/templates/note.md`

## [2026-12-05] write | Streamlined proofs to symbolic derivations with minimal prose
- Updated: [[euclidean-algorithm]], [[bezouts-identity]], [[extended-euclidean-algorithm]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]], [[chinese-remainder-theorem]]
- Recorded concise symbolic proof style in `AGENTS.md` and `wiki/templates/note.md`

## [2026-12-05] write | Clarified Euclidean Algorithm step bound recurrence
- Updated: [[euclidean-algorithm]] (defined $r_i = q_{i+1} r_{i+1} + r_{i+2}$ and showed why $r_{i+1} > \frac{1}{2} r_i$ forces $q_{i+1} = 1$ and $r_{2k+1} < 2^{-k} r_1$)

## [2026-12-05] write | Tightened strict inequalities in Euclidean step bound
- Updated: [[euclidean-algorithm]] (handled $\lvert a \rvert = \lvert b \rvert$ and $\lvert a \rvert < \lvert b \rvert$ upfront so $r_i > r_{i+1} > 0$ holds strictly for all subsequent steps)

## [2026-12-05] write | Added step-by-step prose explanation to Euclidean step bound
- Updated: [[euclidean-algorithm]] (expanded the step bound proof with readable case explanations and intermediate halving steps)

## [2026-12-05] write | Fixed a=0 edge case and removed j-index in Euclidean step bound
- Updated: [[euclidean-algorithm]] (handled $a = 0$ explicitly and reduced directly to $\lvert a \rvert > \lvert b \rvert > 0$ after at most 1 swap step)

## [2026-12-05] write | Removed outer parentheses in Euclidean step bound
- Updated: [[euclidean-algorithm]] (removed outer parentheses on the Step Bound heading, $\log \min$ notation, and remainder condition)

## [2026-12-05] write | Specified k >= 1 domain in Euclidean step bound
- Updated: [[euclidean-algorithm]] (explicitly restricted the strict halving inequality to $k \ge 1$ and handled early termination before $r_{2k+1}$)

## [2026-12-05] write | Clarified maximality step in Bézout's Identity
- Updated: [[bezouts-identity]] (separated $c \mid d \implies c \le d$ with $d > 0$ from concluding $d = \gcd(a, b)$)

## [2026-12-05] write | Added necessity proof for general solution of Bézout's Identity
- Updated: [[bezouts-identity]] (proved both sufficiency and necessity for $(x_0 + k\frac{b}{d}, y_0 - k\frac{a}{d})$)

## [2026-12-05] write | Clarified Extended Euclidean Algorithm flow with trace table
- Updated: [[extended-euclidean-algorithm]] (aligned example with the forward iterative update via a step-by-step trace table)

## [2026-12-05] write | Expanded Extended Euclidean Algorithm proof & fixed line wrapping
- Updated: [[extended-euclidean-algorithm]] (detailed two-step induction, correctness, modular inverse uniqueness, and wrapped long display equation)

## [2026-12-05] write | Split Modular Multiplicative Inverse into standalone note
- Created: [[modular-multiplicative-inverse]] (derived from [[extended-euclidean-algorithm]] and [[bezouts-identity]])
- Updated: [[extended-euclidean-algorithm]], [[number-theory]]

## [2026-12-05] write | Added Modulo Operation note
- Created: [[modulo-operation]]
- Updated: [[number-theory]], [[euclidean-algorithm]], [[modular-multiplicative-inverse]]

## [2026-12-05] write | Removed Garner's Formula from Chinese Remainder Theorem
- Updated: [[chinese-remainder-theorem]] (removed Garner's Formula section and added a simple two-modulus CRT example), [[rsa-cryptosystem]]

## [2026-12-05] write | Added Homomorphism and Isomorphism notes
- Created: [[homomorphism]], [[isomorphism]]
- Updated: [[algebra-and-elliptic-curves]], [[chinese-remainder-theorem]], [[rsa-cryptosystem]]

## [2026-12-05] write | Added ring/field hierarchy and ring morphism notes
- Created: [[rng]], [[ring]], [[commutative-ring]], [[integral-domain]], [[division-ring]], [[field]], [[ring-homomorphism]], [[ring-isomorphism]]
- Updated: [[algebra-and-elliptic-curves]], [[chinese-remainder-theorem]]

## [2026-12-05] write | Separated general Homomorphism/Isomorphism from monoid and group morphisms
- Created: [[monoid-homomorphism]], [[group-homomorphism]], [[group-isomorphism]]
- Updated: [[homomorphism]], [[isomorphism]], [[ring-homomorphism]], [[algebra-and-elliptic-curves]]

## [2026-12-05] write | Expanded CRT with explicit Ring Isomorphism and unit-group proof
- Updated: [[chinese-remainder-theorem]] (added explicit ring isomorphism map, well-definedness, homomorphism, bijectivity, and unit-group restriction proofs)

## [2026-12-05] write | Clarified 0-ary identity operations in Ring Homomorphism
- Updated: [[ring-homomorphism]] (explicitly noted that $0$ and $1$ are $0$-ary operations in the ring signature $(+, \cdot, 0, 1)$, connecting the general [[homomorphism]] definition to why $\phi(0_R) = 0_S$ is redundant while $\phi(1_R) = 1_S$ must be kept explicit)

## [2026-12-05] write | Added Integers Modulo n (Z/nZ) note and linked across wiki
- Created: [[integers-modulo-n]]
- Updated: [[number-theory]], [[algebra-and-elliptic-curves]], [[chinese-remainder-theorem]], [[group]], [[abelian-group]], [[ring]], [[commutative-ring]], [[integral-domain]], [[field]], [[homomorphism]], [[isomorphism]], [[monoid-homomorphism]], [[group-homomorphism]], [[group-isomorphism]], [[ring-homomorphism]], [[ring-isomorphism]], [[fermats-little-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]]

## [2026-12-05] query | Multiplicative Unit Group
- Created: [[unit-group]]
- Updated: [[algebra-and-elliptic-curves]], [[integers-modulo-n]], [[chinese-remainder-theorem]], [[eulers-theorem]], [[carmichaels-totient-function]]

## [2026-12-05] write | Added Subgroup, Coset, and Normal Subgroup notes
- Created: [[subgroup]], [[coset]], [[normal-subgroup]]
- Updated: [[algebra-and-elliptic-curves]], [[integers-modulo-n]]

## [2026-12-05] write | Elaborated proofs in Coset and Normal Subgroup
- Updated: [[coset]] (expanded equivalence relation steps, equivalence class $= aH$, partition coverage/disjointness, and bijection details), [[normal-subgroup]] (expanded representative-independence proof, quotient group axioms, and converse derivation)

## [2026-12-05] write | Expanded Ring Homomorphism & Bijectivity proofs in CRT
- Updated: [[chinese-remainder-theorem]] (added intermediate steps for ring/product-ring operations and expanded surjectivity/injectivity derivation from Part 1)

## [2026-12-05] write | Expanded unit group restriction proof in CRT
- Updated: [[chinese-remainder-theorem]] (broke down coprimality equivalence $\gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1$, membership equivalence, well-defined restriction, injectivity, surjectivity, and multiplicative homomorphism step-by-step)

## [2026-12-05] write | Added Order of an Element, Cyclic Group, and Group Exponent
- Created: [[order-of-an-element]], [[cyclic-group]], [[group-exponent]]
- Updated: [[algebra-and-elliptic-curves]], [[carmichaels-totient-function]], [[eulers-theorem]], [[fermats-little-theorem]]

## [2026-12-05] write | Expanded Order of a Power proof in Order of an Element
- Updated: [[order-of-an-element]] (added explicit $\gcd(d', k') = 1$ justification, Bézout proof of $d' \mid k'm \iff d' \mid m$, and set-equality minimization concluding $\operatorname{ord}(g^k) = d'$)

## [2026-12-05] write | Added primitive root & lifting proof to Carmichael's Totient Function
- Updated: [[group-exponent]] (added Property 5: attainment of $\exp(G)$ in finite abelian groups), [[carmichaels-totient-function]] (proved cyclicity/primitive-root existence for $\mathbb{Z}/p\mathbb{Z}$ via field polynomial root bound, binomial lifting to odd $p^e$, explicit $p^e \in \{2, 4\}$ cases, and odd-$a$ condition for $2^e$)


## [2026-12-05] write | Simplified odd prime power proof in Carmichael's Totient Function
- Updated: [[carmichaels-totient-function]] (replaced primitive-root $g \mapsto g+p$ adjustment/lifting with elementary mod-$p$ root-bound induction and decoupled order-$(p-1)$ element $g^{p^{e-1}}$ and order-$p^{e-1}$ element $1+p$)

## [2026-12-06] write | Expanded Derivation & Proof and added distinct odd primes proof in Carmichael's Totient Function
- Updated: [[carmichaels-totient-function]] (filled in intermediate steps across CRT reduction, small cases, polynomial root bound, order-$(p-1)$ and order-$p^{e-1}$ factors, powers of $2$, and added Section 5 proving $\lambda(pq) = \operatorname{lcm}(p-1, q-1) = \frac{\varphi(pq)}{\gcd(p-1, q-1)} \le \frac{1}{2}\varphi(pq)$)


## [2026-12-07] write | Created Blockchain root topic TOC
- Created: [[Blockchain]]
- Updated: `wiki/index.md`