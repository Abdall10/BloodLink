'use client';
import { Box, Flex, Text, Avatar, Button, useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import Link from "next/link";

interface DecodedToken {
  email?: string;
  role?: string;
}

export default function Navbar() {
  const router = useRouter();
  const toast = useToast();
  const [user, setUser] = useState<DecodedToken | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded: DecodedToken = jwtDecode(token);
      if (!decoded.email) throw new Error("Invalid token");
      setUser(decoded);
    } catch (err) {
      toast({
        title: "Invalid session",
        description: "Please log in again.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      localStorage.removeItem("token");
      router.push("/login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <Flex
      as="nav"
      align="center"
      justify="space-between"
      padding="1rem 2rem"
      bg="teal.500"
      color="white"
      position="sticky"
      top={0}
      zIndex={999}
      boxShadow="md"
    >
      <Flex align="center" gap={3}>
      <Link href={"/"}><Box fontWeight="bold" fontSize="xl">🩸</Box></Link>
        <Link href={"/"}><Text fontSize="xl">BloodLink</Text></Link>
      </Flex>

      {user ? (
        <Flex align="center" gap={4}>
          <Text>{user.email}</Text>
          <Avatar name={user.email} size="sm" />
          <Button onClick={handleLogout} size="sm" leftIcon={<FiLogOut />} colorScheme="red">
            Logout
          </Button>
        </Flex>
      ) : (
        <Text fontSize="sm" color="whiteAlpha.700">Not logged in</Text>
      )}
    </Flex>
  );
}
