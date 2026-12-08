---
title: "Isomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Isomorphism

An **isomorphism** is a bijective [[homomorphism]] between two [[algebraic-structure|algebraic structures]] of the same type. Two structures $\mathcal{A}$ and $\mathcal{B}$ are **isomorphic**, written $\mathcal{A} \cong \mathcal{B}$, when an isomorphism exists between them—meaning they have the exact same algebraic structure up to relabeling elements.

## Definition

Let $\mathcal{A} = (A, \{f_i^A\}_{i \in I})$ and $\mathcal{B} = (B, \{f_i^B\}_{i \in I})$ be two [[algebraic-structure|algebraic structures]] of the same signature. A map $\phi : A \to B$ is an **isomorphism** if:

1. $\phi$ is a [[homomorphism]].
2. $\phi$ is a **bijection** (both one-to-one / injective and onto / surjective).

## Equivalent Characterization & Proof

A [[homomorphism]] $\phi : A \to B$ is an isomorphism **if and only if** there exists a [[homomorphism]] $\psi : B \to A$ that is a two-sided inverse of $\phi$ ($\psi \circ \phi = \mathrm{id}_A$ and $\phi \circ \psi = \mathrm{id}_B$).

- **Proof ($\Rightarrow$):** If $\phi$ is a bijective homomorphism, its inverse function $\phi^{-1} : B \to A$ exists. For any operation $f_i$ of arity $n_i$ and any $b_1, \dots, b_{n_i} \in B$, let $a_j = \phi^{-1}(b_j)$ (so $\phi(a_j) = b_j$):

$$
\phi\bigl(f_i^A(a_1, \dots, a_{n_i})\bigr) = f_i^B\bigl(\phi(a_1), \dots, \phi(a_{n_i})\bigr) = f_i^B(b_1, \dots, b_{n_i})
$$

Applying $\phi^{-1}$ to both sides yields:

$$
\phi^{-1}\bigl(f_i^B(b_1, \dots, b_{n_i})\bigr) = f_i^A(a_1, \dots, a_{n_i}) = f_i^A\bigl(\phi^{-1}(b_1), \dots, \phi^{-1}(b_{n_i})\bigr)
$$

Thus $\phi^{-1}$ is also a [[homomorphism]].

- **Proof ($\Leftarrow$):** If $\phi$ has a two-sided inverse function $\psi : B \to A$, then $\phi$ is automatically bijective:

$$
\begin{aligned}
\phi(x) = \phi(y) &\implies x = \psi(\phi(x)) = \psi(\phi(y)) = y && (\text{injective}) \\
\forall u \in B,\quad & \phi(\psi(u)) = u && (\text{surjective})
\end{aligned}
$$

## Examples

- **Real addition and positive real multiplication $(\mathbb{R}, +) \cong (\mathbb{R}_{>0}, \cdot)$:** The map $\phi(x) = e^x$ is a bijection with inverse $\ln(u)$ and satisfies $e^{x + y} = e^x \cdot e^y$.
- **Integers and even integers $(\mathbb{Z}, +) \cong (2\mathbb{Z}, +)$:** The map $\phi(x) = 2x$ is a bijection from $\mathbb{Z}$ onto $2\mathbb{Z}$ (with inverse $u \mapsto u/2$) and satisfies $2(x + y) = 2x + 2y$.
- **Non-example ($\phi : (\mathbb{Z}, +) \to (\mathbb{Z}/n\mathbb{Z}, +)$, $\phi(x) = x \bmod n$, [[integers-modulo-n]]):** This is a surjective [[homomorphism]], not an isomorphism, because it is not injective (e.g., $\phi(0) = \phi(n) = 0$).
