import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Zap, TrendingUp, TrendingDown, DollarSign, Users, Calendar } from 'lucide-react';

export function WhatIfSimulator() {
  const [scenario, setScenario] = useState({
    newHires: [2],
    marketingSpend: [150000],
    revenueGrowth: [25],
    timeframe: "6"
  });

  const [results, setResults] = useState({
    burnRate: 125000,
    runway: 14,
    revenue: 1800000,
    employees: 12,
    cashNeeded: 750000
  });

  const scenarios = [
    { id: 'hiring', name: 'Team Expansion', icon: Users },
    { id: 'marketing', name: 'Marketing Boost', icon: TrendingUp },
    { id: 'revenue', name: 'Revenue Growth', icon: DollarSign },
    { id: 'funding', name: 'Funding Round', icon: Zap }
  ];

  const runSimulation = () => {
    // Mock calculation - in real app this would call backend ML model
    const newBurnRate = 85000 + (scenario.newHires[0] * 25000) + (scenario.marketingSpend[0] / 12);
    const newRevenue = results.revenue * (1 + (scenario.revenueGrowth[0] / 100));
    const newRunway = Math.floor(1500000 / newBurnRate);
    
    setResults({
      burnRate: Math.floor(newBurnRate),
      runway: newRunway,
      revenue: Math.floor(newRevenue),
      employees: 10 + scenario.newHires[0],
      cashNeeded: Math.floor(newBurnRate * parseInt(scenario.timeframe))
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl flex items-center gap-3">
            <Zap className="w-8 h-8 text-primary" />
            What-If Scenario Simulator
          </h2>
          <p className="text-muted-foreground mt-1">
            Model different business scenarios and predict their financial impact
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Save Scenario</Button>
          <Button onClick={runSimulation}>Run Simulation</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Scenario Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Scenario Templates */}
            <div>
              <Label className="text-sm">Quick Scenarios</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {scenarios.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button key={item.id} variant="outline" size="sm" className="justify-start">
                      <Icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Hiring */}
            <div className="space-y-3">
              <Label>New Hires</Label>
              <div className="space-y-2">
                <Slider
                  value={scenario.newHires}
                  onValueChange={(value) => setScenario(prev => ({ ...prev, newHires: value }))}
                  max={10}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>0 people</span>
                  <span className="text-foreground">{scenario.newHires[0]} people</span>
                  <span>10 people</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                Avg. cost: ₹25,000/month per hire
              </div>
            </div>

            {/* Marketing Spend */}
            <div className="space-y-3">
              <Label>Additional Marketing Spend (Annual)</Label>
              <div className="space-y-2">
                <Slider
                  value={scenario.marketingSpend}
                  onValueChange={(value) => setScenario(prev => ({ ...prev, marketingSpend: value }))}
                  max={500000}
                  min={0}
                  step={25000}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>₹0</span>
                  <span className="text-foreground">₹{scenario.marketingSpend[0].toLocaleString()}</span>
                  <span>₹5L</span>
                </div>
              </div>
            </div>

            {/* Revenue Growth */}
            <div className="space-y-3">
              <Label>Expected Revenue Growth (%)</Label>
              <div className="space-y-2">
                <Slider
                  value={scenario.revenueGrowth}
                  onValueChange={(value) => setScenario(prev => ({ ...prev, revenueGrowth: value }))}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>0%</span>
                  <span className="text-foreground">{scenario.revenueGrowth[0]}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Timeframe */}
            <div className="space-y-3">
              <Label>Simulation Timeframe</Label>
              <Select value={scenario.timeframe} onValueChange={(value) => setScenario(prev => ({ ...prev, timeframe: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 months</SelectItem>
                  <SelectItem value="6">6 months</SelectItem>
                  <SelectItem value="12">12 months</SelectItem>
                  <SelectItem value="18">18 months</SelectItem>
                  <SelectItem value="24">24 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Projected Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-muted-foreground">Monthly Burn</span>
                </div>
                <p className="text-xl">₹{results.burnRate.toLocaleString()}</p>
                <p className="text-xs text-red-600">+47% from current</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-muted-foreground">Cash Runway</span>
                </div>
                <p className="text-xl">{results.runway} months</p>
                <p className="text-xs text-orange-600">-4 months from current</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-muted-foreground">Annual Revenue</span>
                </div>
                <p className="text-xl">₹{(results.revenue / 100000).toFixed(1)}L</p>
                <p className="text-xs text-green-600">+{scenario.revenueGrowth[0]}% growth</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-muted-foreground">Team Size</span>
                </div>
                <p className="text-xl">{results.employees} people</p>
                <p className="text-xs text-blue-600">+{scenario.newHires[0]} new hires</p>
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-4">
              <h4 className="text-lg">AI Recommendations</h4>
              
              <div className="space-y-3">
                <div className="p-3 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm">Strong scenario for growth</p>
                      <p className="text-xs text-muted-foreground">
                        Revenue growth outpaces burn rate increase
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 border rounded-lg bg-yellow-50 border-yellow-200">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm">Consider fundraising timing</p>
                      <p className="text-xs text-muted-foreground">
                        Start fundraising process in 8-10 months
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 border rounded-lg bg-blue-50 border-blue-200">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm">Marketing ROI looks promising</p>
                      <p className="text-xs text-muted-foreground">
                        Expected 3:1 return on marketing investment
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="space-y-3">
              <h4 className="text-lg">Suggested Actions</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">Update hiring plan</span>
                  <Button size="sm" variant="outline">Plan</Button>
                </div>
                <div className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">Review marketing budget</span>
                  <Button size="sm" variant="outline">Review</Button>
                </div>
                <div className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">Schedule investor meetings</span>
                  <Button size="sm" variant="outline">Schedule</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Scenario Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Metric</th>
                  <th className="text-center p-2">Current</th>
                  <th className="text-center p-2">Conservative</th>
                  <th className="text-center p-2">Optimistic</th>
                  <th className="text-center p-2">Your Scenario</th>
                </tr>
              </thead>
              <tbody className="text-xs">
                <tr className="border-b">
                  <td className="p-2">Monthly Burn</td>
                  <td className="text-center p-2">₹85K</td>
                  <td className="text-center p-2">₹95K</td>
                  <td className="text-center p-2">₹140K</td>
                  <td className="text-center p-2 text-blue-600">₹{results.burnRate}K</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">Runway</td>
                  <td className="text-center p-2">18 months</td>
                  <td className="text-center p-2">16 months</td>
                  <td className="text-center p-2">11 months</td>
                  <td className="text-center p-2 text-blue-600">{results.runway} months</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2">Team Size</td>
                  <td className="text-center p-2">10</td>
                  <td className="text-center p-2">11</td>
                  <td className="text-center p-2">15</td>
                  <td className="text-center p-2 text-blue-600">{results.employees}</td>
                </tr>
                <tr>
                  <td className="p-2">Annual Revenue</td>
                  <td className="text-center p-2">₹14.4L</td>
                  <td className="text-center p-2">₹16.2L</td>
                  <td className="text-center p-2">₹21.6L</td>
                  <td className="text-center p-2 text-blue-600">₹{(results.revenue / 100000).toFixed(1)}L</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}