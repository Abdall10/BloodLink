'use client';

import { Box, Heading, Text, VStack, SimpleGrid, Card, CardBody } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Main About Section */}
      <Box py={20} px={{ base: 6, md: 20 }} bg="gray.50" color="gray.800">
        <VStack spacing={8} textAlign="center">
          <MotionHeading
            size="2xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About BloodLink 🩸
          </MotionHeading>

          <MotionText
            fontSize={{ base: "md", md: "lg" }}
            maxW="900px"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            BloodLink is a community-driven platform designed to connect blood donors with individuals in urgent need. 
            Our mission is to make blood donation faster, safer, and more accessible for everyone. 
            Whether you're a regular donor or someone seeking lifesaving blood, BloodLink is your trusted partner.
          </MotionText>

          <MotionText
            fontSize={{ base: "md", md: "lg" }}
            maxW="900px"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            By donating blood, you become a hero — offering hope, health, and new chances to those in critical conditions. 
            Every drop counts, and your contribution could save multiple lives. Join BloodLink today and be part of a growing 
            network that believes in the power of giving.
          </MotionText>
        </VStack>
      </Box>

      {/* Blood Types Section */}
      <Box py={20} px={{ base: 6, md: 20 }} bg="white" color="gray.800">
        <VStack spacing={10} textAlign="center">
          <MotionHeading
            size="xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Blood Types and Their Importance
          </MotionHeading>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8}>
            {bloodTypes.map((type) => (
              <MotionBox
                key={type.group}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Card shadow="md" borderRadius="xl" p={4}>
                  <CardBody>
                    <Heading size="md" mb={2}>{type.group}</Heading>
                    <Text fontSize="sm">{type.description}</Text>
                  </CardBody>
                </Card>
              </MotionBox>
            ))}
          </SimpleGrid>
        </VStack>
      </Box>

      {/* Footer */}
      <Box bg="teal.500" color="white" py={6} textAlign="center">
        <Text>&copy; {new Date().getFullYear()} BloodLink. All rights reserved.</Text>
      </Box>
    </>
  );
}

// Blood types data
const bloodTypes = [
  { group: 'A+', description: 'Can donate to A+ and AB+. Common and vital in emergencies.' },
  { group: 'A-', description: 'Universal donor for A and AB groups. Less common.' },
  { group: 'B+', description: 'Can donate to B+ and AB+. Widely needed across populations.' },
  { group: 'B-', description: 'Rare blood type, compatible with B- and AB- recipients.' },
  { group: 'AB+', description: 'Universal plasma donor. Can receive from all blood types.' },
  { group: 'AB-', description: 'Rare universal plasma donor. Critical for special cases.' },
  { group: 'O+', description: 'Most common blood type. Can donate to all positive blood types.' },
  { group: 'O-', description: 'Universal red cell donor. Essential for emergency transfusions.' },
];
