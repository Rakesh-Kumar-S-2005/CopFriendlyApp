import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  useToast,
  useColorModeValue,
  Divider,
  VStack,
} from "@chakra-ui/react";
import { CopNavbar } from "./CopNavBar";
import { useLocation, useNavigate } from "react-router-dom";

export const ComplaintForm = ({ complaint }) => {
  const toast = useToast();
  const loc = useLocation();
  const complaintData = complaint || loc.state?.complaint || {
    name: "Ravi Kumar",
    aadharNumber: "2345 6789 0123",
    compliant_description: "Bike stolen near central park at night.",
    place: "Chennai Central",
    contactDetails: "9876543210",
    date: "14 Oct 2025",
    riskLevel: "High",
    police_station: "Station A",
    isAccepted: false,
  };

  const [verified, setVerified] = useState(false);
  const navigation = useNavigate();
  const handleAccept = () => {
    if (!verified) {
      toast({
        title: "Verification Required",
        description: "Please verify the complaint before accepting.",
        status: "warning",
        duration: 2500,
        isClosable: true,
      });
      return;
    }
    toast({
      title: "✅ Complaint Accepted",
      description: "The complaint has been successfully verified and accepted.",
      status: "success",
      duration: 2500,
      isClosable: true,
    });
    navigation("/my-complaints");
  };

  const handleReject = () => {
    toast({
      title: "❌ Complaint Rejected",
      description: "The complaint has been marked as rejected.",
      status: "error",
      duration: 2500,
      isClosable: true,
    });
    navigation("/my-complaints");
  };

  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <>
      <CopNavbar />
      <Flex
        justify="center"
        align="center"
        minHeight="calc(100vh - 72px)"
        fontFamily="Poppins, sans-serif"
        px={4}
      >
        <Box
          bg={cardBg}
          p={{ base: 6, md: 8 }}
          rounded="xl"
          boxShadow="2xl"
          w={{ base: "92%", sm: "520px", md: "700px" }}
          border="1px solid"
          borderColor={useColorModeValue("gray.200", "gray.700")}
        >
          <Heading
            as="h2"
            size="lg"
            textAlign="center"
            color="blue.900"
            mb={4}
            fontWeight="600"
          >
            Complaint Verification
          </Heading>

          <Divider mb={4} />

          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} alignItems="start" mb={4}>
            <GridItem>
              <VStack align="stretch" spacing={3}>
                <Text fontSize="15px">
                  <strong>Name:</strong> {complaintData.name}
                </Text>

                <Text fontSize="15px">
                  <strong>Aadhar Number:</strong> {complaintData.aadharNumber}
                </Text>

                <Box>
                  <Text fontSize="15px" whiteSpace="normal" wordBreak="break-word">
                    <strong>Complaint Description:</strong>{" "}
                    {complaintData.compliant_description}
                  </Text>
                </Box>
              </VStack>
            </GridItem>

            <GridItem>
              <VStack align="stretch" spacing={3}>
                <Text fontSize="15px">
                  <strong>Place:</strong> {complaintData.place}
                </Text>

                <Text fontSize="15px">
                  <strong>Contact:</strong> {complaintData.contactDetails}
                </Text>

                <Text fontSize="15px">
                  <strong>Police Station:</strong> {complaintData.police_station}
                </Text>

                <Text fontSize="15px">
                  <strong>Risk Level:</strong> {complaintData.riskLevel}
                </Text>
              </VStack>
            </GridItem>
          </Grid>

          <Divider mb={4} />

          <Checkbox
            isChecked={verified}
            onChange={(e) => setVerified(e.target.checked)}
            colorScheme="blue"
            mb={6}
            fontSize="14px"
          >
            I have verified the complaint with the user
          </Checkbox>

          <Flex justify="center" gap={4} direction={{ base: "column", sm: "row" }}>
            <Button
              flex="1"
              bg="#28a745"
              color="white"
              _hover={{ bg: "#218838", transform: "translateY(-1px)" }}
              transition="all 0.15s ease"
              onClick={handleAccept}
            >
              Accept
            </Button>

            <Button
              flex="1"
              bg="#dc3545"
              color="white"
              _hover={{ bg: "#c82333", transform: "translateY(-1px)" }}
              transition="all 0.15s ease"
              onClick={handleReject}
            >
              Reject
            </Button>
          </Flex>
        </Box>
      </Flex>
    </>
  );
};
