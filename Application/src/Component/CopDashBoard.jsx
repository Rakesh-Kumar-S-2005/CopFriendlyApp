import React, { useState } from "react";
import { Box } from "@chakra-ui/react";
import { CopNavbar } from "./CopNavBar";
import { Home } from "./Home";
import { Complaints } from "./Complaints";
import { Routes, Route } from "react-router-dom";

export const CopDashBoard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <>
      <CopNavbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <Box
        color="white"
        minH="100vh"
        pt="100px"
        px={6}
        fontFamily="Poppins, sans-serif"
        textAlign="center"
      >
      </Box>
    </>
  );
};
