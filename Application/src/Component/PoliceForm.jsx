import {
  AbsoluteCenter,
  Box,
  Flex,
  Heading,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Button,
  Link
} from "@chakra-ui/react";
import { useState } from "react";
import { Drawer_ } from "./Drawer_";
import { useNavigate } from "react-router-dom";

export const PoliceForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    district: "",
    stationCode: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Cop Login Data:", formData);
    navigate("/copdashboard");
  };

  return (
    <Box position="relative" height="100vh">
      {/* HEADER */}
      <Flex
        as="header"
        bg="black"
        color="white"
        align="center"
        justify="space-between"
        px={4}
        py={1}
        w="100%"
        boxShadow="md"
        // rounded="md"
      >
        <Drawer_ />

        <Heading size="md" textAlign="center" flex="1">
          TamilNadu Police Service
        </Heading>

        <div style={{ width: "80px" }} />
      </Flex>

      {/* CENTERED LOGIN FORM */}
      <AbsoluteCenter>
        <Box
          p={8}
          bg="white"
          boxShadow="md"
          borderRadius="md"
          width="400px"
          marginTop={10}
        >
          <Heading paddingBottom={"10px"}>
            Officer Login <br />
            Protect. Serve. Uphold.
          </Heading>

          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl id="username" isRequired>
                <FormLabel>Username</FormLabel>
                <Input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  bg="gray.50"
                  borderColor="gray.300"
                  _hover={{ borderColor: "blue.400" }}
                />
              </FormControl>

              <FormControl id="district" isRequired>
                <FormLabel>District</FormLabel>
                <Input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="Enter your district"
                  bg="gray.50"
                  borderColor="gray.300"
                  _hover={{ borderColor: "blue.400" }}
                />
              </FormControl>

              <FormControl id="stationCode" isRequired>
                <FormLabel>Station Code</FormLabel>
                <Input
                  type="text"
                  name="stationCode"
                  value={formData.stationCode}
                  onChange={handleChange}
                  placeholder="Enter your station code"
                  bg="gray.50"
                  borderColor="gray.300"
                  _hover={{ borderColor: "blue.400" }}
                />
              </FormControl>

              <FormControl id="password" isRequired>
                <FormLabel>Password</FormLabel>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  bg="gray.50"
                  borderColor="gray.300"
                  _hover={{ borderColor: "blue.400" }}
                />
              </FormControl>

              <Button
                type="submit"
                colorScheme="blue"
                width="full"
                fontWeight="bold"
              >
                Get In →
              </Button>
              <Link
                href="/"
                color="blue.500"
                fontSize="sm"
                alignSelf="flex-end"
              >
                Return to User Form
              </Link>
            </VStack>
          </form>
        </Box>
      </AbsoluteCenter>
    </Box>
  );
};
