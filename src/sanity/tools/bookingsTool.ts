import { CalendarCheck2 } from "lucide-react";
import { definePlugin } from "sanity";
import { BookingsManager } from "../components/BookingsManager";

export const bookingsPlugin = definePlugin({
  name: "durai-bookings-tool",
  tools: [
    {
      name: "bookings",
      title: "Bookings",
      icon: CalendarCheck2,
      component: BookingsManager,
    },
  ],
});
