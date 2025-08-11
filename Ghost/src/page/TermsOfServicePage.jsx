import React from "react";

const TermsOfServicePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Điều Khoản Sử Dụng</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Điều Khoản Sử Dụng Website Kim Anh</h2>
        <p className="mb-4">
          Chào mừng bạn đến với website của Kim Anh. 
          Trước khi sử dụng website này, vui lòng đọc kỹ các điều khoản sử dụng dưới đây. 
          Việc bạn truy cập và sử dụng website đồng nghĩa với việc bạn chấp nhận và tuân thủ các điều khoản này.
        </p>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">1. Chấp Nhận Điều Khoản</h3>
          <p>
            Bằng việc truy cập và sử dụng website kimanh.com, bạn đồng ý bị ràng buộc bởi các điều khoản sử dụng được quy định trong văn bản này 
            và tất cả các luật, quy định hiện hành của Việt Nam. Nếu bạn không đồng ý với bất kỳ điều khoản nào, 
            vui lòng không truy cập hoặc sử dụng website.
          </p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">2. Quyền Và Nghĩa Vụ Của Người Dùng</h3>
          <p className="mb-2">Người dùng có quyền:</p>
          <ul className="list-disc pl-8 space-y-1 mb-3">
            <li>Sử dụng website để tìm kiếm thông tin sản phẩm, dịch vụ</li>
            <li>Đăng ký tài khoản và thực hiện giao dịch mua bán</li>
            <li>Đánh giá, bình luận về sản phẩm, dịch vụ</li>
            <li>Yêu cầu hỗ trợ từ Kim Anh</li>
          </ul>
          <p className="mb-2">Người dùng có nghĩa vụ:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Cung cấp thông tin chính xác, đầy đủ khi đăng ký tài khoản</li>
            <li>Không sử dụng website vào mục đích gian lận, lừa đảo</li>
            <li>Không sao chép, phân phối nội dung website trái phép</li>
            <li>Tuân thủ các hướng dẫn sử dụng của Kim Anh</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">3. Quyền Và Trách Nhiệm Của Kim Anh</h3>
          <p className="mb-2">Kim Anh có quyền:</p>
          <ul className="list-disc pl-8 space-y-1 mb-3">
            <li>Thay đổi, cập nhật nội dung website bất cứ lúc nào</li>
            <li>Chấm dứt, tạm ngưng hoạt động của website</li>
            <li>Từ chối hoặc xóa tài khoản vi phạm điều khoản</li>
            <li>Sử dụng thông tin người dùng theo Chính sách Bảo mật</li>
          </ul>
          <p className="mb-2">Kim Anh có trách nhiệm:</p>
          <ul className="list-disc pl-8 space-y-1">
            <li>Cung cấp thông tin sản phẩm, dịch vụ chính xác</li>
            <li>Bảo vệ thông tin cá nhân của người dùng</li>
            <li>Xử lý khiếu nại, yêu cầu hỗ trợ kịp thời</li>
            <li>Đảm bảo website hoạt động ổn định, an toàn</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">4. Sở Hữu Trí Tuệ</h3>
          <p>
            Tất cả nội dung trên website (văn bản, hình ảnh, logo, biểu tượng, phần mềm...) 
            đều thuộc quyền sở hữu của Kim Anh hoặc các bên cấp phép hợp pháp. 
            Người dùng không được sao chép, phân phối, chuyển nhượng nội dung mà không có sự cho phép bằng văn bản.
          </p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">5. Giao Dịch Và Thanh Toán</h3>
          <ul className="list-disc pl-8 space-y-1">
            <li>Các giao dịch trên website được thực hiện thông qua các cổng thanh toán điện tử an toàn</li>
            <li>Kim Anh không lưu trữ thông tin thẻ ngân hàng của khách hàng</li>
            <li>Khách hàng có trách nhiệm kiểm tra kỹ thông tin đơn hàng trước khi xác nhận</li>
            <li>Chính sách đổi trả và bảo hành được áp dụng theo quy định của Kim Anh</li>
          </ul>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">6. Miễn Trừ Trách Nhiệm</h3>
          <p className="mb-2">Kim Anh không chịu trách nhiệm đối với:</p>
          <ul className="list-disc pl-8 space-y-1 mb-3">
            <li>Bất kỳ thiệt hại gián tiếp, ngẫu nhiên, đặc biệt nào phát sinh từ việc sử dụng website</li>
            <li>Nội dung, đường link truy cập từ website của bên thứ ba</li>
            <li>Gián đoạn, lỗi kỹ thuật trong quá trình truy cập website</li>
            <li>Thông tin bị thay đổi bởi bên thứ ba không được ủy quyền</li>
          </ul>
          <p>
            Tuy nhiên, Kim Anh cam kết sẽ nỗ lực hết sức để đảm bảo website hoạt động ổn định và cung cấp thông tin chính xác.
          </p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">7. Luật Áp Dụng Và Giải Quyết Tranh Chấp</h3>
          <ul className="list-disc pl-8 space-y-1">
            <li>Các điều khoản sử dụng này được điều chỉnh bởi luật pháp Việt Nam</li>
            <li>Bất kỳ tranh chấp nào phát sinh sẽ được giải quyết tại Tòa án có thẩm quyền tại TP. HCM</li>
            <li>Kim Anh có quyền sửa đổi điều khoản bất cứ lúc nào mà không cần thông báo trước</li>
          </ul>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Liên Hệ</h3>
          <p>
            Nếu bạn có bất kỳ câu hỏi nào về Điều Khoản Sử Dụng này, 
            vui lòng liên hệ với chúng tôi qua:
          </p>
          <ul className="list-disc pl-8">
            <li>Email: terms@kimanh.com</li>
            <li>Điện thoại: 0123 456 789</li>
            <li>Địa chỉ: 123 Đường ABC, Quận XYZ, TP. HCM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;