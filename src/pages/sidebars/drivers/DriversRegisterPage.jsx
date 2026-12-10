import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  ShieldCheck,
  CarFront,
  IdCard,
  LockKeyhole,
  ImagePlus,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldSet, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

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

const Section = ({ children, icon, title, description }) => (
  <section className="flex flex-col rounded-xl border p-3">
    <SectionHeader icon={icon} title={title} description={description} />
    {children}
  </section>
);

export default function DriversRegisterPage() {
  const navigate = useNavigate();

  const initialFormData = {
    name: "",
    email: "",
    phone: "",
    role: "driver",
    status: "active",
    verification_status: "pending",
    availability_status: "offline",
    license_number: "",
    license_expiry: "",
    vehicle_type: "",
    seaters: "",
    brand: "",
    model: "",
    plate_number: "",
    color: "",
    password: "",
    c_password: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [vehicleImages, setVehicleImages] = useState([]);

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

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    setVehicleImages((prev) => [...prev, ...files]);

    e.target.value = "";
  };

  const removeImage = (index) => {
    setVehicleImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.c_password) {
      toast.error("Passwords do not match.");
      return;
    }

    console.log({
      ...formData,
      vehicle_images: vehicleImages,
    });

    toast.success("Driver registration form data is ready.");
  };

  return (
    <div className="relative w-full px-4 md:px-0">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="absolute right-0 top-0 gap-2"
        onClick={() => navigate("/drivers")}
      >
        <ArrowLeft className="size-4" />
        Back
      </Button>

      <div className="mb-4 space-y-1 pr-20">
        <h3 className="text-lg font-medium tracking-tight">
          Driver Registration
        </h3>

        <p className="text-xs text-muted-foreground">
          Register a new driver and add their vehicle information.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <FieldSet className="space-y-3">
          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Section
                icon={UserRound}
                title="Personal Information"
                description="Enter the driver's personal details."
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="name">Full Name</FieldLabel>

                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter full name"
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
                      placeholder="Enter email address"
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
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </Field>
                </div>
              </Section>

              <Section
                icon={ShieldCheck}
                title="Account Information"
                description="Configure the driver's account settings."
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="role">Role</FieldLabel>

                    <Input id="role" value="Driver" disabled />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="status">Account Status</FieldLabel>

                    <Select
                      value={formData.status}
                      onValueChange={(value) =>
                        handleSelectChange("status", value)
                      }
                    >
                      <SelectTrigger id="status" className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="verification_status">
                      Verification Status
                    </FieldLabel>

                    <Select
                      value={formData.verification_status}
                      onValueChange={(value) =>
                        handleSelectChange("verification_status", value)
                      }
                    >
                      <SelectTrigger
                        id="verification_status"
                        className="w-full"
                      >
                        <SelectValue placeholder="Select verification" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="verified">Verified</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="availability_status">
                      Availability Status
                    </FieldLabel>

                    <Select
                      value={formData.availability_status}
                      onValueChange={(value) =>
                        handleSelectChange("availability_status", value)
                      }
                    >
                      <SelectTrigger
                        id="availability_status"
                        className="w-full"
                      >
                        <SelectValue placeholder="Select availability" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="offline">Offline</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="busy">Busy</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </Section>

              <Section
                icon={IdCard}
                title="Driver Information"
                description="Enter the driver's license details."
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="license_number">
                      License Number
                    </FieldLabel>

                    <Input
                      id="license_number"
                      name="license_number"
                      placeholder="Enter license number"
                      value={formData.license_number}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="license_expiry">
                      License Expiry
                    </FieldLabel>

                    <Input
                      id="license_expiry"
                      name="license_expiry"
                      type="date"
                      value={formData.license_expiry}
                      onChange={handleChange}
                      required
                    />
                  </Field>
                </div>
              </Section>

              <Section
                icon={LockKeyhole}
                title="Security Information"
                description="Create a secure password for the driver's account."
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>

                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="c_password">
                      Confirm Password
                    </FieldLabel>

                    <Input
                      id="c_password"
                      name="c_password"
                      type="password"
                      placeholder="Confirm password"
                      value={formData.c_password}
                      onChange={handleChange}
                      required
                    />
                  </Field>
                </div>
              </Section>
            </div>

            <div>
              <Section
                icon={CarFront}
                title="Vehicle Information"
                description="Enter the vehicle's registration and details."
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="vehicle_type">Vehicle Type</FieldLabel>

                    <Input
                      id="vehicle_type"
                      name="vehicle_type"
                      placeholder="Enter vehicle type"
                      value={formData.vehicle_type}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="seaters">Number of Seaters</FieldLabel>

                    <Input
                      id="seaters"
                      name="seaters"
                      type="number"
                      min="1"
                      placeholder="Enter seat capacity"
                      value={formData.seaters}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="brand">Brand</FieldLabel>

                    <Input
                      id="brand"
                      name="brand"
                      placeholder="Enter vehicle brand"
                      value={formData.brand}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="model">Model</FieldLabel>

                    <Input
                      id="model"
                      name="model"
                      placeholder="Enter vehicle model"
                      value={formData.model}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="plate_number">Plate Number</FieldLabel>

                    <Input
                      id="plate_number"
                      name="plate_number"
                      placeholder="Enter plate number"
                      value={formData.plate_number}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="color">Vehicle Color</FieldLabel>

                    <Input
                      id="color"
                      name="color"
                      placeholder="Enter vehicle color"
                      value={formData.color}
                      onChange={handleChange}
                      required
                    />
                  </Field>

                  <Field className="sm:col-span-2">
                    <FieldLabel htmlFor="vehicle_images">
                      Vehicle Images
                    </FieldLabel>

                    <label
                      htmlFor="vehicle_images"
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed p-5 text-sm text-muted-foreground transition-colors hover:bg-muted/50"
                    >
                      <ImagePlus className="size-4" />
                      Upload vehicle images
                    </label>

                    <Input
                      id="vehicle_images"
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleImageChange}
                    />

                    {vehicleImages.length > 0 && (
                      <div className="mt-2 space-y-2">
                        {vehicleImages.map((image, index) => (
                          <div
                            key={`${image.name}-${index}`}
                            className="flex items-center justify-between rounded-md border px-3 py-2"
                          >
                            <span className="truncate text-xs">
                              {image.name}
                            </span>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="size-7 shrink-0"
                              onClick={() => removeImage(index)}
                            >
                              <X className="size-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </Field>
                </div>
              </Section>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button type="submit">Register Driver</Button>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
