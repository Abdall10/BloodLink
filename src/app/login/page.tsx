'use client';

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  Stack,
  Select,
  useToast,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'Requester',
    bloodType: 'A+',
  });

  const [showBloodType, setShowBloodType] = useState(false);
  const toast = useToast();
  const router = useRouter();

  useEffect(() => {
    setShowBloodType(form.role === 'Donor');
  }, [form.role]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('token', data.token);

      toast({
        title: 'Login successful',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      router.push('/dashboard');
    } catch (err: any) {
      toast({
        title: 'Login failed',
        description: err.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box maxW="md" mx="auto" mt={10} p={6} boxShadow="md" borderRadius="lg">
      <Heading mb={6} textAlign="center">
        Login
      </Heading>
      <Stack spacing={4}>
        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Role</FormLabel>
          <Select name="role" value={form.role} onChange={handleChange}>
            <option value="Requester">Requester</option>
            <option value="Donor">Donor</option>
          </Select>
        </FormControl>

        {showBloodType && (
          <FormControl isRequired>
            <FormLabel>Blood Type</FormLabel>
            <Select name="bloodType" value={form.bloodType} onChange={handleChange}>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </Select>
          </FormControl>
        )}

        <Button colorScheme="teal" width="full" onClick={handleLogin}>
          Login
        </Button>
      </Stack>
    </Box>
  );
}
