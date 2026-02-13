/* eslint-disable react/jsx-pascal-case */
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import NotFound from "./Pages/NotFound";
import Home from "./Pages/Home";
import Tests from "./Pages/Tests";
import Questions from "./Pages/Questions";
import Users from "./Pages/Users";
import ContantType from "./Pages/DownloadCenter/ContantType";
import ContantShareList from "./Pages/DownloadCenter/ContantShareList";
import UploadContant from "./Pages/DownloadCenter/UploadContant";
import VideoTutorial from "./Pages/DownloadCenter/VideoTutorial";
import LiveClassess from './Pages/GmeetLiveClasses/LiveClassess';
import LiveClassReport from "./Pages/GmeetLiveClasses/LiveClassReport";
import LiveMetting from './Pages/GmeetLiveClasses/LiveMetting';
import LiveMettingReport from './Pages/GmeetLiveClasses/LiveMettingReport';
import LiveClassSetting from './Pages/GmeetLiveClasses/LiveClassSettings';
import Login from "./Pages/Login";

export default function App() {
  const initialTheme = sessionStorage.getItem("myTheme") === "true";
  useEffect(() => {
    const coreCss = document.querySelector(".template-customizer-core-css");
    const themeCss = document.querySelector(".template-customizer-theme-css");

    if (initialTheme) {
      document.documentElement.setAttribute("data-style", "dark");
      if (coreCss && themeCss) {
        coreCss.setAttribute("href", "/assets/vendor/css/rtl/core-dark.css");
        themeCss.setAttribute(
          "href",
          "/assets/vendor/css/rtl/theme-default-dark.css"
        );
      }
    } else {
      document.documentElement.setAttribute("data-style", "light");
      if (coreCss && themeCss) {
        coreCss.setAttribute("href", "/assets/vendor/css/rtl/core.css");
        themeCss.setAttribute(
          "href",
          "/assets/vendor/css/rtl/theme-default.css"
        );
      }
    }
  }, []);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={<Home />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/question" element={<Questions />} />
        <Route path="/user" element={<Users />} />
        <Route path="/downloadcenter/contanttype" element={<ContantType />} />
        <Route path="/downloadcenter/contantsharelist" element={<ContantShareList />} />
        <Route path="/downloadcenter/uploadcontant" element={<UploadContant />} />
        <Route path="/downloadcenter/videotutorial" element={<VideoTutorial />} />
        <Route path="/gmeetliveclasses/liveclassess" element={<LiveClassess/>}/>
        <Route path="/gmeetliveclasses/liveclassreport" element={<LiveClassReport/>}/>
        <Route path="/gmeetliveclasses/livemetting" element={<LiveMetting/>}/>
        <Route path="/gmeetliveclasses/livemettingreport" element={<LiveMettingReport/>}/>
        <Route path="/gmeetliveclasses/liveclasssetting" element={<LiveClassSetting/>}/>



        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
