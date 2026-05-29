import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  ChevronRight, 
  Check, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Users, 
  Settings,
  MapPin,
  Star,
  X,
  Phone,
  Copy,
  Bolt,
  Shield,
  Lock,
  Clipboard,
  Sliders,
  Wrench,
  Headphones,
  Award,
  Package,
  Heart,
  Building,
  Briefcase,
  ShoppingBag,
  Factory,
  Radar,
  Layers,
  Network
} from "lucide-react";
import { 
  doorSystems, 
  commercialEnvironments, 
  faqData, 
  whyAirteknicsData, 
  problemCards, 
  trustStripItems, 
  technicalSpecifications,
  ContactFormData 
} from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const contactSchema = z.object({
  // Step 1 - Contact Info
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  
  // Step 2 - Company Info
  companyName: z.string().min(2, "Company name is required"),
  role: z.enum(["owner", "facility_manager", "architect", "contractor", "procurement_head", "other"]),
  
  // Step 3 - Door Type
  doorType: z.enum(["sliding", "swing", "revolving", "not_sure"]),
  
  // Step 4 - Site Details
  siteType: z.enum(["hospital", "hotel", "corporate_office", "retail_store", "mall", "warehouse", "industrial_facility", "other"]),
  numberOfDoors: z.enum(["1-2", "3-5", "6-10", "10+"]),
  message: z.string().optional(),
  
  // Step 5 - Timeline
  projectStage: z.enum(["ready_to_install", "comparing_vendors", "planning_phase", "just_exploring"]),
  timeline: z.enum(["within_1_month", "1-3_months", "3-6_months", "not_decided"]),
});

export default function Home() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedDoorType, setSelectedDoorType] = useState("not_sure");
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      doorType: "not_sure",
      email: "",
      message: "",
    },
  });

  const nextStep = async () => {
    let fields: string[] = [];
    
    switch (step) {
      case 1:
        fields = ["name", "phone"];
        break;
      case 2:
        fields = ["companyName", "role"];
        break;
      case 3:
        fields = ["doorType"];
        break;
      case 4:
        fields = ["siteType", "numberOfDoors"];
        break;
      default:
        fields = [];
    }
    
    const isValid = await trigger(fields as any);
    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const onSubmit = (data: ContactFormData) => {
    console.log("Form Data:", data);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setSelectedDoorType("not_sure");
  };

  const handleFormModalClose = (open: boolean) => {
    setIsFormModalOpen(open);
    if (!open) {
      resetForm();
    }
  };

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* SECTION 1 – HERO */}
      <section 
        id="hero" 
        className="relative bg-white"
        style={{
          height: 'auto',
          paddingTop: '120px',
          paddingBottom: '48px',
          backgroundImage: `url(${IMAGES.INDUSTRY_IMAGE_3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(255, 255, 255, 0.93)'
        }}
      >
        <div className="container mx-auto px-4">
          {/* Two-column layout on desktop */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left Column - Content */}
            <div className="lg:order-1 order-1">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
                style={{ color: 'rgb(0, 30, 87)' }}
              >
                Automatic Doors Built for Commercial Spaces
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl font-medium text-gray-600 mb-12 max-w-2xl leading-relaxed"
                style={{ fontSize: '1.375rem' }} // +2px from text-xl base
              >
                Sliding, swing, and revolving systems designed for hospitals, hotels, offices, retail, and industrial environments.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Button 
                  size="lg" 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 h-14"
                  onClick={() => setIsFormModalOpen(true)}
                >
                  Get a Free Site Assessment
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary/10 text-lg px-8 h-14"
                  onClick={() => setIsCallModalOpen(true)}
                >
                  Call Now
                </Button>
              </motion.div>
            </div>
            
            {/* Right Column - Product Image */}
            <div className="lg:order-2 order-2 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative max-w-lg w-full mx-4 lg:mx-0"
              >
                <img 
                  src={IMAGES.AIRTEKNICS_SLIDING_DOORS_5}
                  alt="Automatic Sliding Doors"
                  className="w-full h-auto rounded-xl shadow-lg"
                  style={{
                    filter: 'drop-shadow(0 15px 35px rgba(0, 0, 0, 0.2))'
                  }}
                />
              </motion.div>
            </div>
          </div>
          
          {/* Trust Strip - Inside Hero */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-gray-200"
            style={{ marginTop: '32px', marginBottom: '0px', paddingTop: '24px' }}
          >
            {trustStripItems.map((item, idx) => (
              <div key={idx} className="text-center">
                {item.number && (
                  <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: 'rgb(0, 30, 87)' }}>
                    {item.number}
                  </div>
                )}
                <div className="text-sm md:text-base font-semibold text-gray-600 leading-tight" style={{ fontSize: '0.9375rem' }}>
                  {item.text}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* SECTION 2 – THE PROBLEM */}
      <section id="problem" className="bg-background" style={{ marginTop: '0px', paddingTop: '64px', paddingBottom: '96px' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Manual Doors Create Hidden Costs
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {problemCards.map((card, idx) => {
              const iconMap = {
                Bolt,
                Shield,
                Clock,
                Lock
              };
              const IconComponent = iconMap[card.icon as keyof typeof iconMap];
              
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-xl border border-border bg-card shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6" style={{ color: 'rgb(0, 30, 87)' }} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-12 text-center text-lg font-medium text-primary">
            Automatic doors improve efficiency, hygiene, and daily operations.
          </p>
        </div>
      </section>

      {/* SECTION 3 – WHY AIRTEKNICS */}
      <section id="why-airteknics" className="py-24" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              We Recommend the Right Door. We Don’t Just Install One.
            </h2>
            <p className="text-lg text-muted-foreground">
              Before suggesting any system, our team visits your site and studies the space properly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {whyAirteknicsData.map((item, idx) => {
              const iconMap = {
                Clipboard,
                Shield,
                Sliders,
                Wrench,
                Headphones,
                Award
              };
              const IconComponent = iconMap[item.icon as keyof typeof iconMap];
              
              return (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                    <IconComponent className="w-6 h-6" style={{ color: 'rgb(0, 30, 87)' }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-10">
              Schedule My Site Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 4 – DOOR SYSTEMS */}
      <section id="door-systems" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Our Automatic Door Systems
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {doorSystems.map((system) => (
              <motion.div 
                key={system.id}
                className="group p-8 border border-border rounded-2xl flex flex-col hover:border-primary transition-colors"
              >
                <h3 className="text-2xl font-bold text-primary mb-4">{system.title}</h3>
                <p className="text-muted-foreground mb-8 flex-grow">
                  {system.description}
                </p>
                <button className="flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                  Enquire About This System <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 – ENVIRONMENTS */}
      <section id="environments" className="pt-24 pb-16" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container mx-auto px-4">
          {/* Desktop: Two-column layout, Tablet/Mobile: Stacked */}
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Left side - Door Images (40% width = 2/5 columns) */}
            <div className="hidden lg:block lg:col-span-2 relative overflow-visible" style={{ minHeight: '820px' }}>
              {/* Image 1 (Front) - 90% width, positioned at top-left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute"
                style={{
                  top: '0px',
                  left: '0px',
                  width: '90%',
                  zIndex: 2
                }}
              >
                <img 
                  src={IMAGES.AUTOMATIC_SWING_DOORS_7}
                  alt="Automatic Swing Doors"
                  className="w-full rounded-2xl shadow-lg"
                  style={{
                    maxHeight: '320px',
                    objectFit: 'cover',
                    filter: 'drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15))'
                  }}
                />
              </motion.div>
              
              {/* Image 2 (Back) - 85% width, offset down and right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute"
                style={{
                  top: '400px',
                  left: '60px',
                  width: '85%',
                  zIndex: 1
                }}
              >
                <img 
                  src={IMAGES.SWING_AUTOMATIC_DOORS_2}
                  alt="Swing Automatic Doors"
                  className="w-full rounded-2xl shadow-lg"
                  style={{
                    maxHeight: '300px',
                    objectFit: 'cover',
                    filter: 'drop-shadow(0 8px 20px rgba(0, 0, 0, 0.12))'
                  }}
                />
              </motion.div>
            </div>

            {/* Right side - Heading and Industry Cards (60% width = 3/5 columns) */}
            <div className="lg:col-span-3">
              {/* Heading Section */}
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="text-primary">Automatic Doors for Diverse </span>
                  <span style={{ color: 'rgb(0, 30, 87)' }}>Commercial Sectors</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Designed for smooth access, safety, and performance across high-traffic environments.
                </p>
              </div>

              {/* Industry Cards - 3x2 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {commercialEnvironments.map((env, idx) => {
                  const iconMap = {
                    Package,
                    Heart,
                    Building,
                    Briefcase,
                    ShoppingBag,
                    Factory
                  };
                  const IconComponent = iconMap[env.icon as keyof typeof iconMap];
                  
                  return (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4"
                    >
                      <div className="shrink-0 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center">
                        <IconComponent className="w-6 h-6" style={{ color: 'rgb(0, 30, 87)' }} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold mb-2 text-primary">{env.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {env.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION BEFORE TECHNICAL SPECS */}
      <section className="py-20 bg-white">
        {/* Content Wrapper */}
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'rgb(0, 30, 87)' }}>
                  Ready to Upgrade Your Commercial Entrance?
                </h2>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Get expert recommendations tailored to your space. Our team provides comprehensive site assessments and custom door solutions for your business needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 h-14"
                    onClick={() => setIsFormModalOpen(true)}
                  >
                    Get Your Free Assessment
                  </Button>
                  <Button 
                    size="lg" 
                    className="text-white hover:opacity-90 text-lg px-8 h-14 flex items-center gap-2"
                    style={{ backgroundColor: 'rgb(37, 211, 102)' }}
                    onClick={() => window.open('https://wa.me/918042303723', '_blank')}
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – TECHNICAL SPECIFICATIONS */}
      <section id="technical-specs" className="py-24" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Technical Specifications of Sliding Doors
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Built for performance, safety, and seamless integration in commercial environments.
              </p>
              {/* Subtle divider line */}
              <div className="w-24 h-px bg-gray-300 mx-auto"></div>
            </div>

            {/* Specification Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {technicalSpecifications.map((spec, idx) => {
                const iconMap = {
                  Radar,
                  Shield,
                  Layers,
                  Network
                };
                const IconComponent = iconMap[spec.icon as keyof typeof iconMap];
                
                return (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100 h-full"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6" style={{ color: 'rgb(0, 30, 87)' }} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-primary mb-3">{spec.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {spec.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 – FAQ */}
      <section id="faq" className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqData.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold py-6 text-primary hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* SECTION 9 – CONTACT FORM */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Request a Free Site Assessment
            </h2>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-2xl border border-border shadow-sm">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-2 text-sm font-medium text-muted-foreground">
                      <span>Step {step} of 5</span>
                      <span>{Math.round((step / 5) * 100)}% Complete</span>
                    </div>
                    <Progress value={(step / 5) * 100} className="h-2" />
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Step 1 of 5 – Contact Info */}
                    {step === 1 && (
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
                          <Input id="name" {...register("name")} placeholder="John Doe" />
                          {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
                          <Input id="phone" {...register("phone")} placeholder="+91 98XXXXXXXX" />
                          {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address <span className="text-muted-foreground">(Optional)</span></Label>
                          <Input id="email" {...register("email")} placeholder="john@company.com" />
                          {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
                        </div>
                        <Button type="button" onClick={nextStep} className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                          Next <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </motion.div>
                    )}

                    {/* Step 2 of 5 – Company Info */}
                    {step === 2 && (
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="companyName">Company Name <span className="text-destructive">*</span></Label>
                          <Input id="companyName" {...register("companyName")} placeholder="ABC Hospitals Pvt Ltd" />
                          {errors.companyName && <p className="text-destructive text-xs">{errors.companyName.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="role">Your Role <span className="text-destructive">*</span></Label>
                          <Select onValueChange={(v) => setValue("role", v as any)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="owner">Owner</SelectItem>
                              <SelectItem value="facility_manager">Facility Manager</SelectItem>
                              <SelectItem value="architect">Architect</SelectItem>
                              <SelectItem value="contractor">Contractor</SelectItem>
                              <SelectItem value="procurement_head">Procurement Head</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.role && <p className="text-destructive text-xs">{errors.role.message}</p>}
                        </div>
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                            Back
                          </Button>
                          <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                            Next <ChevronRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3 of 5 – Door Type */}
                    {step === 3 && (
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        className="space-y-4"
                      >
                        <div className="space-y-3">
                          <Label>Type of Door <span className="text-destructive">*</span></Label>
                          <div className="grid grid-cols-1 gap-3">
                            {[
                              { value: "sliding", label: "Automatic Sliding Door", icon: "⟷" },
                              { value: "swing", label: "Automatic Swing Door", icon: "↺" },
                              { value: "revolving", label: "Revolving Automatic Door", icon: "⟲" },
                              { value: "not_sure", label: "Not Sure – Need Guidance", icon: "?" }
                            ].map((option) => (
                              <div 
                                key={option.value} 
                                className={`border-2 rounded-lg p-4 cursor-pointer hover:border-primary transition-colors ${
                                  selectedDoorType === option.value 
                                    ? 'border-primary bg-primary/5' 
                                    : 'border-border'
                                }`}
                                onClick={() => {
                                  setSelectedDoorType(option.value);
                                  setValue("doorType", option.value as any);
                                }}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{option.icon}</span>
                                  <span className="font-medium">{option.label}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                          {errors.doorType && <p className="text-destructive text-xs">{errors.doorType.message}</p>}
                        </div>
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                            Back
                          </Button>
                          <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                            Next <ChevronRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4 of 5 – Site Details */}
                    {step === 4 && (
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        className="space-y-4"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="siteType">Site Type <span className="text-destructive">*</span></Label>
                          <Select onValueChange={(v) => setValue("siteType", v as any)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select site type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="hospital">Hospital</SelectItem>
                              <SelectItem value="hotel">Hotel</SelectItem>
                              <SelectItem value="corporate_office">Corporate Office</SelectItem>
                              <SelectItem value="retail_store">Retail Store</SelectItem>
                              <SelectItem value="mall">Mall</SelectItem>
                              <SelectItem value="warehouse">Warehouse</SelectItem>
                              <SelectItem value="industrial_facility">Industrial Facility</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.siteType && <p className="text-destructive text-xs">{errors.siteType.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="numberOfDoors">Number of Doors <span className="text-destructive">*</span></Label>
                          <Select onValueChange={(v) => setValue("numberOfDoors", v as any)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select number of doors" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-2">1–2</SelectItem>
                              <SelectItem value="3-5">3–5</SelectItem>
                              <SelectItem value="6-10">6–10</SelectItem>
                              <SelectItem value="10+">10+</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.numberOfDoors && <p className="text-destructive text-xs">{errors.numberOfDoors.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="message">Requirement / Message <span className="text-muted-foreground">(Optional)</span></Label>
                          <Textarea 
                            id="message" 
                            {...register("message")} 
                            placeholder="Briefly describe your project or site condition"
                            className="min-h-[80px]"
                          />
                        </div>
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                            Back
                          </Button>
                          <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                            Next <ChevronRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 5 of 5 – Timeline */}
                    {step === 5 && (
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        className="space-y-4"
                      >
                        <div className="space-y-3">
                          <Label>Project Stage <span className="text-destructive">*</span></Label>
                          <div className="space-y-2">
                            {[
                              { value: "ready_to_install", label: "Ready to Install" },
                              { value: "comparing_vendors", label: "Comparing Vendors" },
                              { value: "planning_phase", label: "Planning Phase" },
                              { value: "just_exploring", label: "Just Exploring" }
                            ].map((option) => (
                              <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                  type="radio"
                                  {...register("projectStage")}
                                  value={option.value}
                                  className="w-4 h-4 text-primary"
                                />
                                <span>{option.label}</span>
                              </label>
                            ))}
                          </div>
                          {errors.projectStage && <p className="text-destructive text-xs">{errors.projectStage.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timeline">Expected Installation Timeline <span className="text-destructive">*</span></Label>
                          <Select onValueChange={(v) => setValue("timeline", v as any)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="within_1_month">Within 1 Month</SelectItem>
                              <SelectItem value="1-3_months">1–3 Months</SelectItem>
                              <SelectItem value="3-6_months">3–6 Months</SelectItem>
                              <SelectItem value="not_decided">Not Decided</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.timeline && <p className="text-destructive text-xs">{errors.timeline.message}</p>}
                        </div>
                        <div className="flex gap-4">
                          <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                            Back
                          </Button>
                          <Button type="submit" className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                            Request My Free Quote <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-chart-2" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">Thank you.</h3>
                  <p className="text-muted-foreground">
                    Our team will contact you within 24 hours.
                  </p>
                  <Button 
                    variant="link" 
                    className="mt-8 text-primary"
                    onClick={() => { setIsSubmitted(false); setStep(1); }}
                  >
                    Send another request
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FINAL CTA STRIP */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: 'rgb(0, 30, 87)' }}>
              Upgrade Your Entrance Today
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-8"
                onClick={() => setIsFormModalOpen(true)}
              >
                Book a Free Site Visit
              </Button>
              <Button 
                size="lg" 
                className="bg-chart-2 hover:bg-chart-2/90 text-white border-none h-14 px-8"
                onClick={() => window.open("https://wa.me/yournumber?text=Hi Airteknics, I’m interested in automatic doors for my commercial space.", "_blank")}
              >
                <MessageCircle className="mr-2 w-5 h-5" /> Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Form Modal */}
      <Dialog open={isFormModalOpen} onOpenChange={handleFormModalClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary mb-4">
              Request a Free Site Assessment
            </DialogTitle>
          </DialogHeader>
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Progress Indicator */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2 text-sm font-medium text-muted-foreground">
                    <span>Step {step} of 5</span>
                    <span>{Math.round((step / 5) * 100)}% Complete</span>
                  </div>
                  <Progress value={(step / 5) * 100} className="h-2" />
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Step 1 of 5 – Contact Info */}
                  {step === 1 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="modal-name">Full Name <span className="text-destructive">*</span></Label>
                        <Input id="modal-name" {...register("name")} placeholder="John Doe" />
                        {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-phone">Phone Number <span className="text-destructive">*</span></Label>
                        <Input id="modal-phone" {...register("phone")} placeholder="+91 98XXXXXXXX" />
                        {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-email">Email Address <span className="text-muted-foreground">(Optional)</span></Label>
                        <Input id="modal-email" {...register("email")} placeholder="john@company.com" />
                        {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
                      </div>
                      <Button type="button" onClick={nextStep} className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                        Next <ChevronRight className="ml-2 w-4 h-4" />
                      </Button>
                    </motion.div>
                  )}

                  {/* Step 2 of 5 – Company Info */}
                  {step === 2 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="modal-companyName">Company Name <span className="text-destructive">*</span></Label>
                        <Input id="modal-companyName" {...register("companyName")} placeholder="ABC Hospitals Pvt Ltd" />
                        {errors.companyName && <p className="text-destructive text-xs">{errors.companyName.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-role">Your Role <span className="text-destructive">*</span></Label>
                        <Select onValueChange={(v) => setValue("role", v as any)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="owner">Owner</SelectItem>
                            <SelectItem value="facility_manager">Facility Manager</SelectItem>
                            <SelectItem value="architect">Architect</SelectItem>
                            <SelectItem value="contractor">Contractor</SelectItem>
                            <SelectItem value="procurement_head">Procurement Head</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.role && <p className="text-destructive text-xs">{errors.role.message}</p>}
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                          Back
                        </Button>
                        <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                          Next <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3 of 5 – Door Type */}
                  {step === 3 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      className="space-y-4"
                    >
                      <div className="space-y-3">
                        <Label>Type of Door <span className="text-destructive">*</span></Label>
                        <div className="grid grid-cols-1 gap-3">
                          {[
                            { value: "sliding", label: "Automatic Sliding Door", icon: "⟷" },
                            { value: "swing", label: "Automatic Swing Door", icon: "↺" },
                            { value: "revolving", label: "Revolving Automatic Door", icon: "⟲" },
                            { value: "not_sure", label: "Not Sure – Need Guidance", icon: "?" }
                          ].map((option) => (
                            <div 
                              key={option.value} 
                              className={`border-2 rounded-lg p-4 cursor-pointer hover:border-primary transition-colors ${
                                selectedDoorType === option.value 
                                  ? 'border-primary bg-primary/5' 
                                  : 'border-border'
                              }`}
                              onClick={() => {
                                setSelectedDoorType(option.value);
                                setValue("doorType", option.value as any);
                              }}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{option.icon}</span>
                                <span className="font-medium">{option.label}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        {errors.doorType && <p className="text-destructive text-xs">{errors.doorType.message}</p>}
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                          Back
                        </Button>
                        <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                          Next <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4 of 5 – Site Details */}
                  {step === 4 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="modal-siteType">Site Type <span className="text-destructive">*</span></Label>
                        <Select onValueChange={(v) => setValue("siteType", v as any)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select site type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hospital">Hospital</SelectItem>
                            <SelectItem value="hotel">Hotel</SelectItem>
                            <SelectItem value="corporate_office">Corporate Office</SelectItem>
                            <SelectItem value="retail_store">Retail Store</SelectItem>
                            <SelectItem value="mall">Mall</SelectItem>
                            <SelectItem value="warehouse">Warehouse</SelectItem>
                            <SelectItem value="industrial_facility">Industrial Facility</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.siteType && <p className="text-destructive text-xs">{errors.siteType.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-numberOfDoors">Number of Doors <span className="text-destructive">*</span></Label>
                        <Select onValueChange={(v) => setValue("numberOfDoors", v as any)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select number of doors" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-2">1–2</SelectItem>
                            <SelectItem value="3-5">3–5</SelectItem>
                            <SelectItem value="6-10">6–10</SelectItem>
                            <SelectItem value="10+">10+</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.numberOfDoors && <p className="text-destructive text-xs">{errors.numberOfDoors.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-message">Requirement / Message <span className="text-muted-foreground">(Optional)</span></Label>
                        <Textarea 
                          id="modal-message" 
                          {...register("message")} 
                          placeholder="Briefly describe your project or site condition"
                          className="min-h-[80px]"
                        />
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                          Back
                        </Button>
                        <Button type="button" onClick={nextStep} className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                          Next <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 5 of 5 – Timeline */}
                  {step === 5 && (
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }} 
                      animate={{ x: 0, opacity: 1 }} 
                      className="space-y-4"
                    >
                      <div className="space-y-3">
                        <Label>Project Stage <span className="text-destructive">*</span></Label>
                        <div className="space-y-2">
                          {[
                            { value: "ready_to_install", label: "Ready to Install" },
                            { value: "comparing_vendors", label: "Comparing Vendors" },
                            { value: "planning_phase", label: "Planning Phase" },
                            { value: "just_exploring", label: "Just Exploring" }
                          ].map((option) => (
                            <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                              <input
                                type="radio"
                                {...register("projectStage")}
                                value={option.value}
                                className="w-4 h-4 text-primary"
                              />
                              <span>{option.label}</span>
                            </label>
                          ))}
                        </div>
                        {errors.projectStage && <p className="text-destructive text-xs">{errors.projectStage.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="modal-timeline">Expected Installation Timeline <span className="text-destructive">*</span></Label>
                        <Select onValueChange={(v) => setValue("timeline", v as any)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="within_1_month">Within 1 Month</SelectItem>
                            <SelectItem value="1-3_months">1–3 Months</SelectItem>
                            <SelectItem value="3-6_months">3–6 Months</SelectItem>
                            <SelectItem value="not_decided">Not Decided</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.timeline && <p className="text-destructive text-xs">{errors.timeline.message}</p>}
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12">
                          Back
                        </Button>
                        <Button type="submit" className="flex-[2] h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                          Request My Free Quote <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-chart-2" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Thank you.</h3>
                <p className="text-muted-foreground">
                  Our team will contact you within 24 hours.
                </p>
                <Button 
                  variant="link" 
                  className="mt-8 text-primary"
                  onClick={() => { 
                    setIsSubmitted(false); 
                    setStep(1); 
                    setIsFormModalOpen(false);
                  }}
                >
                  Close
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      {/* Call Modal */}
      <Dialog open={isCallModalOpen} onOpenChange={setIsCallModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-primary text-center">
              Call Airteknics
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-accent" />
            </div>
            
            <div className="text-2xl font-bold text-primary mb-6">
              080 4230 3723
            </div>
            
            <div className="flex flex-col gap-3">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => {
                  window.location.href = "tel:08042303723";
                  setIsCallModalOpen(false);
                }}
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => setIsCallModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
