import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import PaginationInfo from "../components/PaginationInfo";

const MainLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Header cố định trên */}
      <Header />

      {/* Navbar (nếu muốn cố định cùng header thì để trong header) */}
      <Navbar />

      {/* Nội dung chính */}
      <main className="flex-fill container py-3">
        <Outlet />
      </main>
      <PaginationInfo from={0} to={0} total={0} />
      {/* Footer cố định dưới */}
      <Footer />
    </div>
  );
};

export default MainLayout;
