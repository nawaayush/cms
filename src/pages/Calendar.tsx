import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarIcon, Clock, MapPin, Filter } from "lucide-react";

const eventTypeColors: Record<string, string> = {
  exam: "bg-red-100 text-red-800 dark:bg-red-900/30",
  holiday: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30",
  activity: "bg-blue-100 text-blue-800 dark:bg-blue-900/30",
  meeting: "bg-violet-100 text-violet-800 dark:bg-violet-900/30",
  deadline: "bg-amber-100 text-amber-800 dark:bg-amber-900/30",
  other: "bg-slate-100 text-slate-800 dark:bg-slate-900/30",
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function CalendarPage() {
  const [filterType, setFilterType] = useState<string>("all");
  const { data: events, isLoading } = trpc.event.list.useQuery();
  const { data: upcomingEvents } = trpc.event.upcoming.useQuery();

  const filteredEvents = filterType === "all"
    ? events
    : (events || []).filter(e => e.eventType === filterType);

  // Group events by month
  const groupedEvents = (filteredEvents || []).reduce((acc, event) => {
    const date = event.startDate ? new Date(event.startDate) : new Date();
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(event);
    return acc;
  }, {} as Record<string, typeof filteredEvents>);

  const sortedKeys = Object.keys(groupedEvents).sort();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Academic Calendar</h1>
          <p className="text-muted-foreground">View all academic events and schedules</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="exam">Exams</SelectItem>
              <SelectItem value="holiday">Holidays</SelectItem>
              <SelectItem value="activity">Activities</SelectItem>
              <SelectItem value="meeting">Meetings</SelectItem>
              <SelectItem value="deadline">Deadlines</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Upcoming Events */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarIcon className="w-4 h-4" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {(upcomingEvents || []).slice(0, 6).map((event) => (
              <div key={event.id} className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm">
                <Badge className={`${eventTypeColors[event.eventType]} mb-2`}>{event.eventType}</Badge>
                <p className="font-medium text-sm">{event.title}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3" />
                  {event.startDate ? new Date(event.startDate).toLocaleDateString() : "TBD"}
                </div>
                {event.location && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {event.location}
                  </div>
                )}
              </div>
            ))}
            {(!upcomingEvents || upcomingEvents.length === 0) && (
              <p className="text-sm text-muted-foreground col-span-3 text-center py-4">No upcoming events</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* All Events Grouped by Month */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="space-y-6">
          {sortedKeys.map((key) => {
            const [year, month] = key.split("-");
            return (
              <Card key={key}>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {monthNames[parseInt(month) - 1]} {year}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {groupedEvents[key].map((event) => (
                      <div key={event.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                        <div className="w-14 h-14 rounded-lg bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center shrink-0">
                          <span className="text-lg font-bold">
                            {event.startDate ? new Date(event.startDate).getDate() : "?"}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {event.startDate ? monthNames[new Date(event.startDate).getMonth()].slice(0, 3) : ""}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{event.title}</p>
                            <Badge className={eventTypeColors[event.eventType]}>{event.eventType}</Badge>
                          </div>
                          {event.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                          )}
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                            {event.startTime && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.startTime}{event.endTime ? ` - ${event.endTime}` : ""}
                              </span>
                            )}
                            {event.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {event.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {sortedKeys.length === 0 && (
            <div className="text-center py-12">
              <CalendarIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No events found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
