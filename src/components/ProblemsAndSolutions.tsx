import { Card, CardContent } from "@/components/ui/card";
import { TrendingDown, AlertCircle, Clock, Users, Zap, TrendingUp } from "lucide-react";
const ProblemsAndSolutions = () => {
  return <section id="problem" className="py-20 px-6 bg-background">
      <div className="container max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Immediate engagement with prospects
          </h2>
          
        </div>

        <div className="space-y-6">
          {/* Headers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-red-600">Current State for Exhibitors</h3>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Using EXHIBITORS.AI platform</h3>
            </div>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <Clock className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1-3 Days to Process Leads</h4>
                    <p className="text-muted-foreground text-sm">
                      Sorting leads in Excel, prioritizing, assigning reps, and researching companies takes days
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-blue-400">
                    <Zap className="w-6 h-6 text-blue-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">24-Hour Follow-up</h4>
                    <p className="text-muted-foreground text-sm">
                      AI automatically enriches leads and generates personalized emails
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">2-3 Weeks to Write Emails</h4>
                    <p className="text-muted-foreground text-sm">
                      Writing personalized emails based on booth notes and lead priority takes weeks
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-blue-400">
                    <Users className="w-6 h-6 text-blue-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Hyper-Personalization</h4>
                    <p className="text-muted-foreground text-sm">
                      AI crafts unique emails based on role, grade level, and interests
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <TrendingDown className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1-3 Months to Get Responses</h4>
                    <p className="text-muted-foreground text-sm">
                      Prospects have already received hundreds of sales emails from the trade show
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-blue-400">
                    <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Increase Sales Opportunities</h4>
                    <p className="text-muted-foreground text-sm">
                      Hot and cold leads are engaged before competitors do
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>;
};
export default ProblemsAndSolutions;