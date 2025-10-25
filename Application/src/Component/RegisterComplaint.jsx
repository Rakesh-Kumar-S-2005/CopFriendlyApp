import React, { useState } from "react";
import {
  AbsoluteCenter,
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Textarea,
  VStack,
  SimpleGrid,
  Link,
  useToast,
} from "@chakra-ui/react";
import { Drawer_ } from "./Drawer_"; // optional - keep only if you have Drawer_
import { UserNavbar } from "./UserNavbar";

export const RegisterComplaint = () => {
  const [formData, setFormData] = useState({
    name: "",
    aadhar: "",
    description: "",
    place: "",
    contact: "",
    stationCode: "",
    honestCheck: false,
  });

  const toast = useToast();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { aadhar, contact, honestCheck } = formData;

    if (!/^\d{12}$/.test(aadhar)) {
      toast({
        title: "Invalid Aadhar number",
        description: "Aadhar number must be 12 digits.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!/^\d{10}$/.test(contact) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      toast({
        title: "Invalid contact",
        description: "Enter a valid phone number or email.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!honestCheck) {
      toast({
        title: "Honesty Confirmation Required",
        description: "Please confirm that the details provided are honest.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    toast({
      title: "Complaint Registered ✅",
      description: "Your complaint has been submitted successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });

    console.log("Form Data:", formData);
  };

  return (
    <Box position="relative" height="100vh">
      {/* Navbar */}
      <UserNavbar />

      {/* Center Form */}
      <AbsoluteCenter>
        <Box
          p={8}
          bg="white"
          boxShadow="md"
          borderRadius="md"
          width={{ base: "90%", md: "800px" }}
          marginTop={10}
        >
          <Heading pb={4} fontSize="xl" textAlign="center">
            File a Complaint
          </Heading>

          <form onSubmit={handleSubmit}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              {/* Left Column */}
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Full Name</FormLabel>
                  <Input
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Aadhar Number</FormLabel>
                  <Input
                    name="aadhar"
                    placeholder="Enter your Aadhar number"
                    value={formData.aadhar}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Place</FormLabel>
                  <Input
                    name="place"
                    placeholder="Enter the location"
                    value={formData.place}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>
              </VStack>

              {/* Right Column */}
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Contact Details</FormLabel>
                  <Input
                    name="contact"
                    placeholder="Enter your phone or email"
                    value={formData.contact}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Police Station Code</FormLabel>
                  <Input
                    name="stationCode"
                    placeholder="Enter station code"
                    value={formData.stationCode}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Complaint Description</FormLabel>
                  <Textarea
                    name="description"
                    placeholder="Describe your complaint"
                    value={formData.description}
                    onChange={handleChange}
                    bg="gray.50"
                    borderColor="gray.300"
                    _hover={{ borderColor: "blue.400" }}
                  />
                </FormControl>
              </VStack>
            </SimpleGrid>

            <VStack spacing={4} mt={4}>
              <Checkbox
                name="honestCheck"
                isChecked={formData.honestCheck}
                onChange={handleChange}
                colorScheme="blue"
                alignSelf="flex-start"
              >
                I have filled the details with my honest response
              </Checkbox>

              <Button type="submit" colorScheme="blue" width="full">
                Register
              </Button>

             
            </VStack>
          </form>
        </Box>
      </AbsoluteCenter>
    </Box>
  );
};
