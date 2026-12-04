import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PassengerRegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferred_payment_method: "cash",
    emergency_contact_name: "",
    emergency_contact_phone: "",
    special_instructions: "",
    password: "",
    c_password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaymentChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      preferred_payment_method: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.c_password) {
      toast.error("Passwords do not match.");
      return;
    }

    console.log("Passenger Registration:", formData);

    toast.success("Passenger registration successful!");

    // Replace this placeholder with your API registration request.
    navigate("/signIn");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="relative w-full max-w-3xl">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4"
          onClick={() => navigate("/signIn")}
        >
          <X className="size-4" />
        </Button>

        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold">
            Passenger Registration
          </CardTitle>

          <CardDescription>
            Create your passenger account to start using eSakay.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldSet>
              <FieldGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Full Name */}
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

                {/* Email */}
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

                {/* Phone */}
                <Field>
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

                {/* Preferred Payment Method */}
                <Field>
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

                {/* Emergency Contact Name */}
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

                {/* Emergency Contact Phone */}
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

                {/* Special Instructions */}
                <Field className="md:col-span-2">
                  <FieldLabel htmlFor="special_instructions">
                    Special Instructions
                  </FieldLabel>
                  <Textarea
                    id="special_instructions"
                    name="special_instructions"
                    placeholder="Enter any special instructions (optional)"
                    value={formData.special_instructions}
                    onChange={handleChange}
                    rows={3}
                  />
                </Field>

                {/* Password */}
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

                {/* Confirm Password */}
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
              </FieldGroup>

              <Button type="submit" className="mt-6 w-full">
                Register as Passenger
              </Button>
            </FieldSet>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
