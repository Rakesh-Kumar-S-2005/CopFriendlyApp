import React from "react";
import { Flex, Button, Box, Text ,useColorModeValue,Heading} from "@chakra-ui/react";
import { useNavigate, useLocation } from "react-router-dom";

export const UserNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
    const bg = useColorModeValue("black", "gray.900");
    const textColor = useColorModeValue("white", "gray.100");
  // Extract the current path (e.g., '/stations' or '/mycomplaints')
  const activePath = location.pathname;

  return (
    <Flex
      as="header"
      bg={bg}
      color={textColor}
      align="center"
      justify="space-between"
      px={{ base: 4, md: 8 }}
      py={3}
      w="100%"
      boxShadow="md"
      position="fixed"
      top={0}
      left={0}
      zIndex={50}
    >
      {/* Logo / App Name */}
      <Heading size="md" textAlign="center" onClick={() => navigate("/")} cursor="pointer">
              TamilNadu Police Service
            </Heading>

      {/* Navigation Buttons */}
      <Box spacing="4" display="flex" gap={4}>
        <Button
          variant={activePath === "/stations" ? "solid" : "outline"}
          colorScheme="whiteAlpha"
          bg={activePath === "/stations" ? "white" : "transparent"}
          color={activePath === "/stations" ? "blue.800" : "white"}
          borderRadius={"full"}
          // colorScheme="whiteAlpha"
          border="2px solid"
          borderColor="white"
          fontWeight="500"
              px={5}
              py={2}
              fontSize="16px"
           _hover={{ bg: "white", color: "#00264d", transform: "translateY(-1px)" }}
              transition="0.25s all ease"
          onClick={() => navigate("/stations")}
        >
          Stations
        </Button>

        <Button
          variant={activePath === "/mycomplaints" ? "solid" : "outline"}
          colorScheme="whiteAlpha"
          bg={activePath === "/mycomplaints" ? "white" : "transparent"}
          color={activePath === "/mycomplaints" ? "blue.800" : "white"}
           borderRadius={"full"}
          // colorScheme="whiteAlpha"
          border="2px solid"
          borderColor="white"
          fontWeight="500"
              px={5}
              py={2}
              fontSize="16px"
           _hover={{ bg: "white", color: "#00264d", transform: "translateY(-1px)" }}
              transition="0.25s all ease"
          onClick={() => navigate("/mycomplaints")}
        >
          My Complaints
        </Button>
      </Box>
    </Flex>
  );
};
