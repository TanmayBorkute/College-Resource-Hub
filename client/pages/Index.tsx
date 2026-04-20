import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FileText,
  Clock,
  Search,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                College Hub
              </span>
            </div>
            <Link to="/resources">
              <Button>Browse Resources</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Centralized Academic
              <span className="text-primary block">Resource Hub</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Access all your college study materials—notes, syllabi, and
              timetables—in one organized platform. No more searching across
              multiple apps and portals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/resources">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Browsing
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() =>
                  document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Learn More
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="bg-white rounded-lg border border-border p-4">
                <p className="text-2xl font-bold text-primary">12+</p>
                <p className="text-xs text-muted-foreground mt-1">Resources</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-4">
                <p className="text-2xl font-bold text-primary">3</p>
                <p className="text-xs text-muted-foreground mt-1">Departments</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-4">
                <p className="text-2xl font-bold text-primary">6+</p>
                <p className="text-xs text-muted-foreground mt-1">Semesters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose College Hub?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Designed specifically for students and faculty to streamline
              academic resource access
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Smart Search
              </h3>
              <p className="text-muted-foreground">
                Find resources instantly by subject, semester, or resource type.
                Our intelligent search helps you discover exactly what you need.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Organized Content
              </h3>
              <p className="text-muted-foreground">
                Resources are organized by department and semester, making it
                easy to navigate and find relevant materials for your courses.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Multiple Formats
              </h3>
              <p className="text-muted-foreground">
                Access notes, syllabi, and timetables all in one place. No need
                to jump between different platforms and apps.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Always Available
              </h3>
              <p className="text-muted-foreground">
                Access study materials anytime, anywhere. Perfect for last-minute
                exam prep and reference throughout the semester.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Quality Content
              </h3>
              <p className="text-muted-foreground">
                All resources are curated and provided by faculty members to
                ensure academic accuracy and relevance.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-background rounded-lg border border-border p-8 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Community Focused
              </h3>
              <p className="text-muted-foreground">
                Built for students and faculty. We're constantly adding new
                resources based on community feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-16 text-center">
            How to Use College Hub
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  1
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground text-center mb-2">
                Browse Resources
              </h3>
              <p className="text-muted-foreground text-center text-sm">
                Visit our resources page and explore materials across all
                departments
              </p>
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute left-full top-6 w-8 h-0.5 bg-border" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  2
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground text-center mb-2">
                Apply Filters
              </h3>
              <p className="text-muted-foreground text-center text-sm">
                Filter by department, semester, or resource type to narrow down
                your search
              </p>
              <div className="hidden md:block absolute left-full top-6 w-8 h-0.5 bg-border" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  3
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground text-center mb-2">
                Preview or Download
              </h3>
              <p className="text-muted-foreground text-center text-sm">
                View resource previews or download them to your device for
                offline access
              </p>
              <div className="hidden md:block absolute left-full top-6 w-8 h-0.5 bg-border" />
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                  4
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground text-center mb-2">
                Bookmark & Save
              </h3>
              <p className="text-muted-foreground text-center text-sm">
                Bookmark resources you frequently use for quick access anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Simplify Your Academic Life?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Explore our collection of academic resources and start your journey
            towards better learning
          </p>
          <Link to="/resources">
            <Button
              variant="secondary"
              size="lg"
              className="hover:bg-secondary/90"
            >
              Browse All Resources
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">College Hub</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Centralized academic resource platform for students and faculty
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-muted-foreground hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2026 College Resource Hub. All rights reserved. By Tanmay | Kiran | Purvanshu
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
