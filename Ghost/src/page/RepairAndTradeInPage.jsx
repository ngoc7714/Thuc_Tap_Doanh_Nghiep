import React from "react";

const RepairAndTradeInPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Dịch Vụ Sửa Chữa & Thu Cũ Laptop</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Sửa chữa laptop */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-blue-500">Sửa Chữa Laptop</h2>
          <p className="mb-4">
            Dịch vụ sửa chữa laptop chuyên nghiệp tại Kim Anh với đội ngũ kỹ thuật viên giàu kinh nghiệm, 
            cam kết sửa chữa nhanh chóng, chất lượng và giá cả hợp lý.
          </p>
          
          <h3 className="text-xl font-medium mb-2 text-gray-700">Các dịch vụ sửa chữa bao gồm:</h3>
          <ul className="list-disc pl-5 mb-4">
            <li>Sửa chữa màn hình laptop các loại</li>
            <li>Thay thế và sửa chữa bàn phím</li>
            <li>Sửa chữa và thay thế card màn hình</li>
            <li>Vệ sinh laptop, thay keo tản nhiệt</li>
            <li>Sửa chữa và thay thế ổ cứng, RAM</li>
            <li>Sửa chữa mạch chủ, boardchip</li>
            <li>Cài đặt và cài đặt lại hệ điều hành</li>
            <li>Khắc phục lỗi không nhận USB, Wifi, Bluetooth</li>
          </ul>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-2">Cam kết dịch vụ:</h4>
            <ul className="list-disc pl-5">
              <li>Báo giá trước khi sửa chữa</li>
              <li>Bảo hành sau sửa chữa từ 1 - 3 tháng</li>
              <li>Thay thế linh kiện chính hãng 100%</li>
              <li>Khuyến mãi 10% cho khách hàng quay lại</li>
            </ul>
          </div>
        </div>
        
        {/* Thu cũ laptop */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-green-500">Thu Cũ Đổi Mới Laptop</h2>
          <p className="mb-4">
            Chương trình thu cũ laptop giúp bạn nâng cấp lên thiết bị mới với mức giá tốt nhất, 
            đồng thời xử lý thiết bị cũ một cách thân thiện với môi trường.
          </p>
          
          <h3 className="text-xl font-medium mb-2 text-gray-700">Quy trình thu cũ:</h3>
          <ol className="list-decimal pl-5 mb-4">
            <li>Khách hàng mang laptop đến cửa hàng hoặc gọi điện tư vấn</li>
            <li>Kỹ thuật viên kiểm tra tình trạng máy và định giá</li>
            <li>Báo giá thu mua và giá trị trừ vào máy mới nếu có nhu cầu mua</li>
            <li>Hoàn tất thủ tục và thanh toán</li>
          </ol>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-700 mb-2">Ưu đãi đặc biệt:</h4>
            <ul className="list-disc pl-5">
              <li>Giá thu cao hơn thị trường 5-10%</li>
              <li>Hỗ trợ dữ liệu hoàn toàn miễn phí</li>
              <li>Ưu tiên cho khách hàng mua laptop mới</li>
              <li>Có thu mua qua hình ảnh nếu ở xa</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg mb-8">
        <h3 className="text-xl font-semibold mb-2 text-yellow-700">Liên Hệ Dịch Vụ</h3>
        <p className="mb-2">Để được tư vấn và báo giá dịch vụ, vui lòng liên hệ:</p>
        <ul className="list-disc pl-5">
          <li>Hotline: 0123 456 789</li>
          <li>Email: dichvu@kimanh.com</li>
          <li>Địa chỉ: 123 Đường ABC, Quận XYZ, TP. HCM</li>
          <li>Thời gian làm việc: 8:00 - 21:00 hàng ngày</li>
        </ul>
      </div>
    </div>
  );
};

export default RepairAndTradeInPage;