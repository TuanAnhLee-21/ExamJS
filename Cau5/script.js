function createOrderMessage(user, status = 'pending', ...items) {
  // logic trả về chuỗi
}
console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột"))
console.log(createOrderMessage("Lan", "completed"))
console.log(createOrderMessage("Hải", null, "Bàn phím cơ"))
// Yêu cầu 1: Nhận định "Khi gọi createOrderMessage("Hải", null, "Bàn phím cơ"), tham số status sẽ tự động nhận giá trị mặc định là "pending" do
// null mang ý nghĩa là không có dữ liệu" là đúng hay sai? Hãy giải thích ngắn gọn nguyên lý hoạt động. 
// Sai, bởi vì null mang nghĩa không có giá trị nhưng do lập trình viên có ý gán vào để chỉ thị đây là đối số chưa có giá trị phù hợp nhưng vì đó 
// là sự cố ý nên null vẫn được truyền vào tham số status
// Ngắn gọn nguyên lý hoạt động là tham số mặc định là tham số có giá trị mặc định nếu một biến chưa có giá trị gán hoặc không truyền vào thường
// được đặt ở tham số cuối cùng để tránh sự lẫn lộn về giá trị. Tuy nhiên trong bài tập trên thì tham số mặc định lại không ở cuối cùng nên nếu muốn
// in ra chuỗi có giá trị mặc định đó phải truyền vào undefined thể hiện nơi này chưa có giá trị phù hợp,

// Yêu cầu 2 (Thực hành): Viết logic bên trong thân hàm createOrderMessage. Yêu cầu sử dụng Template Literals (``) để trả về chuỗi thông báo theo quy tắc sau:
// Nếu khách hàng có mua sản phẩm (có tham số truyền vào items), trả về: "Khách hàng [user] có đơn hàng [status] gồm các món: [item1, item2,...]".
// Nếu khách hàng không truyền sản phẩm nào, trả về: "Khách hàng [user] có đơn hàng [status] nhưng giỏ hàng trống.".
function createOrderMessage(user, status = 'pending', ...items) {
  console.log(user, status, items)
  if (items.length == 0) {
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏi hàng trống`
  }
  return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items} `
}
console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột"))
console.log(createOrderMessage("Lan", "completed"))
console.log(createOrderMessage("Hải", null, "Bàn phím cơ"))