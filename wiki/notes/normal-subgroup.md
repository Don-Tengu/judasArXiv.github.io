---
title: "Normal Subgroup"
type: note
updated: 2026-12-05
sources: []
---

# Normal Subgroup

A **normal subgroup** of a [[group]] $G$ is a [[subgroup]] $N \le G$ whose left and right [[coset|cosets]] coincide for every element of $G$, written $N \trianglelefteq G$. Normal subgroups are precisely the subgroups by which $G$ can be quotiented into a well-defined **quotient group** $G/N$—and equivalently the kernels of [[group-homomorphism|group homomorphisms]].

## Definition

A [[subgroup]] $N \le G$ is **normal** in $G$ ($N \trianglelefteq G$) if

$$
gN = Ng \qquad \text{for all } g \in G
$$

Equivalently, $N$ is invariant under conjugation: $gng^{-1} \in N$ for all $g \in G$ and $n \in N$ (written $gNg^{-1} = N$).

## Properties & Proofs

### 1. Equivalence of $gN = Ng$ and Conjugation Invariance

- **($\Rightarrow$):** Suppose $gN = Ng$ for all $g \in G$. For any $n \in N$, $gn \in gN = Ng$, so $gn = n'g$ for some $n' \in N$; multiplying on the right by $g^{-1}$ gives $gng^{-1} = n' \in N$.
- **($\Leftarrow$):** Suppose $gNg^{-1} \subseteq N$ for all $g \in G$. For any $n \in N$, $gn = (gng^{-1})g \in Ng$, so $gN \subseteq Ng$. Applying the assumption to $g^{-1}$ yields $g^{-1}Ng \subseteq N$, so $ng = g(g^{-1}ng) \in gN$ and $Ng \subseteq gN$. Hence $gN = Ng$.

### 2. Well-Definedness of Quotient Group $G/N$

Let $G/N = \{gN : g \in G\}$ be the set of left [[coset|cosets]] of $N$ in $G$, and consider the coset multiplication rule $(aN)(bN) = (ab)N$. This operation is well-defined (independent of the choice of representatives $a, b$) **if and only if** $N \trianglelefteq G$:

- **($\Leftarrow$):** Assume $N \trianglelefteq G$, and suppose $aN = a'N$ and $bN = b'N$. By the coset equality criterion ([[coset]]), $a^{-1}a' \in N$ and $b^{-1}b' \in N$, so $a' = an_1$ and $b' = bn_2$ for some $n_1, n_2 \in N$. Inserting $bb^{-1} = e$ gives:

$$
a'b' = (an_1)(bn_2) = a(bb^{-1})n_1 b n_2 = ab\bigl(b^{-1} n_1 b\bigr)n_2
$$

Since $N \trianglelefteq G$ is closed under conjugation (Property 1 applied to $g = b^{-1}$), $n_3 := b^{-1} n_1 b \in N$, and by subgroup closure $n_3 n_2 \in N$. Hence $(ab)^{-1}(a'b') = n_3 n_2 \in N$, so $(a'b')N = (ab)N$.

Under this well-defined operation, $(G/N, \cdot, eN)$ is a [[group]] (the **quotient group**):
- **Associativity:** $\bigl((aN)(bN)\bigr)(cN) = \bigl((ab)c\bigr)N = \bigl(a(bc)\bigr)N = (aN)\bigl((bN)(cN)\bigr)$.
- **Identity:** $(eN)(aN) = (ea)N = aN = (ae)N = (aN)(eN)$, where $eN = N$.
- **Inverses:** $(aN)(a^{-1}N) = (aa^{-1})N = eN = (a^{-1}a)N = (a^{-1}N)(aN)$.

- **($\Rightarrow$):** Conversely, assume coset multiplication is well-defined, and let $g \in G$, $n \in N$. Since $e^{-1}n = n \in N$, we have $nN = eN$; replacing $nN$ by $eN$ and using $N = eN$ gives:

$$
(gn)N = (gN)(nN) = (gN)(eN) = (ge)N = gN
$$

Multiplying on the right by $g^{-1}N$ then yields:

$$
(gng^{-1})N = \bigl((gn)N\bigr)(g^{-1}N) = (gN)(g^{-1}N) = (gg^{-1})N = eN = N
$$

By the coset equality criterion, $(gng^{-1})N = eN \implies e^{-1}(gng^{-1}) = gng^{-1} \in N$, so $N \trianglelefteq G$.

### 3. Kernels of Group Homomorphisms are Normal

For any [[group-homomorphism]] $\phi : G \to H$, its **kernel** $\ker(\phi) = \{k \in G : \phi(k) = e_H\}$ is a normal subgroup of $G$:

- **[[subgroup|Subgroup]]:** $\phi(e_G) = e_H \implies e_G \in \ker(\phi)$, and for $a, b \in \ker(\phi)$, $\phi(ab^{-1}) = \phi(a)\phi(b)^{-1} = e_H e_H^{-1} = e_H$, so $ab^{-1} \in \ker(\phi)$.
- **Normality:** For any $g \in G$ and $k \in \ker(\phi)$,

$$
\phi(gkg^{-1}) = \phi(g)\phi(k)\phi(g)^{-1} = \phi(g) e_H \phi(g)^{-1} = e_H \implies gkg^{-1} \in \ker(\phi)
$$

Conversely, every normal subgroup $N \trianglelefteq G$ is the kernel of the canonical quotient [[group-homomorphism]] $\pi : G \to G/N$ given by $\pi(g) = gN$.

## Examples

- **Subgroups of an [[abelian-group]]:** If $G$ is abelian, $ga = ag$ forces $gH = Hg$ for every subgroup $H \le G$. In particular, $n\mathbb{Z} \trianglelefteq (\mathbb{Z}, +, 0)$, whose quotient group is [[integers-modulo-n|$\mathbb{Z}/n\mathbb{Z}$]] (and the kernel of $x \mapsto x \bmod n$).
- **Special linear group ($\mathrm{SL}_2(\mathbb{R}) \trianglelefteq \mathrm{GL}_2(\mathbb{R})$):** $\mathrm{SL}_2(\mathbb{R})$ is the kernel of the determinant [[group-homomorphism]] $\det : \mathrm{GL}_2(\mathbb{R}) \to \mathbb{R}^\times$, so it is normal (directly, $\det(BAB^{-1}) = \det(B)\det(A)\det(B)^{-1} = 1$).
- **Non-example ($H = \{e, (1\,2)\} \le S_3$):** Since $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin H$ (equivalently $(1\,3)H \neq H(1\,3)$), $H$ is not normal in $S_3$.
