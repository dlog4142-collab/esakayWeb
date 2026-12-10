import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Eye, UserShield, UserRoundX, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { TablePagination } from "@/components/table/TablePagination";

// Dummy Driver Data
const dummyDrivers = [
  {
    id: 1,
    user_id: 1,
    name: "Juan Dela Cruz",
    email: "juan@example.com",
    phone: "09171234567",
    role: "driver",
    status: "active",
    license_number: "N01-23-456789",
    license_expiry: "2027-08-15",
    verification_status: "verified",
    availability_status: "online",
  },
  {
    id: 2,
    user_id: 2,
    name: "Pedro Santos",
    email: "pedro@example.com",
    phone: "09181234567",
    role: "driver",
    status: "active",
    license_number: "N02-34-567890",
    license_expiry: "2028-04-20",
    verification_status: "pending",
    availability_status: "offline",
  },
  {
    id: 3,
    user_id: 3,
    name: "Maria Garcia",
    email: "maria@example.com",
    phone: "09191234567",
    role: "driver",
    status: "active",
    license_number: "N03-45-678901",
    license_expiry: "2027-12-10",
    verification_status: "verified",
    availability_status: "busy",
  },
  {
    id: 4,
    user_id: 4,
    name: "Jose Reyes",
    email: "jose@example.com",
    phone: "09201234567",
    role: "driver",
    status: "inactive",
    license_number: "N04-56-789012",
    license_expiry: "2026-11-30",
    verification_status: "rejected",
    availability_status: "offline",
  },
  {
    id: 5,
    user_id: 5,
    name: "Ana Mendoza",
    email: "ana@example.com",
    phone: "09211234567",
    role: "driver",
    status: "active",
    license_number: "N05-67-890123",
    license_expiry: "2028-09-12",
    verification_status: "verified",
    availability_status: "online",
  },
  {
    id: 6,
    user_id: 6,
    name: "Carlos Ramos",
    email: "carlos@example.com",
    phone: "09221234567",
    role: "driver",
    status: "active",
    license_number: "N06-78-901234",
    license_expiry: "2027-06-18",
    verification_status: "pending",
    availability_status: "offline",
  },
  {
    id: 7,
    user_id: 7,
    name: "Rosa Flores",
    email: "rosa@example.com",
    phone: "09231234567",
    role: "driver",
    status: "suspended",
    license_number: "N07-89-012345",
    license_expiry: "2029-01-25",
    verification_status: "rejected",
    availability_status: "offline",
  },
  {
    id: 8,
    user_id: 8,
    name: "Miguel Torres",
    email: "miguel@example.com",
    phone: "09241234567",
    role: "driver",
    status: "active",
    license_number: "N08-90-123456",
    license_expiry: "2028-03-14",
    verification_status: "verified",
    availability_status: "busy",
  },
  {
    id: 9,
    user_id: 9,
    name: "Elena Cruz",
    email: "elena@example.com",
    phone: "09251234567",
    role: "driver",
    status: "active",
    license_number: "N09-01-234567",
    license_expiry: "2027-10-05",
    verification_status: "pending",
    availability_status: "online",
  },
  {
    id: 10,
    user_id: 10,
    name: "Mark Villanueva",
    email: "mark@example.com",
    phone: "09261234567",
    role: "driver",
    status: "active",
    license_number: "N10-12-345678",
    license_expiry: "2029-05-22",
    verification_status: "verified",
    availability_status: "offline",
  },
  {
    id: 11,
    user_id: 11,
    name: "Daniel Bautista",
    email: "daniel@example.com",
    phone: "09271234567",
    role: "driver",
    status: "active",
    license_number: "N11-23-456789",
    license_expiry: "2028-07-19",
    verification_status: "verified",
    availability_status: "online",
  },
  {
    id: 12,
    user_id: 12,
    name: "Sofia Ramos",
    email: "sofia@example.com",
    phone: "09281234567",
    role: "driver",
    status: "active",
    license_number: "N12-34-567890",
    license_expiry: "2027-02-28",
    verification_status: "pending",
    availability_status: "busy",
  },
];

const allColumns = [
  "Name",
  "Email",
  "Phone",
  "License Number",
  "License Expiry",
  "Verification",
  "Availability",
  "Status",
];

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

export default function DriversPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const rowsPerPage = 10;

  // Search Filtering
  const filteredData = dummyDrivers.filter((item) =>
    [
      item.name,
      item.email,
      item.phone,
      item.license_number,
      item.license_expiry,
      item.verification_status,
      item.availability_status,
      item.status,
    ].some((value) =>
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

  // Actions
  const handleAddDriver = () => {
    navigate(`/drivers/register/`);
    console.log("ADD DRIVER CLICKED");
  };

  const handleEdit = (driver) => {
    console.log("AUTHENTICATION:", driver);
  };

  const handleDeactivate = (driver) => {
    console.log("DEACTIVATE DRIVER:", driver);
  };

  const handleView = (driver) => {
    console.log("VIEW DRIVER:", driver);

    navigate(`/drivers/detail/${driver.id}`, {
      state: { driver },
    });
  };

  return (
    <div className="space-y-4">
      {/* Search and Add Driver */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="text"
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Button onClick={handleAddDriver}>
          <Plus className="size-4" />
        </Button>
      </div>

      {/* Drivers Table */}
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

                  <TableCell>{item.license_number}</TableCell>

                  <TableCell>
                    {new Date(
                      `${item.license_expiry}T00:00:00`,
                    ).toLocaleDateString("en-PH", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.verification_status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.availability_status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* View */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        title="View driver"
                        onClick={() => handleView(item)}
                      >
                        <Eye className="size-4" />
                        <span className="sr-only">View</span>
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
                        <span className="sr-only">Authentication</span>
                      </Button>

                      {/* Deactivate */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-destructive hover:text-destructive"
                        title="Deactivate driver"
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
                  colSpan={allColumns.length + 1}
                  className="h-24 text-center text-muted-foreground"
                >
                  No drivers found.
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
