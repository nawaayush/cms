import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Megaphone, Eye, Calendar, AlertTriangle, Info } from "lucide-react";

const priorityConfig: Record<string, { color: string; icon: typeof Info }> = {
  high: { color: "bg-red-100 text-red-800 dark:bg-red-900/30", icon: AlertTriangle },
  medium: { color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30", icon: Info },
  low: { color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30", icon: Info },
};

const categoryLabels: Record<string, string> = {
  general: "General",
  academic: "Academic",
  exam: "Examination",
  placement: "Placement",
  sports: "Sports",
  cultural: "Cultural",
  urgent: "Urgent",
};

export default function Announcements() {
  const [category, setCategory] = useState<string>("all");
  const { data: allAnnouncements } = trpc.announcement.list.useQuery();
  const { data: categoryAnnouncements } = trpc.announcement.byCategory.useQuery(
    { category },
    { enabled: category !== "all" }
  );

  const viewMutation = trpc.announcement.view.useMutation();

  const announcements = category === "all" ? allAnnouncements : categoryAnnouncements;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Announcements</h1>
          <p className="text-muted-foreground">Stay updated with the latest notices</p>
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="general">General</SelectItem>
            <SelectItem value="academic">Academic</SelectItem>
            <SelectItem value="exam">Examination</SelectItem>
            <SelectItem value="placement">Placement</SelectItem>
            <SelectItem value="urgent">Urgent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {(announcements || []).map((ann) => {
          const config = priorityConfig[ann.priority] || priorityConfig.medium;
          const Icon = config.icon;
          return (
            <Card key={ann.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${ann.priority === "high" ? "bg-red-100" : ann.priority === "medium" ? "bg-amber-100" : "bg-blue-100"}`}>
                    <Icon className={`w-5 h-5 ${ann.priority === "high" ? "text-red-600" : ann.priority === "medium" ? "text-amber-600" : "text-blue-600"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold">{ann.title}</h3>
                      <Badge className={config.color}>{ann.priority}</Badge>
                      <Badge variant="outline">{categoryLabels[ann.category] || ann.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{ann.content}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {ann.createdAt ? new Date(ann.createdAt).toLocaleDateString() : ""}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {ann.viewCount} views
                      </span>
                      {ann.year && ann.year !== "ALL" && (
                        <Badge variant="outline" className="text-xs">Year {ann.year}</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {(!announcements || announcements.length === 0) && (
          <div className="text-center py-12">
            <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No announcements found</p>
          </div>
        )}
      </div>
    </div>
  );
}
