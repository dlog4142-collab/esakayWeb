import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  CarFront,
  Wrench,
  BadgeCheck,
  CircleDollarSign,
  Palette,
  Users,
  CalendarCheck,
  Route,
  Pencil,
  ChevronDown,
  MapPin,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
      images: [],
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
      images: [],
      maintenance: [
        {
          id: 3,
          maintenance_type: "vehicle_inspection",
          description: "General vehicle inspection.",
          maintenance_date: "2026-11-20",
          cost: 1000,
          status: "completed",
          priority: "low",
          next_maintenance_date: "2027-05-20",
        },
      ],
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

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(amount ?? 0);
};

const formatLabel = (value) => {
  if (!value) return "N/A";

  return value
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

    case "busy":
    case "in_progress":
    case "high":
    case "urgent":
      return "outline";

    default:
      return "secondary";
  }
};

const StatusBadge = ({ status }) => (
  <Badge variant={getStatusVariant(status)}>{formatLabel(status)}</Badge>
);

// ----------------------------------------------------------------------
// Reusable Components
// ----------------------------------------------------------------------

// Simplified DetailItem: no icon required.
const DetailItem = ({ label, value }) => (
  <div className="space-y-1 mb-1">
    <p className="text-xs text-muted-foreground">{label}</p>

    <p className="break-words text-xs ">{value || "N/A"}</p>
  </div>
);

// ----------------------------------------------------------------------
// Profile Tab
// ----------------------------------------------------------------------

function ProfileTab({ driver }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-7 flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium tracking-tight">
              Driver Information
            </h3>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => console.log("Edit driver", driver.id)}
              className="size-7"
            >
              <Pencil className="size-4" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            View driver profile and account information.
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium">Personal Information</h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <DetailItem label="Full Name" value={driver.name} />

          <DetailItem label="Email Address" value={driver.email} />

          <DetailItem label="Phone Number" value={driver.phone} />
        </div>
      </section>

      <Separator />

      {/* Account Information */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium">Account Information</h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <DetailItem label="Role" value={driver.role} />

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Status</p>

            <StatusBadge status={driver.status} />
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Verification Status</p>

            <StatusBadge status={driver.verification_status} />
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Availability Status</p>

            <StatusBadge status={driver.availability_status} />
          </div>

          <DetailItem
            label="Date Registered"
            value={formatDate(driver.created_at)}
          />

          <DetailItem
            label="Email Verified"
            value={
              driver.email_verified_at
                ? formatDate(driver.email_verified_at)
                : "Not verified"
            }
          />
        </div>
      </section>

      <Separator />

      {/* Driver Information */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium">Driver Details</h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <DetailItem label="License Number" value={driver.license_number} />

          <DetailItem
            label="License Expiry"
            value={formatDate(driver.license_expiry)}
          />
        </div>
      </section>
    </div>
  );
}

// ----------------------------------------------------------------------
// Vehicle Maintenance
// ----------------------------------------------------------------------

const VehicleMaintenance = ({ maintenance = [] }) => {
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
              className={`size-4 transition-transform duration-200 ${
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
              No maintenance history has been recorded for this vehicle.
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
};

// ----------------------------------------------------------------------
// Vehicle Tab
// ----------------------------------------------------------------------

const VehicleTab = ({ vehicles = [] }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">Registered Vehicles</h3>

          <p className="text-sm text-muted-foreground">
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

            <p className="text-sm text-muted-foreground">
              This driver does not have any registered vehicles yet.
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
                      <CarFront className="size-4 text-muted-foreground" />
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

              <CardContent className="space-y-2">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <DetailItem
                    label="Vehicle Type"
                    value={vehicle.vehicle_type}
                  />

                  <DetailItem
                    label="Seating Capacity"
                    value={`${vehicle.seaters} Seaters`}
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
};

// ----------------------------------------------------------------------
// Bookings Tab
// ----------------------------------------------------------------------

const BookingsTab = ({ bookings = [] }) => {
  const completedBookings = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;

  const totalRevenue = bookings
    .filter((booking) => booking.status === "completed")
    .reduce((total, booking) => total + Number(booking.fare || 0), 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between mb-5">
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium tracking-tight">
              Bookings History
            </h3>
          </div>

          <p className="text-xs text-muted-foreground">
            View your past rides, deliveries, and trip receipts.
          </p>
        </div>
      </div>
      {/* Booking History */}
      <div className="space-y-2">
        {bookings.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <CalendarCheck className="mb-3 size-8 text-muted-foreground" />

              <p className="font-medium">No bookings found</p>

              <p className="text-sm text-muted-foreground">
                This driver has no booking history yet.
              </p>
            </CardContent>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="space-y-2 px-3">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm ">Booking #{booking.id}</p>

                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(booking.booked_at)}
                    </p>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>
                <Separator />
                <div className="grid sm:grid-cols-2">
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
};

// ----------------------------------------------------------------------
// Main Page
// ----------------------------------------------------------------------

export default function DriversDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Use the selected driver passed from DriversPage.
  // The sample driver is a fallback while using dummy data.
  const driver = location.state?.driver || sampleDriver;

  const vehicles = driver.vehicles || sampleDriver.vehicles;
  const bookings = driver.bookings || sampleDriver.bookings;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="text-lg font-medium tracking-tight">Driver Details</h3>

        <p className="text-xs text-muted-foreground">
          View and manage driver information, vehicles, and bookings.
        </p>
      </div>

      {/* Tabs and Back Button */}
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
          <ProfileTab driver={driver} />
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
