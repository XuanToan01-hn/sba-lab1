import { useNavigate } from "react-router-dom";
import PaginationInfo from "../components/PaginationInfo";

const AgentList = () => {
  const navigate = useNavigate();

  const agents = [
    {
      id: 1,
      email: "thanhnv@gmail.com",
      name: "Nguyen Van Thanh",
      address: "Số 35, Xuân Định, Hà",
      status: "Mới",
      registrationDate: "20-01-2015",
      balance: "33000"
    }, {
  id: null,
  email: null,
  name: null,
  address: null,
  status: null,
  registrationDate: null,
  balance: null
}
,{
  id: null,
  email: null,
  name: null,
  address: null,
  status: null,
  registrationDate: null,
  balance: null
}
,{
  id: null,
  email: null,
  name: null,
  address: null,
  status: null,
  registrationDate: null,
  balance: null
}

    
  ];

  return (
    <div className="container py-4">
      <h2>DANH SÁCH ĐẠI LÝ</h2>

      <table className="table table-bordered mt-3">
        <thead className="table-primary">
          <tr>
            <th>STT</th>
            <th>Email</th>
            <th>Tên Đại Lý</th>
            <th>Địa Chỉ</th>
            <th>Trạng Thái</th>
            <th>Ngày Đăng Ký</th>
            <th>Số Dư</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {agents.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>
              <td>{a.email}</td>
              <td>{a.name}</td>
              <td>{a.address}</td>
              <td>{a.status}</td>
              <td>{a.registrationDate}</td>
              <td>{a.balance}</td>
              <td>
                {a.id !== null && <button
                  className="btn btn-link p-0"
                  onClick={() => navigate(`/agents/${a.id}`)}
                >
                  Xem Chi Tiết
                </button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AgentList;
