import React from "react";
import { Input, Button } from "antd";
import {
  TwitterOutlined,
  LinkedinFilled,
  FacebookFilled,
} from "@ant-design/icons";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white pt-10">
      <section className="max-w-[1500px] m-auto bg-[#1A1A1A] rounded-[30px] p-8 sm:p-20 text-white flex flex-col sm:flex-row justify-between items-start gap-10">
        <div className="flex-1">
          <h2 className="text-[50px] sm:text-[90px] font-bold leading-tight uppercase">
            {t("Subscribe Title")} <br />
            <span className="text-[#F5333F]">L.U.Y.E</span>
          </h2>

          <p className="text-[#F5333F] text-lg sm:text-2xl mt-4">
            {t("Subscribe Subtitle")}
          </p>
        </div>

        <div className="flex-1 max-w-[600px]">
          <p className="text-gray-300 text-lg mb-6">
            {t("Subscribe Text 1")}
          </p>

          <h3 className="font-bold text-xl mb-4 uppercase">
            {t("Subscribe Title")}
          </h3>

          <div className="flex flex-col sm:flex-row gap-0 overflow-hidden rounded-md">
            <Input
              placeholder={t("Subscribe Input")}
              className="h-[56px] rounded-none border-none text-lg"
            />
            <Button style={{ height: "56px" }}>
              {t("Subscribe Button")}
            </Button>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            {t("No Spam")}
          </p>
        </div>
      </section>

      <div className="bg-[#1A1A1A] mt-20 py-10">
        <div className="max-w-[1500px] m-auto px-8 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="text-[32px] font-bold tracking-[10px] text-white">
            MANIFOLD
          </div>

          <div className="grid grid-cols-2 sm:flex gap-x-12 gap-y-4 text-gray-400">
            <div className="flex flex-col gap-2">
              <a href="#">{t("Services")}</a>
              <a href="#">{t("About")}</a>
            </div>
            <div className="flex flex-col gap-2">
              <a href="#">{t("Email Marketing Audit")}</a>
              <a href="#">{t("Portfolio")}</a>
            </div>
          </div>

          <div className="flex gap-4 text-2xl text-[#F5333F]">
            <TwitterOutlined />
            <LinkedinFilled />
            <FacebookFilled />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;