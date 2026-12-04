import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  CarFront,
  Wrench,
  CalendarCheck,
  ChevronDown,
  UserRound,
  MapPin,
  CalendarDays,
  PhilippinePeso,
  Clock,
  Phone,
  ShieldCheck,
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

/* =========================================================
   SAMPLE DRIVER DATA
========================================================= */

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
      brand: "Toyota",
      model: "Fortuner",
      plate_number: "ABC 1234",
      color: "Black",
      seaters: 7,

      maintenance: [
        {
          id: 1,
          maintenance_type: "Preventive",
          title: "Oil Change",
          description: "Regular engine oil replacement.",
          maintenance_date: "2026-11-10",
          cost: 2500,
          status: "completed",
          priority: "medium",
        },
        {
          id: 2,
          maintenance_type: "Repair",
          title: "Brake Service",
          description: "Brake inspection and replacement.",
          maintenance_date: "2026-12-15",
          cost: 4500,
          status: "scheduled",
          priority: "high",
        },
      ],
    },
    {
      id: 2,
      vehicle_type: "Sedan",
      brand: "Toyota",
      model: "Vios",
      plate_number: "XYZ 5678",
      color: "White",
      seaters: 5,

      maintenance: [
        {
          id: 3,
          maintenance_type: "Inspection",
          title: "Engine Inspection",
          description: "General engine condition inspection.",
          maintenance_date: "2026-11-18",
          cost: 1500,
          status: "completed",
          priority: "low",
        },
      ],
    },
    {
      id: 3,
      vehicle_type: "MPV",
      brand: "Mitsubishi",
      model: "Xpander",
      plate_number: "DEF 9012",
      color: "Silver",
      seaters: 7,

      maintenance: [
        {
          id: 4,
          maintenance_type: "Repair",
          title: "Air Conditioning Service",
          description: "Air conditioning system maintenance.",
          maintenance_date: "2026-12-20",
          cost: 3000,
          status: "scheduled",
          priority: "medium",
        },
      ],
    },
    {
      id: 4,
      vehicle_type: "SUV",
      brand: "Honda",
      model: "BR-V",
      plate_number: "GHI 3456",
      color: "Gray",
      seaters: 7,

      maintenance: [
        {
          id: 5,
          maintenance_type: "Replacement",
          title: "Tire Replacement",
          description: "Replacement of worn-out tires.",
          maintenance_date: "2026-11-22",
          cost: 8500,
          status: "completed",
          priority: "high",
        },
      ],
    },
    {
      id: 5,
      vehicle_type: "Van",
      brand: "Toyota",
      model: "HiAce",
      plate_number: "JKL 7890",
      color: "White",
      seaters: 12,

      maintenance: [
        {
          id: 6,
          maintenance_type: "Inspection",
          title: "General Inspection",
          description: "Overall vehicle condition inspection.",
          maintenance_date: "2026-12-25",
          cost: 2000,
          status: "scheduled",
          priority: "low",
        },
      ],
    },
  ],

  bookings: [
    {
      id: 101,
      pickup_address: "Downtown Tacloban City",
      destination_address: "Robinsons Place Tacloban",
      distance_km: 3.5,
      fare: 150,
      status: "completed",
      booked_at: "2026-11-01 08:30:00",
      completed_at: "2026-11-01 09:00:00",
    },
    {
      id: 102,
      pickup_address: "Palo Municipal Hall",
      destination_address: "Tacloban City Convention Center",
      distance_km: 7.2,
      fare: 250,
      status: "completed",
      booked_at: "2026-11-02 10:00:00",
      completed_at: "2026-11-02 10:45:00",
    },
    {
      id: 103,
      pickup_address: "Robinsons Place Tacloban",
      destination_address: "Eastern Visayas State University",
      distance_km: 4.1,
      fare: 180,
      status: "completed",
      booked_at: "2026-11-03 13:00:00",
      completed_at: "2026-11-03 13:35:00",
    },
    {
      id: 104,
      pickup_address: "Tacloban City Hall",
      destination_address: "Daniel Z. Romualdez Airport",
      distance_km: 9.5,
      fare: 350,
      status: "completed",
      booked_at: "2026-11-04 07:00:00",
      completed_at: "2026-11-04 07:50:00",
    },
    {
      id: 105,
      pickup_address: "Palo Public Market",
      destination_address: "Robinsons Place Tacloban",
      distance_km: 6.8,
      fare: 230,
      status: "cancelled",
      booked_at: "2026-11-05 11:00:00",
      completed_at: null,
    },
    {
      id: 106,
      pickup_address: "Downtown Tacloban City",
      destination_address: "San Juanico Bridge",
      distance_km: 12.5,
      fare: 400,
      status: "completed",
      booked_at: "2026-11-06 14:00:00",
      completed_at: "2026-11-06 15:00:00",
    },
    {
      id: 107,
      pickup_address: "Tacloban City Hall",
      destination_address: "Palo Municipal Hall",
      distance_km: 5.4,
      fare: 200,
      status: "completed",
      booked_at: "2026-11-07 09:00:00",
      completed_at: "2026-11-07 09:40:00",
    },
    {
      id: 108,
      pickup_address: "Robinsons Place Tacloban",
      destination_address: "Downtown Tacloban City",
      distance_km: 3.2,
      fare: 150,
      status: "pending",
      booked_at: "2026-11-08 10:30:00",
      completed_at: null,
    },
    {
      id: 109,
      pickup_address: "Daniel Z. Romualdez Airport",
      destination_address: "Tacloban City Hall",
      distance_km: 9.1,
      fare: 350,
      status: "completed",
      booked_at: "2026-11-09 06:00:00",
      completed_at: "2026-11-09 06:50:00",
    },
    {
      id: 110,
      pickup_address: "Palo Municipal Hall",
      destination_address: "Eastern Visayas State University",
      distance_km: 8.3,
      fare: 280,
      status: "cancelled",
      booked_at: "2026-11-10 12:00:00",
      completed_at: null,
    },
    {
      id: 111,
      pickup_address: "Downtown Tacloban City",
      destination_address: "Robinsons Place Tacloban",
      distance_km: 3.5,
      fare: 150,
      status: "completed",
      booked_at: "2026-11-11 08:00:00",
      completed_at: "2026-11-11 08:30:00",
    },
    {
      id: 112,
      pickup_address: "Tacloban City Hall",
      destination_address: "San Juanico Bridge",
      distance_km: 11.8,
      fare: 400,
      status: "ongoing",
      booked_at: "2026-11-12 15:00:00",
      completed_at: null,
    },
    {
      id: 113,
      pickup_address: "Robinsons Place Tacloban",
      destination_address: "Palo Public Market",
      distance_km: 6.5,
      fare: 230,
      status: "completed",
      booked_at: "2026-11-13 11:00:00",
      completed_at: "2026-11-13 11:40:00",
    },
    {
      id: 114,
      pickup_address: "Downtown Tacloban City",
      destination_address: "Daniel Z. Romualdez Airport",
      distance_km: 9.3,
      fare: 350,
      status: "pending",
      booked_at: "2026-11-14 16:00:00",
      completed_at: null,
    },
    {
      id: 115,
      pickup_address: "Palo Municipal Hall",
      destination_address: "Tacloban City Hall",
      distance_km: 5.2,
      fare: 200,
      status: "cancelled",
      booked_at: "2026-11-15 09:00:00",
      completed_at: null,
    },
  ],
};

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(String(date).replace(" ", "T"));

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(String(date).replace(" ", "T"));

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(Number(amount) || 0);
};

const formatLabel = (value) => {
  if (!value) return "N/A";

  return String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const getStatusVariant = (status) => {
  switch (String(status || "").toLowerCase()) {
    case "active":
    case "verified":
    case "online":
    case "completed":
      return "default";

    case "pending":
    case "scheduled":
    case "in_progress":
    case "ongoing":
      return "secondary";

    case "cancelled":
    case "suspended":
    case "inactive":
      return "destructive";

    default:
      return "outline";
  }
};

function StatusBadge({ status }) {
  return (
    <Badge variant={getStatusVariant(status)} className="capitalize">
      {formatLabel(status)}
    </Badge>
  );
}

/* =========================================================
   DETAIL INPUT
========================================================= */

function DetailInput({ label, value, type = "text" }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs text-muted-foreground">{label}</Label>

      <Input type={type} value={value ?? ""} readOnly className="h-9 text-xs" />
    </div>
  );
}

/* =========================================================
   DETAIL SELECT
========================================================= */

function DetailSelect({ label, value, options = [] }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs text-muted-foreground">{label}</Label>

      <Select value={value || ""} disabled>
        <SelectTrigger className="h-9 w-full text-xs">
          <SelectValue placeholder="Select value" />
        </SelectTrigger>

        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/* =========================================================
   PROFILE TAB
========================================================= */

function ProfileTab({ driver }) {
  const formData = driver;

  const initials = (formData.name || "Unknown Driver")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* LEFT PROFILE SIDEBAR */}
      <div className="lg:col-span-3">
        <Card>
          <CardContent className="space-y-5 p-5">
            {/* AVATAR */}
            <div className="flex flex-col items-center space-y-3 text-center">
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

              <Badge
                variant="secondary"
                className="text-xs font-normal capitalize"
              >
                {formatLabel(formData.role)}
              </Badge>
            </div>

            <Separator />

            {/* STATISTICS */}
            <div className="grid grid-cols-2 divide-x">
              <div className="space-y-1 px-2 text-center">
                <div className="flex justify-center">
                  <StatusBadge status={formData.verification_status} />
                </div>

                <p className="text-xs text-muted-foreground">Verification</p>
              </div>

              <div className="space-y-1 px-2 text-center">
                <div className="flex justify-center">
                  <StatusBadge status={formData.status} />
                </div>

                <p className="text-xs text-muted-foreground">Account Status</p>
              </div>
            </div>

            <Separator />

            {/* PROFILE SUMMARY */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-md bg-primary/10 px-3 py-2.5 text-primary">
                <CarFront className="size-4" />

                <span className="text-xs font-medium">Driver Profile</span>
              </div>

              {/* LICENSE NUMBER */}
              <div className="flex items-center gap-3 rounded-md bg-muted px-3 py-2.5">
                <ShieldCheck className="size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    License Number
                  </p>

                  <p className="truncate text-xs font-medium">
                    {formData.license_number || "Not specified"}
                  </p>
                </div>
              </div>

              {/* CONTACT NUMBER */}
              <div className="flex items-center gap-3 rounded-md bg-muted px-3 py-2.5">
                <Phone className="size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    Contact Number
                  </p>

                  <p className="truncate text-xs font-medium">
                    {formData.phone || "Not specified"}
                  </p>
                </div>
              </div>

              {/* AVAILABILITY STATUS */}
              <div className="flex items-center gap-3 rounded-md bg-muted px-3 py-2.5">
                <UserRound className="size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    Availability Status
                  </p>

                  <p className="truncate text-xs font-medium">
                    {formatLabel(formData.availability_status)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RIGHT PROFILE INFORMATION */}
      <div className="space-y-6 lg:col-span-9">
        {/* PERSONAL INFORMATION */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <UserRound className="size-5 text-muted-foreground" />
              </div>

              <div>
                <CardTitle className="text-sm">Personal Information</CardTitle>

                <CardDescription className="text-xs">
                  Driver's basic account information.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DetailInput label="Full Name" value={formData.name} />

              <DetailInput label="Email Address" value={formData.email} />

              <DetailInput label="Phone Number" value={formData.phone} />

              <DetailSelect
                label="Role"
                value={formData.role}
                options={[
                  { value: "passenger", label: "Passenger" },
                  { value: "driver", label: "Driver" },
                  { value: "admin", label: "Admin" },
                ]}
              />

              <DetailSelect
                label="Account Status"
                value={formData.status}
                options={[
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                  { value: "suspended", label: "Suspended" },
                ]}
              />

              <DetailInput
                label="Email Verified At"
                value={formatDate(formData.email_verified_at)}
              />

              <DetailInput
                label="Account Created"
                value={formatDate(formData.created_at)}
              />
            </div>
          </CardContent>
        </Card>

        {/* DRIVER INFORMATION */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <CarFront className="size-5 text-muted-foreground" />
              </div>

              <div>
                <CardTitle className="text-sm">Driver Information</CardTitle>

                <CardDescription className="text-xs">
                  License and driver verification details.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DetailInput
                label="License Number"
                value={formData.license_number}
              />

              <DetailInput
                label="License Expiry"
                value={formatDate(formData.license_expiry)}
              />

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Verification Status
                </Label>

                <div className="flex h-9 items-center">
                  <StatusBadge status={formData.verification_status} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Availability Status
                </Label>

                <div className="flex h-9 items-center">
                  <StatusBadge status={formData.availability_status} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/* =========================================================
   DETAIL ITEM
========================================================= */

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="text-sm font-medium">{value ?? "N/A"}</p>
    </div>
  );
}

/* =========================================================
   VEHICLE MAINTENANCE
========================================================= */

function VehicleMaintenance({ maintenance = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-lg border"
    >
      <CollapsibleTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center justify-between p-4 text-left"
        >
          <div className="flex items-center gap-2">
            <Wrench className="size-4 text-muted-foreground" />

            <span className="text-sm font-medium">Maintenance Records</span>

            <Badge variant="secondary">{maintenance.length}</Badge>
          </div>

          <ChevronDown
            className={`size-4 text-muted-foreground transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <Separator />

        <div className="space-y-4 p-4">
          {maintenance.length > 0 ? (
            maintenance.map((record) => (
              <div key={record.id} className="space-y-3 rounded-lg border p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{record.title}</p>

                    <p className="text-xs text-muted-foreground">
                      {formatLabel(record.maintenance_type)}
                    </p>
                  </div>

                  <StatusBadge status={record.status} />
                </div>

                <p className="text-xs text-muted-foreground">
                  {record.description}
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <DetailItem
                    label="Maintenance Date"
                    value={formatDate(record.maintenance_date)}
                  />

                  <DetailItem
                    label="Cost"
                    value={formatCurrency(record.cost)}
                  />

                  <DetailItem
                    label="Priority"
                    value={formatLabel(record.priority)}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="py-4 text-center text-xs text-muted-foreground">
              No maintenance records found.
            </p>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

/* =========================================================
   VEHICLE TAB
========================================================= */

function VehicleTab({ vehicles = [] }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold">Registered Vehicles</h3>

          <p className="text-xs text-muted-foreground">
            Vehicles registered under this driver.
          </p>
        </div>

        <Badge variant="secondary">{vehicles.length} Vehicles</Badge>
      </div>

      {vehicles.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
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
                <div className="grid grid-cols-2 gap-4">
                  <DetailItem label="Brand" value={vehicle.brand} />

                  <DetailItem label="Model" value={vehicle.model} />

                  <DetailItem
                    label="Plate Number"
                    value={vehicle.plate_number}
                  />

                  <DetailItem label="Color" value={vehicle.color} />

                  <DetailItem
                    label="Vehicle Type"
                    value={formatLabel(vehicle.vehicle_type)}
                  />

                  <DetailItem
                    label="Seaters"
                    value={`${vehicle.seaters || 0} Seats`}
                  />
                </div>

                <Separator />

                <VehicleMaintenance maintenance={vehicle.maintenance || []} />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-10 text-center">
            <CarFront className="mx-auto mb-3 size-8 text-muted-foreground" />

            <p className="text-sm font-medium">No Vehicles Found</p>

            <p className="mt-1 text-xs text-muted-foreground">
              This driver has no registered vehicles.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   BOOKINGS TAB
========================================================= */

function BookingsTab({ bookings = [] }) {
  const completedBookings = bookings.filter(
    (booking) => booking.status === "completed",
  );

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "cancelled",
  );

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending",
  );

  const ongoingBookings = bookings.filter(
    (booking) => booking.status === "ongoing",
  );

  const totalRevenue = completedBookings.reduce(
    (total, booking) => total + Number(booking.fare || 0),
    0,
  );

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold">Booking History</h3>

        <p className="text-xs text-muted-foreground">
          View all bookings associated with this driver.
        </p>
      </div>

      {/* BOOKING SUMMARY */}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Total Bookings</p>

              <CalendarCheck className="size-4 text-muted-foreground" />
            </div>

            <p className="mt-2 text-2xl font-semibold">{bookings.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Completed</p>

            <p className="mt-2 text-2xl font-semibold">
              {completedBookings.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Cancelled</p>

            <p className="mt-2 text-2xl font-semibold">
              {cancelledBookings.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Total Revenue</p>

            <p className="mt-2 text-xl font-semibold">
              {formatCurrency(totalRevenue)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* BOOKING STATUS */}

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">Pending: {pendingBookings.length}</Badge>

        <Badge variant="secondary">Ongoing: {ongoingBookings.length}</Badge>

        <Badge variant="secondary">Completed: {completedBookings.length}</Badge>

        <Badge variant="secondary">Cancelled: {cancelledBookings.length}</Badge>
      </div>

      {/* BOOKING LIST */}

      {bookings.length > 0 ? (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">
                      Booking #{booking.id}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(booking.booked_at)}
                    </p>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>

                <Separator />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <MapPin className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Pickup Location
                      </p>

                      <p className="text-sm font-medium">
                        {booking.pickup_address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <MapPin className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Destination
                      </p>

                      <p className="text-sm font-medium">
                        {booking.destination_address}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <PhilippinePeso className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-xs text-muted-foreground">Fare</p>

                      <p className="text-sm font-semibold">
                        {formatCurrency(booking.fare)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-xs text-muted-foreground">Distance</p>

                      <p className="text-sm font-semibold">
                        {booking.distance_km} km
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Completed At
                      </p>

                      <p className="text-sm font-semibold">
                        {booking.completed_at
                          ? formatDateTime(booking.completed_at)
                          : "Not completed"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-10 text-center">
            <CalendarCheck className="mx-auto mb-3 size-8 text-muted-foreground" />

            <p className="text-sm font-medium">No Bookings Found</p>

            <p className="mt-1 text-xs text-muted-foreground">
              This driver has no booking records.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   MAIN DRIVER DETAILS PAGE
========================================================= */

export default function DriversDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Driver information received from the previous page.
  const receivedDriver = location.state?.driver;

  /*
   * Check array length instead of using ||.
   * An empty array [] is truthy in JavaScript.
   */

  const vehicles =
    Array.isArray(receivedDriver?.vehicles) &&
    receivedDriver.vehicles.length > 0
      ? receivedDriver.vehicles
      : sampleDriver.vehicles;

  const bookings =
    Array.isArray(receivedDriver?.bookings) &&
    receivedDriver.bookings.length > 0
      ? receivedDriver.bookings
      : sampleDriver.bookings;

  // Merge received driver information with sample defaults.
  const driver = {
    ...sampleDriver,
    ...receivedDriver,
    vehicles,
    bookings,
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}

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

        {/* PROFILE */}

        <TabsContent value="profile" className="mt-0">
          <ProfileTab key={driver.id} driver={driver} />
        </TabsContent>

        {/* VEHICLES */}

        <TabsContent value="vehicle" className="mt-0">
          <VehicleTab vehicles={vehicles} />
        </TabsContent>

        {/* BOOKINGS */}

        <TabsContent value="bookings" className="mt-0">
          <BookingsTab bookings={bookings} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
