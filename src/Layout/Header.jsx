import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import { IoHomeSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { useState } from "react";
import { deleteCookie } from "../utils/deleteCookie";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../services/user";

function Header() {
  const { data, refetch } = useQuery({
    queryKey: ["get-profile"],
    queryFn: getProfile,
  });
  const [showDropDown, setShowDropDown] = useState(false);

  const showProfileHandler = () => {
    setShowDropDown((showDropDown) => !showDropDown);
  };

  const signOutHandler = () => {
    deleteCookie();
    refetch();
    toast.success("شما با موفقیت از حساب کاربری خود خارج شدید", {
      position: "top-center",
    });
    return;
  };

  return (
    <header className={styles.header}>
      <div className={styles.divar}>
        <Link to="/">
          <img src="divar.svg" alt="divar-icon" className={styles.divarIcon} />
        </Link>
        <div className={styles.location}>
          <img src="location.svg" alt="location.svg" />
          <p>تهران</p>
        </div>
      </div>
      <div className={styles.headerActions}>
        <div className={styles.profile}>
          <Link
            to="/auth"
            className={` ${showDropDown ? styles.activeDivar : styles.myDivar}`}
            onClick={showProfileHandler}
          >
            <img src="profile.svg" alt="" />
            <p>دیوار من</p>
          </Link>
          <div
            className={styles.profileDropdown}
            style={{ display: showDropDown ? "flex" : "none" }}
          >
            {!data && (
              <div className={styles.signInButton}>
                <FaSignInAlt />
                <Link to="/auth">ورود به حساب کاربری</Link>
              </div>
            )}
            {!!data && (
              <div className={styles.signOutButton} onClick={signOutHandler}>
                <FaSignOutAlt />
                <p>خروج از حساب کاربری</p>
              </div>
            )}
            <div className={styles.home}>
              <Link to="/" className={styles.backHome}>
                <IoHomeSharp />
                <p>خانه</p>
              </Link>
            </div>
          </div>
        </div>
        {data?.response?.data.role === "ADMIN" && (
          <Link to="/admin" className={styles.adminPanelLink}>
            پنل مدیریت
          </Link>
        )}
        <Link to="/dashboard" className={styles.postAdButton}>
          ثبت آگهی
        </Link>
      </div>
    </header>
  );
}

export default Header;
