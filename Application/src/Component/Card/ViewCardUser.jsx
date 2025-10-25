import React from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { useLocation, useNavigate } from "react-router-dom";
export const ViewCardUser = ({ complaint, isCop}) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel.toLowerCase()) {
      case "high":
        return { color: "red.500", fontWeight: "bold" };
      case "medium":
        return { color: "yellow.500", fontWeight: "bold" };
      case "low":
        return { color: "green.500", fontWeight: "bold" };
      default:
        return { color: "gray.500" };
    }
  };
  console.log(complaint);
  const navigate=useNavigate()
  const handleView = () => {
    if(isCop)
    {
    navigate(`/complaint`, { state: { complaint } });
    }
    else{
      navigate(`/owncomplaint`, { state: { complaint } });
    }
    console.log("Works here");
 }
  return (
    <Flex
      bg="white"
      border="1px solid #ccc"
      borderRadius="md"
      p={4}
      w="100%"
      justify="space-between"
      align="center"
      boxShadow="sm"
    >
      
      {/* Complaint Info */}
      <Box textAlign="left" lineHeight="1.8">
        <Text><strong>Name:</strong> {complaint.name}</Text>
        <Text><strong>Aadhaar Number:</strong> {complaint.aadharNumber}</Text>
        <Text><strong>Contact:</strong> {complaint.contactDetails}</Text>
        <Text>
          <strong>Risk Level:</strong>{" "}
          <Box as="span" {...getRiskColor(complaint.riskLevel)}>
            {complaint.riskLevel}
          </Box>
        </Text>
      </Box>

      {/* View Button */}
      <Button
        colorScheme="blue"
        size="md"
        onClick={handleView}
      >
        View
      </Button>
    </Flex>
  );
};
