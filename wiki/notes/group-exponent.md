---
title: "Group Exponent"
type: note
updated: 2026-12-05
sources: []
---

# Group Exponent

The **exponent** of a [[group]] $(G, \cdot, e)$, written $\exp(G)$, is the smallest positive integer $m$ such that raising **every** element of $G$ to the $m$-th power gives the identity $e$. For finite groups, $\exp(G)$ equals the least common multiple of all [[order-of-an-element|element orders]] and always divides $\lvert G \rvert$.

## Definition

Let $(G, \cdot, e)$ be a [[group]]. If $\{m \in \mathbb{Z}_{>0} : \forall g \in G,\; g^m = e\}$ is non-empty, the **exponent** of $G$ is

$$
\exp(G) = \min\bigl\{m \in \mathbb{Z}_{>0} : \forall g \in G,\; g^m = e\bigr\}
$$

(Every finite group has a finite exponent because $\forall g \in G,\; g^{\lvert G \rvert} = e$ by [[order-of-an-element]].)

## Properties & Proofs

### 1. Divisibility Criterion & Formula via Element Orders

Suppose $\exp(G) = \lambda < \infty$. For any $m \in \mathbb{Z}_{>0}$:

$$
(\forall g \in G,\; g^m = e) \iff \lambda \mid m
$$

- **($\Leftarrow$):** If $m = k\lambda$, then $g^m = (g^\lambda)^k = e^k = e$ for all $g \in G$.
- **($\Rightarrow$):** Write $m = q\lambda + r$ with $0 \le r < \lambda$ by Euclidean division. For every $g \in G$, $g^r = g^m (g^\lambda)^{-q} = e \cdot e^{-q} = e$. If $r > 0$, this contradicts the minimality of $\lambda = \exp(G)$, forcing $r = 0$, i.e., $\lambda \mid m$.

When $G$ is finite, using $g^m = e \iff \operatorname{ord}(g) \mid m$ ([[order-of-an-element]]):

$$
(\forall g \in G,\; g^m = e) \iff \bigl(\forall g \in G,\; \operatorname{ord}(g) \mid m\bigr) \iff \operatorname{lcm}\bigl\{\operatorname{ord}(g) : g \in G\bigr\} \mid m
$$

Taking the minimum over $m \in \mathbb{Z}_{>0}$ gives:

$$
\exp(G) = \operatorname{lcm}\bigl\{\operatorname{ord}(g) : g \in G\bigr\}
$$

### 2. $\exp(G)$ Divides $\lvert G \rvert$ (Refining Lagrange's Theorem)

For every $g \in G$ in a finite group $G$, $g^{\lvert G \rvert} = e$ (by Lagrange's theorem, [[coset]] and [[order-of-an-element]]). Applying Property 1 to $m = \lvert G \rvert$ immediately yields:

$$
\exp(G) \mid \lvert G \rvert
$$

Thus $\exp(G) \le \lvert G \rvert$, and $\exp(G)$ can be strictly smaller than $\lvert G \rvert$ when $G$ is not cyclic.

### 3. Cyclic Groups Have $\exp(G) = \lvert G \rvert$

If $G = \langle g_0 \rangle$ is a finite [[cyclic-group]] of order $n$, then $\operatorname{ord}(g_0) = n$. Since $g_0^{\exp(G)} = e$, [[order-of-an-element]] gives $n \mid \exp(G)$, while Property 2 gives $\exp(G) \mid n$. Because both are positive integers, $\exp(G) = n = \lvert G \rvert$.

### 4. Isomorphism Invariance & Direct Products

- **[[group-isomorphism|Isomorphism invariance]]:** If $\phi : G \to H$ is a [[group-isomorphism]], then $\phi(g^m) = \phi(g)^m$. Since $\phi$ is bijective and $\phi(e_G) = e_H$, $(\forall g \in G,\; g^m = e_G) \iff (\forall h \in H,\; h^m = e_H)$, so $\exp(G) = \exp(H)$.
- **Direct product:** Let $G = G_1 \times \dots \times G_k$ (each $G_i$ having finite exponent) with componentwise operation and identity $(e_1, \dots, e_k)$. For any $m \in \mathbb{Z}_{>0}$:
  $$
  \begin{aligned}
  \forall (g_1, \dots, g_k) \in G,\; (g_1, \dots, g_k)^m = (e_1, \dots, e_k)
  &\iff \forall i \in \{1, \dots, k\},\; \forall g_i \in G_i,\; g_i^m = e_i \\
  &\iff \forall i \in \{1, \dots, k\},\; \exp(G_i) \mid m \\
  &\iff \operatorname{lcm}\bigl(\exp(G_1), \dots, \exp(G_k)\bigr) \mid m
  \end{aligned}
  $$
  Taking the least such $m > 0$ yields:
  $$
  \exp(G_1 \times \dots \times G_k) = \operatorname{lcm}\bigl(\exp(G_1), \dots, \exp(G_k)\bigr)
  $$

### 5. Attainment in Finite Abelian Groups

In any finite [[abelian-group]] $G$, $\exists g \in G$ with $\operatorname{ord}(g) = \exp(G)$ ([[order-of-an-element]]):

- **Coprime orders multiply:** For $a, b \in G$ with $r = \operatorname{ord}(a)$, $s = \operatorname{ord}(b)$, $\gcd(r, s) = 1$, and $m = \operatorname{ord}(ab)$:
  $$
  \begin{aligned}
  (ab)^{rs} = (a^r)^s (b^s)^r = e &\implies m \mid rs \\
  (ab)^m = e \implies a^m = b^{-m} \implies a^{ms} = (b^s)^{-m} = e \implies r \mid ms &\xrightarrow{\gcd(r, s) = 1} r \mid m \quad (\text{and } s \mid m) \implies rs \mid m
  \end{aligned}
  $$
  (using [[bezouts-identity]]), so $\operatorname{ord}(ab) = rs$.
- **Constructing $g$:** Write $\exp(G) = \prod_{i=1}^t q_i^{c_i}$. By Property 1 ($\exp(G) = \operatorname{lcm}\{\operatorname{ord}(x)\}$), each $q_i^{c_i} \mid \operatorname{ord}(x_i)$ for some $x_i \in G$. Setting $g_i = x_i^{\operatorname{ord}(x_i)/q_i^{c_i}}$ and $g = \prod_{i=1}^t g_i$:
  $$
  \operatorname{ord}(g_i) = \frac{\operatorname{ord}(x_i)}{\gcd\bigl(\operatorname{ord}(x_i),\, \operatorname{ord}(x_i)/q_i^{c_i}\bigr)} = q_i^{c_i} \implies \operatorname{ord}(g) = \prod_{i=1}^t q_i^{c_i} = \exp(G)
  $$

## Examples

- **Cyclic additive group $(\mathbb{Z}/n\mathbb{Z}, +, [0]_n)$ ([[integers-modulo-n]]):** Since it is cyclic of order $n$ ([[cyclic-group]]), $\exp(\mathbb{Z}/n\mathbb{Z}) = n$.
- **Non-cyclic unit group $(\mathbb{Z}/8\mathbb{Z})^\times = \{[1]_8, [3]_8, [5]_8, [7]_8\}$ ([[unit-group]]):** Has order $4$, while the element orders are $1, 2, 2, 2$, so $\exp\bigl((\mathbb{Z}/8\mathbb{Z})^\times\bigr) = \operatorname{lcm}(1, 2, 2, 2) = 2 < 4$.
- **Product $(\mathbb{Z}/2\mathbb{Z}) \times (\mathbb{Z}/3\mathbb{Z})$ vs. $(\mathbb{Z}/2\mathbb{Z}) \times (\mathbb{Z}/2\mathbb{Z})$:** $\exp(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}) = \operatorname{lcm}(2, 3) = 6$, whereas $\exp(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}) = \operatorname{lcm}(2, 2) = 2 < 4$.
