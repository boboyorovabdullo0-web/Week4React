import React from "react";
import bg from "../assets/image.png";
import { Button } from "antd";
import { useTranslation } from "react-i18next";

function Header() {
  const { t } = useTranslation();

  return (
    <section
      className="sm:h-[500px] flex items-center px-[20px] border-gray-300 border-2 bg-white"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right bottom",
      }}
    >
      <div className="max-w-full z-10">
        <h1
          className="font-semibold leading-[1.1] 
          text-[48px] md:text-[88px] w-full uppercase"
        >
          <span className="text-[#F5333F]">
            {t("Boost Highlight")}
          </span>{" "}
          {t("Boost Title")}
        </h1>

        <p className="text-[18px] md:text-[32px] font-light mt-4 md:mt-2 max-w-[600px]">
          {t("Boost Subtitle")}
        </p>

        <div className="mt-8">
          <Button
            type="primary"
            size="large"
            style={{
              backgroundColor: "#F5333F",
              borderColor: "#F5333F",
              height: "auto",
              padding: "12px 30px",
              fontWeight: "bold",
            }}
          >
            {t("Boost Button")}
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Header;