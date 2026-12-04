import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  UserRound,
  CreditCard,
  ShieldCheck,
  Phone,
  CalendarCheck,
  MapPin,
  PhilippinePeso,
  Clock,
} from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* =========================================================
   SAMPLE PASSENGER DATA
========================================================= */

const samplePassenger = {
  id: 1,
  name: "Juan Dela Cruz",
  email: "juan.delacruz@example.com",
  phone: "09123456789",
  role: "passenger",
  status: "active",
  preferred_payment_method: "GCash",
  loyalty_points: 150,
  emergency_contact_name: "Maria Dela Cruz",
  emergency_contact_phone: "09987654321",
  special_instructions: "Please call before arriving.",
};

/* =========================================================
   SAMPLE BOOKING DATA
========================================================= */

const sampleBookings = [
  {
    id: "BK-001",
    pickup_location: "Miagao Public Market",
    dropoff_location: "University of the Philippines Visayas",
    booking_date: "December 01, 2026",
    booking_time: "08:30 AM",
    fare: 50,
    payment_method: "Cash",
    status: "completed",
  },
  {
    id: "BK-002",
    pickup_location: "Miagao Church",
    dropoff_location: "Iloilo City",
    booking_date: "December 02, 2026",
    booking_time: "10:00 AM",
    fare: 120,
    payment_method: "GCash",
    status: "pending",
  },
  {
    id: "BK-003",
    pickup_location: "Miagao Terminal",
    dropoff_location: "Tigbauan Public Market",
    booking_date: "November 28, 2026",
    booking_time: "02:00 PM",
    fare: 80,
    payment_method: "Cash",
    status: "cancelled",
  },
];

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

const formatLabel = (value) => {
  if (!value) return "N/A";

  return String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(Number(amount) || 0);
};

const getStatusVariant = (status) => {
  switch (String(status || "").toLowerCase()) {
    case "active":
    case "completed":
      return "default";

    case "pending":
      return "secondary";

    case "cancelled":
    case "inactive":
    case "suspended":
      return "destructive";

    default:
      return "outline";
  }
};

function StatusBadge({ status }) {
  return (
    <Badge
      variant={getStatusVariant(status)}
      className="font-normal capitalize"
    >
      {formatLabel(status)}
    </Badge>
  );
}

/* =========================================================
   REUSABLE INPUT
========================================================= */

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

/* =========================================================
   DETAIL ITEM
========================================================= */

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="break-words text-sm font-medium">{value || "N/A"}</p>
    </div>
  );
}

/* =========================================================
   PASSENGER PROFILE
========================================================= */

function PassengerProfile({ passenger }) {
  const getInitialFormData = () => ({
    name: passenger.name || "",
    email: passenger.email || "",
    phone: passenger.phone || "",
    role: passenger.role || "passenger",
    status: passenger.status || "active",
    preferred_payment_method: passenger.preferred_payment_method || "",
    loyalty_points: passenger.loyalty_points ?? 0,
    emergency_contact_name: passenger.emergency_contact_name || "",
    emergency_contact_phone: passenger.emergency_contact_phone || "",
    special_instructions: passenger.special_instructions || "",
  });

  const [formData, setFormData] = useState(getInitialFormData);

  const initials = (formData.name || "P")
    .split(" ")
    .filter(Boolean)
    .map((name) => name.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "loyalty_points" ? value : value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedPassenger = {
      id: passenger.id,
      ...formData,
      loyalty_points: Number(formData.loyalty_points) || 0,
    };

    console.log("UPDATED PASSENGER:", updatedPassenger);

    // Connect your Laravel API update request here.
  };

  const handleReset = () => {
    setFormData(getInitialFormData());
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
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
                  {formData.name || "Unknown Passenger"}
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
                <p className="text-lg font-semibold">
                  {formData.loyalty_points || 0}
                </p>

                <p className="text-xs text-muted-foreground">Loyalty Points</p>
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
                <UserRound className="size-4" />

                <span className="text-xs font-medium">Passenger Profile</span>
              </div>

              <div className="flex items-center gap-3 rounded-md bg-muted px-3 py-2.5">
                <CreditCard className="size-4 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    Payment Method
                  </p>

                  <p className="truncate text-xs font-medium">
                    {formData.preferred_payment_method || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-md bg-muted px-3 py-2.5">
                <Phone className="size-4 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    Contact Number
                  </p>

                  <p className="truncate text-xs font-medium">
                    {formData.phone || "Not specified"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RIGHT INFORMATION PANEL */}

      <div className="lg:col-span-9">
        <form onSubmit={handleUpdate} className="space-y-5">
          {/* PERSONAL INFORMATION */}

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <UserRound className="size-5 text-muted-foreground" />
                </div>

                <div>
                  <CardTitle className="text-sm">
                    Personal Information
                  </CardTitle>

                  <CardDescription className="text-xs">
                    Manage the passenger's personal details.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              </div>
            </CardContent>
          </Card>

          {/* ACCOUNT INFORMATION */}

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <ShieldCheck className="size-5 text-muted-foreground" />
                </div>

                <div>
                  <CardTitle className="text-sm">Account Information</CardTitle>

                  <CardDescription className="text-xs">
                    Manage passenger account settings and preferences.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailInput
                  label="Role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                />

                <DetailInput
                  label="Account Status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                />

                <DetailInput
                  label="Preferred Payment Method"
                  name="preferred_payment_method"
                  value={formData.preferred_payment_method}
                  onChange={handleChange}
                />

                <DetailInput
                  label="Loyalty Points"
                  name="loyalty_points"
                  type="number"
                  value={formData.loyalty_points}
                  onChange={handleChange}
                />
              </div>
            </CardContent>
          </Card>

          {/* EMERGENCY INFORMATION */}

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <Phone className="size-5 text-muted-foreground" />
                </div>

                <div>
                  <CardTitle className="text-sm">
                    Emergency Information
                  </CardTitle>

                  <CardDescription className="text-xs">
                    Emergency contact details and additional instructions.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailInput
                  label="Emergency Contact Name"
                  name="emergency_contact_name"
                  value={formData.emergency_contact_name}
                  onChange={handleChange}
                />

                <DetailInput
                  label="Emergency Contact Phone"
                  name="emergency_contact_phone"
                  value={formData.emergency_contact_phone}
                  onChange={handleChange}
                />

                <div className="space-y-2 sm:col-span-2">
                  <Label
                    htmlFor="special_instructions"
                    className="text-xs font-normal"
                  >
                    Special Instructions
                  </Label>

                  <Textarea
                    id="special_instructions"
                    name="special_instructions"
                    value={formData.special_instructions}
                    onChange={handleChange}
                    placeholder="Enter special instructions..."
                    className="min-h-24 resize-y text-xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* UPDATE BUTTONS */}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
            >
              Reset
            </Button>

            <Button type="submit" size="sm">
              Update Passenger
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   PASSENGER BOOKING HISTORY
========================================================= */

function PassengerBooking({ bookings = [] }) {
  const completedBookings = bookings.filter(
    (booking) => booking.status === "completed",
  );

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "cancelled",
  );

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending",
  );

  const totalSpent = completedBookings.reduce(
    (total, booking) => total + Number(booking.fare || 0),
    0,
  );

  return (
    <div className="space-y-5">
      {/* HEADER */}

      <div>
        <h3 className="text-sm font-semibold">Booking History</h3>

        <p className="text-xs text-muted-foreground">
          View passenger's past rides, deliveries, and trip receipts.
        </p>
      </div>

      {/* BOOKING STATISTICS */}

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
            <p className="text-xs text-muted-foreground">Total Spent</p>

            <p className="mt-2 text-xl font-semibold">
              {formatCurrency(totalSpent)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* BOOKING STATUS */}

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">Pending: {pendingBookings.length}</Badge>

        <Badge variant="secondary">Completed: {completedBookings.length}</Badge>

        <Badge variant="secondary">Cancelled: {cancelledBookings.length}</Badge>
      </div>

      {/* BOOKING LIST */}

      {bookings.length > 0 ? (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <Card key={booking.id}>
              <CardContent className="space-y-4 p-4">
                {/* BOOKING HEADER */}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">
                      Booking #{booking.id}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {booking.booking_date || "N/A"} ·{" "}
                      {booking.booking_time || "N/A"}
                    </p>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>

                <Separator />

                {/* PICKUP AND DROPOFF */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <MapPin className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Pickup Location
                      </p>

                      <p className="break-words text-sm font-medium">
                        {booking.pickup_location || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <MapPin className="size-4 text-muted-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Drop-off Location
                      </p>

                      <p className="break-words text-sm font-medium">
                        {booking.dropoff_location || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* BOOKING DETAILS */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                    <CreditCard className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Payment Method
                      </p>

                      <p className="text-sm font-semibold">
                        {booking.payment_method || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Booking Date
                      </p>

                      <p className="text-sm font-semibold">
                        {booking.booking_date || "N/A"}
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
              This passenger has no booking records.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   MAIN PASSENGER DETAIL PAGE
========================================================= */

export default function PassengerDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  const receivedPassenger = location.state?.passenger;

  if (!receivedPassenger) {
    return (
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/passengers")}
          className="px-0 text-sm"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to Passengers
        </Button>

        <p className="text-sm text-muted-foreground">
          Passenger information is unavailable. Please return to the passenger
          list.
        </p>
      </div>
    );
  }

  // Merge sample defaults with received passenger information.
  const passenger = {
    ...samplePassenger,
    ...receivedPassenger,
  };

  // Use received bookings when available.
  // Otherwise, display the sample bookings.
  const bookings =
    Array.isArray(receivedPassenger.bookings) &&
    receivedPassenger.bookings.length > 0
      ? receivedPassenger.bookings
      : sampleBookings;

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}

      <div className="space-y-1">
        <h3 className="text-lg font-medium tracking-tight">
          Passenger Details
        </h3>

        <p className="text-xs text-muted-foreground">
          View and manage passenger information and booking history.
        </p>
      </div>

      {/* PASSENGER TABS */}

      <Tabs defaultValue="profile" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>

            <TabsTrigger value="booking">
              Bookings ({bookings.length})
            </TabsTrigger>
          </TabsList>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/passengers")}
            className="gap-2"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
        </div>

        <Separator className="my-5" />

        {/* PROFILE TAB */}

        <TabsContent value="profile" className="mt-0">
          <PassengerProfile key={passenger.id} passenger={passenger} />
        </TabsContent>

        {/* BOOKINGS TAB */}

        <TabsContent value="booking" className="mt-0">
          <PassengerBooking bookings={bookings} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
