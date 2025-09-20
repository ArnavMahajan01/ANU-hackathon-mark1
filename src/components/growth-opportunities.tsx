import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { TrendingUp, Calendar, Award, Users, ExternalLink, Star } from 'lucide-react';

interface GrowthOpportunitiesProps {
  compact?: boolean;
}

export function GrowthOpportunities({ compact = false }: GrowthOpportunitiesProps) {
  const events = [
    {
      id: 1,
      title: "TechCrunch Startup Battlefield",
      type: "Competition",
      deadline: "2024-03-25",
      prize: "$100,000",
      match: 92,
      status: "auto-registered",
      description: "Global startup competition for early-stage companies",
      requirements: ["Tech startup", "Series A or below", "Product demo"]
    },
    {
      id: 2,
      title: "Y Combinator S24",
      type: "Accelerator",
      deadline: "2024-04-02",
      prize: "$500,000",
      match: 85,
      status: "draft-ready",
      description: "Premier startup accelerator program",
      requirements: ["Innovative product", "Strong team", "Market traction"]
    },
    {
      id: 3,
      title: "Google for Startups Demo Day",
      type: "Showcase",
      deadline: "2024-03-30",
      prize: "Mentorship + Credits",
      match: 78,
      status: "eligible",
      description: "Showcase your startup to Google executives and VCs",
      requirements: ["B2B SaaS", "AI/ML focus", "Early revenue"]
    }
  ];

  const fundingOpportunities = [
    {
      name: "Sequoia Capital India",
      stage: "Series A",
      amount: "$2-5M",
      match: 88,
      focus: "B2B SaaS, AI"
    },
    {
      name: "Accel Partners",
      stage: "Seed",
      amount: "$500K-2M",
      match: 76,
      focus: "Enterprise Tech"
    },
    {
      name: "Matrix Partners",
      stage: "Pre-Series A",
      amount: "$1-3M",
      match: 82,
      focus: "SaaS, Fintech"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'auto-registered': return 'bg-green-100 text-green-800';
      case 'draft-ready': return 'bg-blue-100 text-blue-800';
      case 'eligible': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Growth Hub
          </CardTitle>
          <Button variant="outline" size="sm">View All</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-green-50 rounded-lg">
                <p className="text-lg text-green-600">3</p>
                <p className="text-xs text-muted-foreground">Events</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <p className="text-lg text-blue-600">5</p>
                <p className="text-xs text-muted-foreground">VCs</p>
              </div>
              <div className="p-2 bg-purple-50 rounded-lg">
                <p className="text-lg text-purple-600">92%</p>
                <p className="text-xs text-muted-foreground">Match</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm">Top Opportunities</p>
              {events.slice(0, 2).map((event) => (
                <div key={event.id} className="p-2 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-xs">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.prize}</p>
                    </div>
                    <Badge className={getStatusColor(event.status)} variant="secondary">
                      {event.match}%
                    </Badge>
                  </div>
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
            <TrendingUp className="w-8 h-8 text-primary" />
            Growth Opportunities Hub
          </h2>
          <p className="text-muted-foreground mt-1">
            AI-curated events, accelerators, and funding opportunities
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Configure Preferences</Button>
          <Button>View Calendar</Button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-lg">3 Events</p>
                <p className="text-sm text-muted-foreground">Auto-registered</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-lg">2 Competitions</p>
                <p className="text-sm text-muted-foreground">Applications ready</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-purple-600" />
              <div>
                <p className="text-lg">5 VCs</p>
                <p className="text-sm text-muted-foreground">Matched profile</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-orange-600" />
              <div>
                <p className="text-lg">92%</p>
                <p className="text-sm text-muted-foreground">Best match score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Events & Competitions */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Events & Competitions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg">{event.title}</h4>
                      <Badge variant="outline">{event.type}</Badge>
                      <Badge className={getStatusColor(event.status)} variant="secondary">
                        {event.status}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground mb-3">{event.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Deadline</p>
                        <p>{event.deadline}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Prize/Funding</p>
                        <p className="text-green-600">{event.prize}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Match Score</p>
                        <p className="text-blue-600">{event.match}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Type</p>
                        <p>{event.type}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Requirements:</p>
                  <div className="flex flex-wrap gap-2">
                    {event.requirements.map((req, idx) => (
                      <Badge key={idx} variant="outline">{req}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Profile Match</span>
                    <span>{event.match}%</span>
                  </div>
                  <Progress value={event.match} className="h-2" />
                </div>

                <div className="flex gap-3">
                  {event.status === 'auto-registered' && (
                    <>
                      <Button variant="default">View Application</Button>
                      <Button variant="outline">Edit Details</Button>
                    </>
                  )}
                  {event.status === 'draft-ready' && (
                    <>
                      <Button variant="default">Submit Application</Button>
                      <Button variant="outline">Review Draft</Button>
                    </>
                  )}
                  {event.status === 'eligible' && (
                    <>
                      <Button variant="default">Apply Now</Button>
                      <Button variant="outline">Learn More</Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit Website
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Funding Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle>Funding Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fundingOpportunities.map((fund, idx) => (
              <div key={idx} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-sm">{fund.name}</h4>
                    <p className="text-xs text-muted-foreground">{fund.stage}</p>
                  </div>
                  <Badge variant="outline">{fund.match}% match</Badge>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Investment Range</p>
                    <p className="text-sm text-green-600">{fund.amount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Focus Areas</p>
                    <p className="text-sm">{fund.focus}</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Profile Match</span>
                    <span>{fund.match}%</span>
                  </div>
                  <Progress value={fund.match} className="h-1" />
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">Connect</Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}