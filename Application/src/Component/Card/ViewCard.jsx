import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Text, VStack } from "@chakra-ui/react";

export const ViewComplaint = () => {
  const [complaint] = useState({
    name: "Ravi Kumar",
    aadhar: "1234 5678 9101",
    contact: "9876543210",
    risk: "High",
  });
const navigate = useNavigate();
  const handleView = () => {
    
    // alert(`Viewing full complaint details for ${complaint.name}`);
    navigate('/complaint');
  };

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case "high":
        return { bg: "red.500", color: "white" };
      case "medium":
        return { bg: "yellow.400", color: "black" };
      case "low":
        return { bg: "green.500", color: "white" };
      default:
        return { bg: "gray.200", color: "black" };
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minH="100vh"
      bg="#eef2f3"
      p={4}
    >
      <Box
        w={{ base: "90%", md: "450px" }}
        bg="white"
        p={8}
        borderRadius="xl"
        boxShadow="lg"
      >
        <Text
          textAlign="center"
          fontSize="2xl"
          fontWeight="bold"
          mb={6}
          color="#003366"
        >
          Complaint Details
        </Text>

        <VStack spacing={4} align="stretch">
          <Text>
            <strong>Name:</strong> {complaint.name}
          </Text>
          <Text>
            <strong>Aadhar Number:</strong> {complaint.aadhar}
          </Text>
          <Text>
            <strong>Contact:</strong> {complaint.contact}
          </Text>
          <Text>
            <strong>Risk Level:</strong>{" "}
            <Box
              as="span"
              px={3}
              py={1}
              borderRadius="md"
              fontWeight="bold"
              {...getRiskColor(complaint.risk)}
            >
              {complaint.risk}
            </Box>
          </Text>
        </VStack>

        <Box textAlign="right" mt={6}>
          <Button
            colorScheme="blue"
            onClick={handleView}
            _hover={{ bg: "blue.700" }}
          >
            View
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
