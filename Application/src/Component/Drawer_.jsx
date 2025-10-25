import {
  Button,
  CloseButton,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { GiPoliceOfficerHead } from "react-icons/gi";
import { IoMdLocate } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";

export function Drawer_() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Button
        margin={2}
        color="white"
        variant="outline"
        size="lg"
        onClick={onOpen}
        leftIcon={<GiPoliceOfficerHead />}
        _hover={{ bg: "gray.100" , color: "black"}}
      >
        Help
      </Button>

      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>Help</DrawerHeader>

          <DrawerBody>
            <VStack spacing={4} align="stretch">
              <Button
                size="lg"
                variant="outline"
                onClick={onClose}
                leftIcon={<IoMdLocate />}
                w="full"
                h="60px"
                fontSize="lg"
              >
                Locate Me
              </Button>

              <Button
                size="lg"
                colorScheme="blue"
                leftIcon={<FaPhoneAlt />}
                w="full"
                h="60px"
                fontSize="lg"
              >
                Contact Nearby
              </Button>
            </VStack>
          </DrawerBody>

          <CloseButton
            onClick={onClose}
            position="absolute"
            right="8px"
            top="8px"
          />
        </DrawerContent>
      </Drawer>
    </>
  );
}

