// src/components/CopNavbar.jsx
import React from "react";
import { Flex, Button, Heading, HStack, useColorModeValue } from "@chakra-ui/react";
import { useNavigate, useLocation } from "react-router-dom";

export const CopNavbar = () => {
  const bg = useColorModeValue("black", "gray.900");
  const textColor = useColorModeValue("white", "gray.100");
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { name: "Dashboard", path: "/copdashboard" },
    { name: "Complaints", path: "/my-complaints" },
  ];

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
      <Heading size="md" textAlign="center" onClick={() => navigate("/")} cursor="pointer">
        TamilNadu Police Service
      </Heading>

      <HStack spacing={4}>
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <Button
              key={tab.path}
              variant={isActive ? "solid" : "outline"}
              colorScheme="whiteAlpha"
              border="2px solid"
              borderColor="white"
              color={isActive ? "#00264d" : "white"}
              bg={isActive ? "white" : "transparent"}
              borderRadius="full"
              fontWeight="500"
              px={5}
              py={2}
              fontSize="16px"
              _hover={{ bg: "white", color: "#00264d", transform: "translateY(-1px)" }}
              transition="0.25s all ease"
              onClick={() => navigate(tab.path)}
            >
              {tab.name}
            </Button>
          );
        })}
      </HStack>
    </Flex>
  );
};
