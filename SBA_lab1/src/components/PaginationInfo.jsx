const PaginationInfo = ({ from = 0, to = 0, total = 0 }) => {
  return (
    <div
      style={{
        marginTop: "10px",
        padding: "8px",
        // background: "#ddd",
        // textAlign: "center",
        border: "1px solid #999"
      }}
    >
      Hiển thị từ {from} đến {to} trên {total} đại lý
      {" "} (Show from {from} to {to} of {total} agents)
    </div>
  );
};

export default PaginationInfo;
