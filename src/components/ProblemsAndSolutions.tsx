import { Card, CardContent } from "@/components/ui/card";
import { TrendingDown, AlertCircle, Clock, Users, Zap, TrendingUp } from "lucide-react";

const ProblemsAndSolutions = () => {
  return <section className="py-20 px-6 bg-card">
      <div className="container max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Turn 1 Exhibitor into 100
          </h2>
          
        </div>

        <div className="space-y-6">
          {/* Headers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-destructive">Status Quo for Exhibitors</h3>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-primary">Exhibitors.ai Solutions</h3>
            </div>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">3-5 Week Follow-up</h4>
                    <p className="text-muted-foreground text-sm">
                      Manual research and email writing creates massive delays
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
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
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Generic Messages</h4>
                    <p className="text-muted-foreground text-sm">
                      One-size-fits-all emails get ignored and deleted
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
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
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <TrendingDown className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Lost Sales Opportunities</h4>
                    <p className="text-muted-foreground text-sm">
                      Potential revenue is wasted when leads aren't captured efficiently
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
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
