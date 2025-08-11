import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Chính Sách Bảo Mật Thông Tin</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Cam Kết Bảo Vệ Thông Tin Khách Hàng</h2>
        <p className="mb-4">
          Kim Anh cam kết bảo vệ thông tin cá nhân của khách hàng một cách tối đa. 
          Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin của bạn khi bạn truy cập website hoặc sử dụng dịch vụ của chúng tôi.
        </p>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">1. Thông Tin Chúng Tôi Thu Thập</h3>
          <p className="mb-2">Chúng tôi có thể thu thập các loại thông tin sau:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Thông tin cá nhân: Họ tên, địa chỉ email, số điện thoại, địa chỉ giao hàng</li>
            <li>Thông tin tài khoản: Tên đăng nhập, mật khẩu</li>
            <li>Thông tin giao dịch: Lịch sử mua hàng, thanh toán, yêu cầu dịch vụ</li>
            <li>Thông tin kỹ thuật: Địa chỉ IP, loại trình duyệt, thời gian truy cập</li>
            <li>Thông tin khác: Phản hồi, đánh giá, khảo sát khách hàng</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">2. Cách Chúng Tôi Sử Dụng Thông Tin</h3>
          <p className="mb-2">Thông tin thu thập được sử dụng cho các mục đích sau:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Xử lý đơn hàng và cung cấp dịch vụ</li>
            <li>Cá nhân hóa trải nghiệm người dùng</li>
            <li>Cải thiện website và dịch vụ</li>
            <li>Gửi thông báo về đơn hàng, khuyến mãi</li>
            <li>Phản hồi yêu cầu hỗ trợ khách hàng</li>
            <li>Thực hiện các nghĩa vụ pháp lý</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">3. Bảo Vệ Thông Tin</h3>
          <p className="mb-2">Chúng tôi áp dụng các biện pháp bảo vệ sau:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Mã hóa dữ liệu truyền tải bằng công nghệ SSL</li>
            <li>Lưu trữ dữ liệu trên hệ thống bảo mật cao</li>
            <li>Hạn chế truy cập thông tin nội bộ</li>
            <li>Đào tạo nhân viên về bảo mật thông tin</li>
            <li>Thường xuyên kiểm tra và cập nhật hệ thống bảo mật</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">4. Chia Sẻ Thông Tin</h3>
          <p className="mb-2">Chúng tôi chỉ chia sẻ thông tin trong các trường hợp sau:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Với sự đồng ý của khách hàng</li>
            <li>Cho đối tác giao hàng, thanh toán để thực hiện đơn hàng</li>
            <li>Khi có yêu cầu của cơ quan pháp luật</li>
            <li>Để bảo vệ quyền lợi của Kim Anh và khách hàng</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">5. Quyền Lợi Của Khách Hàng</h3>
          <p className="mb-2">Khách hàng có quyền:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Truy cập, chỉnh sửa thông tin cá nhân</li>
            <li>Yêu cầu xóa thông tin cá nhân</li>
            <li>Rút lại sự đồng ý thu thập thông tin</li>
            <li>Khiếu nại về việc bảo mật thông tin</li>
          </ul>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Liên Hệ Về Bảo Mật</h3>
          <p className="mb-2">
            Nếu bạn có bất kỳ câu hỏi nào về Chính sách Bảo mật này, 
            vui lòng liên hệ với chúng tôi qua:
          </p>
          <ul className="list-disc pl-8">
            <li>Email: privacy@kimanh.com</li>
            <li>Điện thoại: 0123 456 789</li>
            <li>Địa chỉ: 123 Đường ABC, Quận XYZ, TP. HCM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;