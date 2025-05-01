'use client';

import { useState } from "react";
import { VStack, Input, Textarea, Button, useToast } from "@chakra-ui/react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "All fields are required.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Message Sent!",
          description: data.message,
          status: "success",
          duration: 4000,
          isClosable: true,
        });
        setForm({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <VStack spacing={4}>
      <Input
        placeholder="Your Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <Input
        placeholder="Your Email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <Textarea
        placeholder="Your Message"
        name="message"
        value={form.message}
        onChange={handleChange}
        rows={4}
      />
      <Button colorScheme="teal" w="full" onClick={handleSubmit} isLoading={loading}>
        Send Message
      </Button>
    </VStack>
  );
}
