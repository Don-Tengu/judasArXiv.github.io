---
title: "Integers Modulo n (Z/nZ)"
type: note
updated: 2026-12-05
sources: []
---

# Integers Modulo $n$ ($\mathbb{Z}/n\mathbb{Z}$)

The **integers modulo $n$**, written $\mathbb{Z}/n\mathbb{Z}$ (and often abbreviated $\mathbb{Z}_n$), is the finite [[commutative-ring]] formed by partitioning the integers $\mathbb{Z}$ into **residue classes** under congruence modulo $n$ ([[modulo-operation]]). Its invertible elements form the multiplicative [[unit-group]] $(\mathbb{Z}/n\mathbb{Z})^\times$.

## Definition

Fix a modulus $n \in \mathbb{Z}_{>0}$. Let $n\mathbb{Z} = \{kn : k \in \mathbb{Z}\}$ be the [[normal-subgroup]] (in $(\mathbb{Z}, +, 0)$) of multiples of $n$.

- **Residue class ($[a]_n$):** For any $a \in \mathbb{Z}$, the **residue class** (or **congruence class**) of $a$ modulo $n$ is the [[coset]]

$$
[a]_n = a + n\mathbb{Z} = \{a + kn : k \in \mathbb{Z}\} = \{b \in \mathbb{Z} : b \equiv a \pmod{n}\}
$$

- **Set $\mathbb{Z}/n\mathbb{Z}$:** The quotient of $\mathbb{Z}$ by $n\mathbb{Z}$ is the set of all $n$ residue classes, canonically represented by remainders $\{0, 1, \dots, n - 1\}$:

$$
\mathbb{Z}/n\mathbb{Z} = \bigl\{[0]_n, [1]_n, \dots, [n - 1]_n\bigr\}, \qquad \lvert \mathbb{Z}/n\mathbb{Z} \rvert = n
$$

- **Operations:** Addition and multiplication on $\mathbb{Z}/n\mathbb{Z}$ are defined on representatives:

$$
[a]_n + [b]_n = [a + b]_n, \qquad [a]_n \cdot [b]_n = [a \cdot b]_n
$$

(Often $[a]_n$ is written simply as $a$ when the modulus $n$ is clear from context.)

## Algebraic Structure & Proofs

### 1. Exact Size $\lvert \mathbb{Z}/n\mathbb{Z} \rvert = n$

By Euclidean division, every $a \in \mathbb{Z}$ satisfies $a = qn + r$ with $0 \le r < n$ ($r = a \bmod n$), so $[a]_n = [r]_n$ and at most $n$ classes exist. Conversely, for $0 \le r_1 < r_2 < n$, we have $0 < r_2 - r_1 < n$, so $n \nmid (r_2 - r_1)$ and $[r_1]_n \neq [r_2]_n$. Hence $\mathbb{Z}/n\mathbb{Z}$ has exactly $n$ distinct elements.

### 2. Well-Definedness & Commutative Ring Structure

Suppose $[a]_n = [a']_n$ and $[b]_n = [b']_n$, so $a \equiv a' \pmod{n}$ and $b \equiv b' \pmod{n}$. By compatibility of congruence with addition and multiplication ([[modulo-operation]]):

$$
a + b \equiv a' + b' \pmod{n} \implies [a + b]_n = [a' + b']_n, \qquad ab \equiv a'b' \pmod{n} \implies [ab]_n = [a'b']_n
$$

Thus $+$ and $\cdot$ do not depend on the choice of representatives. Associativity, commutativity, and distributivity inherit directly from $(\mathbb{Z}, +, \cdot)$:

- $(\mathbb{Z}/n\mathbb{Z}, +, [0]_n)$ is an [[abelian-group]] with additive identity $[0]_n$ and inverse $-[a]_n = [-a]_n = [n - (a \bmod n)]_n$ (and $-[0]_n = [0]_n$).
- $(\mathbb{Z}/n\mathbb{Z}, +, \cdot, [0]_n, [1]_n)$ is a [[commutative-ring]] with multiplicative identity $[1]_n$ (for $n = 1$, $[1]_1 = [0]_1$, yielding the one-element zero ring).

### 3. Unit Group $(\mathbb{Z}/n\mathbb{Z})^\times$ and Prime vs. Composite Moduli

The **multiplicative group of units** ([[unit-group]]) modulo $n$ is the set of invertible classes in $\mathbb{Z}/n\mathbb{Z}$:

$$
(\mathbb{Z}/n\mathbb{Z})^\times = \bigl\{[a]_n \in \mathbb{Z}/n\mathbb{Z} : \exists [x]_n \in \mathbb{Z}/n\mathbb{Z},\; [a]_n [x]_n = [1]_n\bigr\} = \bigl\{[a]_n \in \mathbb{Z}/n\mathbb{Z} : \gcd(a, n) = 1\bigr\}
$$

- **Invertibility criterion:** $[a]_n [x]_n = [1]_n \iff ax \equiv 1 \pmod{n}$, which has a solution $x \in \mathbb{Z}$ ([[modular-multiplicative-inverse]]) if and only if $\gcd(a, n) = 1$ by [[bezouts-identity]].
- **Group structure:** If $[a]_n, [b]_n \in (\mathbb{Z}/n\mathbb{Z})^\times$ have inverses $[a']_n, [b']_n$, then $[a]_n [b]_n \cdot [b']_n [a']_n = [1]_n$, so $(\mathbb{Z}/n\mathbb{Z})^\times$ is closed under multiplication; inheriting associativity, commutativity, and identity $[1]_n$ makes it a finite [[abelian-group]].
- **Prime vs. composite $n \ge 2$:**
  - If $n = p$ is prime, every nonzero class $[a]_p$ ($1 \le a < p$) satisfies $\gcd(a, p) = 1$, so $(\mathbb{Z}/p\mathbb{Z})^\times = (\mathbb{Z}/p\mathbb{Z}) \setminus \{[0]_p\}$ and $\mathbb{Z}/p\mathbb{Z}$ is a finite [[field]] (often denoted $\mathbb{F}_p$).
  - If $n = ab$ is composite with $1 < a, b < n$, then $[a]_n \neq [0]_n$ and $[b]_n \neq [0]_n$ satisfy $[a]_n [b]_n = [n]_n = [0]_n$, so $\mathbb{Z}/n\mathbb{Z}$ has zero divisors and is neither an [[integral-domain]] nor a [[field]].

## Examples

- **Composite modulus ($\mathbb{Z}/6\mathbb{Z}$):** Elements $\{[0]_6, [1]_6, [2]_6, [3]_6, [4]_6, [5]_6\}$ satisfy $[4]_6 + [5]_6 = [3]_6$ and $[2]_6 \cdot [3]_6 = [0]_6$ (zero divisors), while $(\mathbb{Z}/6\mathbb{Z})^\times = \{[1]_6, [5]_6\}$ (with $([5]_6)^2 = [1]_6$).
- **Prime modulus ($\mathbb{Z}/5\mathbb{Z}$):** Every nonzero class is invertible ($([1]_5)^{-1} = [1]_5$, $([2]_5)^{-1} = [3]_5$, $([4]_5)^{-1} = [4]_5$), so $(\mathbb{Z}/5\mathbb{Z})^\times = \{[1]_5, [2]_5, [3]_5, [4]_5\}$ and $\mathbb{Z}/5\mathbb{Z}$ is a [[field]].
