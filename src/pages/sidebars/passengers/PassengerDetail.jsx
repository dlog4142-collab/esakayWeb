import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ArrowLeft, UserRound } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Reusable Input Field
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
        className="h-9 text-[11px]"
      />
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium break-words">{value || "N/A"}</p>
    </div>
  );
}

// Passenger Profile
function PassengerProfile({ passenger }) {
  const [formData, setFormData] = useState({
    name: passenger.name || "",
    email: passenger.email || "",
    phone: passenger.phone || "",
    role: passenger.role || "",
    status: passenger.status || "",
    preferred_payment_method: passenger.preferred_payment_method || "",
    loyalty_points: passenger.loyalty_points ?? 0,
    emergency_contact_name: passenger.emergency_contact_name || "",
    emergency_contact_phone: passenger.emergency_contact_phone || "",
    special_instructions: passenger.special_instructions || "",
  });

  const initials = (passenger.name || "P")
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
      [name]: value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    console.log("UPDATED PASSENGER:", {
      id: passenger.id,
      ...formData,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* LEFT PROFILE SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="rounded-md border bg-card p-5 space-y-5">
          {/* Avatar */}
          <div className="flex flex-col items-center text-center space-y-3">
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
              {formData.role || "Passenger"}
            </Badge>
          </div>

          <Separator />

          {/* Statistics */}
          <div className="grid grid-cols-2 divide-x">
            <div className="text-center space-y-1 px-2">
              <p className="text-lg font-semibold">
                {formData.loyalty_points || 0}
              </p>

              <p className="text-xs text-muted-foreground">Loyalty Points</p>
            </div>

            <div className="text-center space-y-1 px-2">
              <p className="text-sm font-semibold capitalize">
                {formData.status || "N/A"}
              </p>

              <p className="text-xs text-muted-foreground">Account Status</p>
            </div>
          </div>

          <Separator />

          {/* Profile Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-md bg-primary/10 px-3 py-2.5 text-primary">
              <UserRound className="size-4" />

              <span className="text-xs font-medium">Passenger Profile</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT INFORMATION PANEL */}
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
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section>
            <div className="border-y px-4 py-3">
              <h3 className="text-xs font-semibold">Account Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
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
          </section>

          {/* EMERGENCY INFORMATION */}
          <section>
            <div className="border-y px-4 py-3">
              <h3 className="text-xs font-semibold">Emergency Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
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
          </section>

          {/* UPDATE BUTTON */}
          <div className="flex justify-end gap-2 border-t p-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="p-4"
              onClick={() =>
                setFormData({
                  name: passenger.name || "",
                  email: passenger.email || "",
                  phone: passenger.phone || "",
                  role: passenger.role || "",
                  status: passenger.status || "",
                  preferred_payment_method:
                    passenger.preferred_payment_method || "",
                  loyalty_points: passenger.loyalty_points ?? 0,
                  emergency_contact_name:
                    passenger.emergency_contact_name || "",
                  emergency_contact_phone:
                    passenger.emergency_contact_phone || "",
                  special_instructions: passenger.special_instructions || "",
                })
              }
            >
              Reset
            </Button>

            <Button type="submit" size="sm" className="p-4">
              Update
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Example Booking Data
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

// Passenger Booking History
function PassengerBooking({ bookings = sampleBookings }) {
  if (!bookings.length) {
    return (
      <div className="flex items-center justify-center border border-dashed rounded-md py-5">
        <p className="text-xs text-muted-foreground">
          No booking records found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="space-y-1 mb-5">
        <h3 className="text-lg font-medium tracking-tight">Bookings History</h3>

        <p className="text-xs text-muted-foreground">
          View passenger's past rides, deliveries, and trip receipts.
        </p>
      </div>

      {bookings.map((booking) => (
        <div key={booking.id} className="border rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Booking #{booking.id}</p>

              <p className="text-xs text-muted-foreground">
                {booking.booking_date} · {booking.booking_time}
              </p>
            </div>

            <Badge
              variant="secondary"
              className="text-xs font-normal capitalize"
            >
              {booking.status}
            </Badge>
          </div>

          <Separator />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem
              label="Pickup Location"
              value={booking.pickup_location}
              onChange={() => {}}
            />

            <DetailItem
              label="Drop-off Location"
              value={booking.dropoff_location}
            />

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Fare</p>
              <p className="text-sm font-medium">₱{booking.fare.toFixed(2)}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Payment Method</p>
              <p className="text-sm font-medium">{booking.payment_method}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Main Passenger Detail Page
export default function PassengerDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  const passenger = location.state?.passenger;

  if (!passenger) {
    return (
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/passengers")}
          className="px-0 text-sm"
        >
          <ArrowLeft className="size-4 mr-2" />
          Back to Passengers
        </Button>

        <p className="text-sm text-muted-foreground">
          Passenger information is unavailable. Please return to the passenger
          list.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-sm">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-7">
        <div className="space-y-1">
          <h3 className="text-lg font-medium tracking-tight">
            Passenger Information
          </h3>

          <p className="text-xs text-muted-foreground">
            View and manage passenger profile and booking history.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/passengers")}
          className="gap-2"
        >
          <ArrowLeft className="size-4" />
        </Button>
      </div>

      {/* PASSENGER TABS */}
      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>

          <TabsTrigger value="booking">
            Booking ({sampleBookings.length})
          </TabsTrigger>
        </TabsList>

        <Separator className="my-3" />

        <TabsContent value="profile" className="pt-3">
          <PassengerProfile passenger={passenger} />
        </TabsContent>

        <TabsContent value="booking" className="pt-3">
          <PassengerBooking />
        </TabsContent>
      </Tabs>
    </div>
  );
}
