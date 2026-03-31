import React from "react";
import bg from "../assets/teg.png";
import { useTranslation } from "react-i18next";

function Teg() {
  const { t } = useTranslation();

  return (
    <section
      className="sm:h-[580px] h-[780px] flex items-center p-[20px] bg-[#f7f7f7] border-gray-300 border-2 justify-center"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "50% auto",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
      }}
    >
      <article className="bg-[#212121] sm:w-[1465px] sm:h-[450px] h-[700px] w-[400px] flex-col sm:flex-row rounded-[20px] flex items-center gap-[50px] p-[50px]">
        
        <h1 className="sm:text-[90px] text-[40px] text-white font-bold">
          {t("Help Title")} <br />
          <span className="text-[#F5333F]">{t("Help Highlight")}</span>
        </h1>

        <div className="text-white flex flex-col gap-[20px]">
          <p>{t("Help 1")}</p>
          <p>{t("Help 2")}</p>
          <p>{t("Help 3")}</p>
          <p>{t("Help 4")}</p>
          <p>{t("Help 5")}</p>
        </div>
      </article>
    </section>
  );
}

export default Teg;