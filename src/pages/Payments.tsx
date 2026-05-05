import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard, CheckCircle2, Clock, AlertCircle, IndianRupee, Receipt } from "lucide-react";

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle2 }> = {
  completed: { color: "bg-emerald-100 text-emerald-800", icon: CheckCircle2 },
  pending: { color: "bg-amber-100 text-amber-800", icon: Clock },
  failed: { color: "bg-red-100 text-red-800", icon: AlertCircle },
  refunded: { color: "bg-blue-100 text-blue-800", icon: Receipt },
};

const feeTypeLabels: Record<string, string> = {
  tuition: "Tuition Fee",
  exam: "Examination Fee",
  library: "Library Fee",
  hostel: "Hostel Fee",
  transport: "Transport Fee",
  miscellaneous: "Miscellaneous",
};

export default function Payments() {
  const [studentId] = useState<number>(1);

  const { data: payments, isLoading } = trpc.payment.byStudent.useQuery({ studentId });
  const { data: stats } = trpc.payment.stats.useQuery({ studentId });

  const totalFees = 125000; // Example total annual fee
  const paidAmount = stats?.totalPaid || 0;
  const remaining = totalFees - paidAmount;
  const progressPercent = (paidAmount / totalFees) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Fee Payments</h1>
        <p className="text-muted-foreground">Manage your fee payments and receipts</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Paid</p>
                <p className="text-2xl font-bold flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  {paidAmount.toLocaleString()}
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Remaining</p>
                <p className="text-2xl font-bold flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  {remaining.toLocaleString()}
                </p>
              </div>
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{stats?.pending || 0}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Fee Payment Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Annual Fee Progress</span>
              <span className="font-medium">{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Paid: ₹{paidAmount.toLocaleString()}</span>
              <span>Total: ₹{totalFees.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Receipt className="w-4 h-4" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
            </div>
          ) : (
            <div className="space-y-3">
              {(payments || []).map((payment) => {
                const config = statusConfig[payment.status] || statusConfig.pending;
                const Icon = config.icon;
                return (
                  <div key={payment.id} className="flex items-center gap-4 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${payment.status === "completed" ? "bg-emerald-100" : "bg-amber-100"}`}>
                      <Icon className={`w-5 h-5 ${payment.status === "completed" ? "text-emerald-600" : "text-amber-600"}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{feeTypeLabels[payment.feeType] || payment.feeType}</p>
                      <p className="text-xs text-muted-foreground">{payment.transactionId}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold flex items-center gap-0.5 justify-end">
                        <IndianRupee className="w-3 h-3" />
                        {parseFloat(payment.amount).toLocaleString()}
                      </p>
                      <Badge className={config.color} variant="secondary">{payment.status}</Badge>
                    </div>
                  </div>
                );
              })}
              {(!payments || payments.length === 0) && (
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No payment records found</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
