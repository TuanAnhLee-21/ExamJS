// Câu 1 — Vòng lặp & Closure
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Nhận định: SAI
// Nguyên nhân cốt lõi: var có phạm vi function scope, không phải block scope. 
// Khi 3 hàm callback của setTimeout được thực thi sau 100ms, vòng for đã kết thúc từ lâu và i = 3. 
// Cả 3 callback dùng chung một biến i duy nhất nên đều in ra 3. Kết quả thực tế: 3, 3, 3.

// Fix bằng ES6 — thay var bằng let:
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
