---
title: "Unit Group"
type: note
updated: 2026-12-05
sources: []
---

# Unit Group

In a [[ring]] $(R, +, \cdot, 0, 1)$, a **unit** is an element that has a multiplicative inverse in $R$. The **multiplicative unit group** (or **group of units**) of $R$, denoted $R^\times$ (or $R^*$, $U(R)$), is the set of all units in $R$ equipped with ring multiplication.

## Definition

Let $(R, +, \cdot, 0, 1)$ be a [[ring]]. An element $u \in R$ is a **unit** if there exists $v \in R$ such that

$$
u \cdot v = v \cdot u = 1
$$

(When $R$ is a [[commutative-ring]], $u \cdot v = 1$ alone suffices.) This inverse $v$ is unique and written $u^{-1}$. The **multiplicative unit group** of $R$ is

$$
R^\times = \bigl\{u \in R : \exists v \in R,\; u \cdot v = v \cdot u = 1\bigr\}
$$

## Group Structure & Homomorphism Restriction (Proofs)

### 1. $(R^\times, \cdot, 1)$ is a Group

For any [[ring]] $R$, $(R^\times, \cdot, 1)$ forms a [[group]] (and an [[abelian-group]] whenever $R$ is a [[commutative-ring]]):

- **Identity:** $1 \cdot 1 = 1 \implies 1 \in R^\times$.
- **Closure:** If $u_1, u_2 \in R^\times$ with inverses $u_1^{-1}, u_2^{-1} \in R$, then

$$
(u_1 u_2)(u_2^{-1} u_1^{-1}) = u_1 (u_2 u_2^{-1}) u_1^{-1} = u_1 \cdot 1 \cdot u_1^{-1} = 1
$$

and symmetrically $(u_2^{-1} u_1^{-1})(u_1 u_2) = 1$, so $u_1 u_2 \in R^\times$ with $(u_1 u_2)^{-1} = u_2^{-1} u_1^{-1}$.
- **Associativity:** Inherited from the [[monoid]] $(R, \cdot, 1)$.
- **Inverses:** Every $u \in R^\times$ has two-sided inverse $u^{-1} \in R^\times$ (since $u^{-1} u = u u^{-1} = 1$).

If $R \neq \{0\}$ ($1 \neq 0$), then $0 \notin R^\times$ because $0 \cdot v = 0 \neq 1$ for all $v \in R$.

### 2. Restriction of Ring Homomorphisms

Let $\phi : R \to S$ be a [[ring-homomorphism]]. For any unit $u \in R^\times$:

$$
\phi(u) \cdot \phi(u^{-1}) = \phi(u \cdot u^{-1}) = \phi(1_R) = 1_S, \qquad \phi(u^{-1}) \cdot \phi(u) = \phi(u^{-1} \cdot u) = \phi(1_R) = 1_S
$$

Thus $\phi(u) \in S^\times$ with $\phi(u)^{-1} = \phi(u^{-1})$, so $\phi$ restricts to a [[group-homomorphism]] $\phi\big|_{R^\times} : R^\times \to S^\times$. If $\phi$ is a [[ring-isomorphism]], restricting $\phi$ and $\phi^{-1}$ yields a [[group-isomorphism]] $R^\times \cong S^\times$.

## Examples

- **Integers ($\mathbb{Z}^\times = \{1, -1\}$):** Only $1$ and $-1$ have integer multiplicative inverses.
- **[[field|Fields]] and [[division-ring|division rings]] ($F^\times = F \setminus \{0\}$):** Every nonzero element is invertible (e.g., $\mathbb{Q}^\times = \mathbb{Q} \setminus \{0\}$, $\mathbb{R}^\times = \mathbb{R} \setminus \{0\}$).
- **[[integers-modulo-n|Integers modulo]] $n$ ($(\mathbb{Z}/n\mathbb{Z})^\times$):** Consists of residue classes $[a]_n$ with $\gcd(a, n) = 1$, forming a finite [[abelian-group]] of order $\varphi(n)$.
- **Matrices ($M_2(\mathbb{R})^\times = \mathrm{GL}_2(\mathbb{R})$):** The invertible $2 \times 2$ real matrices ($\det A \neq 0$) form a non-abelian unit group under matrix multiplication.
