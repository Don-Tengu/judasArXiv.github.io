---
title: "Ring Homomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Ring Homomorphism

A **ring homomorphism** is a [[homomorphism]] between two [[ring|rings]] viewed as [[algebraic-structure|algebraic structures]] of signature $(+, \cdot, 0, 1)$, where $+$ and $\cdot$ are binary operations ($n_i = 2$) and the additive and multiplicative identities $0$ and $1$ are $0$-ary operations ($n_i = 0$).

## Definition

Let $(R, +_R, \cdot_R, 0_R, 1_R)$ and $(S, +_S, \cdot_S, 0_S, 1_S)$ be two [[ring|rings]]. By the general [[homomorphism]] definition, preserving every operation in the signature requires preserving $+$, $\cdot$, $0$, and $1$. Since preserving $0$ follows automatically from preserving $+$, a map $\phi : R \to S$ is a **ring homomorphism** if for all $a, b \in R$:

1. $\phi(a +_R b) = \phi(a) +_S \phi(b)$
2. $\phi(a \cdot_R b) = \phi(a) \cdot_S \phi(b)$
3. $\phi(1_R) = 1_S$

## Why $0$ Follows Automatically While $1$ Must Be Explicit (Proof)

Because $\phi$ is a [[group-homomorphism]] from $(R, +_R, 0_R)$ to $(S, +_S, 0_S)$, preservation of the $0$-ary constant $0$ (and of additive inverses) follows from condition 1 alone and is therefore omitted from the minimal definition:

$$
\begin{aligned}
\phi(0_R) +_S \phi(0_R) = \phi(0_R +_R 0_R) = \phi(0_R) &\implies \phi(0_R) = 0_S \\
\phi(a) +_S \phi(-a) = \phi(a +_R (-a)) = \phi(0_R) = 0_S &\implies \phi(-a) = -\phi(a)
\end{aligned}
$$

By contrast, preservation of the $0$-ary operation $1$ cannot be deduced from conditions 1 and 2—just as in a [[monoid-homomorphism]]—because $(R, \cdot_R, 1_R)$ is only a [[monoid]] (for instance, the zero map $\phi(x) = 0_S$ preserves $+$ and $\cdot$ yet $\phi(1_R) \neq 1_S$ whenever $1_S \neq 0_S$). Thus, the $0$-ary condition $\phi(1_R) = 1_S$ from the general [[homomorphism]] definition must be stated explicitly.

## Examples

- **Inclusion $\iota : \mathbb{Z} \to \mathbb{Q}$ (or $\mathbb{Q} \to \mathbb{R}$):** $\iota(x) = x$ preserves $+$, $\cdot$, and $1$.
- **Modulo reduction $\phi : \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$ ([[integers-modulo-n]]):** $\phi(x) = x \bmod n$ preserves addition, multiplication, and $1$ (by [[modulo-operation]]).
- **Evaluation map $\mathrm{ev}_c : \mathbb{R}[x] \to \mathbb{R}$:** Fixing $c \in \mathbb{R}$ and sending each polynomial $f(x) \mapsto f(c)$ preserves $+$, $\cdot$, and the constant polynomial $1$.
