const users = [
  { id: 1, role: 'admin', active: true  },
  { id: 2, role: 'user',  active: false },
  { id: 3, role: 'admin', active: true  },
];

// Nhận định: SAI
// .map() luôn trả về mảng có đúng số phần tử bằng mảng gốc. 
// Dùng if bên trong chỉ có thể trả về undefined cho các phần tử không thỏa điều kiện — mảng kết quả vẫn bị sai. 

const adminIds = users.filter(u => u.role === 'admin' && u.active === true).map(u => u.id);
console.log(adminIds); 
