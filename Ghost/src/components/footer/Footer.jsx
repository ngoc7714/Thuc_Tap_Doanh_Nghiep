import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="text-black bg-white mt-5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
          {/* Tải ứng dụng */}
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Tải ứng dụng</span>
            <div className="flex items-center mt-5">
              <Link to="/" className="mr-3">
                <img src="/images/googleplay.png" alt="Tải từ Google Play" />
              </Link>
              <Link to="/">
                <img src="/images/appstore.png" alt="Tải từ App Store" />
              </Link>
            </div>
          </div>

          {/* Hỗ trợ */}
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Hỗ trợ</span>
            <div className="mt-5 flex-col flex">
              <Link to="/support-center" className="pb-3 text-base hover:text-blue-600">
                Trung tâm hỗ trợ
              </Link>
              <Link to="/" className="pb-3 text-base hover:text-blue-600">
                Theo dõi đơn hàng của bạn
              </Link>
              <Link to="/" className="pb-3 text-base hover:text-blue-600">
                Tài khoản của bạn
              </Link>
              <Link to="/contact-us" className="pb-3 text-base hover:text-blue-600">
                Liên hệ chúng tôi
              </Link>
            </div>
          </div>

          {/* Dịch vụ */}
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Dịch vụ</span>
            <div className="mt-5 flex-col flex">
              <Link to="/repair-trade-in" className="pb-3 text-base hover:text-blue-600">
                Sửa chữa & Thu cũ
              </Link>
              <Link to="/installment" className="pb-3 text-base hover:text-blue-600">
                Trả góp
              </Link>
              <Link to="/warranty-policy" className="pb-3 text-base hover:text-blue-600">
                Chính sách bảo hành
              </Link>
              <Link to="/legal-notice" className="pb-3 text-base hover:text-blue-600">
                Thông báo pháp lý
              </Link>
            </div>
          </div>

          {/* Thông tin */}
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Thông tin</span>
            <div className="mt-5 flex-col flex">
              <Link to="/about-us" className="pb-3 text-base hover:text-blue-600">
                Giới thiệu Laptop Kim Anh
              </Link>
              <Link to="/privacy-policy" className="pb-3 text-base hover:text-blue-600">
                Chính sách bảo mật
              </Link>
              <Link to="/terms-of-service" className="pb-3 text-base hover:text-blue-600">
                Điều khoản sử dụng
              </Link>
              <Link to="/careers" className="pb-3 text-base hover:text-blue-600">
                Thông tin tuyển dụng
              </Link>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center py-8">
          <div className="w-[150px] h-[100px]">
            <img
              src="/images/logo.png"
              alt="Logo Laptop Kim Anh"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
