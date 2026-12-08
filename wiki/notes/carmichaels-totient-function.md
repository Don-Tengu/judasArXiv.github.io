---
title: "Carmichael's Totient Function"
type: note
updated: 2026-12-06
sources: []
---

# Carmichael's Totient Function

**Carmichael's totient function** $\lambda(n)$ (the reduced totient function) is the smallest positive integer $m$ such that

$$
a^m \equiv 1 \pmod{n}
$$

for **every** integer $a$ coprime to $n$. Group-theoretically, $\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr)$ is the [[group-exponent]] of the multiplicative [[unit-group]] $(\mathbb{Z}/n\mathbb{Z})^\times$ ([[integers-modulo-n]]), which has [[order-of-an-element|order]] $\varphi(n)$, so $\lambda(n) \mid \varphi(n)$ (refining [[eulers-theorem]]).

## Formula via Prime Factorization

For $n = \prod_{i=1}^k p_i^{e_i}$:

- $\lambda(1) = 1$
- Odd prime power $p^e$ (or $p^e \in \{2, 4\}$): $\lambda(p^e) = \varphi(p^e) = p^{e - 1}(p - 1)$
- $2^e$ with $e \ge 3$: $\lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)$
- General $n$:

$$
\lambda(n) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)
$$

For distinct odd primes $n = pq$:

$$
\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)} \le \frac{1}{2}\varphi(pq)
$$

## Derivation & Proof

(For $n = 1$, $(\mathbb{Z}/1\mathbb{Z})^\times = \{[0]_1\}$ is the trivial group of order $1$, so $\lambda(1) = 1$.)

### 1. CRT Reduction

Write $n = \prod_{i=1}^k p_i^{e_i}$ with distinct primes $p_i$ and $e_i \ge 1$. Because the prime powers $p_1^{e_1}, \dots, p_k^{e_k}$ are pairwise coprime, the [[chinese-remainder-theorem]] gives a [[group-isomorphism]]:

$$
(\mathbb{Z}/n\mathbb{Z})^\times \cong \prod_{i=1}^k (\mathbb{Z}/p_i^{e_i}\mathbb{Z})^\times
$$

By isomorphism invariance and the direct-product formula for [[group-exponent]] (Property 4):

$$
\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr) = \operatorname{lcm}\Bigl(\exp\bigl((\mathbb{Z}/p_1^{e_1}\mathbb{Z})^\times\bigr), \dots, \exp\bigl((\mathbb{Z}/p_k^{e_k}\mathbb{Z})^\times\bigr)\Bigr) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)
$$

This reduces the problem to computing $\lambda(p^e)$ for every prime power $p^e$.

### 2. Small Cases $p^e \in \{2, 4\}$

- **$p^e = 2$:** $(\mathbb{Z}/2\mathbb{Z})^\times = \{[1]_2\}$ has only the identity element, so $\operatorname{ord}_2([1]_2) = 1$ and $\lambda(2) = 1 = \varphi(2)$.
- **$p^e = 4$:** $(\mathbb{Z}/4\mathbb{Z})^\times = \{[1]_4, [3]_4\}$ has $\operatorname{ord}_4([1]_4) = 1$, while $([3]_4)^1 = [3]_4 \neq [1]_4$ and $([3]_4)^2 = [9]_4 = [1]_4$, so $\operatorname{ord}_4([3]_4) = 2$. Hence $\lambda(4) = \operatorname{lcm}(1, 2) = 2 = \varphi(4)$.

### 3. Odd Prime Powers $p^e$ ($p \ge 3$, $e \ge 1$)

- **Lemma (Polynomial root bound mod $p$):** Any nonzero congruence $f(x) = \sum_{j=0}^d a_j x^j \equiv 0 \pmod{p}$ with $p \nmid a_d$ has at most $d$ roots modulo $p$, proved by induction on the degree $d \ge 0$:
  - $d = 0$: $f(x) = a_0 \not\equiv 0 \pmod{p}$ has $0$ roots ($0 \le 0$).
  - $d \ge 1$: If $f(x)$ has no roots modulo $p$, then $0 \le d$ holds trivially. Otherwise, pick a root $r$ (so $f(r) \equiv 0 \pmod{p}$). Subtracting $f(r)$ cancels the constant term $a_0$, and factoring each $x^j - r^j = (x - r)\sum_{i=0}^{j-1} r^i x^{j-1-i}$ yields:
    $$
    f(x) \equiv f(x) - f(r) = \sum_{j=1}^d a_j(x^j - r^j) = (x - r)q(x) \pmod{p}
    $$
    Here the $j = d$ term contributes $a_d x^{d - 1}$ while all $j < d$ terms have degree $\le d - 2$, so $q(x)$ has degree $d - 1$ and leading coefficient $a_d$ ($p \nmid a_d$). Since $\mathbb{Z}/p\mathbb{Z}$ is a [[field]] and hence an [[integral-domain]] (no zero divisors), $(x - r)q(x) \equiv 0 \pmod{p}$ implies $x \equiv r \pmod{p}$ or $q(x) \equiv 0 \pmod{p}$. By the induction hypothesis, $q(x)$ has at most $d - 1$ roots, so $f(x)$ has at most $1 + (d - 1) = d$ roots.

- **Base $e = 1$ ($\lambda(p) = p - 1$):** Let $m = \lambda(p) = \exp\bigl((\mathbb{Z}/p\mathbb{Z})^\times\bigr)$. By definition of [[group-exponent]], every $x \in (\mathbb{Z}/p\mathbb{Z})^\times$ satisfies $x^m - 1 \equiv 0 \pmod{p}$. Since $x^m - 1$ has degree $m$ (leading coefficient $1$, $p \nmid 1$) and $(\mathbb{Z}/p\mathbb{Z})^\times$ has $p - 1$ elements, the polynomial root bound forces $p - 1 \le m$. Conversely, Property 2 of [[group-exponent]] gives $m \mid \lvert(\mathbb{Z}/p\mathbb{Z})^\times\rvert = \varphi(p) = p - 1$, so $m \le p - 1$. Thus $\lambda(p) = p - 1 = \varphi(p)$. Since $(\mathbb{Z}/p\mathbb{Z})^\times$ is a finite [[abelian-group]], Property 5 of [[group-exponent]] yields an element $g \in (\mathbb{Z}/p\mathbb{Z})^\times$ with $\operatorname{ord}_p(g) = p - 1$.

- **Order-$(p - 1)$ factor for $e \ge 2$:** Let $h = g^{p^{e - 1}}$. We determine $\operatorname{ord}_{p^e}(h)$ by showing mutual divisibility with $p - 1$:
  - **$\operatorname{ord}_{p^e}(h) \mid (p - 1)$:** Since $\gcd(g, p) = 1$, we also have $\gcd(g, p^e) = 1$. Raising $h$ to the $(p - 1)$-th power gives $h^{p - 1} = g^{p^{e - 1}(p - 1)} = g^{\varphi(p^e)} \equiv 1 \pmod{p^e}$ by [[eulers-theorem]], so $\operatorname{ord}_{p^e}(h) \mid (p - 1)$ ([[order-of-an-element]]).
  - **$(p - 1) \mid \operatorname{ord}_{p^e}(h)$:** Suppose $h^k \equiv 1 \pmod{p^e}$ for some $k \in \mathbb{Z}_{>0}$. Reducing modulo $p$ gives $h^k \equiv 1 \pmod{p}$. By [[fermats-little-theorem]], $g^p \equiv g \pmod{p}$; iterating $e - 1$ times yields $h = g^{p^{e - 1}} \equiv g \pmod{p}$. Hence $g^k \equiv h^k \equiv 1 \pmod{p}$, and since $\operatorname{ord}_p(g) = p - 1$, [[order-of-an-element]] forces $(p - 1) \mid k$. Taking $k = \operatorname{ord}_{p^e}(h)$ gives $(p - 1) \mid \operatorname{ord}_{p^e}(h)$.

  Combining both divisibilities yields:
  $$
  \operatorname{ord}_{p^e}(h) = p - 1
  $$

- **Order-$p^{e - 1}$ factor for $e \ge 2$:** Take $1 + p$ (coprime to $p^e$ since $\gcd(1 + p, p) = 1$). We first prove by induction on $k \ge 0$ that $(1 + p)^{p^k} = 1 + p^{k + 1} t_k$ for some integer $t_k$ with $p \nmid t_k$:
  - $k = 0$: $(1 + p)^{p^0} = 1 + p = 1 + p^1 \cdot 1$, so $t_0 = 1$ satisfies $p \nmid t_0$.
  - $k \to k + 1$: Assuming $(1 + p)^{p^k} = 1 + p^{k + 1} t_k$ with $p \nmid t_k$, raise both sides to the $p$-th power and expand via the binomial theorem (separating the $j = 0, 1$ terms from $2 \le j \le p$):
    $$
    (1 + p)^{p^{k + 1}} = \bigl((1 + p)^{p^k}\bigr)^p = (1 + p^{k + 1} t_k)^p = 1 + p^{k + 2} t_k + \sum_{j=2}^{p} \binom{p}{j} p^{j(k + 1)} t_k^j
    $$
    Every term in $\sum_{j=2}^{p}$ is divisible by $p^{k + 3}$:
    - For $2 \le j < p$: $p \mid \binom{p}{j}$ (in $\binom{p}{j} = \frac{p!}{j!(p - j)!}$, all factors of $j!(p - j)!$ are $< p$ and cannot cancel $p$), and $j(k + 1) \ge 2(k + 1) = (k + 2) + k \ge k + 2$ since $k \ge 0$. Thus $p^1 \cdot p^{k + 2} = p^{k + 3} \mid \binom{p}{j} p^{j(k + 1)}$.
    - For $j = p$: $\binom{p}{p} = 1$, but since $p \ge 3$ and $k \ge 0$, the exponent satisfies $p(k + 1) \ge 3(k + 1) = (k + 3) + 2k \ge k + 3$, so $p^{k + 3} \mid p^{p(k + 1)}$.

    Therefore the sum equals $p^{k + 3} M = p^{k + 2}(p M)$ for some $M \in \mathbb{Z}$. Factoring out $p^{k + 2}$ gives $(1 + p)^{p^{k + 1}} = 1 + p^{k + 2} t_{k + 1}$ with $t_{k + 1} = t_k + p M \equiv t_k \not\equiv 0 \pmod{p}$, so $p \nmid t_{k + 1}$.

  Now apply this identity at $k = e - 1$ and $k = e - 2$ (valid since $e \ge 2 \implies e - 2 \ge 0$):
  - At $k = e - 1$: $(1 + p)^{p^{e - 1}} = 1 + p^e t_{e - 1} \equiv 1 \pmod{p^e}$, so $\operatorname{ord}_{p^e}(1 + p) \mid p^{e - 1}$ ([[order-of-an-element]]).
  - At $k = e - 2$: $(1 + p)^{p^{e - 2}} = 1 + p^{e - 1} t_{e - 2} \not\equiv 1 \pmod{p^e}$ (because $p \nmid t_{e - 2} \implies p^e \nmid p^{e - 1} t_{e - 2}$), so $\operatorname{ord}_{p^e}(1 + p) \nmid p^{e - 2}$.

  Because every proper positive divisor of the prime power $p^{e - 1}$ divides $p^{e - 2}$, ruling out $p^{e - 2}$ eliminates all proper divisors at once, leaving:
  $$
  \operatorname{ord}_{p^e}(1 + p) = p^{e - 1}
  $$

- **Conclude $\lambda(p^e) = \varphi(p^e)$:** By [[group-exponent]], $\lambda(p^e) = \operatorname{lcm}\bigl\{\operatorname{ord}_{p^e}(x) : x \in (\mathbb{Z}/p^e\mathbb{Z})^\times\bigr\}$, so both $p - 1 = \operatorname{ord}_{p^e}(h)$ and $p^{e - 1} = \operatorname{ord}_{p^e}(1 + p)$ divide $\lambda(p^e)$. Since $\gcd(p - 1, p^{e - 1}) = 1$, their product $\varphi(p^e) = p^{e - 1}(p - 1)$ divides $\lambda(p^e)$. Combining with $\lambda(p^e) \mid \varphi(p^e)$ (Property 2 of [[group-exponent]]) gives:
  $$
  \varphi(p^e) \mid \lambda(p^e) \;\land\; \lambda(p^e) \mid \varphi(p^e) \implies \lambda(p^e) = \varphi(p^e)
  $$

### 4. Powers of $2$ ($e \ge 3$)

- **Upper bound $\lambda(2^e) \mid 2^{e - 2}$:** An integer $a$ satisfies $\gcd(a, 2^e) = 1$ if and only if $a$ is odd, i.e., $a = 2k + 1$ ($k \in \mathbb{Z}$). We prove by induction on $e \ge 3$ that every odd $a$ satisfies $a^{2^{e - 2}} \equiv 1 \pmod{2^e}$:
  - $e = 3$: $a^{2^{3 - 2}} = a^2 = (2k + 1)^2 = 4k(k + 1) + 1$. Since one of the consecutive integers $k, k + 1$ is even, $2 \mid k(k + 1)$, so $8 \mid 4k(k + 1)$ and $a^2 \equiv 1 \pmod{8}$.
  - $e \to e + 1$: Assume $a^{2^{e - 2}} \equiv 1 \pmod{2^e}$, so $a^{2^{e - 2}} = 1 + 2^e m$ for some $m \in \mathbb{Z}$. Squaring both sides gives:
    $$
    a^{2^{e - 1}} = \bigl(a^{2^{e - 2}}\bigr)^2 = (1 + 2^e m)^2 = 1 + 2^{e + 1}m + 2^{2e}m^2
    $$
    Since $e \ge 3 \implies 2e \ge e + 3 > e + 1$, both $2^{e + 1}m$ and $2^{2e}m^2$ are divisible by $2^{e + 1}$, giving $a^{2^{e - 1}} \equiv 1 \pmod{2^{e + 1}}$.

  Because every $a \in (\mathbb{Z}/2^e\mathbb{Z})^\times$ satisfies $a^{2^{e - 2}} \equiv 1 \pmod{2^e}$, Property 1 of [[group-exponent]] yields $\lambda(2^e) \mid 2^{e - 2}$.

- **Exact order via $a = 5$:** Taking $a = 5 = 1 + 2^2$, we prove by induction on $e \ge 3$ that $5^{2^{e - 3}} = 1 + 2^{e - 1}u$ for some odd integer $u$:
  - $e = 3$: $5^{2^{3 - 3}} = 5^1 = 1 + 2^2 \cdot 1$, where $u = 1$ is odd.
  - $e \to e + 1$: Assuming $5^{2^{e - 3}} = 1 + 2^{e - 1}u$ with $u$ odd, squaring both sides gives:
    $$
    5^{2^{e - 2}} = (1 + 2^{e - 1}u)^2 = 1 + 2^e u + 2^{2e - 2}u^2 = 1 + 2^e(u + 2^{e - 2}u^2)
    $$
    Because $e \ge 3 \implies e - 2 \ge 1$, the term $2^{e - 2}u^2$ is even; adding odd $u$ makes $u' = u + 2^{e - 2}u^2$ odd.

  Writing the odd integer $u = 2q + 1$ gives $5^{2^{e - 3}} = 1 + 2^{e - 1}(2q + 1) = 1 + 2^{e - 1} + 2^e q \equiv 1 + 2^{e - 1} \not\equiv 1 \pmod{2^e}$. Thus $\operatorname{ord}_{2^e}(5) \nmid 2^{e - 3}$ ([[order-of-an-element]]), while $\operatorname{ord}_{2^e}(5) \mid \lambda(2^e) \mid 2^{e - 2}$. Since every proper divisor of $2^{e - 2}$ divides $2^{e - 3}$, $\operatorname{ord}_{2^e}(5) \nmid 2^{e - 3}$ forces $\operatorname{ord}_{2^e}(5) = 2^{e - 2}$. Mutual divisibility $2^{e - 2} \mid \lambda(2^e) \mid 2^{e - 2}$ then yields:
  $$
  \operatorname{ord}_{2^e}(5) = \lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)
  $$

### 5. Distinct Odd Primes $n = pq$

For distinct odd primes $p \neq q$ ($p, q \ge 3$), the prime factorization is $n = p^1 q^1$. Applying Section 1 (CRT Reduction) and Section 3 ($e = 1$: $\lambda(p) = p - 1$, $\lambda(q) = q - 1$) gives:

$$
\lambda(pq) = \operatorname{lcm}\bigl(\lambda(p), \lambda(q)\bigr) = \operatorname{lcm}(p - 1, q - 1)
$$

Using the identity $\operatorname{lcm}(a, b)\gcd(a, b) = ab$ and multiplicativity of $\varphi$ ($\varphi(pq) = \varphi(p)\varphi(q) = (p - 1)(q - 1)$ since $\gcd(p, q) = 1$):

$$
\operatorname{lcm}(p - 1, q - 1) = \frac{(p - 1)(q - 1)}{\gcd(p - 1, q - 1)} = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)}
$$

Finally, because $p$ and $q$ are odd primes, $p - 1$ and $q - 1$ are both positive even integers ($2 \mid p - 1$ and $2 \mid q - 1$), so $2 \mid \gcd(p - 1, q - 1)$ and therefore $\gcd(p - 1, q - 1) \ge 2$. Since $\varphi(pq) > 0$, it follows that:

$$
\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)} \le \frac{1}{2}\varphi(pq)
$$
