import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "wouter";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <Container>
        <div className="min-h-[60vh] flex items-center justify-center py-20">
          <div className="max-w-xl w-full text-center">
            <div className="inline-block bg-primary px-6 py-3 mb-8">
              <span className="text-white text-xs font-bold uppercase tracking-widest">
                Error
              </span>
            </div>

            <h1
              className="text-8xl md:text-9xl font-bold text-primary leading-none mb-4"
              aria-label="404 - Page not found"
              data-testid="heading-404"
            >
              404
            </h1>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Page not found
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              The page you were looking for doesn&apos;t exist, has been moved,
              or is temporarily unavailable.
            </p>

            <Alert className="border-l-4 border-l-primary bg-accent/50 border-accent-foreground/10 text-left mb-8">
              <Search className="w-4 h-4 text-primary" />
              <AlertDescription className="text-sm text-foreground leading-relaxed">
                <strong>What you can do:</strong> Check the URL for typos, go back to the previous page, or return to the home page.
              </AlertDescription>
            </Alert>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-primary text-primary-foreground font-semibold px-8 py-3 h-auto hover:bg-primary/90 focus:outline-2 focus:outline-offset-2 focus:outline-ring"
                asChild
                data-testid="button-go-home"
              >
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" aria-hidden="true" />
                  Go to Homepage
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-2 border-primary text-primary bg-transparent hover:bg-accent font-semibold px-8 py-3 h-auto focus:outline-2 focus:outline-offset-2 focus:outline-ring"
                asChild
                data-testid="button-go-back"
              >
                <Link href="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
                  Browse Blog
                </Link>
              </Button>
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">
                Common HTTP Status Codes
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { code: "400", label: "Bad Request" },
                  { code: "401", label: "Unauthorized" },
                  { code: "403", label: "Forbidden" },
                  { code: "404", label: "Not Found" },
                  { code: "500", label: "Server Error" },
                  { code: "503", label: "Unavailable" },
                ].map(({ code, label }) => (
                  <div
                    key={code}
                    className={`p-3 border-2 text-center ${code === "404" ? "border-primary bg-accent" : "border-border bg-muted/30"}`}
                    data-testid={`status-code-${code}`}
                  >
                    <div className={`text-sm font-bold ${code === "404" ? "text-primary" : "text-muted-foreground"}`}>
                      {code}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
}
