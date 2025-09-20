import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Package, AlertCircle, CheckCircle, Clock, ShoppingCart } from 'lucide-react';

interface OperationsTrackerProps {
  compact?: boolean;
}

export function OperationsTracker({ compact = false }: OperationsTrackerProps) {
  const inventory = [
    { item: "AWS Credits", current: 2500, threshold: 1000, unit: "USD", status: "healthy" },
    { item: "Slack Licenses", current: 8, threshold: 5, unit: "seats", status: "low" },
    { item: "Figma Seats", current: 3, threshold: 2, unit: "seats", status: "healthy" },
    { item: "Office Supplies", current: 15, threshold: 10, unit: "items", status: "critical" },
  ];

  const recommendations = [
    {
      type: "cost-saving",
      title: "Switch to DigitalOcean",
      description: "Save 30% on cloud costs compared to AWS",
      savings: "₹15,000/month",
      effort: "Medium"
    },
    {
      type: "efficiency",
      title: "Notion for Team Wiki",
      description: "Replace multiple tools with unified workspace",
      savings: "₹5,000/month",
      effort: "Low"
    },
    {
      type: "scaling",
      title: "Bulk Purchase Office Supplies",
      description: "15% discount on quarterly orders",
      savings: "₹2,500/quarter",
      effort: "Low"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="w-4 h-4" />;
      case 'low': return <Clock className="w-4 h-4" />;
      case 'critical': return <AlertCircle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            Operations
          </CardTitle>
          <Button variant="outline" size="sm">View All</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 mx-auto mb-1" />
                <p className="text-xs">2 Critical Items</p>
              </div>
              <div className="text-center p-2 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <p className="text-xs">3 Recommendations</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {inventory.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2 border rounded">
                  <span>{item.item}</span>
                  <Badge className={getStatusColor(item.status)} variant="secondary">
                    {item.status}
                  </Badge>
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
            <Package className="w-8 h-8 text-primary" />
            Operations & Inventory Tracker
          </h2>
          <p className="text-muted-foreground mt-1">
            Smart tracking and recommendations for your startup resources
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Add Item</Button>
          <Button>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Auto-Purchase
          </Button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-lg">6 Items</p>
                <p className="text-sm text-muted-foreground">Healthy stock</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-yellow-600" />
              <div>
                <p className="text-lg">3 Items</p>
                <p className="text-sm text-muted-foreground">Running low</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <div>
                <p className="text-lg">2 Items</p>
                <p className="text-sm text-muted-foreground">Critical level</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-lg">₹45K</p>
                <p className="text-sm text-muted-foreground">Monthly savings</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Current Inventory Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {inventory.map((item, idx) => (
                <div key={idx} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm">{item.item}</h4>
                      <Badge className={getStatusColor(item.status)} variant="secondary">
                        {getStatusIcon(item.status)}
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.current} {item.unit}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Stock Level</span>
                      <span>{item.current} / {item.threshold + 50} {item.unit}</span>
                    </div>
                    <Progress 
                      value={(item.current / (item.threshold + 50)) * 100} 
                      className="h-2"
                    />
                    <p className="text-xs text-muted-foreground">
                      Threshold: {item.threshold} {item.unit}
                    </p>
                  </div>
                  
                  {item.status === 'critical' && (
                    <Button size="sm" className="w-full mt-3">
                      Order Now
                    </Button>
                  )}
                  {item.status === 'low' && (
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      Schedule Order
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Smart Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm">{rec.title}</h4>
                    <Badge variant="outline">{rec.effort} effort</Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-3">
                    {rec.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-green-600">Save {rec.savings}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Learn More</Button>
                      <Button size="sm">Implement</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}