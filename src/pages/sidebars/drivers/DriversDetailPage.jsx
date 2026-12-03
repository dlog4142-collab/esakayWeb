import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  CarFront,
  Wrench,
  CalendarCheck,
  ChevronDown,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ----------------------------------------------------------------------
// Dummy Data
// ----------------------------------------------------------------------

const sampleDriver = {
  id: 1,
  user_id: 15,
  name: "Juan Dela Cruz",
  email: "juan.delacruz@example.com",
  phone: "09123456789",
  role: "driver",
  status: "active",
  email_verified_at: "2026-11-15",
  created_at: "2026-10-12",
  license_number: "N01-23-456789",
  license_expiry: "2028-06-15",
  verification_status: "verified",
  availability_status: "online",

  vehicles: [
    {
      id: 1,
      vehicle_type: "SUV",
      seaters: 7,
      brand: "Toyota",
      model: "Fortuner",
      plate_number: "ABC 1234",
      color: "Black",
      created_at: "2026-10-15",
      maintenance: [
        {
          id: 1,
          maintenance_type: "oil_change",
          description: "Regular engine oil replacement.",
          maintenance_date: "2026-11-10",
          cost: 2500,
          status: "completed",
          priority: "medium",
          next_maintenance_date: "2027-02-10",
        },
        {
          id: 2,
          maintenance_type: "brake_service",
          description: "Brake pad inspection and replacement.",
          maintenance_date: "2026-12-15",
          cost: 4500,
          status: "scheduled",
          priority: "high",
          next_maintenance_date: null,
        },
      ],
    },
    {
      id: 2,
      vehicle_type: "Sedan",
      seaters: 5,
      brand: "Toyota",
      model: "Vios",
      plate_number: "XYZ 5678",
      color: "White",
      created_at: "2026-10-20",
      maintenance: [],
    },
  ],

  bookings: [
    {
      id: 101,
      pickup_address: "Robinsons Place Tacloban",
      destination_address: "Daniel Z. Romualdez Airport",
      distance_km: 8.5,
      fare: 250,
      status: "completed",
      booked_at: "2026-11-28 09:30:00",
      completed_at: "2026-11-28 10:00:00",
    },
    {
      id: 102,
      pickup_address: "Tacloban City Hall",
      destination_address: "Palo, Leyte",
      distance_km: 12.4,
      fare: 350,
      status: "completed",
      booked_at: "2026-11-27 13:00:00",
      completed_at: "2026-11-27 13:45:00",
    },
    {
      id: 103,
      pickup_address: "Downtown Tacloban",
      destination_address: "Sagkahan National High School",
      distance_km: 4.2,
      fare: 150,
      status: "cancelled",
      booked_at: "2026-11-26 08:00:00",
      completed_at: null,
    },
  ],
};

// ----------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(amount ?? 0);

const formatLabel = (value) => {
  if (!value) return "N/A";

  return String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getStatusVariant = (status) => {
  switch (status) {
    case "active":
    case "verified":
    case "online":
    case "completed":
      return "default";

    case "pending":
    case "offline":
    case "scheduled":
    case "inactive":
      return "secondary";

    case "rejected":
    case "suspended":
    case "cancelled":
      return "destructive";

    default:
      return "outline";
  }
};

function StatusBadge({ status }) {
  return (
    <Badge variant={getStatusVariant(status)}>{formatLabel(status)}</Badge>
  );
}

// ----------------------------------------------------------------------
// Reusable Input
// ----------------------------------------------------------------------

function DetailInput({ label, name, value, onChange, type = "text" }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-xs font-normal">
        {label}
      </Label>

      <Input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        className="h-9 text-xs"
      />
    </div>
  );
}

// ----------------------------------------------------------------------
// Reusable Select Input
// ----------------------------------------------------------------------

function DetailSelect({ label, name, value, onChange, options }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-normal">{label}</Label>

      <Select
        value={value}
        onValueChange={(newValue) => onChange(name, newValue)}
      >
        <SelectTrigger className="h-9 w-full text-sm ">
          <SelectValue placeholder={`Select ${label}`} />
        </SelectTrigger>

        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="text-xs"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// ----------------------------------------------------------------------
// Profile Tab
// ----------------------------------------------------------------------

function ProfileTab({ driver }) {
  const initialData = {
    name: driver.name || "",
    email: driver.email || "",
    phone: driver.phone || "",
    role: driver.role || "driver",
    status: driver.status || "active",
    verification_status: driver.verification_status || "",
    availability_status: driver.availability_status || "",
    license_number: driver.license_number || "",
    license_expiry: driver.license_expiry || "",
  };

  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    console.log("UPDATED DRIVER:", {
      id: driver.id,
      user_id: driver.user_id,
      ...formData,
    });
  };

  const handleReset = () => {
    setFormData(initialData);
  };

  const initials = (formData.name || "D")
    .split(" ")
    .filter(Boolean)
    .map((name) => name.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* LEFT SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="rounded-md border bg-card p-5 space-y-5">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="flex size-20 items-center justify-center rounded-full border-2 border-dashed border-primary bg-muted">
              <span className="text-2xl font-semibold text-primary">
                {initials}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-semibold">
                {formData.name || "Unknown Driver"}
              </h3>

              <p className="text-xs text-muted-foreground">
                {formData.email || "No email"}
              </p>
            </div>

            <Badge variant="secondary" className="text-xs font-normal">
              {formatLabel(formData.role)}
            </Badge>
          </div>

          <Separator />

          {/* STATISTICS */}
          <div className="grid grid-cols-2 divide-x">
            <div className="text-center space-y-1 px-2">
              <p className="text-lg font-semibold">
                {driver.vehicles?.length ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">Vehicles</p>
            </div>

            <div className="text-center space-y-1 px-2">
              <p className="text-lg font-semibold">
                {driver.bookings?.length ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">Bookings</p>
            </div>
          </div>

          <Separator />

          {/* ACCOUNT STATUS */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-md bg-primary/10 px-3 py-2.5 text-primary">
              <UserRound className="size-4" />
              <span className="text-xs font-medium">Driver Profile</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Account</span>
              <StatusBadge status={formData.status} />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Verification
              </span>
              <StatusBadge status={formData.verification_status} />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Availability
              </span>
              <StatusBadge status={formData.availability_status} />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PROFILE FORM */}
      <div className="lg:col-span-9">
        <form onSubmit={handleUpdate} className="rounded-md border bg-card">
          {/* PERSONAL INFORMATION */}
          <section>
            <div className="border-b px-4 py-3">
              <h3 className="text-xs font-semibold">Personal Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
              <DetailInput
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              <DetailInput
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <DetailInput
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              {/* ROLE DROPDOWN */}
              <DetailSelect
                label="Role"
                name="role"
                value={formData.role}
                onChange={handleSelectChange}
                options={[
                  { label: "Passenger", value: "passenger" },
                  { label: "Driver", value: "driver" },
                ]}
              />
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section>
            <div className="border-y px-4 py-3">
              <h3 className="text-xs font-semibold">Account Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
              {/* STATUS DROPDOWN */}
              <DetailSelect
                label="Account Status"
                name="status"
                value={formData.status}
                onChange={handleSelectChange}
                options={[
                  { label: "Active", value: "active" },
                  { label: "Inactive", value: "inactive" },
                  { label: "Suspended", value: "suspended" },
                ]}
              />

              <DetailInput
                label="Verification Status"
                name="verification_status"
                value={formData.verification_status}
                onChange={handleChange}
              />

              <DetailInput
                label="Availability Status"
                name="availability_status"
                value={formData.availability_status}
                onChange={handleChange}
              />

              <div className="space-y-2">
                <Label className="text-xs font-normal">Date Registered</Label>

                <Input
                  value={formatDate(driver.created_at)}
                  readOnly
                  className="h-9 text-xs bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-normal">Email Verified</Label>

                <Input
                  value={
                    driver.email_verified_at
                      ? formatDate(driver.email_verified_at)
                      : "Not verified"
                  }
                  readOnly
                  className="h-9 text-xs bg-muted"
                />
              </div>
            </div>
          </section>

          {/* DRIVER DETAILS */}
          <section>
            <div className="border-y px-4 py-3">
              <h3 className="text-xs font-semibold">Driver Details</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
              <DetailInput
                label="License Number"
                name="license_number"
                value={formData.license_number}
                onChange={handleChange}
              />

              <DetailInput
                label="License Expiry"
                name="license_expiry"
                type="date"
                value={formData.license_expiry}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* BUTTONS */}
          <div className="flex justify-end gap-2 border-t p-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
            >
              Reset
            </Button>

            <Button type="submit" size="sm">
              Update Driver
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// Reusable Detail Item
// ----------------------------------------------------------------------

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="break-words text-xs">{value ?? "N/A"}</p>
    </div>
  );
}

// ----------------------------------------------------------------------
// Vehicle Maintenance
// ----------------------------------------------------------------------

function VehicleMaintenance({ maintenance = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h5 className="text-xs font-medium">Maintenance History</h5>

          <p className="text-xs text-muted-foreground">
            View maintenance records for this vehicle.
          </p>
        </div>

        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2">
            {maintenance.length} Records
            <ChevronDown
              className={`size-4 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="space-y-3 pt-4">
        {maintenance.length === 0 ? (
          <div className="rounded-lg border border-dashed p-6 text-center">
            <Wrench className="mx-auto mb-2 size-5 text-muted-foreground" />

            <p className="text-sm font-medium">No maintenance records</p>

            <p className="text-xs text-muted-foreground">
              No maintenance history has been recorded.
            </p>
          </div>
        ) : (
          maintenance.map((record) => (
            <div key={record.id} className="space-y-4 rounded-lg border p-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <h5 className="text-sm font-medium">
                    {formatLabel(record.maintenance_type)}
                  </h5>

                  <p className="text-xs text-muted-foreground">
                    {record.description || "No description provided."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={record.status} />

                  <Badge variant="outline" className="font-normal">
                    {formatLabel(record.priority)} Priority
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <DetailItem
                  label="Maintenance Date"
                  value={formatDate(record.maintenance_date)}
                />

                <DetailItem
                  label="Maintenance Cost"
                  value={formatCurrency(record.cost)}
                />

                <DetailItem
                  label="Next Maintenance"
                  value={formatDate(record.next_maintenance_date)}
                />
              </div>
            </div>
          ))
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}

// ----------------------------------------------------------------------
// Vehicle Tab
// ----------------------------------------------------------------------

function VehicleTab({ vehicles = [] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">Registered Vehicles</h3>

          <p className="text-xs text-muted-foreground">
            Vehicles registered under this driver.
          </p>
        </div>

        <Badge variant="secondary">{vehicles.length} Vehicles</Badge>
      </div>

      {vehicles.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <CarFront className="mb-3 size-8 text-muted-foreground" />

            <p className="font-medium">No vehicles registered</p>

            <p className="text-xs text-muted-foreground">
              This driver has no registered vehicles yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardHeader>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-2">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <CarFront className="size-5 text-muted-foreground" />
                    </div>

                    <div>
                      <CardTitle className="text-sm">
                        {vehicle.brand} {vehicle.model}
                      </CardTitle>

                      <CardDescription className="text-xs">
                        {vehicle.plate_number}
                      </CardDescription>
                    </div>
                  </div>

                  <Badge variant="outline">{vehicle.vehicle_type}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <DetailItem
                    label="Vehicle Type"
                    value={vehicle.vehicle_type}
                  />

                  <DetailItem
                    label="Seating Capacity"
                    value={`${vehicle.seaters ?? "N/A"} Seaters`}
                  />

                  <DetailItem label="Color" value={vehicle.color} />

                  <DetailItem
                    label="Registered Date"
                    value={formatDate(vehicle.created_at)}
                  />
                </div>

                <Separator />

                <VehicleMaintenance maintenance={vehicle.maintenance || []} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// Bookings Tab
// ----------------------------------------------------------------------

function BookingsTab({ bookings = [] }) {
  const completedBookings = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;

  const totalRevenue = bookings
    .filter((booking) => booking.status === "completed")
    .reduce((total, booking) => total + Number(booking.fare || 0), 0);

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h3 className="text-lg font-medium tracking-tight">Bookings History</h3>

        <p className="text-xs text-muted-foreground">
          View driver's past trips and booking records.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Card>
          <CardContent className="p-4 space-y-1">
            <p className="text-xs text-muted-foreground">Completed Bookings</p>

            <p className="text-xl font-semibold">{completedBookings}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-1">
            <p className="text-xs text-muted-foreground">Total Revenue</p>

            <p className="text-xl font-semibold">
              {formatCurrency(totalRevenue)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* BOOKING HISTORY */}
      <div className="space-y-3">
        {bookings.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <CalendarCheck className="mb-3 size-8 text-muted-foreground" />

              <p className="font-medium">No bookings found</p>

              <p className="text-xs text-muted-foreground">
                This driver has no booking history yet.
              </p>
            </CardContent>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="space-y-3 p-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-medium">Booking #{booking.id}</p>

                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(booking.booked_at)}
                    </p>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>

                <Separator />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <DetailItem
                    label="Pickup Location"
                    value={booking.pickup_address}
                  />

                  <DetailItem
                    label="Destination"
                    value={booking.destination_address}
                  />

                  <DetailItem
                    label="Distance"
                    value={`${booking.distance_km} km`}
                  />

                  <DetailItem
                    label="Fare"
                    value={formatCurrency(booking.fare)}
                  />

                  <DetailItem
                    label="Completed At"
                    value={
                      booking.completed_at
                        ? formatDateTime(booking.completed_at)
                        : "Not completed"
                    }
                  />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// Main Page
// ----------------------------------------------------------------------

export default function DriversDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const driver = location.state?.driver || sampleDriver;

  const vehicles = driver.vehicles || [];
  const bookings = driver.bookings || [];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="space-y-1">
        <h3 className="text-lg font-medium tracking-tight">Driver Details</h3>

        <p className="text-xs text-muted-foreground">
          View and manage driver information, vehicles, and bookings.
        </p>
      </div>

      {/* TABS */}
      <Tabs defaultValue="profile" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>

            <TabsTrigger value="vehicle">
              Vehicle ({vehicles.length})
            </TabsTrigger>

            <TabsTrigger value="bookings">
              Bookings ({bookings.length})
            </TabsTrigger>
          </TabsList>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/drivers")}
            className="gap-2"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
        </div>

        <Separator className="my-5" />

        <TabsContent value="profile" className="mt-0">
          <ProfileTab key={driver.id} driver={driver} />
        </TabsContent>

        <TabsContent value="vehicle" className="mt-0">
          <VehicleTab vehicles={vehicles} />
        </TabsContent>

        <TabsContent value="bookings" className="mt-0">
          <BookingsTab bookings={bookings} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
