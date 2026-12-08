---
title: "RSA 密碼系統完整剖析：金鑰生成、全域正確性與加速實作"
subtitle: "將第 01～07 篇全部定理組裝上線：證明 RSA 對所有明文成立、RSA-CRT 四倍加速與實務安全邊界"
slug: "rsa-cryptosystem"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 08"
order: 9
summary: "把擴展歐幾里得演算法、費馬小定理、尤拉定理、卡邁克爾函數 λ(n) 與中國剩餘定理完整組裝成 RSA 密碼系統，證明全域正確性、RSA-CRT 快速解密以及 Bellcore 錯誤攻擊原理。"
sources:
  - wiki/notes/rsa-cryptosystem.md
---

# RSA 密碼系統完整剖析：金鑰生成、全域正確性與加速實作

走完前面七個章節，我們手邊已經集齊了所有零件：同餘算術、擴展歐幾里得求反元素、有限群與單位群、費馬小定理、尤拉定理、中國剩餘定理（CRT），以及最小指數 $\lambda(n)$。

現在，我們只差最後一步：把這些數學定理精準組裝成 1977 年由 Rivest、Shamir 與 Adleman 提出的 **RSA 密碼系統（RSA cryptosystem）**，其安全性奠基於大合數 $n = pq$ 的因數分解困難性與模 $n$ 開 $e$ 次方根的困難性（RSA 問題）。

---

## 一、金鑰生成與加解密（Key Generation, Encryption & Decryption）

### 1. 金鑰生成（Key Generation）
1. 隨機選取兩個位元長度相近、相異的大質數 $p$ 與 $q$（實務上利用基於第 06 篇費馬小定理的機率質數測試，如 Miller–Rabin）。
2. 計算模數 $n = pq$（其位元長度即金鑰大小，例如 $2048$ 或 $3072$ bits）。
3. 計算第 07B 篇證出的**卡邁克爾函數（Carmichael's totient function）** $\lambda(n) = \operatorname{lcm}(p - 1, q - 1)$（傳統教科書寫法使用 $\varphi(n) = (p - 1)(q - 1)$；因 $\lambda(n) \mid \varphi(n)$，取 $\lambda(n)$ 可得更小的私鑰指數）。
4. 選擇公鑰指數 $e$，滿足 $1 < e < \lambda(n)$ 且 $\gcd(e, \lambda(n)) = 1$（實務常用 $e = 65537$）。
5. 利用第 03 篇的**擴展歐幾里得演算法（Extended Euclidean Algorithm）**算出私鑰指數：
   $$d \equiv e^{-1} \pmod{\lambda(n)}$$

**公鑰（public key）**為 $(n, e)$，**私鑰（private key）**為 $(n, d)$（實務常同時儲存 CRT 預計算參數 $(p, q, d_p, d_q, q_{\text{inv}})$）。

### 2. 加密與解密（Encryption & Decryption）
對於訊息 $m \in \{0, 1, \dots, n - 1\}$：
- **加密（Encryption）：** $c \equiv m^e \pmod{n}$
- **解密（Decryption）：** $m \equiv c^d \pmod{n}$

---

## 二、全域正確性證明（即使 $\gcd(m, n) \neq 1$ 也成立）

> [!THEOREM] 定理 1：RSA 全域正確性（Universal RSA Correctness）
> 設 $n = pq$（$p \neq q$ 為奇質數）且 $ed \equiv 1 \pmod{\lambda(n)}$（或 $\pmod{\varphi(n)}$），則對**所有**明文 $m \in \{0, 1, \dots, n - 1\}$ 皆有：
>
> $$(m^e)^d \equiv m \pmod{n}$$

> [!PROOF] 證明
> 因 $ed \equiv 1 \pmod{\lambda(n)}$，可寫成 $ed = 1 + k\lambda(n)$（$k \in \mathbb{Z}_{\ge 0}$）。
>
> - **互質情形（$\gcd(m, n) = 1$）：** 直接套用第 07B 篇定義的 $m^{\lambda(n)} \equiv 1 \pmod{n}$（若採 $\varphi(n)$ 則套用第 06 篇尤拉定理）：
>   $$m^{ed} = m^{1 + k\lambda(n)} = m \cdot \bigl(m^{\lambda(n)}\bigr)^k \equiv m \cdot 1^k \equiv m \pmod{n}$$
> - **一般情形（所有 $m \in \mathbb{Z}/n\mathbb{Z}$，包含 $p \mid m$ 或 $q \mid m$）：** 因為 $(p - 1) \mid \lambda(n)$ 且 $(q - 1) \mid \lambda(n)$，必存在整數 $h \ge 0$ 使得 $ed - 1 = h(p - 1)$。在模 $p$ 下分兩種情況討論：
>   - 若 $p \mid m$，則 $m \equiv 0 \pmod{p}$，故 $m^{ed} \equiv 0 \equiv m \pmod{p}$；
>   - 若 $p \nmid m$，由第 06 篇費馬小定理有 $m^{p - 1} \equiv 1 \pmod{p}$，故：
>     $$m^{ed} = m \cdot (m^{p - 1})^h \equiv m \cdot 1^h \equiv m \pmod{p}$$
>   對稱地，對模 $q$ 亦恆有 $m^{ed} \equiv m \pmod{q}$。因為 $\gcd(p, q) = 1$，由第 07A 篇**中國剩餘定理（CRT）**的唯一性立即強制：
>   $$m^{ed} \equiv m \pmod{pq} \qquad \forall m \in \{0, \dots, n - 1\}$$

---

## 三、RSA-CRT：四倍速快速解密法

直接計算 $c^d \bmod n$ 需在完整 $2048$-bit 模數下做約 $2048$ 次方乘。利用第 07A 篇 CRT 的環同構 $\mathbb{Z}/pq\mathbb{Z} \cong \mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/q\mathbb{Z}$，私鑰持有者可預先計算：

$$d_p = d \bmod (p - 1), \qquad d_q = d \bmod (q - 1), \qquad q_{\text{inv}} \equiv q^{-1} \pmod{p}$$

解密時只須分別在半長度的模數與指數下計算 $m_1 = c^{d_p} \bmod p$ 與 $m_2 = c^{d_q} \bmod q$（模數與指數皆減半，整體速度約快 **$4$ 倍**），再用 Garner 公式合併：

$$h = q_{\text{inv}}(m_1 - m_2) \bmod p, \qquad m = m_2 + hq$$

> [!THEOREM] 定理 2：RSA-CRT 解密正確性
> 由 Garner 公式算出的 $m = m_2 + hq$ 必滿足 $0 \le m < pq$ 且 $m \equiv c^d \pmod{pq}$。

> [!PROOF] 證明
> 1. **先驗證模 $p$ 與模 $q$ 的冪次約簡：** 寫 $d = k_p(p - 1) + d_p$。若 $p \mid c$ 則 $c^d \equiv 0 \equiv c^{d_p} \pmod{p}$（註：因 $d \ge 1$ 且當 $d_p = 0$ 時須注意實務上 $d$ 與 $p-1$ 互質的構造，或以 $d_p \ge 1$ 表示）；對 $p \nmid c$，費馬小定理給出 $c^d = (c^{p-1})^{k_p} c^{d_p} \equiv c^{d_p} = m_1 \pmod{p}$。同理 $c^d \equiv m_2 \pmod{q}$。
> 2. **再驗證 Garner 合併式：**
>    - 模 $q$：$m = m_2 + hq \equiv m_2 \pmod{q}$。
>    - 模 $p$：因 $q_{\text{inv}} q \equiv 1 \pmod{p}$ 且 $h \equiv q_{\text{inv}}(m_1 - m_2) \pmod{p}$：
>      $$m = m_2 + hq \equiv m_2 + q_{\text{inv}} q (m_1 - m_2) \equiv m_2 + (m_1 - m_2) = m_1 \pmod{p}$$
> 3. **範圍與 CRT 唯一性：** 因 $0 \le h \le p - 1$ 與 $0 \le m_2 \le q - 1$，故 $0 \le m_2 + hq \le (q - 1) + (p - 1)q = pq - 1 < pq$。由第 07A 篇 CRT 唯一性，$m \equiv c^d \pmod{pq}$。

---

## 四、實務安全邊界（Practical Security Notes）

理解了數學正確性後，工程上還必須知道「**教科書 RSA（Textbook RSA）為何不能直接上線**」：

### 1. 確定性與同態可塑性（Malleability）

未加隨機填充的 $c \equiv m^e \pmod{n}$ 滿足乘法同態：

$$c_1 c_2 \equiv m_1^e m_2^e \equiv (m_1 m_2)^e \pmod{n}$$

攻擊者可在不知明文的情況下構造出對應 $m_1 m_2$ 的合法密文；此外相同明文永遠對應相同密文，且對多個收件人使用小公鑰指數 $e$（如 $e = 3$）會被結合第 07A 篇 CRT 的 Håstad 廣播攻擊直接開根還原明文。

### 2. Bellcore 錯誤注入攻擊（Fault Attack）

> [!THEOREM] 錯誤攻擊的數學機制
> 若 RSA-CRT 計算過程中 $m_1$ 分支發生硬體錯誤變成 $m'_1 \not\equiv m_1 \pmod{p}$，而 $m_2$ 分支正確，則錯誤輸出 $m'$ 可直接分解模數 $n$：$\gcd(m' - m, n) = q$（對稱地若 $m_2$ 算錯則 $\gcd(m' - m, n) = p$）。

> [!PROOF] 證明
> 錯誤輸出滿足 $m' \equiv m_2 \equiv m \pmod{q}$ 且 $m' \not\equiv m \pmod{p}$，故 $q \mid (m' - m)$ 而 $p \nmid (m' - m)$。因為 $n = pq$ 只有 $1, p, q, pq$ 四個正因數，兩數的最大公因數只能是 $q = \gcd(m' - m, n)$。

因此真實系統必須配合：
- **安全填充（Padding）：** 加密採用 **RSA-OAEP**，數位簽章採用 **RSA-PSS**；
- **防禦實作：** 模冪運算必須採常數時間（constant-time），且 RSA-CRT 需驗證 $(m')^e \equiv c \pmod{n}$ 或對輸入做隨機盲化（blinding）以徹底杜絕錯誤攻擊與旁通道洩漏。

```python
from math import lcm

def egcd(a: int, b: int) -> tuple[int, int, int]:
    r0, x0, y0 = a, 1, 0
    r1, x1, y1 = b, 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return r0, x0, y0

def modinv(a: int, m: int) -> int:
    g, x, _ = egcd(a % m, m)
    if g != 1:
        raise ValueError("inverse does not exist")
    return x % m

def rsa_crt_decrypt(c: int, p: int, q: int, d: int) -> int:
    dp, dq = d % (p - 1), d % (q - 1)
    q_inv = modinv(q, p)
    m1, m2 = pow(c, dp, p), pow(c, dq, q)
    h = (q_inv * (m1 - m2)) % p
    return m2 + h * q

# Tiny demonstration (p = 61, q = 53): even non-coprime messages decrypt cleanly
p, q, e = 61, 53, 17
n = p * q
d = modinv(e, lcm(p - 1, q - 1))
msg = 61 * 2
cipher = pow(msg, e, n)
assert rsa_crt_decrypt(cipher, p, q, d) == msg
```
