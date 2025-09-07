"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your events and track your activity
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Total Events", value: "12", change: "+2 this month" },
            {
              title: "Attendees",
              value: "1,234",
              change: "+15% from last month",
            },
            {
              title: "Revenue",
              value: "$5,678",
              change: "+8% from last month",
            },
            { title: "Active Events", value: "3", change: "2 ending soon" },
          ].map((stat, i) => (
            <div key={i} className="bg-card border rounded-lg p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs Section */}
        <div className="bg-card border rounded-lg p-6">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="flex flex-wrap gap-2">
              <TabsTrigger value="all">All Events</TabsTrigger>
              <TabsTrigger value="my-events">My Events</TabsTrigger>
              <TabsTrigger value="users">Registered Users</TabsTrigger>
            </TabsList>

            {/* All Events */}
            <TabsContent value="all" className="mt-6 space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-4 border rounded-lg flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-medium">Event {i}</h4>
                    <p className="text-sm text-muted-foreground">
                      Dec {15 + i}, 2024
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">Active</span>
                </div>
              ))}
            </TabsContent>

            {/* My Events */}
            <TabsContent value="my-events" className="mt-6 space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="p-4 border rounded-lg flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-medium">My Event {i}</h4>
                    <p className="text-sm text-muted-foreground">
                      Jan {10 + i}, 2025
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Registered Users */}
            <TabsContent value="users" className="mt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      name: "Alice Johnson",
                      email: "alice@example.com",
                      status: "Pending",
                    },
                    {
                      name: "Bob Smith",
                      email: "bob@example.com",
                      status: "Accepted",
                    },
                    {
                      name: "Charlie Brown",
                      email: "charlie@example.com",
                      status: "Rejected",
                    },
                  ].map((user, i) => (
                    <TableRow key={i}>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.status}</TableCell>
                      <TableCell className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Accept
                        </Button>
                        <Button variant="destructive" size="sm">
                          Reject
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
