import React from "react";

const WarrantyPolicyPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Chính Sách Bảo Hành</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Chính Sách Bảo Hành Laptop Tại Kim Anh</h2>
        <p className="mb-4">
          Kim Anh cam kết mang đến cho khách hàng những sản phẩm chất lượng cùng chính sách bảo hành rõ ràng, minh bạch và tận tâm. 
          Tất cả các sản phẩm laptop bán ra tại Kim Anh đều được hưởng chính sách bảo hành theo tiêu chuẩn của nhà sản xuất và cam kết của chúng tôi.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-blue-700">Thời Gian Bảo Hành</h3>
            <ul className="list-disc pl-5">
              <li>Laptop mới: 12 - 24 tháng tùy theo hãng sản xuất</li>
              <li>Laptop thanh lý/refurbished: 6 - 12 tháng</li>
              <li>Phụ kiện đi kèm: 12 tháng</li>
              <li>Thời gian bảo hành tính từ ngày mua hàng (có ghi trên hóa đơn)</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-green-700">Phạm Vi Bảo Hành</h3>
            <ul className="list-disc pl-5">
              <li>Lỗi phần cứng do nhà sản xuất</li>
              <li>Lỗi linh kiện thuộc danh sách được bảo hành</li>
              <li>Hỗ trợ kỹ thuật trong suốt thời gian sử dụng</li>
              <li>Cập nhật driver và phần mềm theo yêu cầu</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Điều Kiện Bảo Hành</h3>
          <ul className="list-disc pl-5">
            <li>Còn nguyên tem bảo hành của Kim Anh và nhà sản xuất</li>
            <li>Không có dấu hiệu va chạm, rơi vỡ, ngập nước</li>
            <li>Hóa đơn mua hàng còn nguyên vẹn</li>
            <li>Không tự ý tháo lắp, sửa chữa</li>
            <li>Sử dụng đúng môi trường và điều kiện quy định</li>
          </ul>
        </div>
        
        <div className="bg-red-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-red-700">Không Bảo Hành Trong Các Trường Hợp</h3>
          <ul className="list-disc pl-5">
            <li>Hư hỏng do thiên tai, hỏa hoạn, chập điện</li>
            <li>Màn hình bị ép, rơi vỡ, có vết lõm, nứt</li>
            <li>Bàn phím bị liệt do chất lỏng đổ vào</li>
            <li>Hỏng hóc do sử dụng sai mục đích</li>
            <li>Sản phẩm đã qua sửa chữa tại nơi khác</li>
          </ul>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Quy Trình Bảo Hành</h3>
          <ol className="list-decimal pl-5">
            <li>Liên hệ tổng đài bảo hành: 0123 456 789</li>
            <li>Mang sản phẩm đến cửa hàng gần nhất</li>
            <li>Nhận phiếu bảo hành và kiểm tra tình trạng máy</li>
            <li>Kim Anh tiến hành kiểm tra và xác định lỗi</li>
            <li>Thực hiện bảo hành trong thời gian cam kết</li>
            <li>Nhận lại sản phẩm và ký nhận bàn giao</li>
          </ol>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-green-600">Cam Kết Dịch Vụ</h3>
          <ul className="list-disc pl-5">
            <li>Thời gian xử lý bảo hành: 1 - 3 ngày làm việc</li>
            <li>Thời gian sửa chữa bảo hành: 7 - 15 ngày</li>
            <li>Cung cấp máy thay thế trong thời gian bảo hành (nếu có)</li>
            <li>Bảo hành cả lỗi phần mềm và virus (có tính phí)</li>
            <li>Hỗ trợ kỹ thuật 24/7 qua tổng đài</li>
          </ul>
        </div>
      </div>
      
      <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-2 text-purple-700">Liên Hệ Bảo Hành</h3>
        <p className="mb-2">Để được hỗ trợ bảo hành, vui lòng liên hệ:</p>
        <ul className="list-disc pl-5">
          <li>Hotline Bảo Hành: 0123 456 789</li>
          <li>Email: baohanh@kimanh.com</li>
          <li>Website: www.kimanh.com/bao-hanh</li>
          <li>Thời gian hỗ trợ: 8:00 - 21:00 hàng ngày</li>
          <li>Hệ thống cửa hàng bảo hành trên toàn quốc</li>
        </ul>
      </div>
    </div>
  );
};

export default WarrantyPolicyPage;