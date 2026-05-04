import { useState } from "react";
import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  Clock,
  Send,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters.").max(100),
  email: z.string().min(1, "Email address is required.").email("Please enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters.").max(200),
  message: z.string().min(10, "Message must be at least 10 characters.").max(2000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactInfo = [
  { icon: MapPin, label: "Address", value: "1734 San Francisco, CA 93063", href: null },
  { icon: Mail, label: "Email", value: "hello@astroshipstarter.com", href: "mailto:hello@astroshipstarter.com" },
  { icon: Phone, label: "Phone", value: "+1 (987) 4587 899", href: "tel:+19874587899" },
  { icon: Clock, label: "Hours", value: "Mon – Fri, 9am – 5pm PST", href: null },
];

export default function Contact() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  function onSubmit(_values: ContactFormValues) {
    setTimeout(() => {
      setSubmitState("success");
      form.reset();
    }, 800);
  }

  return (
    <Layout>
      {/* Page header */}
      <div className="bg-[#0d0d0d] border-b border-white/10">
        <Container className="py-10">
          <div className="inline-block border border-white/15 px-3 py-1 mb-3">
            <span className="t-body text-xs font-semibold uppercase tracking-widest">Get in Touch</span>
          </div>
          <h1 className="text-4xl font-bold text-white">Contact</h1>
          <p className="mt-2 t-sub text-base">We are here to help.</p>
        </Container>
      </div>

      <div className="bg-[#121212]">
        <Container className="py-12">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto pb-16">
            {/* Left: contact info */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Contact Astroship</h2>
              <p className="text-base t-sub leading-relaxed mb-8">
                Have something to say? We are here to help. Fill up the form or
                send an email or call us directly.
              </p>

              <div className="flex items-center gap-2 mb-8">
                <span className="flex items-center gap-1.5 text-xs font-semibold t-sub border border-white/10 px-3 py-1">
                  <MessageSquare className="w-3 h-3" aria-hidden="true" />
                  Avg. response: &lt; 24 hours
                </span>
              </div>

              <ul className="space-y-5" aria-label="Contact information">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#1e1e1e] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 t-body" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest t-muted mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} data-testid={`link-contact-${label.toLowerCase()}`} className="text-sm text-[#f0f0f0] hover:text-white font-medium underline-offset-2 hover:underline">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-[#f0f0f0] font-medium" data-testid={`text-contact-${label.toLowerCase()}`}>{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-white/10 my-8" />

              <div className="border-l-4 border-l-[#005ea2] bg-[#1a1a1a] border border-white/10 p-4">
                <p className="text-xs font-semibold text-white mb-1">Privacy Notice</p>
                <p className="text-sm t-sub leading-relaxed">
                  Information submitted through this form is governed by our{" "}
                  <a href="#" className="text-[#005ea2] underline hover:no-underline">Privacy Policy</a>.
                  We do not sell or share your personal data.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div>
              {submitState === "success" && (
                <div className="border-l-4 border-l-[#565c65] bg-[#1a1a1a] border border-white/10 p-4 mb-6 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 t-sub shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white">Message sent successfully!</p>
                    <p className="text-sm t-sub mt-1">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}

              {submitState === "error" && (
                <div className="border-l-4 border-l-red-700 bg-[#1a1a1a] border border-white/10 p-4 mb-6 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white">Something went wrong</p>
                    <p className="text-sm t-sub mt-1">
                      Please try again or email us at{" "}
                      <a href="mailto:hello@astroshipstarter.com" className="underline t-body">hello@astroshipstarter.com</a>
                    </p>
                  </div>
                </div>
              )}

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Contact form"
                  data-testid="form-contact"
                  className="space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-[#f0f0f0]">
                          Full Name <span className="text-red-400" aria-label="required">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Jane Smith"
                            className="border border-white/15 bg-[#1a1a1a] text-white placeholder:t-muted focus-visible:border-white/30 focus-visible:ring-0 py-3 h-auto rounded-none"
                            data-testid="input-name"
                            aria-required="true"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center gap-1.5">
                          <FormLabel className="text-sm font-semibold text-[#f0f0f0]">
                            Email Address <span className="text-red-400" aria-label="required">*</span>
                          </FormLabel>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button type="button" aria-label="Email format help" className="t-muted hover:t-body">
                                  <HelpCircle className="w-3.5 h-3.5" />
                                </button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">We'll use this address to reply to you.</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="jane.smith@example.gov"
                            className="border border-white/15 bg-[#1a1a1a] text-white placeholder:t-muted focus-visible:border-white/30 focus-visible:ring-0 py-3 h-auto rounded-none"
                            data-testid="input-email"
                            aria-required="true"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-[#f0f0f0]">
                          Subject <span className="text-red-400" aria-label="required">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="How can we help you?"
                            className="border border-white/15 bg-[#1a1a1a] text-white placeholder:t-muted focus-visible:border-white/30 focus-visible:ring-0 py-3 h-auto rounded-none"
                            data-testid="input-subject"
                            aria-required="true"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel className="text-sm font-semibold text-[#f0f0f0]">
                            Message <span className="text-red-400" aria-label="required">*</span>
                          </FormLabel>
                          <span className="text-xs t-muted">{field.value.length}/2000</span>
                        </div>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your question or feedback in detail..."
                            className="border border-white/15 bg-[#1a1a1a] text-white placeholder:t-muted focus-visible:border-white/30 focus-visible:ring-0 min-h-[140px] resize-y rounded-none"
                            data-testid="input-message"
                            aria-required="true"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs text-red-400" />
                      </FormItem>
                    )}
                  />

                  <p className="text-xs t-muted">
                    Fields marked with <span className="text-red-400 font-semibold">*</span> are required.
                  </p>

                  <Button
                    type="submit"
                    className="w-full bg-[#005ea2] text-white font-semibold py-3 h-auto hover:bg-[#1a4480] rounded-none"
                    disabled={form.formState.isSubmitting}
                    data-testid="button-submit"
                  >
                    {form.formState.isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Send Message
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
