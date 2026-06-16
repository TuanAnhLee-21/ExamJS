// Nhận định: SAI
// Spread ... chỉ thực hiện shallow copy (sao chép nông) với các dữ liệu nguyên thủy và với array/object lồng nhau, 
// spread chỉ sao chép tham chiếu (reference) — cả hai biến vẫn trỏ vào cùng một vùng nhớ

//Thực hành:
const state = { user: 'Admin', privileges: ['read', 'write'] };
const newState = {
  ...state,
  privileges: [...state.privileges, 'delete'] // --> tạo ra một mảng hoàn toàn mới trong bộ nhớ, không liên quan đến mảng gốc
};

console.log(newState.privileges);
console.log(state.privileges);
