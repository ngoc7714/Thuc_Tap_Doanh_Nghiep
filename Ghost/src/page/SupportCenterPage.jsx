import React from "react";

const SupportCenterPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Trung Tâm Hỗ Trợ Khách Hàng</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Chúng Tôi Luôn Sẵn Sàng Hỗ Trợ Bạn</h2>
        <p className="mb-4">
          Tại Kim Anh, chúng tôi cam kết mang đến trải nghiệm tốt nhất cho khách hàng. 
          Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc và hỗ trợ bạn 24/7.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-blue-700">Các Hình Thức Liên Hệ Hỗ Trợ</h3>
            <ul className="list-disc pl-5">
              <li><strong>Hotline:</strong> 0123 456 789 (8:00 - 21:00 hàng ngày)</li>
              <li><strong>Email:</strong> support@kimanh.com</li>
              <li><strong>Chat trực tuyến:</strong> Trên website và fanpage</li>
              <li><strong>Trụ sở chính:</strong> 123 Đường ABC, Quận XYZ, TP. HCM</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-green-700">Thời Gian Phản Hồi</h3>
            <ul className="list-disc pl-5">
              <li>Hotline: Trong vòng 15 phút</li>
              <li>Email: Trong vòng 2 giờ làm việc</li>
              <li>Chat trực tuyến: Ngay lập tức</li>
              <li>Liên hệ qua form: Trong vòng 1 giờ làm việc</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Các Loại Hỗ Trợ Thường Gặp</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="list-disc pl-5">
              <li>Tư vấn chọn laptop phù hợp nhu cầu</li>
              <li>Hỗ trợ kỹ thuật và cài đặt</li>
              <li>Theo dõi đơn hàng và giao nhận</li>
              <li>Chính sách bảo hành và đổi trả</li>
            </ul>
            <ul className="list-disc pl-5">
              <li>Hỗ trợ trả góp và tài chính</li>
              <li>Thông tin khuyến mãi và ưu đãi</li>
              <li>Giải đáp thắc mắc về sản phẩm</li>
              <li>Hỗ trợ sau bán hàng</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-blue-600">Câu Hỏi Thường Gặp</h3>
          <ul className="list-disc pl-5">
            <li>Laptop nào phù hợp cho dân văn phòng?</li>
            <li>Cấu hình nào chơi game mượt mà?</li>
            <li>Cách vệ sinh laptop đúng cách?</li>
            <li>Khắc phục lỗi laptop chậm?</li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-green-600">Hướng Dẫn Sử Dụng</h3>
          <ul className="list-disc pl-5">
            <li>Cài đặt Windows và phần mềm</li>
            <li>Sử dụng các phím tắt thông dụng</li>
            <li>Bảo quản laptop đúng cách</li>
            <li>Tối ưu pin và hiệu suất</li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-purple-600">Bảo Hành & Đổi Trả</h3>
          <ul className="list-disc pl-5">
            <li>Điều kiện bảo hành</li>
            <li>Thời gian và quy trình đổi trả</li>
            <li>Các lỗi được bảo hành</li>
            <li>Không bảo hành trong trường hợp nào?</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SupportCenterPage;