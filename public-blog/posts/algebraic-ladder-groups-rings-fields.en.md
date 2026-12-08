---
title: "The Algebraic Ladder: Groups, Rings, Fields, and Isomorphisms"
subtitle: "Building single- and two-operation structures axiom by axiom, framing Z/nZ, unit groups, and structure-preserving maps"
slug: "algebraic-ladder-groups-rings-fields"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 04"
order: 4
summary: "Organizes the axiom ladder from magmas to fields, proves uniqueness/cancellation, establishes the ring Z/nZ and unit group (Z/nZ)* using Post 03, and proves core homomorphism and isomorphism properties."
sources:
  - wiki/notes/algebraic-structure.md
  - wiki/notes/magma.md
  - wiki/notes/semigroup.md
  - wiki/notes/monoid.md
  - wiki/notes/group.md
  - wiki/notes/abelian-group.md
  - wiki/notes/rng.md
  - wiki/notes/ring.md
  - wiki/notes/commutative-ring.md
  - wiki/notes/integral-domain.md
  - wiki/notes/division-ring.md
  - wiki/notes/field.md
  - wiki/notes/integers-modulo-n.md
  - wiki/notes/unit-group.md
  - wiki/notes/group-homomorphism.md
  - wiki/notes/group-isomorphism.md
  - wiki/notes/ring-homomorphism.md
  - wiki/notes/ring-isomorphism.md
---

# The Algebraic Ladder: Groups, Rings, Fields, and Isomorphisms

So far we have worked concretely inside $\mathbb{Z}$ and modular remainders. Now we abstract those patterns into **algebraic structures**: each axiom we add unlocks theorems that hold simultaneously across every concrete system sharing that structure.

---

## 1. The Single-Operation Ladder: Magmas to Abelian Groups

Given a non-empty set $S$ with a binary operation $\cdot : S \times S \to S$ (automatic **closure**):

| Structure | Added Axiom | Intuition & Examples |
| :--- | :--- | :--- |
| **Magma** | Closure | Operations stay inside $S$, e.g. $(\mathbb{Z}, -)$ (not associative). |
| **Semigroup** | **Associativity**: $(a \cdot b)\cdot c = a\cdot(b\cdot c)$ | Parentheses do not matter, e.g. $(\mathbb{Z}_{>0}, +)$ (no identity). |
| **Monoid** | **Identity**: $\exists e \in S,\; e\cdot a = a\cdot e = a$ | Adds a neutral element, e.g. $(\mathbb{N}, +, 0)$, $(\mathbb{Z}, \cdot, 1)$. |
| **Group** | **Inverses**: $\forall a,\; \exists a^{-1},\; a\cdot a^{-1} = a^{-1}\cdot a = e$ | Every element is invertible, e.g. $(\mathbb{Z}, +, 0)$, $\mathrm{GL}_2(\mathbb{R})$. |
| **Abelian Group** | **Commutativity**: $a\cdot b = b\cdot a$ | Order does not matter, e.g. $(\mathbb{Z}, +, 0)$ (matrix multiplication fails). |

> [!THEOREM] Theorem 1: Uniqueness & Cancellation in Groups
> 1. In any monoid, the identity element $e$ is unique.
> 2. In any group $(G, \cdot, e)$, each inverse $a^{-1}$ is unique, $(a \cdot b)^{-1} = b^{-1} \cdot a^{-1}$, and cancellation holds ($a \cdot b = a \cdot c \implies b = c$).

> [!PROOF] Proof
> 1. **Unique identity:** If $e$ and $e'$ are both identities, then $e = e \cdot e' = e'$.
> 2. **Unique inverse:** If $a \cdot x = e$ and $y \cdot a = e$, then $y = y \cdot e = y \cdot (a \cdot x) = (y \cdot a) \cdot x = e \cdot x = x$.
> 3. **Product inverse:** $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = e$, and symmetrically $(b^{-1}a^{-1})(ab) = e$.
> 4. **Cancellation:** Left-multiplying $a \cdot b = a \cdot c$ by $a^{-1}$ gives $b = (a^{-1}a)b = a^{-1}(ab) = a^{-1}(ac) = (a^{-1}a)c = c$.

---

## 2. The Two-Operation Ladder: Rngs to Fields

Combining addition $+$ and multiplication $\cdot$ requires **distributivity** ($a(b+c) = ab+ac$ and $(a+b)c = ac+bc$):

1. **Rng:** $(R, +, 0)$ is an abelian group, $(R, \cdot)$ is a semigroup, and multiplication distributes over addition (e.g. $2\mathbb{Z}$, no multiplicative identity $1$).
2. **Ring:** A rng with multiplicative identity $1$—so $(R, \cdot, 1)$ is a monoid (e.g. $\mathbb{Z}$, $M_2(\mathbb{R})$).
3. **Commutative Ring:** Multiplication satisfies $ab = ba$.
4. **Integral Domain:** A non-zero commutative ring ($1 \neq 0$) with **no zero divisors**: $ab = 0 \implies a = 0$ or $b = 0$.
5. **Division Ring & Field:** A non-zero ring where every non-zero element has a multiplicative inverse is a **division ring** (e.g. quaternions $\mathbb{H}$); add commutativity of multiplication and you get a **field** (e.g. $\mathbb{Q}, \mathbb{R}, \mathbb{C}$).

> [!THEOREM] Theorem 2: Core Ring & Field Identities
> 1. In any rng, $0 \cdot a = a \cdot 0 = 0$ and $(-a) \cdot b = -(a \cdot b) = a \cdot (-b)$.
> 2. A non-zero commutative ring $R$ is an integral domain **if and only if** every non-zero element satisfies multiplicative cancellation ($c \neq 0 \;\land\; ca = cb \implies a = b$).
> 3. Every division ring (and hence every field) has no zero divisors; thus every field is an integral domain.

> [!PROOF] Proof
> 1. **Zero and signs:** Distributivity with $0 + 0 = 0$ gives $0 \cdot a = (0 + 0)\cdot a = 0\cdot a + 0\cdot a$; canceling $0\cdot a$ in $(R, +, 0)$ yields $0\cdot a = 0$ (symmetrically $a\cdot 0 = 0$). Likewise, $ab + (-a)b = (a + (-a))b = 0\cdot b = 0 \implies (-a)b = -(ab)$.
> 2. **Integral domain $\iff$ cancellation:**
>    - ($\Rightarrow$) If $c \neq 0$ and $ca = cb$, then $c(a - b) = 0$; having no zero divisors forces $a - b = 0$, i.e., $a = b$.
>    - ($\Leftarrow$) If $ab = 0$ with $a \neq 0$, then $ab = a \cdot 0$, and canceling $a$ gives $b = 0$.
> 3. **No zero divisors in division rings/fields:** If $ab = 0$ with $a \neq 0$, left-multiplying by $a^{-1}$ gives $b = (a^{-1}a)b = a^{-1}(ab) = a^{-1}\cdot 0 = 0$.

---

## 3. Back to Modular Arithmetic: $\mathbb{Z}/n\mathbb{Z}$ and $(\mathbb{Z}/n\mathbb{Z})^\times$

For $n \in \mathbb{Z}_{>0}$, define the **residue class** of $a$ modulo $n$ as $[a]_n = \{b \in \mathbb{Z} : b \equiv a \pmod{n}\}$ and set $\mathbb{Z}/n\mathbb{Z} = \bigl\{[0]_n, [1]_n, \dots, [n - 1]_n\bigr\}$. In any ring $R$, an element with a multiplicative inverse is a **unit**, and $R^\times = \{u \in R : \exists v \in R,\; uv = vu = 1\}$ is its **unit group**.

> [!THEOREM] Theorem 3: Structure of $\mathbb{Z}/n\mathbb{Z}$ and $(\mathbb{Z}/n\mathbb{Z})^\times$
> 1. $\lvert \mathbb{Z}/n\mathbb{Z} \rvert = n$, and $[a]_n + [b]_n = [a + b]_n$, $[a]_n \cdot [b]_n = [ab]_n$ make $\mathbb{Z}/n\mathbb{Z}$ a commutative ring.
> 2. For any ring $R$, $(R^\times, \cdot, 1)$ is a group (abelian when $R$ is commutative). In particular:
>    $$(\mathbb{Z}/n\mathbb{Z})^\times = \bigl\{[a]_n \in \mathbb{Z}/n\mathbb{Z} : \gcd(a, n) = 1\bigr\}$$
> 3. For $n \ge 2$: if $n = p$ is prime, $\mathbb{Z}/p\mathbb{Z}$ is a **finite field** $\mathbb{F}_p$; if $n = ab$ ($1 < a, b < n$) is composite, $\mathbb{Z}/n\mathbb{Z}$ has zero divisors and is neither an integral domain nor a field.

> [!PROOF] Proof
> 1. **Exact size and ring structure:** By Euclidean division (Post 01), $a = qn + r$ ($0 \le r < n$) gives $[a]_n = [r]_n$, while $0 \le r_1 < r_2 < n \implies 0 < r_2 - r_1 < n \implies n \nmid (r_2 - r_1) \implies [r_1]_n \neq [r_2]_n$. Hence $\lvert \mathbb{Z}/n\mathbb{Z} \rvert = n$. Compatibility of congruence with $+$ and $\cdot$ (Post 01) makes both operations well-defined, and associativity, commutativity, distributivity, and identities $[0]_n, [1]_n$ inherit from $\mathbb{Z}$.
> 2. **Unit group and coprimality:** $1 \cdot 1 = 1 \implies 1 \in R^\times$; if $u_1, u_2 \in R^\times$, then $(u_1 u_2)(u_2^{-1} u_1^{-1}) = 1$ (closure); associativity inherits from $(R, \cdot, 1)$ and inverses exist by definition. Inside $\mathbb{Z}/n\mathbb{Z}$, $[a]_n[x]_n = [1]_n \iff ax \equiv 1 \pmod{n}$, which by Theorem 2 of Post 03 holds if and only if $\gcd(a, n) = 1$.
> 3. **Prime vs. composite $n \ge 2$:** When $n = p$ is prime, every $1 \le a < p$ has $\gcd(a, p) = 1$, so every non-zero class is a unit and $\mathbb{Z}/p\mathbb{Z}$ is a field. When $n = ab$ ($1 < a, b < n$), $[a]_n \neq [0]_n$ and $[b]_n \neq [0]_n$ satisfy $[a]_n[b]_n = [n]_n = [0]_n$, giving zero divisors.

---

## 4. Homomorphisms and Isomorphisms

To transfer algebraic properties across different groups or rings, we use structure-preserving maps:

- **Group homomorphism:** A map $\phi : G \to H$ satisfying $\phi(x \cdot y) = \phi(x) \star \phi(y)$ for all $x, y \in G$. When $\phi$ is also a **bijection**, it is a **group isomorphism** ($G \cong H$).
- **Ring homomorphism:** A map $\phi : R \to S$ satisfying $\phi(a + b) = \phi(a) + \phi(b)$, $\phi(ab) = \phi(a)\phi(b)$, and $\phi(1_R) = 1_S$. When $\phi$ is also a bijection, it is a **ring isomorphism** ($R \cong S$).

> [!THEOREM] Theorem 4: Preservation Under Homomorphisms and Isomorphisms
> 1. Every group homomorphism preserves the identity ($\phi(e_G) = e_H$) and inverses ($\phi(x^{-1}) = \phi(x)^{-1}$).
> 2. Every ring homomorphism automatically preserves $0$ and $-a$, and restricts to a group homomorphism $\phi\big|_{R^\times} : R^\times \to S^\times$.
> 3. The inverse $\phi^{-1}$ of any group (or ring) isomorphism is again a group (or ring) isomorphism; in particular, a ring isomorphism $R \cong S$ restricts to a group isomorphism $R^\times \cong S^\times$.

> [!PROOF] Proof
> 1. **Group identity & inverses:** $\phi(e_G)\star\phi(e_G) = \phi(e_G \cdot e_G) = \phi(e_G) = \phi(e_G)\star e_H$; canceling $\phi(e_G)$ gives $\phi(e_G) = e_H$. Then $\phi(x)\star\phi(x^{-1}) = \phi(e_G) = e_H$ (and symmetrically), so $\phi(x^{-1}) = \phi(x)^{-1}$.
> 2. **Ring homomorphism & unit restriction:** Because $\phi$ is an additive group homomorphism, part 1 gives $\phi(0_R) = 0_S$ and $\phi(-a) = -\phi(a)$ (whereas $\phi(1_R) = 1_S$ cannot be dropped, since the zero map preserves $+$ and $\cdot$). For any $u \in R^\times$:
>    $$\phi(u)\phi(u^{-1}) = \phi(uu^{-1}) = \phi(1_R) = 1_S, \qquad \phi(u^{-1})\phi(u) = \phi(u^{-1}u) = \phi(1_R) = 1_S$$
>    so $\phi(u) \in S^\times$ with $\phi(u)^{-1} = \phi(u^{-1})$, giving a group homomorphism $R^\times \to S^\times$.
> 3. **Inverses:** For $u = \phi(x)$ and $v = \phi(y)$, $\phi(x\cdot y) = u \star v \implies \phi^{-1}(u \star v) = \phi^{-1}(u)\cdot\phi^{-1}(v)$ (and for rings, $\phi(1_R) = 1_S \implies \phi^{-1}(1_S) = 1_R$). Restricting both $\phi$ and $\phi^{-1}$ to units yields $R^\times \cong S^\times$.
