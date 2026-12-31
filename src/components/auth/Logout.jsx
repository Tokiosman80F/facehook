import { useNavigate } from "react-router-dom";
import logoutIcon from "../../assets/icons/logout.svg";

export default function Logout() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/login");
  }

  return (
    <button type="button" className="icon-btn" onClick={handleLogout}>
      <img src={logoutIcon} alt="Logout" />
    </button>
  );
}
