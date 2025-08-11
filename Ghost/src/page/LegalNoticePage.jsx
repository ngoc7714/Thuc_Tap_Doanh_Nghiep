import React from "react";

const LegalNoticePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Thông Báo Pháp Lý</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Thông Tin Pháp Lý Của Kim Anh</h2>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Tên Doanh Nghiệp</h3>
          <p className="ml-4">CÔNG TY TNHH KIM ANH</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Địa Chỉ</h3>
          <p className="ml-4">123 Đường ABC, Quận XYZ, TP. HCM</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Số Điện Thoại</h3>
          <p className="ml-4">0123 456 789</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Email</h3>
          <p className="ml-4">info@kimanh.com</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Mã Số Doanh Nghiệp</h3>
          <p className="ml-4">0123456789</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Ngày Thành Lập</h3>
          <p className="ml-4">01/01/2010</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Người Đại Diện Pháp Luật</h3>
          <p className="ml-4">Nguyễn Văn A</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Chức Năng Chính</h3>
          <p className="ml-4">Kinh doanh thiết bị điện tử, laptop, phụ kiện và cung cấp dịch vụ sửa chữa, bảo hành.</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Giấy Phép Kinh Doanh</h3>
          <p className="ml-4">Số: 123456789 do Sở Kế Hoạch và Đầu Tư TP. HCM cấp ngày 01/01/2010</p>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2 text-gray-700">Ngành Nghề Kinh Doanh</h3>
          <ul className="list-disc pl-8">
            <li>Bán lẻ máy tính, thiết bị ngoại vi, phần mềm</li>
            <li>Dịch vụ sửa chữa, bảo trì, bảo hành thiết bị điện tử</li>
            <li>Kinh doanh thương mại điện tử</li>
            <li>Dịch vụ kỹ thuật máy tính</li>
          </ul>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Thông Báo Với Người Tiêu Dùng</h3>
          <p className="mb-2">
            Kim Anh cam kết tuân thủ đầy đủ các quy định của pháp luật Việt Nam về thương mại điện tử, 
            bảo vệ quyền lợi của người tiêu dùng và cung cấp dịch vụ chất lượng cao.
          </p>
          <p>
            Mọi thông tin trên website này đều được cung cấp với mục đích cung cấp thông tin và hỗ trợ khách hàng. 
            Chúng tôi không chịu trách nhiệm cho bất kỳ thiệt hại nào phát sinh từ việc sử dụng thông tin trên website.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalNoticePage;