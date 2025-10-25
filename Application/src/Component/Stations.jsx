import React from "react";
import { Box, Heading, VStack } from "@chakra-ui/react";
import { StationComponent } from "./Card/StationComponent";
import { UserNavbar } from "./UserNavbar";
export const Stations = () => {
  const stationList = [
    {
      id: 1,
      name: "Chennai Central Police Station",
      code: "CH001",
      area: "Egmore, Chennai",
    },
    {
      id: 2,
      name: "Tambaram Police Station",
      code: "TM002",
      area: "Tambaram, Chennai",
    },
    {
      id: 3,
      name: "Avadi Police Station",
      code: "AV003",
      area: "Avadi, Chennai",
    },
  ];

  return (
    <>
    <UserNavbar />
    <Box pt={100} textAlign="center">
      <Heading mb={8}>Registered Police Stations</Heading>
      <VStack spacing={10}>
        {stationList.map((station) => (
          <StationComponent
            key={station.id}
            name={station.name}
            code={station.code}
            area={station.area}
          />
        ))}
      </VStack>
    </Box>
    </>
  );
};

export default Stations;
