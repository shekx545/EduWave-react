import "./Header.css";
import BellIcon from "../../assets/header/bell.png";
import MailIcon from "../../assets/header/email.png";

const Header = () => {
  return (
    <header className="header">
      <h2 className="page-title">Dashboard</h2>

      <div className="header-right">
        <div className="icon-btn">
          <img src={BellIcon} alt="Notifications" />
        </div>
        <div className="icon-btn">
          <img src={MailIcon} alt="Messages" />
        </div>
      </div>
    </header>
  );
};

export default Header;
