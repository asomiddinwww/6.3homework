import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layout/index.jsx";
import App from "../App.jsx";
import Korzinca from "../shop-card/imdex.jsx";

const Router = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index={true} element={<App />} />
          <Route path="/shopcard" element={<Korzinca />} />
        </Route>
      </Routes>
    </div>
  );
};

export default Router;
