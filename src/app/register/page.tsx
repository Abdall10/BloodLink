'use client'
import { Box, Button, FormControl, FormLabel, Input, Heading, Stack, Select, useToast } from "@chakra-ui/react";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const router = useRouter();
  const toast = useToast();

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  
    const data = await res.json();
  
    if (res.ok) {
      // حفظ التوكن
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
  
      toast({
        title: "Registration successful",
        description: "Welcome to BloodLink!",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
  
      // التوجيه إلى لوحة التحكم
      router.push("/dashboard");
    } else {
      toast({
        title: "Error",
        description: data.message || "Something went wrong",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };
  

  return (
    <Box maxW="md" mx="auto" mt={10} p={6} boxShadow="md" borderRadius="lg">
      <Heading mb={6} textAlign="center">Register in BloodLink</Heading>
      <Stack spacing={4}>
        <FormControl isRequired>
          <FormLabel>Name</FormLabel>
          <Input name="name" placeholder="Your full name" onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input name="email" type="email" placeholder="you@example.com" onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" placeholder="••••••••" onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Role</FormLabel>
          <Select name="role" placeholder="Select role" onChange={handleChange}>
            <option value="donor">Donor</option>
            <option value="requester">Requester</option>
          </Select>
        </FormControl>

        <Button colorScheme="teal" width="full" onClick={handleSubmit}>
          Register
        </Button>
      </Stack>
    </Box>
  );
}
