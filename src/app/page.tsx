// src/app/page.tsx
'use client';

import { Box, Button, Heading, Text, VStack, Flex, SimpleGrid, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Link as ScrollLink } from 'react-scroll';
import ContactForm from "@/components/ContactForm";

const MotionHeading = motion(Heading);
const MotionText = motion(Text);
const MotionBox = motion(Box);

export default function HomePage() {
  const router = useRouter();

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Box
        id="home"
        minH="100vh"
        bgGradient="linear(to-r, teal.400, blue.500)"
        color="white"
        px={{ base: 6, md: 20 }}
        py={{ base: 10, md: 20 }}
        display="flex"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
      >
        <VStack spacing={6}>
        <MotionHeading
            size="2xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            Welcome to BloodLink{" "}
            <motion.span
              style={{ display: "inline-block", marginLeft: "8px" }}
              animate={{
                y: [0, -10, 0], // يتحرك للأعلى 10 بيكسل ثم يرجع
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
            >
              🩸
            </motion.span>
          </MotionHeading>

          <MotionText
            fontSize={{ base: "md", md: "xl" }}
            maxW="600px"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Donate blood, save lives. Join BloodLink to request or donate blood easily and efficiently.
          </MotionText>

          <Flex gap={4} flexWrap="wrap" justify="center" mt={4}>
            <Button
              size="lg"
              colorScheme="pink"
              variant="solid"
              onClick={() => router.push("/register")}
            >
              Get Started
            </Button>

            {/* Scroll Button - Features */}
            <ScrollLink to="features" smooth={true} duration={500}>
              <Button
                size="lg"
                colorScheme="whiteAlpha"
                variant="outline"
              >
                Learn More
              </Button>
            </ScrollLink>

            {/* Navigate to About Page */}
            <Button
              size="lg"
              colorScheme="green"
              variant="outline"
              onClick={() => router.push("/about")}
            >
              About Us
            </Button>
          </Flex>
        </VStack>
      </Box>

      {/* Features Section */}
      <Box id="features" py={20} px={{ base: 6, md: 20 }} bg="gray.50" color="gray.800">
        <VStack spacing={10}>
          <MotionHeading
            size="xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Why BloodLink?
          </MotionHeading>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mt={10}>
            <MotionBox
              p={6}
              boxShadow="lg"
              borderRadius="xl"
              bg="white"
              whileHover={{ scale: 1.05 }}
            >
              <Heading size="md" mb={4}>Fast Requests</Heading>
              <Text>Submit and respond to blood donation requests in minutes.</Text>
            </MotionBox>

            <MotionBox
              p={6}
              boxShadow="lg"
              borderRadius="xl"
              bg="white"
              whileHover={{ scale: 1.05 }}
            >
              <Heading size="md" mb={4}>Secure Platform</Heading>
              <Text>Protected data and secure user authentication guaranteed.</Text>
            </MotionBox>

            <MotionBox
              p={6}
              boxShadow="lg"
              borderRadius="xl"
              bg="white"
              whileHover={{ scale: 1.05 }}
            >
              <Heading size="md" mb={4}>Community Impact</Heading>
              <Text>Every donation makes a real difference in someone's life.</Text>
            </MotionBox>
          </SimpleGrid>
        </VStack>
      </Box>

      {/* Image Section */}
      <Box py={20} px={{ base: 6, md: 20 }} bg="white" textAlign="center">
        <MotionHeading
          size="xl"
          mb={6}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Together, We Save Lives ❤️
        </MotionHeading>

        <MotionBox
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="./bloodlink.png"
            alt="Blood Donation"
            borderRadius="xl"
            shadow="2xl"
            maxH="400px"
            mx="auto"
            objectFit="cover"
          />
        </MotionBox>
      </Box>

      {/* Contact Us Section */}
      <Box id="contact" py={20} px={{ base: 6, md: 20 }} bg="gray.100">
        <VStack spacing={8}>
          <MotionHeading
            size="xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Contact Us
          </MotionHeading>

          <Box w="full" maxW="600px" bg="white" p={8} boxShadow="xl" borderRadius="lg">
            <ContactForm />
          </Box>
        </VStack>
      </Box>
              {/* Testimonials Section */}
<Box py={20} px={{ base: 6, md: 20 }} bg="gray.50">
  <VStack spacing={10}>
    <MotionHeading
      size="xl"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      What Our Users Say
    </MotionHeading>

    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} mt={10}>
      {/* Testimonial 1 */}
      <MotionBox
        p={6}
        bg="white"
        borderRadius="xl"
        boxShadow="lg"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <VStack spacing={4} textAlign="center">
          <Image
            src="https://i.pravatar.cc/150?img=1"
            alt="User 1"
            borderRadius="full"
            boxSize="100px"
          />
          <Heading size="md">Sarah Ahmed</Heading>
          <Text fontSize="sm" color="gray.600">
            "BloodLink made it super easy for me to donate blood. I love how simple and fast everything was!"
          </Text>
        </VStack>
      </MotionBox>

      {/* Testimonial 2 */}
      <MotionBox
        p={6}
        bg="white"
        borderRadius="xl"
        boxShadow="lg"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <VStack spacing={4} textAlign="center">
          <Image
            src="https://i.pravatar.cc/150?img=2"
            alt="User 2"
            borderRadius="full"
            boxSize="100px"
          />
          <Heading size="md">Mohamed Salah</Heading>
          <Text fontSize="sm" color="gray.600">
            "Thanks to BloodLink, I found a donor in less than an hour. Truly a life-saving platform!"
          </Text>
        </VStack>
      </MotionBox>

      {/* Testimonial 3 */}
      <MotionBox
        p={6}
        bg="white"
        borderRadius="xl"
        boxShadow="lg"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <VStack spacing={4} textAlign="center">
          <Image
            src="https://i.pravatar.cc/150?img=3"
            alt="User 3"
            borderRadius="full"
            boxSize="100px"
          />
          <Heading size="md">Laila Nasser</Heading>
          <Text fontSize="sm" color="gray.600">
            "I'm grateful for BloodLink. It connects people with kindness and saves lives every day."
          </Text>
        </VStack>
      </MotionBox>
    </SimpleGrid>
  </VStack>
</Box>

      {/* Footer Section */}
      <Box bg="teal.500" color="white" py={6} textAlign="center">
        <Text>&copy; {new Date().getFullYear()} BloodLink. All rights reserved.</Text>
      </Box>
    </>
  );
}
