import React from "react";
import { Box, Text, SimpleGrid } from "@chakra-ui/react";
import { CopNavbar } from "./CopNavBar";
export const Home = () => {
  return (
    <>
    <CopNavbar />
    <Box pt={100}>
      <Text fontSize="2xl" fontWeight="bold">
        Welcome Officer !!!
      </Text>
      <Text mt={2}>Onboarding on your duty is such an amazing job.</Text>

      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        spacing={8}
        justifyContent="center"
        mt={10}
        px={{ base: 8, md: 32 }}
      >
        <Box
          bg="white"
          color="#00264d"
          p={6}
          borderRadius="lg"
          boxShadow="xl"
          _hover={{ transform: "translateY(-4px)" }}
          transition="all 0.3s ease"
        >
          <Text fontWeight="600">Total Complaint Requested</Text>
          <Text fontSize="3xl" fontWeight="bold" mt={2}>
            10
          </Text>
        </Box>

        <Box
          bg="white"
          color="#00264d"
          p={6}
          borderRadius="lg"
          boxShadow="xl"
          _hover={{ transform: "translateY(-4px)" }}
          transition="all 0.3s ease"
        >
          <Text fontWeight="600">Total Complaint Filled</Text>
          <Text fontSize="3xl" fontWeight="bold" mt={2}>
            85
          </Text>
        </Box>
      </SimpleGrid>
    </Box>
    </>
  );
};

