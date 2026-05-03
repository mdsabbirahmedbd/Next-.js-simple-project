"use client";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { createConnect } from "@/action";

const Contact_form = () => {
  const [isSubmited, setIsSubmited] = useState(false);
  const [message, setMessage] = useState("");

  const onsubmit = async (formData) => {
    try {
      setIsSubmited(true);
      setMessage("");
      const result = await createConnect(formData);
      if (result.success) {
        setMessage("Contact created success fully");
        const form = document.getElementById("contact-form");
        form.reset();
      } else {
        setMessage(result.message);
      }
      setIsSubmited(false);
    } catch (error) {
      setMessage("Try Again");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center my-10">
      <Card className="w-full max-w-1/2">
        <CardHeader>
          <CardTitle className="text-center">Contact Form</CardTitle>
          <p
            className={`${message.includes("success") ? "bg-green-50 text-green-500" : "bg-red-50 text-red-5000"}`}
          >
            {" "}
            {message}{" "}
          </p>
        </CardHeader>

        <CardContent>
          <form id="contact-form" className="space-y-5" action={onsubmit}>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                name="name"
                required
                disabled={isSubmited}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                required
                disabled={isSubmited}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                type="text"
                name="subject"
                required
                disabled={isSubmited}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                required
                disabled={isSubmited}
              />
            </div>

            <Button type="submit" className="w-full">
              {isSubmited ? "Pending..." : "Submit"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Contact_form;
