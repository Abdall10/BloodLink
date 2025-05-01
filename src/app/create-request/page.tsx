'use client';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Heading,
  Stack,
  useToast,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import Navbar from '@/components/Navbar';

export default function CreateRequestPage() {
  const [form, setForm] = useState({
    patientName: '',
    bloodType: '',
    units: '',
    neededDate: '',
    location: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();

  // ✅ حماية JWT
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast({
        title: "Unauthorized",
        description: "Please log in to continue.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      router.push("/login");
      return;
    }

    try {
      jwtDecode(token); // مجرد فحص صلاحية التوكن
    } catch (err) {
      localStorage.removeItem("token");
      router.push("/login");
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Request created.",
          description: "Your blood request has been submitted.",
          status: "success",
          duration: 4000,
          isClosable: true,
        });
        router.push("/dashboard");
      } else {
        toast({
          title: "Failed to create request.",
          description: data.message || "Something went wrong.",
          status: "error",
          duration: 4000,
          isClosable: true,
        });
      }
    } catch (err) {
      console.error("Error submitting request:", err);
      toast({
        title: "Error",
        description: "Could not send request.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Box maxW="md" mx="auto" mt={10} p={6} boxShadow="md" borderRadius="lg">
        <Heading mb={6} textAlign="center">Create Blood Request</Heading>
        <Stack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Patient Name</FormLabel>
            <Input name="patientName" value={form.patientName} onChange={handleChange} />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Blood Type</FormLabel>
            <Input name="bloodType" value={form.bloodType} onChange={handleChange} />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Units</FormLabel>
            <Input type="number" name="units" value={form.units} onChange={handleChange} />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Needed Date</FormLabel>
            <Input type="date" name="neededDate" value={form.neededDate} onChange={handleChange} />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Location</FormLabel>
            <Input name="location" value={form.location} onChange={handleChange} />
          </FormControl>

          <FormControl>
            <FormLabel>Notes</FormLabel>
            <Textarea name="notes" value={form.notes} onChange={handleChange} />
          </FormControl>

          <Button
            colorScheme="teal"
            onClick={handleSubmit}
            isLoading={loading}
          >
            Submit Request
          </Button>
        </Stack>
      </Box>
    </>
  );
}
