// src/components/MyComplaints.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  Heading,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";
import { UserNavbar } from "./UserNavbar";
import { ViewCardUser } from "./Card/ViewCardUser";
import { useNavigate } from "react-router-dom";

export const MyComplaints = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const complaints = [
  {
    id: 1,
    name: "Ravi Kumar",
    aadharNumber: "1234 5678 9101",
    compliant_description: "Bike stolen near central park at night.",
    place: "Chennai Central",
    isAccepted: "Successful",
    contactDetails: "9876543210",
    riskLevel: "High",
    police_station: "Station A",
  },
  {
    id: 2,
    name: "Priya Sharma",
    aadharNumber: "9876 5432 1000",
    compliant_description: "Loud noise coming from construction site.",
    place: "Anna Nagar",
    isAccepted: "Rejected",
    contactDetails: "9988776655",
    riskLevel: "Low",
    police_station: "Station B",
  },
  {
    id: 3,
    name: "Aman Verma",
    aadharNumber: "1122 3344 5566",
    compliant_description: "Received phishing email claiming bank details.",
    place: "T. Nagar",
    isAccepted: "Unseen",
    contactDetails: "9900112233",
    riskLevel: "Medium",
    police_station: "Station C",
  },
];


  // Apply filter based on selectedCategory
  const filteredComplaints =
    selectedCategory === "All"
      ? complaints
      : complaints.filter((c) => c.isAccepted === selectedCategory);


  return (
    <>
      <UserNavbar />

      <Box pt="100px" px={6} minH="100vh">
        <Heading mb={6} color="black">
          My Complaints
        </Heading>

        {/* Status Filter Buttons */}
        <HStack
        
         spacing={3} flexWrap="wrap" mb={6}>
          {["All", "Successful", "Unseen", "Rejected"].map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "solid" : "outline"}
              bg={selectedCategory === cat ? "white" : "transparent"}
              color={selectedCategory === cat ? "blue.800" : "white"}
              border="2px solid"
              borderColor="white"
              borderRadius="full"
              px={5}
              py={2}
              fontWeight="500"
              fontSize="16px"
              _hover={{
                bg: "white",
                color: "blue.800",
                transform: "translateY(-1px)",
                transition: "0.25s all ease",
              }}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </HStack>

        {/* Complaints List */}
        {filteredComplaints.length > 0 ? (
          <Stack spacing={6}>
            {filteredComplaints.map((c) => (
              <ViewCardUser key={c.id} complaint={c} isCop={false} />
            ))}
          </Stack>
        ) : (
          <Text minH={"100h"} fontStyle="italic" color="gray.200" textAlign="center">
            No complaints found for this category.
          </Text>
        )}
      </Box>
    </>
  );
};
