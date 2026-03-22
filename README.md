# Merge Customer Data

## 📌 Problem

Merge two sorted arrays into one sorted array **in-place**.

* `customerData1` has a length of `m + n`
* First `m` elements are valid
* Last `n` elements are placeholders (0s)
* `customerData2` has `n` elements

The goal is to merge both arrays into `customerData1` in **non-decreasing order**.

---

## ❓ Clarifying Questions

* Are both arrays sorted? → Yes
* Does `customerData1` have enough space? → Yes
* Should the merge be done in-place? → Yes

---

## 💡 Approach

Instead of using extra memory, this solution uses a **three-pointer technique from the end**:

* `i` → last valid element in `customerData1`
* `j` → last element in `customerData2`
* `k` → last position in `customerData1`

We compare values from the back and place the larger one at position `k`.

This avoids overwriting values and keeps the array sorted.

---

## 🧠 Algorithm Steps

1. Initialize pointers:

   * `i = m - 1`
   * `j = n - 1`
   * `k = m + n - 1`
2. Compare elements from both arrays
3. Place the larger value at position `k`
4. Move pointers accordingly
5. Repeat until all elements from `customerData2` are merged

---

## 🧪 Test Cases

### ✅ Normal Cases

* `[101,104,107] + [102,105,108] → [101,102,104,105,107,108]`
* `[1,3,5] + [2,4,6] → [1,2,3,4,5,6]`
* `[2,4,6] + [1,3,5] → [1,2,3,4,5,6]`

### ⚠️ Edge Cases

* Second array empty → `[103]`
* First array empty → `[1]`
* All elements from second array → `[2,5,7]`

---

## ⏱ Time Complexity

**O(m + n)**
We traverse both arrays once.

---

## 📦 Space Complexity

**O(1)**
The merge is done in-place without extra memory.

---

## 🚀 Optimization

A simpler solution could use an additional array, but that would require **O(m + n)** extra space.

This implementation improves efficiency by:

* Using in-place updates
* Filling from the end to avoid overwriting values

---

## 📊 Diagram (Concept)

Example:

[101,104,107,0,0,0]
↑ k

Compare:

* 107 vs 108 → place 108 at position k
* Move pointers and repeat

---

## 🧾 Files Included

* `index.js` → main solution
* `test.js` → test cases
* `README.md` → documentation

---

## 🎯 Key Takeaway

This solution uses an **efficient in-place merging strategy**, similar to the merge step in **Merge Sort**, making it optimal for both time and space.
