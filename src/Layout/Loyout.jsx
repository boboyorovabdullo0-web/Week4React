import React from "react";
import Home from "../page/Home";
import { Outlet, Link } from "react-router";
import { Button } from "antd";
import Logo from "../assets/Logo.png";
import menu from "../assets/menu.png";
import { useTranslation } from "react-i18next";

import Footer from "../component/Footer";
function Loyout() {
  const { t, i18n } = useTranslation();
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  return (
    <div className=" m-auto">
      <div className="flex gap-[20px] sm:w-[1500px] p-[20px] justify-between">
        <div className="flex gap-[30px]">
          <img src={Logo} alt="Logo" width={200} />
          <Link className="sm:block hidden" to={"/"}>
            {t("Home")}
          </Link>
        </div>
        <div className="sm:block hidden">
          <Button variant="solid" color="orange">
            {t("Contact Us")}
          </Button>
          <div className="flex gap-2">
            <button
              onClick={() => changeLanguage("en")}
              className={
                i18n.language === "en" ? "font-bold text-blue-600" : ""
              }
            >
              EN
            </button>

            <button
              onClick={() => changeLanguage("ru")}
              className={
                i18n.language === "ru" ? "font-bold text-blue-600" : ""
              }
            >
              RU
            </button>
          </div>
        </div>  
        <img className="sm:hidden block" src={menu} alt="" />
      </div>
      <Outlet />
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Loyout;
