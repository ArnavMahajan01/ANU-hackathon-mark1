import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { CheckCircle, Clock, AlertCircle, FileText, Target, Zap } from 'lucide-react';

interface TenderBiddingAssistantProps {
  compact?: boolean;
}

export function TenderBiddingAssistant({ compact = false }: TenderBiddingAssistantProps) {
  const tenders = [
    {
      id: 1,
      title: "AI-Powered Customer Service Platform Development",
      organization: "Maharashtra State IT Corporation",
      value: "₹12,50,000",
      deadline: "2024-03-15",
      eligibility: 95,
      status: "auto-drafted",
      requirements: ["AI/ML expertise", "Cloud deployment", "3+ years experience"],
      description: "Development of an intelligent customer service platform with chatbot integration"
    },
    {
      id: 2,
      title: "Digital Marketing Analytics Dashboard",
      organization: "Gujarat Digital Mission",
      value: "₹8,75,000",
      deadline: "2024-03-22",
      eligibility: 88,
      status: "reviewing",
      requirements: ["React/Angular", "Data visualization", "API integration"],
      description: "Building comprehensive analytics dashboard for digital marketing campaigns"
    },
    {
      id: 3,
      title: "Blockchain-based Document Verification System",
      organization: "Karnataka Innovation Authority",
      value: "₹15,00,000",
      deadline: "2024-03-30",
      eligibility: 72,
      status: "eligible",
      requirements: ["Blockchain technology", "Security compliance", "Government sector experience"],
      description: "Secure document verification system using blockchain technology"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'auto-drafted': return 'bg-green-100 text-green-800';
      case 'reviewing': return 'bg-blue-100 text-blue-800';
      case 'eligible': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'auto-drafted': return <CheckCircle className="w-4 h-4" />;
      case 'reviewing': return <Clock className="w-4 h-4" />;
      case 'eligible': return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Tender Assistant
          </CardTitle>
          <Button variant="outline" size="sm">View All</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm">3 proposals auto-drafted</p>
              <p className="text-xs text-muted-foreground">Ready for review</p>
            </div>
            
            <div className="space-y-2">
              {tenders.slice(0, 2).map((tender) => (
                <div key={tender.id} className="p-3 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm">{tender.title}</p>
                      <p className="text-xs text-muted-foreground">{tender.value} • {tender.organization}</p>
                    </div>
                    <Badge className={getStatusColor(tender.status)} variant="secondary">
                      {tender.status}
                    </Badge>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Eligibility Match</span>
                      <span>{tender.eligibility}%</span>
                    </div>
                    <Progress value={tender.eligibility} className="h-1 mt-1" />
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
            <Target className="w-8 h-8 text-primary" />
            Tender Bidding Assistant
          </h2>
          <p className="text-muted-foreground mt-1">
            AI-powered tender discovery and automated proposal generation
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Configure Filters</Button>
          <Button>New Manual Search</Button>
        </div>
      </div>

      {/* AI Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-lg">3 Proposals</p>
                <p className="text-sm text-muted-foreground">Auto-drafted today</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-blue-600" />
              <div>
                <p className="text-lg">2 Under Review</p>
                <p className="text-sm text-muted-foreground">Awaiting your approval</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-orange-600" />
              <div>
                <p className="text-lg">7 New Matches</p>
                <p className="text-sm text-muted-foreground">Found in last 24h</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tender List */}
      <div className="space-y-4">
        <h3 className="text-xl">Active Opportunities</h3>
        
        {tenders.map((tender) => (
          <Card key={tender.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg">{tender.title}</h4>
                    <Badge className={getStatusColor(tender.status)} variant="secondary">
                      {getStatusIcon(tender.status)}
                      {tender.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{tender.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Organization</p>
                      <p>{tender.organization}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Contract Value</p>
                      <p className="text-green-600">{tender.value}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Deadline</p>
                      <p>{tender.deadline}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Eligibility Score</p>
                      <p className="text-blue-600">{tender.eligibility}%</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Key Requirements:</p>
                <div className="flex flex-wrap gap-2">
                  {tender.requirements.map((req, idx) => (
                    <Badge key={idx} variant="outline">{req}</Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>Eligibility Match</span>
                  <span>{tender.eligibility}%</span>
                </div>
                <Progress value={tender.eligibility} className="h-2" />
              </div>

              <div className="flex gap-3">
                {tender.status === 'auto-drafted' && (
                  <>
                    <Button variant="default">Review Proposal</Button>
                    <Button variant="outline">Edit & Submit</Button>
                  </>
                )}
                {tender.status === 'reviewing' && (
                  <>
                    <Button variant="default">Approve & Submit</Button>
                    <Button variant="outline">Request Changes</Button>
                  </>
                )}
                {tender.status === 'eligible' && (
                  <>
                    <Button variant="default">Generate Proposal</Button>
                    <Button variant="outline">View Details</Button>
                  </>
                )}
                <Button variant="ghost" size="sm">Save for Later</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}