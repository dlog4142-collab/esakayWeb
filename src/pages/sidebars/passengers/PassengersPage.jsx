import { useEffect, useState } from "react";
import useSWR from "swr";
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

import { TablePagination } from "@/components/table/TablePagination";
import usePassengerStore from "@/api/passengerApi";

export default function PassengersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchPassengers = usePassengerStore((state) => state.fetchPassengers);
  const isPassenger = usePassengerStore((state) => state.passengers);

  useEffect(() => fetchPassengers, []);

  const isLoading = usePassengerStore((state) => state.isLoading);
  const isError = usePassengerStore((state) => state.error);

  const rowsPerPage = 10;

  const allColumns = ["Name", "Email", "Phone", "Status"];

  // Search filtering
  const filteredData = isPassenger.filter((item) =>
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

  const handleDeactivate = (passenger) => {
    console.log("DEACTIVATE PASSENGER:", passenger);
  };

  const [viewOpen, setViewOpen] = useState(false);
  const [selectedPassenger, setSelectedPassenger] = useState(null);

  const handleView = (passenger) => {
    // for the view it will show a tabs
    // tabs are Profile, Bookings
    // Bookings if Posible View in the map
    console.log("VIEW PASSENGER:", passenger);

    navigate(`/passengers/detail/${passenger.id}`, {
      state: { passenger },
    });

    setSelectedPassenger(passenger);
    setViewOpen(true);
  };

  function StatusBadge({ status }) {
    const variants = {
      active: "outline",
      inactive: "secondary",
      suspended: "destructive",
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

        <Button variant="outline" onClick={() => mutate()}>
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
                    {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                  </TableCell>

                  <TableCell>
                    {item.email.charAt(0).toUpperCase() + item.email.slice(1)}
                  </TableCell>

                  <TableCell>{item.phone}</TableCell>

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
                        onClick={() => handleDeactivate(item)}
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
