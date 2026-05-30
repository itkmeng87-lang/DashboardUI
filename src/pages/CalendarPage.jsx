import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function CalendarPage() {
  const events = [
    {
      title: "Meeting",
      start: new Date(2026, 4, 5, 10, 0),
      end: new Date(2026, 4, 5, 11, 0),
    },
    {
      title: "Study",
      start: new Date(2026, 4, 6, 14, 0), 
      end: new Date(2026, 4, 6, 16, 0),
    },
  ];

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Calendar</h1>

      <div className="bg-white p-4 rounded-xl shadow h-[70vh]">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: "100%" }}
        />
      </div>
    </div>
  );
}