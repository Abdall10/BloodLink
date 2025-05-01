'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import {
  Box,
  Heading,
  Text,
  Stack,
  Spinner,
  Flex,
  Badge,
  Button,
  useToast,
  Switch,
  FormControl,
  FormLabel,
} from '@chakra-ui/react';
import Navbar from '@/components/Navbar';

interface Request {
  _id: string;
  patientName: string;
  bloodType: string;
  units: number;
  neededDate: string;
  location: string;
  notes?: string;
  requestedBy: string;
  donatedBy?: string;
  createdAt: string;
  status?: string;
}

export default function DashboardPage() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [showOnlyNotDonated, setShowOnlyNotDonated] = useState(false);
  const router = useRouter();
  const toast = useToast();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast({
        title: "Access denied",
        description: "Please log in to access the dashboard.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      router.push("/login");
      return;
    }

    try {
      const decoded: any = jwtDecode(token);
      setCurrentUserEmail(decoded.email);
      setUserRole(decoded.role);
      fetchRequests(token);
    } catch (err) {
      localStorage.removeItem("token");
      router.push("/login");
    }
  }, []);

  const fetchRequests = async (token: string) => {
    try {
      const res = await fetch('/api/requests', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await res.json();
      setRequests(data.requests || []);
    } catch (error) {
      console.error('Failed to fetch requests', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/requests/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: "fulfilled" }),
      });

      if (res.ok) {
        toast({
          title: "Donation confirmed successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        fetchRequests(token!);
      } else {
        const data = await res.json();
        toast({
          title: data.message || "Failed to update status",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const filteredRequests = showOnlyNotDonated
    ? requests.filter(req => req.donatedBy !== currentUserEmail && req.status !== "fulfilled")
    : requests;

  return (
    <>
      <Navbar />
      <Box p={6}>
        <Flex justify="space-between" align="center" mb={4}>
          <Heading>Blood Requests</Heading>
          <FormControl display="flex" alignItems="center" w="auto">
            <FormLabel htmlFor="toggle" mb="0" fontSize="sm">
              Show only not donated
            </FormLabel>
            <Switch
              id="toggle"
              colorScheme="teal"
              isChecked={showOnlyNotDonated}
              onChange={() => setShowOnlyNotDonated(!showOnlyNotDonated)}
            />
          </FormControl>
        </Flex>

        {loading ? (
          <Spinner size="xl" />
        ) : Array.isArray(filteredRequests) && filteredRequests.length > 0 ? (
          <Stack spacing={4}>
            {filteredRequests.map((request) => {
              const isDonatedByCurrentUser = request.donatedBy === currentUserEmail;

              return (
                <Box key={request._id} p={4} shadow="md" borderWidth="1px" borderRadius="xl">
                  <Flex justify="space-between" align="center" mb={2}>
                    <Text fontWeight="bold">{request.patientName}</Text>
                    <Badge colorScheme={request.status === "fulfilled" ? "green" : "yellow"}>
                      {request.status || "pending"}
                    </Badge>
                  </Flex>
                  <Text><strong>Blood Type:</strong> {request.bloodType}</Text>
                  <Text><strong>Units:</strong> {request.units}</Text>
                  <Text><strong>Date Needed:</strong> {request.neededDate}</Text>
                  <Text><strong>Location:</strong> {request.location}</Text>
                  {request.notes && <Text><strong>Notes:</strong> {request.notes}</Text>}
                  <Text mt={2} fontSize="sm" color="gray.500">
                    Requested by: {request.requestedBy}
                  </Text>

                  {request.donatedBy && (
                    <Text fontSize="sm" color="green.600">
                      Donated by: {request.donatedBy}
                    </Text>
                  )}

                  {/* ✅ تأكيد التبرع فقط للمتبرعين */}
                  {userRole === "Donor" &&
                    request.status !== "fulfilled" &&
                    !isDonatedByCurrentUser && (
                      <Button
                        mt={3}
                        colorScheme="teal"
                        size="sm"
                        onClick={() => updateStatus(request._id)}
                      >
                        Confirm Donation
                      </Button>
                    )}
                </Box>
              );
            })}
          </Stack>
        ) : (
          <Text>No requests available</Text>
        )}
      </Box>
    </>
  );
}
