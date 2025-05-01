'use client';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  Stack,
  Heading,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateRequestPage() {
  const [form, setForm] = useState({
    patientName: '',
    bloodType: '',
    units: '',
    neededDate: '',
    location: '',
    notes: '',
  });

  const router = useRouter();
  const toast = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      toast({ title: 'Request Created', status: 'success' });
      router.push('/dashboard');
    } else {
      toast({ title: 'Error', description: data.message || 'Failed to create request', status: 'error' });
    }
  };

  return (
    <Box maxW="lg" mx="auto" mt={10} p={6} boxShadow="md" borderRadius="lg">
      <Heading mb={6} size="lg" textAlign="center">Create Blood Request</Heading>
      <Stack spacing={4}>
        <FormControl isRequired>
          <FormLabel>Patient Name</FormLabel>
          <Input name="patientName" value={form.patientName} onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Blood Type</FormLabel>
          <Select name="bloodType" placeholder="Select blood type" value={form.bloodType} onChange={handleChange}>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Units Required</FormLabel>
          <Input type="number" name="units" value={form.units} onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Date Needed</FormLabel>
          <Input type="date" name="neededDate" value={form.neededDate} onChange={handleChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Location</FormLabel>
          <Input name="location" value={form.location} onChange={handleChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Additional Notes</FormLabel>
          <Textarea name="notes" value={form.notes} onChange={handleChange} />
        </FormControl>

        <Button colorScheme="teal" onClick={handleSubmit}>
          Submit Request
        </Button>
      </Stack>
    </Box>
  );
}
