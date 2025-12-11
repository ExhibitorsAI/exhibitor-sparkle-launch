import { Card, CardContent } from "@/components/ui/card";
import { Mail, Zap, Table, ChevronsRight, Clock, Cloud } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const ProblemsAndSolutions = () => {
  return <section id="problem" className="py-20 px-6 bg-background">
      <div className="container max-w-6xl mx-auto space-y-12">
        <ScrollAnimation>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                Immediate engagement with prospects
            </h2>
          </div>
        </ScrollAnimation>

        <div className="space-y-6">
          {/* Headers */}
          <ScrollAnimation delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-red-600">Your Process Today</h3>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1-Hour Solution</h3>
              </div>
            </div>
          </ScrollAnimation>

          {/* Row 1 */}
          <ScrollAnimation delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <Mail className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">2-3 Weeks to Write Emails</h4>
                    <p className="text-muted-foreground text-sm">Writing personalized emails based on messy notes and lead priority takes weeks</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Zap className="w-6 h-6 text-white flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Personalized Emails in Seconds</h4>
                    <p className="text-white/80 text-sm">AI crafts sales-tailored emails based on company, role, interests, and enhanced notes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          </ScrollAnimation>

          {/* Row 2 */}
          <ScrollAnimation delay={300}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <Table className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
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

            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <ChevronsRight className="w-6 h-6 text-white flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Zero Spreadsheet Work</h4>
                    <p className="text-white/80 text-sm">
                      AI immediately enriches, prioritizes, and researches leads
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          </ScrollAnimation>

          {/* Row 3 */}
          <ScrollAnimation delay={400}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg border-2 border-red-400">
                    <Clock className="w-6 h-6 text-red-600 flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">3-5 Week Manual Workload</h4>
                    <p className="text-muted-foreground text-sm">Manual sorting, chasing notes, and writing emails drags down your whole team, costing ROI</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Cloud className="w-6 h-6 text-white flex-shrink-0" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Simple Automation</h4>
                    <p className="text-white/80 text-sm">Cut costs—one person handles what used to take an entire team</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>;
};
export default ProblemsAndSolutions;
