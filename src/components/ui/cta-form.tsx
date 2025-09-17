'use client'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Calendar, Clock, Users } from "lucide-react";
import { useState } from "react";

const CTASection = () => {
  const [meetingData, setMeetingData] = useState({
    name: "",
    email: "",
    company: "",
    timeSlot: "",
    date: "",
  });

  const handleScheduleMeeting = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate server action for scheduling meeting
    console.log("Scheduling meeting with data:", meetingData);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Meeting Scheduled!",
        description: `We've scheduled your demo for ${meetingData.date} at ${meetingData.timeSlot}. Check your email for confirmation.`,
      });

      // Reset form
      setMeetingData({
        name: "",
        email: "",
        company: "",
        timeSlot: "",
        date: "",
      });
    }, 1000);
  };

  const timeSlots = [
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM",
  ];

  // Generate next 7 days for date selection
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      value: date.toISOString().split("T")[0],
      label: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      }),
    };
  });

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* CTA Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join thousands of companies that trust our platform to manage
              their subscriptions. Schedule a personalized demo and see how we
              can help you scale.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-600/20 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Expert Guidance</p>
                  <p className="text-gray-400 text-sm">
                    Dedicated support team
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-blue-600/20 p-2 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Custom Setup</p>
                  <p className="text-gray-400 text-sm">
                    Tailored to your needs
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="bg-green-600/20 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">Quick Integration</p>
                  <p className="text-gray-400 text-sm">Up and running fast</p>
                </div>
              </div>
            </div>
          </div>

          {/* Meeting Scheduler */}
          <Card className="backdrop-blur-lg bg-black/40 border border-gray-700/50 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white flex items-center">
                <Calendar className="h-6 w-6 mr-2 text-purple-400" />
                Schedule Your Demo
              </CardTitle>
              <p className="text-gray-300">
                Book a 30-minute personalized demo with our team
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleScheduleMeeting} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-gray-200">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={meetingData.name}
                      onChange={(e) =>
                        setMeetingData({ ...meetingData, name: e.target.value })
                      }
                      required
                      className="bg-black/20 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-gray-200">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      value={meetingData.email}
                      onChange={(e) =>
                        setMeetingData({
                          ...meetingData,
                          email: e.target.value,
                        })
                      }
                      required
                      className="bg-black/20 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="company" className="text-gray-200">
                    Company Name
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Acme Corp"
                    value={meetingData.company}
                    onChange={(e) =>
                      setMeetingData({
                        ...meetingData,
                        company: e.target.value,
                      })
                    }
                    className="bg-black/20 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-200">Preferred Date *</Label>
                    <Select
                      value={meetingData.date}
                      onValueChange={(value) =>
                        setMeetingData({ ...meetingData, date: value })
                      }
                    >
                      <SelectTrigger className="bg-black/20 border-gray-600 text-white">
                        <SelectValue placeholder="Select date" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableDates.map((date) => (
                          <SelectItem key={date.value} value={date.value}>
                            {date.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-200">Time Slot *</Label>
                    <Select
                      value={meetingData.timeSlot}
                      onValueChange={(value) =>
                        setMeetingData({ ...meetingData, timeSlot: value })
                      }
                    >
                      <SelectTrigger className="bg-black/20 border-gray-600 text-white">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  size="lg"
                >
                  Schedule Demo
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
