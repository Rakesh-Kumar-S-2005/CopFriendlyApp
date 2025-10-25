import React, { useState } from "react";
import { Box } from "@chakra-ui/react";
import { UserNavbar } from "./UserNavbar";
import Stations from "./Stations";
import {MyComplaints} from "./MyComplaints";

export const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("stations");

  return (
    <>
      {/* Navbar */}
      <UserNavbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <Box
        color="Black"
        minH="100vh"
        pt="100px" // space for fixed navbar
        px={6}
        fontFamily="Poppins, sans-serif"
        textAlign="center"
      >
        {activeTab === "stations" && <Stations />}
        {activeTab === "complaints" && <MyComplaints />}
      </Box>
    </>
  );
};
