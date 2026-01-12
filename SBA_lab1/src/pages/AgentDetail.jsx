import { useNavigate } from "react-router-dom";

export default function AgentDetail() {
  const navigate = useNavigate();

  return (
    <div>
      <h3>Thông Tin Chi Tiết</h3>

      <p>Tên đại lý: &lt;Tên đại lý&gt;</p>
      <p>Email: &lt;Email của đại lý&gt;</p>
      <p>Địa chỉ: &lt;Địa chỉ của đại lý&gt;</p>
      <p>Trạng thái: Mới</p>
      <p>Số dư (đ): 0</p>
      <p>Ngày đăng ký: 20-01-2025</p>

      <button onClick={() => navigate(-1)}>Quay Lại</button>
    </div>
  );
}
