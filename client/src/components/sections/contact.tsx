import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSubmissionSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Building, MapPin, Mail, Phone } from "lucide-react";
import type { InsertContactSubmission } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      serviceInterest: "",
      message: "",
    },
  });

  const submitContactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      setIsSubmitting(true);
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for your message! We will get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    submitContactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: <Building className="text-primary-600" />,
      title: "Registered Office",
      content: "No 13, Badambadi, Cuttack"
    },
    {
      icon: <MapPin className="text-primary-600" />,
      title: "Corporate Office",
      content: "No 21, R M Nagar, Bangalore-16"
    },
    {
      icon: <Mail className="text-primary-600" />,
      title: "Email",
      content: "sourajitlenka@dataquotient.in",
      link: "mailto:sourajitlenka@dataquotient.in"
    },
    {
      icon: <Phone className="text-primary-600" />,
      title: "Phone",
      content: "+91-9591367657",
      link: "tel:+919591367657"
    }
  ];

  return (
    <section id="contact" className="py-16 bg-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 fade-in" data-testid="contact-title">Get in Touch</h2>
          <p className="text-xl text-gray-600 fade-in" data-testid="contact-subtitle">Ready to implement responsible AI? Let's discuss your needs.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 p-8 rounded-lg fade-in" data-testid="contact-form-container">
            <h3 className="text-2xl font-semibold mb-6" data-testid="contact-form-title">Send us a message</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="form-label-first-name">First Name</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-first-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="form-label-last-name">Last Name</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-last-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="form-label-email">Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="form-label-company">Company</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value || ""} data-testid="input-company" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="serviceInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="form-label-service-interest">Service Interest</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service-interest">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="AI Ethics Evaluator" data-testid="option-ethics-evaluator">AI Ethics Evaluator</SelectItem>
                          <SelectItem value="Governance & Risk Frameworks" data-testid="option-governance">Governance & Risk Frameworks</SelectItem>
                          <SelectItem value="Compliance Automation" data-testid="option-compliance">Compliance Automation</SelectItem>
                          <SelectItem value="Training & Consulting" data-testid="option-training">Training & Consulting</SelectItem>
                          <SelectItem value="Custom Solution" data-testid="option-custom">Custom Solution</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="form-label-message">Message</FormLabel>
                      <FormControl>
                        <Textarea rows={4} {...field} data-testid="textarea-message" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary-600 hover:bg-primary-700" 
                  disabled={isSubmitting}
                  data-testid="button-submit-message"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
          
          {/* Contact Information */}
          <div className="fade-in" data-testid="contact-info-container">
            <h3 className="text-2xl font-semibold mb-6" data-testid="contact-info-title">Contact Information</h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start" data-testid={`contact-info-item-${index}`}>
                  <div className="bg-primary-100 text-primary-600 p-3 rounded-lg mr-4 mt-1">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2" data-testid={`contact-info-title-${index}`}>{info.title}</h4>
                    {info.link ? (
                      <a href={info.link} className="text-primary-600 hover:text-primary-700" data-testid={`contact-info-link-${index}`}>
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-gray-600" data-testid={`contact-info-content-${index}`}>{info.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Business professional having a video conference call" 
              className="rounded-lg shadow-lg w-full h-48 object-cover mt-8"
              data-testid="contact-hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
