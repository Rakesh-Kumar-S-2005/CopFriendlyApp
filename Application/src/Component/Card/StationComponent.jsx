import React from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import stationImg from "../../assets/station.jpg";
import { useNavigate } from "react-router-dom";

export const StationComponent = ({ name, code, area, image }) => {
  const toast = useToast();
  const navigate = useNavigate();
  const handleComplaint = () => {
    toast({
      title: `Redirecting to Complaint Registration for ${name}...`,
      status: "success",
      duration: 2000,
      isClosable: true,
      position: "top",
    });
    navigate("/register");
  };

  return (
    <Flex
      align="center"
      flexDir={{ base: "column", md: "row" }}
      gap={8}
      px={2}
      py={4}
      rounded="md"
      w="100%"
      justify="center"
    >
      {/* Station Image */}
      <Image
        src={image || stationImg}
        alt={`${name} image`}
        w={{ base: "250px", md: "320px" }}
        borderRadius="md"
        boxShadow="0 0 15px rgba(0,0,0,0.3)"
      />

      {/* Station Info */}
      <Box
        bg="white"
        p={8}
        borderRadius="md"
        boxShadow="0 4px 15px rgba(0,0,0,0.2)"
        flex="1"
        h="100%"
        color="blue.900"
      >
        <VStack align="start" spacing={3}>
          <Heading size="md">{name}</Heading>
          <Text>
            <b>Station Code:</b> {code}
          </Text>
          <Text>
            <b>Area Covered:</b> {area}
          </Text>
          <Button
            mt={4}
            colorScheme="blue"
            onClick={handleComplaint}
            w="fit-content"
            fontWeight="bold"
          >
            Register Complaint
          </Button>
        </VStack>
      </Box>
    </Flex>
  );
};
