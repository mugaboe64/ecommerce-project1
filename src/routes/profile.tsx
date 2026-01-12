import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionTitle } from "@/components/ui/section-header";
import { useAuth } from "@/lib/hooks/use-auth";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { LogOutIcon, UserIcon } from "lucide-react";

export const Route = createFileRoute("/profile")({
  beforeLoad: ({ context, location }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/sign-in",
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: Profile,
});

function Profile() {
  const { user, logout } = useAuth();

  if (!user) return null; // Should be handled by beforeLoad, but safe check

  return (
    <div className="page-container">
      <div className="flex items-center justify-between">
        <SectionTitle>Profile</SectionTitle>
        <Button
          variant="destructive"
          size="sm"
          className="gap-2"
          onClick={logout}
        >
          <LogOutIcon className="size-4" />
          Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 lg:col-span-3">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto size-12 rounded-full bg-muted flex items-center justify-center mb-4 overflow-hidden">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="size-6 text-muted-foreground" />
                )}
              </div>
              <CardTitle>
                {user.firstName} {user.lastName}
              </CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="justify-start gap-2">
                  <UserIcon className="size-4" /> Account Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-8 lg:col-span-9 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>
                Update your personal information.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input
                    id="firstName"
                    defaultValue={user.firstName}
                    disabled
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" defaultValue={user.lastName} disabled />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue={user.email} disabled />
              </div>
              <Button disabled>Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
