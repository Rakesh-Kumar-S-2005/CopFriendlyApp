import { AbsoluteCenter, Box, HStack, Link } from "@chakra-ui/react"
import { FormControl, FormLabel, Input,Heading } from "@chakra-ui/react"
import { Button,Flex } from "@chakra-ui/react"
import { VStack } from "@chakra-ui/react"
import { useState } from "react"
import { Drawer_} from "./Drawer_"
import { useNavigate } from "react-router-dom"
export const UserForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        aadhar: "",
        phno: "",
        district: ""
    });
    const navigate=useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({   
            ...formData,
            [name]: value
        });
    }   
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted: ", formData);
        navigate("/userdashboard");
    }
    return (
        <Box position="relative" height="100vh" >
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
    //   rounded={"md"}
>
      <Drawer_ />

      <Heading size="md" textAlign="center" flex="1">
        TamilNadu Police Service
      </Heading>

      <div style={{ width: "80px" }} /> 
    </Flex>
            <AbsoluteCenter>
                {/* <h1>Your info, your safety — let’s get started.</h1> */}
                <Box p={8} bg="white" boxShadow="md" borderRadius="md" width="400px" marginTop={10}>
                    <Heading paddingBottom={"10px"}>Your info<br/>your safety<br/> let’s get started.<br/></Heading>
                    <form onSubmit={handleSubmit}>
                        <VStack spacing={4}>
                            <FormControl id="name" isRequired>
                                <FormLabel>Name</FormLabel>
                                <Input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    bg="gray.50"    
                                    borderColor="gray.300"
                                    _hover={{ borderColor: "blue.400" }}
                                />

                            </FormControl>
                            <FormControl id="aadhar" isRequired>
                                <FormLabel>Aadhar Number</FormLabel>    
                                <Input 
                                    type="aadhar" 
                                    name="aadhar"
                                    value={formData.aadhar}
                                    onChange={handleChange}
                                    placeholder="Enter your Aadhar number"
                                    bg="gray.50"

                                    borderColor="gray.300"
                                    _hover={{ borderColor: "blue.400" }}
                                />  
                            </FormControl>
                            <FormControl id="phno" isRequired>
                                <FormLabel>Phone Number</FormLabel>
                                <Input 
                                    type="phno"
                                    name="phno"
                                    value={formData.phno}
                                    onChange={handleChange}
                                    placeholder="Enter your Phone number"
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
                            <Button type="submit" colorScheme="blue" width="full">      
                                Submit
                            </Button>
                            <Link href="/policelogin" color="blue.500" fontSize="sm" alignSelf="flex-end">
                                Are you a Police Officer? Log in here.
                            </Link>
                        </VStack>
                    </form>
                </Box>
            </AbsoluteCenter>
        </Box>
    );
}