import React from "react";

const InstallmentPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Trả Góp Laptop</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Chương Trình Trả Góp Lãi Suất Thấp</h2>
        <p className="mb-4">
          Kim Anh cung cấp chương trình trả góp linh hoạt với lãi suất cạnh tranh, 
          giúp bạn sở hữu laptop mơ ước với mức trả hàng tháng phù hợp với ngân sách cá nhân.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-blue-700">Điều Kiện Trả Góp</h3>
            <ul className="list-disc pl-5">
              <li>CMND/CCCD còn hiệu lực</li>
              <li>Thu nhập ổn định (có thể xác nhận qua sao kê lương/bảng lương)</li>
              <li>Không nợ xấu, hạn mức thẻ tín dụng còn đủ</li>
              <li>Đối với khách hàng mới: Có thể yêu cầu bảo lãnh</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-green-700">Thủ Tục Trả Góp</h3>
            <ol className="list-decimal pl-5">
              <li>Chọn sản phẩm và điền thông tin trả góp</li>
              <li>Chuyên viên tư vấn gọi điện xác nhận thông tin</li>
              <li>Khách hàng đến cửa hàng làm thủ tục</li>
              <li>Duyệt hồ sơ và nhận laptop trong ngày</li>
            </ol>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Ưu Đãi Đặc Biệt</h3>
          <ul className="list-disc pl-5">
            <li>Giảm lãi suất 0.5% cho khách hàng thân thiết</li>
            <li>Miễn phí thủ tục hồ sơ cho đơn hàng trên 15 triệu</li>
            <li>Tặng balo laptop thời trang trị giá 300.000đ</li>
            <li>Bảo hành vàng: Miễn phí sửa chữa trong 6 tháng đầu</li>
          </ul>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-blue-600">Trả Góp 0%</h3>
          <p className="text-center mb-4">Áp dụng cho một số sản phẩm nhất định</p>
          <ul className="list-disc pl-5 mb-4">
            <li>Thời gian: 6 - 12 tháng</li>
            <li>Không lãi suất</li>
            <li>Chỉ cần trả trước 30%</li>
          </ul>
          <p className="text-center font-medium">Phù hợp cho sinh viên, nhân viên văn phòng</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-green-600">Trả Góp Lãi Suất Thấp</h3>
          <p className="text-center mb-4">Áp dụng cho tất cả sản phẩm</p>
          <ul className="list-disc pl-5 mb-4">
            <li>Lãi suất chỉ từ 1.69%/tháng</li>
            <li>Thời gian lên đến 24 tháng</li>
            <li>Trả trước từ 20% - 50%</li>
          </ul>
          <p className="text-center font-medium">Phù hợp cho mọi đối tượng khách hàng</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-center text-purple-600">Trả Góp Qua Thẻ Tín Dụng</h3>
          <p className="text-center mb-4">Áp dụng cho khách hàng có thẻ tín dụng</p>
          <ul className="list-disc pl-5 mb-4">
            <li>0% lãi suất trong 6 tháng đầu</li>
            <li>Chuyển tiếp thanh toán qua ngân hàng</li>
            <li>Không cần hồ sơ phức tạp</li>
          </ul>
          <p className="text-center font-medium">Nhanh chóng, tiện lợi</p>
        </div>
      </div>
      
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-2 text-red-700">Lưu Ý Quan Trọng</h3>
        <ul className="list-disc pl-5">
          <li>Chương trình áp dụng từ 01/08/2023 đến 31/12/2023 hoặc đến khi hết ngân sách</li>
          <li>Kim Anh có quyền từ chối hồ sơ nếu không đáp ứng điều kiện</li>
          <li>Khách hàng cần đảm bảo khả năng tài chính trước khi đăng ký</li>
          <li>Thông tin khách hàng sẽ được bảo mật tuyệt đối</li>
        </ul>
      </div>
    </div>
  );
};

export default InstallmentPage;