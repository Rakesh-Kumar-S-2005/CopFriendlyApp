import React from "react";
import {
  Box,
  Divider,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { useLocation } from "react-router-dom";
import { UserNavbar } from "./UserNavbar";
import axios from "axios";
import { getAllComplaints } from "./Data/getAllComplaints";
export const OwnComplaint = ({ complaint }) => {
  const loc = useLocation();
  const [complaints, setComplaints] = React.useState([]);

  React.useEffect(() => {
    const fetchComplaints = async () => {
      const data = await getAllComplaints("unseen");
      console.log(data);
      setComplaints(data);
    }
    fetchComplaints();
  },[])
    console.log("Here "+complaints);
  const complaintData =
    complaint || loc.state?.complaint || {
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

  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <>
      <UserNavbar />

      <Box pt="100px" px={6} minH="100vh">
        <Flex justify="center" align="flex-start">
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
              Complaint Details
            </Heading>

            <Divider mb={4} />

            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} alignItems="start" mb={4}>
              {/* LEFT COLUMN */}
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
                      <strong>Complaint Description:</strong> {complaintData.compliant_description}
                    </Text>
                  </Box>
                </VStack>
              </GridItem>

              {/* RIGHT COLUMN */}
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
          </Box>
        </Flex>
      </Box>
    </>
  );
};
