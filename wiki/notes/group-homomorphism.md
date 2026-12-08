---
title: "Group Homomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Group Homomorphism

A **group homomorphism** is a [[homomorphism]] between two [[group|groups]].

## Definition

Let $(G, \cdot, e_G)$ and $(H, \star, e_H)$ be two [[group|groups]]. A map $\phi : G \to H$ is a **group homomorphism** if for all $x, y \in G$:

$$
\phi(x \cdot y) = \phi(x) \star \phi(y)
$$

## Preservation of Identity & Inverses (Proof)

Unlike a [[monoid-homomorphism]], preserving the binary operation in a group **automatically** preserves both the identity element and inverses:

- **Identity ($\phi(e_G) = e_H$):** Since $e_G \cdot e_G = e_G$ in $G$ and $\phi(e_G) \star e_H = \phi(e_G)$ in $H$:

$$
\phi(e_G) \star \phi(e_G) = \phi(e_G \cdot e_G) = \phi(e_G) = \phi(e_G) \star e_H \implies \phi(e_G) = e_H
$$

(multiplying on the left by $\phi(e_G)^{-1}$ in $H$).

- **Inverses ($\phi(x^{-1}) = \phi(x)^{-1}$):** Using $x \cdot x^{-1} = e_G$ and $\phi(e_G) = e_H$:

$$
\phi(x) \star \phi(x^{-1}) = \phi(x \cdot x^{-1}) = \phi(e_G) = e_H
$$

and symmetrically $\phi(x^{-1}) \star \phi(x) = e_H$, so $\phi(x^{-1}) = \phi(x)^{-1}$.

## Examples

- **Exponential map $\exp : (\mathbb{R}, +, 0) \to (\mathbb{R} \setminus \{0\}, \cdot, 1)$:** $\phi(x) = e^x$ satisfies $e^{x + y} = e^x e^y$, automatically sending $0 \mapsto 1$ and $-x \mapsto e^{-x} = (e^x)^{-1}$.
- **Modulo reduction $\phi : (\mathbb{Z}, +, 0) \to (\mathbb{Z}/n\mathbb{Z}, +, 0)$ ([[integers-modulo-n]]):** $\phi(x) = x \bmod n$ preserves modular addition ([[modulo-operation]]).
- **Determinant $\det : (\mathrm{GL}_2(\mathbb{R}), \cdot, I_2) \to (\mathbb{R} \setminus \{0\}, \cdot, 1)$:** On invertible $2 \times 2$ real matrices, $\det(AB) = \det(A)\det(B)$, with $\det(I_2) = 1$ and $\det(A^{-1}) = \det(A)^{-1}$.
