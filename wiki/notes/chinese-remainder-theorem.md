---
title: "Chinese Remainder Theorem"
type: note
updated: 2026-12-05
sources: []
---

# Chinese Remainder Theorem

The **Chinese Remainder Theorem (CRT)** states that simultaneous congruences modulo pairwise coprime integers uniquely determine a solution modulo their product—equivalently, the natural reduction map from the [[integers-modulo-n|residue class ring]] $\mathbb{Z}/N\mathbb{Z}$ to $\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$ is a canonical [[ring-isomorphism]].

## Statement

Let $n_1, \dots, n_k$ be pairwise coprime positive integers ($\gcd(n_i, n_j) = 1$ for $i \neq j$), and let $N = \prod_{i=1}^k n_i$. Then two equivalent facts hold:

### 1. Unique Solvability of Simultaneous Congruences

For any integers $a_1, \dots, a_k \in \mathbb{Z}$, there is a unique $x \bmod N$ solving

$$
x \equiv a_i \pmod{n_i} \quad (i = 1, \dots, k)
$$

Explicitly, setting $M_i = N / n_i$ and computing $y_i \equiv M_i^{-1} \pmod{n_i}$ via the [[extended-euclidean-algorithm]] ([[modular-multiplicative-inverse]]) gives:

$$
x \equiv \sum_{i=1}^k a_i M_i y_i \pmod{N}
$$

### 2. Ring Isomorphism

The natural reduction map between the [[ring|rings]] $\mathbb{Z}/N\mathbb{Z}$ and $\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$,

$$
\psi : \mathbb{Z}/N\mathbb{Z} \longrightarrow \mathbb{Z}/n_1\mathbb{Z} \times \dots \times \mathbb{Z}/n_k\mathbb{Z}, \qquad [x]_N \longmapsto \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr)
$$

is a [[ring-isomorphism]]. Restricting $\psi$ to invertible elements yields a [[group-isomorphism]] of [[unit-group|unit groups]]:

$$
(\mathbb{Z}/N\mathbb{Z})^\times \cong (\mathbb{Z}/n_1\mathbb{Z})^\times \times \dots \times (\mathbb{Z}/n_k\mathbb{Z})^\times
$$

## Proof

### Part 1: Existence & Uniqueness of Simultaneous Congruences

- **Existence:** Since $\gcd(n_i, n_j) = 1$ for $j \neq i$, $M_i = \prod_{j \neq i} n_j$ satisfies $\gcd(M_i, n_i) = 1$. By [[bezouts-identity]], $y_i$ exists with $M_i y_i \equiv 1 \pmod{n_i}$, while $n_j \mid M_i \implies M_i y_i \equiv 0 \pmod{n_j}$ for $j \neq i$. Hence for $x = \sum_{i=1}^k a_i M_i y_i$:

$$
x \equiv a_j M_j y_j + \sum_{i \neq j} a_i \cdot 0 \equiv a_j \cdot 1 = a_j \pmod{n_j}
$$

- **Uniqueness ($\bmod\, N$):** If $x \equiv x' \equiv a_i \pmod{n_i}$ for all $i$:

$$
\forall i,\; n_i \mid (x - x') \;\land\; \gcd(n_i, n_j) = 1 \implies N = \prod_{i=1}^k n_i \mid (x - x') \implies x \equiv x' \pmod{N}
$$

### Part 2: Ring Isomorphism & Unit Group Isomorphism

- **Well-definedness:** If $[x]_N = [x']_N$, then $N \mid (x - x')$. Since $n_i \mid N$, we have $n_i \mid (x - x')$ for every $i$, so $[x]_{n_i} = [x']_{n_i}$.
- **[[ring-homomorphism|Ring homomorphism]]:** Using the ring operations on the [[integers-modulo-n|residue rings]] $\mathbb{Z}/N\mathbb{Z}$ and $\mathbb{Z}/n_i\mathbb{Z}$ together with componentwise operations on the product ring $\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$:

$$
\begin{aligned}
\psi\bigl([x]_N + [y]_N\bigr)
&= \psi\bigl([x + y]_N\bigr) \\
&= \bigl([x + y]_{n_1}, \dots, [x + y]_{n_k}\bigr) \\
&= \bigl([x]_{n_1} + [y]_{n_1}, \dots, [x]_{n_k} + [y]_{n_k}\bigr) \\
&= \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr) + \bigl([y]_{n_1}, \dots, [y]_{n_k}\bigr) = \psi([x]_N) + \psi([y]_N) \\[6pt]
\psi\bigl([x]_N \cdot [y]_N\bigr)
&= \psi\bigl([xy]_N\bigr) \\
&= \bigl([xy]_{n_1}, \dots, [xy]_{n_k}\bigr) \\
&= \bigl([x]_{n_1}[y]_{n_1}, \dots, [x]_{n_k}[y]_{n_k}\bigr) \\
&= \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr) \cdot \bigl([y]_{n_1}, \dots, [y]_{n_k}\bigr) = \psi([x]_N) \cdot \psi([y]_N) \\[6pt]
\psi\bigl([1]_N\bigr)
&= \bigl([1]_{n_1}, \dots, [1]_{n_k}\bigr) = 1_{\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}}
\end{aligned}
$$

- **Surjectivity:** Given any target tuple $\bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr) \in \prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$, Part 1 (Existence) yields an integer $x \in \mathbb{Z}$ satisfying $x \equiv a_i \pmod{n_i}$ for all $i$. Hence $[x]_{n_i} = [a_i]_{n_i}$ for each $i$, so $\psi([x]_N) = \bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$.
- **Injectivity:** Suppose $\psi([x]_N) = \psi([x']_N)$, i.e., $\bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr) = \bigl([x']_{n_1}, \dots, [x']_{n_k}\bigr)$. Equating components gives $[x]_{n_i} = [x']_{n_i}$, which means $x \equiv x' \pmod{n_i}$ for all $i$. Thus $x$ and $x'$ solve the same system of congruences, so Part 1 (Uniqueness) gives $x \equiv x' \pmod{N}$, i.e., $[x]_N = [x']_N$. Therefore $\psi$ is a bijective [[ring-homomorphism]], i.e., a [[ring-isomorphism]].
#### Restriction to Unit Groups

We show step by step that restricting $\psi$ to invertible elements yields a [[group-isomorphism]] $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \to \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$:

- **1. Coprimality equivalence ($\gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1$):**
- **($\Rightarrow$):** Let $d_i = \gcd(x, n_i)$. Since $d_i \mid n_i$ and $n_i \mid N$, we have $d_i \mid N$ as well as $d_i \mid x$, so $d_i \mid \gcd(x, N) = 1$, forcing $d_i = 1$.
- **($\Leftarrow$):** Suppose $\gcd(x, n_i) = 1$ for all $i$. If $\gcd(x, N) > 1$, then $\gcd(x, N)$ has a prime factor $p$, so $p \mid x$ and $p \mid N = \prod_{i=1}^k n_i$. Because $p$ is prime, $p \mid n_i$ for some $i$, whence $p \mid \gcd(x, n_i) = 1$, a contradiction. Thus $\gcd(x, N) = 1$.
- **2. Membership equivalence:** Combining Step 1 with the [[modular-multiplicative-inverse]] criterion for [[unit-group|unit groups]] gives:

$$
[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times \iff \gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1 \iff \forall i,\; [x]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times
$$

- **3. Well-defined restriction $\tilde{\psi}$:** For any $[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times$, Step 2 gives $[x]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times$ for every $i$, so $\psi([x]_N) = \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr) \in \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$. Thus $\psi$ restricts to a well-defined map $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \to \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$.
- **4. Injectivity of $\tilde{\psi}$:** Because $\tilde{\psi}$ is the restriction of the injective map $\psi$, $\tilde{\psi}([x]_N) = \tilde{\psi}([x']_N) \implies \psi([x]_N) = \psi([x']_N) \implies [x]_N = [x']_N$.
- **5. Surjectivity of $\tilde{\psi}$:** Given any $\bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr) \in \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$, surjectivity of $\psi$ yields $[x]_N \in \mathbb{Z}/N\mathbb{Z}$ with $\psi([x]_N) = \bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$. Since $[x]_{n_i} = [a_i]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times$ for all $i$, Step 2 forces $[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times$, so $\tilde{\psi}([x]_N) = \bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$.
- **6. Group homomorphism $\implies$ [[group-isomorphism]]:** Because $\psi$ preserves multiplication as a [[ring-homomorphism]], for all $[x]_N, [y]_N \in (\mathbb{Z}/N\mathbb{Z})^\times$:

$$
\tilde{\psi}\bigl([x]_N \cdot [y]_N\bigr) = \psi\bigl([x]_N \cdot [y]_N\bigr) = \psi([x]_N) \cdot \psi([y]_N) = \tilde{\psi}([x]_N) \cdot \tilde{\psi}([y]_N)
$$

Hence $\tilde{\psi}$ is a bijective [[group-homomorphism]], i.e., a [[group-isomorphism]].

## Example

Solve $x \equiv 2 \pmod{3}$ and $x \equiv 3 \pmod{5}$ ($N = 15$):

- $M_1 = 5$, $y_1 \equiv 5^{-1} \equiv 2 \pmod{3}$
- $M_2 = 3$, $y_2 \equiv 3^{-1} \equiv 2 \pmod{5}$
- $x \equiv 2 \cdot 5 \cdot 2 + 3 \cdot 3 \cdot 2 = 20 + 18 = 38 \equiv 8 \pmod{15}$

In terms of the [[ring-isomorphism]] $\psi : \mathbb{Z}/15\mathbb{Z} \to \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$, this says $\psi([8]_{15}) = ([2]_3, [3]_5)$.
