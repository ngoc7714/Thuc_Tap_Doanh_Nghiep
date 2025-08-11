import React from "react";

const AboutUsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Giới Thiệu Về Laptop Kim Anh</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-blue-500">Chào Mừng Đến Với Kim Anh</h2>
        <p className="mb-4">
          Kim Anh là chuỗi cửa hàng chuyên cung cấp các sản phẩm laptop chất lượng cao, 
          dịch vụ sửa chữa chuyên nghiệp và hỗ trợ khách hàng tận tâm. 
          Với hơn 10 năm kinh nghiệm trong lĩnh vực công nghệ, chúng tôi tự hào là địa chỉ tin cậy 
          của hàng ngàn khách hàng trên khắp cả nước.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-blue-700">Tầm Nhìn</h3>
            <p>
              Trở thành đơn vị hàng đầu trong lĩnh vực cung cấp thiết bị công nghệ và dịch vụ hỗ trợ, 
              mang đến trải nghiệm tốt nhất cho khách hàng với chất lượng dịch vụ vượt trội.
            </p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2 text-green-700">Sứ Mệnh</h3>
            <p>
              Cung cấp các sản phẩm công nghệ chất lượng cao, giá cả cạnh tranh, 
              đồng thời mang đến dịch vụ chăm sóc khách hàng tận tâm, chuyên nghiệp 
              để nâng tầm trải nghiệm công nghệ cho mọi người.
            </p>
          </div>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <h3 className="text-xl font-medium mb-2 text-yellow-700">Giá Trị Cốt Lõi</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">01</div>
              <h4 className="font-medium mb-1">Chất Lượng</h4>
              <p className="text-sm">Cam kết sản phẩm chính hãng, chất lượng cao</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">02</div>
              <h4 className="font-medium mb-1">Uy Tín</h4>
              <p className="text-sm">Xây dựng niềm tin với khách hàng qua từng giao dịch</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">03</div>
              <h4 className="font-medium mb-1">Chuyên Nghiệp</h4>
              <p className="text-sm">Đội ngũ nhân viên tận tâm, chuyên môn cao</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Thành Tựu Đạt Được</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Hơn 50.000 khách hàng tin tưởng và lựa chọn</li>
            <li>Hệ thống 15 cửa hàng trên toàn quốc</li>
            <li>Đối tác chiến lược của các thương hiệu lớn: Dell, HP, Lenovo, Asus</li>
            <li>Giải thưởng "Top 10 Doanh Nghiệp Uy Tín" 5 năm liên tiếp</li>
            <li>Đội ngũ kỹ thuật viên được đào tạo bài bản, chuyên nghiệp</li>
            <li>Hệ thống bảo hành 1 đổi 1 trong 30 ngày đầu</li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-green-600">Dịch Vụ Nổi Bật</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Cung cấp laptop mới chính hãng với giá cạnh tranh</li>
            <li>Chương trình thu cũ đổi mới hấp dẫn</li>
            <li>Dịch vụ sửa chữa nhanh chóng, bảo hành minh bạch</li>
            <li>Hỗ trợ trả góp lãi suất thấp</li>
            <li>Tư vấn chọn laptop phù hợp nhu cầu miễn phí</li>
            <li>Giao hàng tận nơi toàn quốc</li>
          </ul>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-purple-600">Thông Điệp Từ CEO</h3>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/4 mb-4 md:mb-0 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Ảnh CEO</span>
            </div>
          </div>
          <div className="md:w-3/4 md:pl-6">
            <p className="italic mb-4">
              "Kim Anh không chỉ bán laptop, chúng tôi mang đến giải pháp công nghệ toàn diện cho cuộc sống và công việc của bạn. 
              Mỗi sản phẩm chúng tôi cung cấp đều được lựa chọn kỹ lưỡng, mỗi dịch vụ chúng tôi thực hiện đều đặt lợi ích của khách hàng lên hàng đầu."
            </p>
            <p className="font-medium">Nguyễn Văn A - CEO Kim Anh</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;