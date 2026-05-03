import { getContactStats } from "@/action";
import React from "react";
import { Card, CardContent } from "./ui/card";

const Contact_stats = async () => {
  const stats = await getContactStats();
  const data = [
    { title: "Total", value: stats.total },
    { title: "New", value: stats.newcount },
    { title: "Read", value: stats.readCount },
    { title: "Replied", value: stats.repliedCount },
  ];


  return (
     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      {data.map((item) => (
        <Card key={item.title}>
          <CardContent className="p-4 text-center">
            <h2 className="text-sm text-muted-foreground">
              {item.title}
            </h2>
            <p className="text-2xl font-bold">
              {item.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
};

export default Contact_stats;
