import { useLocation, useNavigate } from "react-router-dom";
import { Pencil, ArrowLeft } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1 ">
      <p className=" text-muted-foreground">{label}</p>
      <p className="">{value ?? "N/A"}</p>
    </div>
  );
}

function PassengerProfile({ passenger }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-5">
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium tracking-tight">
              Passenger Profile
            </h3>
          </div>

          <p className="text-xs text-muted-foreground">
            View your past rides, deliveries, and trip receipts.
          </p>
        </div>
      </div>
      <section className="">
        <h3 className="text-sm">Personal Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <DetailItem label="Full Name" value={passenger.name} />
          <DetailItem label="Email Address" value={passenger.email} />
          <DetailItem label="Phone Number" value={passenger.phone} />
        </div>
      </section>

      <Separator />

      <section className="space-y-4">
        <h3 className="text-sm ">Account Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <DetailItem label="Role" value={passenger.role} />

          <div className="space-y-1">
            <p className="text-muted-foreground">Status</p>
            <Badge variant="secondary" className="text-sm font-normal">
              {passenger.status || "N/A"}
            </Badge>
          </div>

          <DetailItem
            label="Preferred Payment"
            value={passenger.preferred_payment_method}
          />

          <DetailItem label="Loyalty Points" value={passenger.loyalty_points} />
        </div>
      </section>

      <Separator />

      <section className="space-y-4">
        <h3 className="text-sm font-medium">Emergency Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <DetailItem
            label="Emergency Contact Name"
            value={passenger.emergency_contact_name}
          />

          <DetailItem
            label="Emergency Contact Phone"
            value={passenger.emergency_contact_phone}
          />

          <div className="sm:col-span-2">
            <DetailItem
              label="Special Instructions"
              value={passenger.special_instructions}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// Example booking data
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

function PassengerBooking({ bookings = sampleBookings }) {
  if (!bookings.length) {
    return (
      <div className="flex items-center justify-center border border-dashed rounded-md py-5 text-sm">
        <p className="text-sm text-muted-foreground">
          No booking records found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1 text-xs">
      {/* header */}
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

      {bookings.map((booking) => (
        <div key={booking.id} className="border rounded-md p-4 space-y-1">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-medium">Booking #{booking.id}</p>
              <p className=" text-muted-foreground">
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
            />

            <DetailItem
              label="Drop-off Location"
              value={booking.dropoff_location}
            />

            <DetailItem label="Fare" value={`₱${booking.fare.toFixed(2)}`} />

            <DetailItem label="Payment Method" value={booking.payment_method} />
          </div>
        </div>
      ))}
    </div>
  );
}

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
      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium tracking-tight">
              Passenger Informations
            </h3>
          </div>

          <p className="text-xs text-muted-foreground">
            View passenger profile and booking history.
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
      {/* Passenger Tabs */}
      <Tabs defaultValue="profile" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="booking">
              Booking ({sampleBookings.length})
            </TabsTrigger>
          </TabsList>
        </div>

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
