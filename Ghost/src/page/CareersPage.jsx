import React from "react";

const CareersPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Thông Tin Tuyển Dụng</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Gia Nhập Đội Ngũ Kim Anh</h2>
        <p className="mb-4">
          Kim Anh đang tìm kiếm những tài năng xuất sắc để cùng phát triển và mang đến những sản phẩm, 
          dịch vụ công nghệ tốt nhất cho khách hàng. 
          Nếu bạn đam mê công nghệ, yêu thích sự đổi mới và mong muốn phát triển sự nghiệp trong môi trường năng động, 
          hãy gia nhập đội ngũ của chúng tôi!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-blue-700">Vì Sao Nên Gia Nhập Kim Anh?</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Môi trường làm việc chuyên nghiệp, năng động</li>
              <li>Cơ hội phát triển và thăng tiến rõ ràng</li>
              <li>Chế độ đãi ngộ hấp dẫn, cạnh tranh</li>
              <li>Được đào tạo và nâng cao kỹ năng thường xuyên</li>
              <li>Tham gia các hoạt động团 kết, teambuilding</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-green-700">Chế Độ Phúc Lợi</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Lương thưởng cạnh tranh, review 2 lần/năm</li>
              <li>Bảo hiểm theo quy định nhà nước</li>
              <li>Phụ cấp ăn trưa, xăng xe, điện thoại</li>
              <li>Nghỉ phép năm, nghỉ lễ, thưởng lễ tết</li>
              <li>Khám sức khỏe định kỳ hàng năm</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Văn Hóa Doanh Nghiệp</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">01</div>
              <h4 className="font-medium mb-1">Sáng Tạo</h4>
              <p className="text-sm">Khuyến khích ý tưởng mới và đổi mới</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">02</div>
              <h4 className="font-medium mb-1">Hợp Tác</h4>
              <p className="text-sm">Làm việc nhóm hiệu quả</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">03</div>
              <h4 className="font-medium mb-1">Trách Nhiệm</h4>
              <p className="text-sm">Cam kết với công việc và kết quả</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Vị Trí Tuyển Dụng</h3>
          
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-2 text-gray-700">Nhân Viên Kinh Doanh Laptop</h4>
            <p className="text-sm text-gray-600 mb-2">Số lượng: 5 người | Địa điểm: TP. HCM, Hà Nội</p>
            <p className="mb-2">
              Tư vấn, bán hàng laptop và phụ kiện cho khách hàng, chăm sóc khách hàng hiện tại, 
              tham gia các chương trình khuyến mãi, đào tạo sản phẩm mới.
            </p>
            <p className="font-medium">Yêu cầu: Tốt nghiệp Cao đẳng trở lên, kinh nghiệm từ 1 năm</p>
          </div>
          
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-2 text-gray-700">Kỹ Thuật Viên Sửa Chữa</h4>
            <p className="text-sm text-gray-600 mb-2">Số lượng: 3 người | Địa điểm: TP. HCM</p>
            <p className="mb-2">
              Sửa chữa, bảo trì laptop các loại, thay thế linh kiện, kiểm tra và đánh giá lỗi kỹ thuật, 
              hướng dẫn khách hàng sử dụng và bảo quản thiết bị.
            </p>
            <p className="font-medium">Yêu cầu: Có tay nghề, kinh nghiệm từ 2 năm, thành thạo phần cứng</p>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-2 text-gray-700">Chuyên Viên Digital Marketing</h4>
            <p className="text-sm text-gray-600 mb-2">Số lượng: 2 người | Địa điểm: TP. HCM</p>
            <p className="mb-2">
              Xây dựng và thực hiện chiến dịch marketing online, quản lý fanpage, website, 
              phân tích dữ liệu và báo cáo hiệu quả các kênh digital.
            </p>
            <p className="font-medium">Yêu cầu: Tốt nghiệp Đại học, kinh nghiệm từ 1 năm trong lĩnh vực digital marketing</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-green-600">Gửi Hồ Sơ Ứng Tuyển</h3>
          
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-2 text-gray-700">Thông Tin Cần Có Trong Hồ Sơ</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Đơn xin việc (cover letter)</li>
              <li>Sơ yếu lý lịch (CV) đính kèm hình</li>
              <li>Bằng cấp, chứng chỉ liên quan</li>
              <li>Thông tin liên hệ (email, số điện thoại)</li>
            </ul>
          </div>
          
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-2 text-gray-700">Cách Thức Ứng Tuyển</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gửi hồ sơ về email: careers@kimanh.com</li>
              <li>Tiêu đề email: [Vị trí ứng tuyển] - Họ tên</li>
              <li>Hạn nộp hồ sơ: 30 ngày từ ngày đăng tin</li>
              <li>Không hoàn trả hồ sơ</li>
            </ul>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-lg font-medium mb-2 text-blue-700">Liên Hệ Tuyển Dụng</h4>
            <ul className="list-disc pl-5">
              <li>Phòng Nhân Sự: 0123 456 789 Ext. 101</li>
              <li>Email: careers@kimanh.com</li>
              <li>Địa chỉ: 123 Đường ABC, Quận XYZ, TP. HCM</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareersPage;