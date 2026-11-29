import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";

export default function SignInPage() {
  const navigate = useNavigate();

  const [emailVal, setEmailVal] = useState("admin@example.com");
  const [passwordVal, setPasswordVal] = useState("admin");

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      await authApi.login({
        email: emailVal,
        password: passwordVal,
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Response:", error.response?.data);
    }

    console.groupEnd();
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    navigate("/signUp");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Esakay</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={emailVal}
                  onChange={(e) => setEmailVal(e.target.value)}
                  placeholder="m@example.com"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={passwordVal}
                  onChange={(e) => setPasswordVal(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Login
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a
              href="/signUp"
              className="underline underline-offset-3"
              onClick={async (e) => {
                await handleSignUp(e);
              }}
            >
              Sign Up
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
