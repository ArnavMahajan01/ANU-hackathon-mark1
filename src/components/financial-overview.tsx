import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, AlertTriangle, Upload } from 'lucide-react';

interface FinancialOverviewProps {
  compact?: boolean;
}

export function FinancialOverview({ compact = false }: FinancialOverviewProps) {
  const expenses = [
    { category: "SaaS Subscriptions", amount: 24500, prediction: 26000, trend: "up" },
    { category: "Cloud Infrastructure", amount: 18200, prediction: 19500, trend: "up" },
    { category: "Marketing", amount: 12000, prediction: 15000, trend: "up" },
    { category: "Office Supplies", amount: 3500, prediction: 3200, trend: "down" },
  ];

  const recentInvoices = [
    { vendor: "AWS", amount: 4560, date: "2024-03-10", status: "processed" },
    { vendor: "Slack", amount: 2400, date: "2024-03-09", status: "processed" },
    { vendor: "Figma", amount: 1200, date: "2024-03-08", status: "pending" },
  ];

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" />
            Financial Twin
          </CardTitle>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload Invoice
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-lg text-green-600">₹1.2M</p>
                <p className="text-xs text-muted-foreground">Monthly Revenue</p>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <p className="text-lg text-red-600">₹85K</p>
                <p className="text-xs text-muted-foreground">Monthly Burn</p>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Runway Health</span>
                <span>18 months</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>

            <div className="space-y-2">
              <p className="text-sm">Recent Invoices</p>
              {recentInvoices.slice(0, 2).map((invoice, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2 bg-muted rounded">
                  <span>{invoice.vendor}</span>
                  <span>₹{invoice.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl flex items-center gap-3">
            <DollarSign className="w-8 h-8 text-primary" />
            Financial Digital Twin
          </h2>
          <p className="text-muted-foreground mt-1">
            AI-powered financial forecasting and expense tracking
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Upload Invoices
          </Button>
          <Button>Generate Report</Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl text-green-600">₹12.4L</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-xs text-green-600 mt-2">+15% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Burn</p>
                <p className="text-2xl text-red-600">₹8.5L</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
            <p className="text-xs text-red-600 mt-2">+8% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cash Runway</p>
                <p className="text-2xl">18 months</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
            <p className="text-xs text-orange-600 mt-2">Consider fundraising</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Invoices</p>
                <p className="text-2xl">7</p>
              </div>
              <CreditCard className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-xs text-blue-600 mt-2">₹23,400 total value</p>
          </CardContent>
        </Card>
      </div>

      {/* Expense Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Expense Predictions (Next 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenses.map((expense, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm">{expense.category}</p>
                    <p className="text-xs text-muted-foreground">
                      Current: ₹{expense.amount.toLocaleString()} • 
                      Predicted: ₹{expense.prediction.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {expense.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-red-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-green-500" />
                    )}
                    <Badge variant={expense.trend === 'up' ? 'destructive' : 'default'}>
                      {expense.trend === 'up' ? '+' : '-'}
                      {Math.abs(((expense.prediction - expense.amount) / expense.amount * 100)).toFixed(1)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Invoice Processing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentInvoices.map((invoice, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="text-sm">{invoice.vendor}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">₹{invoice.amount.toLocaleString()}</p>
                    <Badge variant={invoice.status === 'processed' ? 'default' : 'secondary'}>
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-4">
                <Upload className="w-4 h-4 mr-2" />
                Upload New Invoice
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}