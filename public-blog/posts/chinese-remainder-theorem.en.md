---
title: "The Chinese Remainder Theorem: Splitting a Large Modulus"
subtitle: "Unique constructive solutions to simultaneous congruences and the canonical ring isomorphism Z/NZ ≅ ∏ Z/n_iZ"
slug: "chinese-remainder-theorem"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 07A"
order: 7
summary: "Proves existence and uniqueness of CRT solutions, establishes the ring isomorphism Z/NZ ≅ ∏ Z/n_iZ and its unit-group restriction, and deduces general multiplicativity of Euler's totient."
sources:
  - wiki/notes/chinese-remainder-theorem.md
  - wiki/notes/eulers-theorem.md
---

# The Chinese Remainder Theorem: Splitting a Large Modulus

When a modulus $N$ factors into pairwise coprime pieces $n_1, \dots, n_k$, can arithmetic modulo $N$ be split into smaller, independent moduli and recombined without loss?

The **Chinese Remainder Theorem (CRT)** answers yes—both concretely (unique solvability of simultaneous congruences) and structurally (a canonical **ring isomorphism** between $\mathbb{Z}/N\mathbb{Z}$ and $\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$).

---

## 1. Statement

Let $n_1, \dots, n_k$ be pairwise coprime positive integers ($\gcd(n_i, n_j) = 1$ for $i \neq j$), and let $N = \prod_{i=1}^k n_i$.

> [!THEOREM] Theorem 1: Chinese Remainder Theorem
> 1. **Unique solvability:** For any integers $a_1, \dots, a_k \in \mathbb{Z}$, there exists a unique $x \bmod N$ solving:
>    $$x \equiv a_i \pmod{n_i} \qquad (i = 1, \dots, k)$$
>    Setting $M_i = N / n_i$ and computing $y_i \equiv M_i^{-1} \pmod{n_i}$ via the Extended Euclidean Algorithm (Post 03) yields:
>    $$x \equiv \sum_{i=1}^k a_i M_i y_i \pmod{N}$$
> 2. **Ring and unit-group isomorphisms:** The natural reduction map $\psi : \mathbb{Z}/N\mathbb{Z} \to \prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$,
>    $$\psi\bigl([x]_N\bigr) = \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr)$$
>    is a **ring isomorphism**, and restricting $\psi$ to invertible elements yields a **group isomorphism**:
>    $$(\mathbb{Z}/N\mathbb{Z})^\times \cong (\mathbb{Z}/n_1\mathbb{Z})^\times \times \dots \times (\mathbb{Z}/n_k\mathbb{Z})^\times$$

---

## 2. Proof of Simultaneous Congruences

> [!PROOF] Proof of Part 1 (Existence & Uniqueness)
> - **Existence:** Since $\gcd(n_i, n_j) = 1$ for $j \neq i$, $M_i = \prod_{j \neq i} n_j$ satisfies $\gcd(M_i, n_i) = 1$. By Post 03, $y_i$ exists with $M_i y_i \equiv 1 \pmod{n_i}$, while $n_j \mid M_i \implies M_i y_i \equiv 0 \pmod{n_j}$ for $j \neq i$. Thus $x = \sum_{i=1}^k a_i M_i y_i$ satisfies:
>   $$x \equiv a_j M_j y_j + \sum_{i \neq j} a_i \cdot 0 \equiv a_j \cdot 1 = a_j \pmod{n_j}$$
> - **Uniqueness ($\bmod\, N$):** If $x \equiv x' \equiv a_i \pmod{n_i}$ for all $i$, then every $n_i \mid (x - x')$. Because the $n_i$ are pairwise coprime, $N = \prod_{i=1}^k n_i \mid (x - x')$, i.e., $x \equiv x' \pmod{N}$.

**Example:** Solve $x \equiv 2 \pmod{3}$ and $x \equiv 3 \pmod{5}$ ($N = 15$):
- $M_1 = 5$, $y_1 \equiv 5^{-1} \equiv 2 \pmod{3}$
- $M_2 = 3$, $y_2 \equiv 3^{-1} \equiv 2 \pmod{5}$
- $x \equiv 2 \cdot 5 \cdot 2 + 3 \cdot 3 \cdot 2 = 38 \equiv 8 \pmod{15}$

---

## 3. Proof of Ring & Unit-Group Isomorphisms

> [!PROOF] Proof of Part 2 (Ring Isomorphism & Unit Group Restriction)
> **A. $\psi$ is a ring isomorphism:**
> 1. **Well-definedness:** $[x]_N = [x']_N \implies N \mid (x - x') \implies n_i \mid (x - x') \implies [x]_{n_i} = [x']_{n_i}$.
> 2. **Ring homomorphism:** By ring operations in $\mathbb{Z}/N\mathbb{Z}$ and componentwise operations in $\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$:
>    $$
>    \begin{aligned}
>    \psi\bigl([x]_N + [y]_N\bigr)
>    &= \psi\bigl([x + y]_N\bigr) = \bigl([x + y]_{n_1}, \dots, [x + y]_{n_k}\bigr) \\
>    &= \bigl([x]_{n_1} + [y]_{n_1}, \dots, [x]_{n_k} + [y]_{n_k}\bigr) = \psi([x]_N) + \psi([y]_N) \\[4pt]
>    \psi\bigl([x]_N \cdot [y]_N\bigr)
>    &= \psi\bigl([xy]_N\bigr) = \bigl([xy]_{n_1}, \dots, [xy]_{n_k}\bigr) \\
>    &= \bigl([x]_{n_1}[y]_{n_1}, \dots, [x]_{n_k}[y]_{n_k}\bigr) = \psi([x]_N) \cdot \psi([y]_N) \\[4pt]
>    \psi\bigl([1]_N\bigr)
>    &= \bigl([1]_{n_1}, \dots, [1]_{n_k}\bigr) = 1_{\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}}
>    \end{aligned}
>    $$
> 3. **Surjectivity:** Given any tuple $\bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$, Part 1 (Existence) yields $x \in \mathbb{Z}$ with $x \equiv a_i \pmod{n_i}$ for all $i$, so $\psi([x]_N) = \bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$.
> 4. **Injectivity:** $\psi([x]_N) = \psi([x']_N) \implies \forall i,\; x \equiv x' \pmod{n_i} \implies x \equiv x' \pmod{N}$ by Part 1 (Uniqueness). Thus $\psi$ is a bijective ring homomorphism, i.e., a ring isomorphism.
>
> **B. Restriction $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \to \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$ is a group isomorphism:**
> 1. **Coprimality equivalence ($\gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1$):**
>    - ($\Rightarrow$) If $d_i = \gcd(x, n_i)$, then $d_i \mid n_i \mid N$ and $d_i \mid x$, so $d_i \mid \gcd(x, N) = 1 \implies d_i = 1$.
>    - ($\Leftarrow$) If $\gcd(x, N) > 1$, some prime $p$ divides both $x$ and $N = \prod n_i$, hence $p \mid n_i$ for some $i$, contradicting $\gcd(x, n_i) = 1$.
> 2. **Membership equivalence:** By Post 04 Theorem 3(2),
>    $$[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times \iff \gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1 \iff \forall i,\; [x]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times$$
>    so $\psi$ restricts cleanly to $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \to \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$.
> 3. **Bijective homomorphism:** $\tilde{\psi}$ inherits injectivity and multiplicativity from $\psi$. For surjectivity, any target $\bigl([a_i]_{n_i}\bigr) \in \prod (\mathbb{Z}/n_i\mathbb{Z})^\times$ has preimage $[x]_N$ under $\psi$, which by membership equivalence lies in $(\mathbb{Z}/N\mathbb{Z})^\times$.

---

## 4. Corollary: Multiplicativity of Euler's Totient

In Post 06 we proved $\varphi(pq) = (p-1)(q-1)$ for distinct primes. CRT immediately generalizes this to any coprime integers:

> [!THEOREM] Theorem 2: Multiplicativity of $\varphi$
> Whenever $\gcd(a, b) = 1$ ($a, b \in \mathbb{Z}_{>0}$), $\varphi(ab) = \varphi(a)\varphi(b)$.

> [!PROOF] Proof
> By Theorem 1, $(\mathbb{Z}/ab\mathbb{Z})^\times \cong (\mathbb{Z}/a\mathbb{Z})^\times \times (\mathbb{Z}/b\mathbb{Z})^\times$. Bijective sets have equal cardinality, so:
>
> $$\varphi(ab) = \bigl\lvert (\mathbb{Z}/ab\mathbb{Z})^\times \bigr\rvert = \bigl\lvert (\mathbb{Z}/a\mathbb{Z})^\times \bigr\rvert \cdot \bigl\lvert (\mathbb{Z}/b\mathbb{Z})^\times \bigr\rvert = \varphi(a)\varphi(b)$$
