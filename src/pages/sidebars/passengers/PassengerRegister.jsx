import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  ShieldCheck,
  Phone,
  LockKeyhole,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

import { Field, FieldSet, FieldLabel } from "@/components/ui/field";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PassengerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "passenger",
    status: "active",
    preferred_payment_method: "cash",
    loyalty_points: 0,
    emergency_contact_name: "",
    emergency_contact_phone: "",
    special_instructions: "",
    password: "",
    c_password: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle payment method changes
  const handlePaymentChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      preferred_payment_method: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.c_password) {
      toast.error("Passwords do not match.");
      return;
    }

    console.log("Passenger Registration:", formData);

    toast.success("Passenger registration successful!");

    // Replace with your Laravel API request.
    navigate("/signIn");
  };

  // Section Header
  const SectionHeader = ({ icon: Icon, title, description }) => (
    <div className="mb-4 flex items-center gap-2.5">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="size-4 text-muted-foreground" />
      </div>

      <div className="min-w-0 space-y-0.5">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );

  // Information Section
  const Section = ({ children, icon, title, description }) => (
    <section className="flex h-full flex-col rounded-xl border p-3">
      <SectionHeader icon={icon} title={title} description={description} />

      {children}
    </section>
  );

  return (
    <div className="relative w-full px-4 md:px-0">
      {/* Back Button */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="absolute right-0 top-0 gap-2"
        onClick={() => navigate("/passengers")}
      >
        <ArrowLeft className="size-4" />
        Back
      </Button>

      {/* Page Header */}
      <div className="mb-4 space-y-1 pr-20">
        <h3 className="text-lg font-medium tracking-tight">
          Passenger Registration
        </h3>

        <p className="text-xs text-muted-foreground">
          Create your passenger account to start using eSakay.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <FieldSet className="space-y-3">
          {/* TWO-COLUMN CATEGORY GRID */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {/* ================================= */}
            {/* PERSONAL INFORMATION */}
            {/* ================================= */}

            <Section
              icon={UserRound}
              title="Personal Information"
              description="Manage the passenger's personal details."
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>

                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">Email Address</FieldLabel>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Field>

                <Field className="sm:col-span-2">
                  <FieldLabel htmlFor="phone">Phone Number</FieldLabel>

                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </Field>
              </div>
            </Section>

            {/* ================================= */}
            {/* ACCOUNT INFORMATION */}
            {/* ================================= */}

            <Section
              icon={ShieldCheck}
              title="Account Information"
              description="Manage passenger account settings and preferences."
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="role">Role</FieldLabel>

                  <Input id="role" value={formData.role} disabled />
                </Field>

                <Field>
                  <FieldLabel htmlFor="status">Account Status</FieldLabel>

                  <Input id="status" value={formData.status} disabled />
                </Field>

                <Field className="sm:col-span-2">
                  <FieldLabel htmlFor="preferred_payment_method">
                    Preferred Payment Method
                  </FieldLabel>

                  <Select
                    value={formData.preferred_payment_method}
                    onValueChange={handlePaymentChange}
                  >
                    <SelectTrigger
                      id="preferred_payment_method"
                      className="w-full"
                    >
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>

                      <SelectItem value="gcash">GCash</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </Section>

            {/* ================================= */}
            {/* EMERGENCY INFORMATION */}
            {/* ================================= */}

            <Section
              icon={Phone}
              title="Emergency Information"
              description="Emergency contact details and additional instructions."
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="emergency_contact_name">
                    Emergency Contact Name
                  </FieldLabel>

                  <Input
                    id="emergency_contact_name"
                    name="emergency_contact_name"
                    placeholder="Enter contact name"
                    value={formData.emergency_contact_name}
                    onChange={handleChange}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="emergency_contact_phone">
                    Emergency Contact Phone
                  </FieldLabel>

                  <Input
                    id="emergency_contact_phone"
                    name="emergency_contact_phone"
                    type="tel"
                    placeholder="Enter contact number"
                    value={formData.emergency_contact_phone}
                    onChange={handleChange}
                  />
                </Field>

                <Field className="sm:col-span-2">
                  <FieldLabel htmlFor="special_instructions">
                    Special Instructions
                  </FieldLabel>

                  <Textarea
                    id="special_instructions"
                    name="special_instructions"
                    placeholder="Enter any special instructions (optional)"
                    value={formData.special_instructions}
                    onChange={handleChange}
                    rows={2}
                  />
                </Field>
              </div>
            </Section>

            {/* ================================= */}
            {/* SECURITY INFORMATION */}
            {/* ================================= */}

            <Section
              icon={LockKeyhole}
              title="Security Information"
              description="Create a secure password for your passenger account."
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-1">
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="c_password">Confirm Password</FieldLabel>

                  <Input
                    id="c_password"
                    name="c_password"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.c_password}
                    onChange={handleChange}
                    required
                  />
                </Field>
              </div>
            </Section>
          </div>

          {/* FORM ACTIONS */}
          <div className="flex justify-end pt-1">
            <Button type="submit">Register</Button>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
