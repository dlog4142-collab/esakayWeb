import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Eye, UserShield, UserRoundX, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

import { TablePagination } from "@/components/table/TablePagination";
import usePassengerStore from "@/store/passengerStore";

export default function PassengersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const passengerStore = usePassengerStore();

  useEffect(() => passengerStore.fetchPassengers, []);

  const isLoading = usePassengerStore((state) => state.isLoading);
  const isError = usePassengerStore((state) => state.error);

  const rowsPerPage = 10;

  const allColumns = [
    "Name",
    "Email",
    "Phone",
    "Verification",
    "Availability",
    "Status",
  ];

  // Search filtering
  const filteredData = passengerStore.passengers.filter((item) =>
    [item.name, item.email, item.phone, item.status].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentData = filteredData.slice(startIndex, startIndex + rowsPerPage);

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleAddUser = () => {
    console.log("ADD USER CLICKED");

    navigate(`/passengers/register`);
  };

  const handleEdit = (passenger) => {
    console.log("EDIT PASSENGER:", passenger);
  };

  const handleSuspend = async (passenger) => {
    const payload = {
      status: passenger.status === "suspended" ? "active" : "suspended",
    };

    try {
      const response = await passengerStore.updatePassengerStatus(
        passenger.id,
        payload,
      );

      toast.success(response.message || "Successfully updated.");
    } catch (error) {
      const errors = error.response?.errors;

      if (errors) {
        const firstError = Object.values(errors).flat()[0];
        toast.error(firstError);
      } else {
        toast.error(error.response?.message || "Failed to update.");
      }
    }
  };

  const handleView = (passenger) => {
    navigate(`/passengers/detail/${passenger.id}`, {
      state: { passenger },
    });
  };

  function StatusBadge({ status }) {
    const variants = {
      active: "outline",
      inactive: "secondary",
      suspended: "destructive",
      verified: "default",
      pending: "secondary",
      rejected: "destructive",
      online: "default",
      offline: "secondary",
      busy: "ghost",
    };

    return (
      <Badge variant={variants[status] || "secondary"} className="capitalize">
        {status}
      </Badge>
    );
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="flex min-h-40 items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading passengers...</p>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-10">
        <p className="text-sm text-destructive">Failed to load passengers.</p>

        <Button
          variant="outline"
          onClick={() => passengerStore.fetchPassengers()}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and Add User */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="text"
            placeholder="Search passengers..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Button onClick={handleAddUser}>
          <Plus className="size-4" />
        </Button>
      </div>

      {/* Passengers Table */}
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              {allColumns.map((item) => (
                <TableHead key={item}>{item}</TableHead>
              ))}

              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {currentData.length > 0 ? (
              currentData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    {item.name.charAt(0).toUpperCase() +
                      item.name.slice(1) +
                      " - " +
                      item.id}
                  </TableCell>

                  <TableCell>
                    {item.email.charAt(0).toUpperCase() + item.email.slice(1)}
                  </TableCell>

                  <TableCell>{item.phone}</TableCell>
                  <TableCell>
                    <StatusBadge status={item.verification_status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.availability_status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* View */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        title="View passenger"
                        onClick={() => handleView(item)}
                      >
                        <Eye className="size-4" />
                      </Button>

                      {/* Authentication */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        title="Authentication"
                        onClick={() => handleEdit(item)}
                      >
                        <UserShield className="size-4" />
                        <span className="sr-only">Edit</span>
                      </Button>

                      {/* Deactivate */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-destructive hover:text-destructive"
                        title="Deactivate passenger"
                        onClick={() => handleSuspend(item)}
                      >
                        <UserRoundX className="size-4" />
                        <span className="sr-only">Deactivate</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-muted-foreground"
                >
                  No passengers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {filteredData.length > 0 && (
        <div className="flex justify-end">
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}
