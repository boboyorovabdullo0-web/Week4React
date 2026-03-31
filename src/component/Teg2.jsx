import React from "react";
import bg from "../assets/teg.png";
import { useTranslation } from "react-i18next";

function Teg2() {
  const { t } = useTranslation();

  return (
    <section
      className="sm:h-[780px] h-[1000px] flex items-center p-[20px] bg-[#f7f7f7] border-gray-300 border-2 justify-center"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "100% auto",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
      }}
    >
      <article className="bg-[#212121] sm:w-[1465px] w-[450px] sm:h-[650px] h-[1000px] rounded-[20px] p-[30px] sm:p-[50px]">

        <div className="flex flex-col sm:flex-row justify-between">
          <h1 className="text-white sm:text-[68px] text-[40px] font-bold">
            {t("Care Title")} <br />
            <span className="text-[#F5333F]">{t("Care Highlight")}</span>
          </h1>

          <div className="text-white flex flex-col gap-[20px]">
            <p>{t("Planning")}</p>
            <p>{t("Design")}</p>
            <p>{t("Copywriting")}</p>
            <p>{t("Analytics")}</p>
            <p>{t("Deliverability")}</p>
            <p>{t("Automation")}</p>
          </div>
        </div>

        <div className="text-white flex flex-col sm:flex-row gap-[20px] mt-10">
          <p>{t("Care Text 1")}</p>
          <p>{t("Care Text 2")}</p>
        </div>

      </article>
    </section>
  );
}

export default Teg2;