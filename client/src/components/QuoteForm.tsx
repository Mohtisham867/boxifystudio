import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Upload, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const quoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  length: z.string().min(1, "Length is required"),
  width: z.string().min(1, "Width is required"),
  height: z.string().min(1, "Height is required"),
  unit: z.string(),
  material: z.string(),
  quantity: z.string().min(1, "Quantity is required"),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function QuoteForm() {
  const [file, setFile] = useState<File | null>(null);
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);
  const { toast } = useToast();

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      length: "",
      width: "",
      height: "",
      unit: "inches",
      material: "cardboard",
      quantity: "",
    },
  });

  const calculatePrice = (data: Partial<QuoteFormData>) => {
    const length = parseFloat(data.length || "0");
    const width = parseFloat(data.width || "0");
    const height = parseFloat(data.height || "0");
    const quantity = parseInt(data.quantity || "0");

    if (length && width && height && quantity) {
      const volume = length * width * height;
      const materialCost = data.material === "cardboard" ? 0.5 : data.material === "kraft" ? 0.6 : 0.8;
      const basePrice = volume * materialCost * 0.01;
      const total = basePrice * quantity;
      setEstimatedPrice(Math.round(total * 100) / 100);
    }
  };

  const onSubmit = (data: QuoteFormData) => {
    console.log("Quote submission:", data, "File:", file);
    toast({
      title: "Quote Request Submitted!",
      description: "We'll get back to you within 24 hours with a detailed quote.",
    });
    form.reset();
    setFile(null);
    setEstimatedPrice(0);
  };

  const watchedValues = form.watch();
  
  return (
    <section className="py-16 md:py-24 bg-card" id="quote">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="quote-form-heading">
            Get Your Custom Quote
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fill out the form below and see an instant price estimate
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} data-testid="input-name" />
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
                          <FormLabel>Company Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Corp" {...field} data-testid="input-company" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div>
                    <Label className="mb-3 block">Box Dimensions</Label>
                    <div className="grid grid-cols-4 gap-4">
                      <FormField
                        control={form.control}
                        name="length"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="L"
                                {...field}
                                onChange={(e) => {
                                  field.onChange(e);
                                  calculatePrice({ ...watchedValues, length: e.target.value });
                                }}
                                data-testid="input-length"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="width"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="W"
                                {...field}
                                onChange={(e) => {
                                  field.onChange(e);
                                  calculatePrice({ ...watchedValues, width: e.target.value });
                                }}
                                data-testid="input-width"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="height"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="H"
                                {...field}
                                onChange={(e) => {
                                  field.onChange(e);
                                  calculatePrice({ ...watchedValues, height: e.target.value });
                                }}
                                data-testid="input-height"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="unit"
                        render={({ field }) => (
                          <FormItem>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-unit">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="inches">in</SelectItem>
                                <SelectItem value="cm">cm</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="material"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Material</FormLabel>
                          <Select
                            onValueChange={(value) => {
                              field.onChange(value);
                              calculatePrice({ ...watchedValues, material: value });
                            }}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-material">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="cardboard">Cardboard</SelectItem>
                              <SelectItem value="kraft">Kraft Paper</SelectItem>
                              <SelectItem value="corrugated">Corrugated</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quantity</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="100"
                              {...field}
                              onChange={(e) => {
                                field.onChange(e);
                                calculatePrice({ ...watchedValues, quantity: e.target.value });
                              }}
                              data-testid="input-quantity"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div>
                    <Label>Upload Design Files (Optional, Max 10MB)</Label>
                    <div className="mt-2 border-2 border-dashed rounded-lg p-6 text-center hover-elevate cursor-pointer">
                      <input
                        type="file"
                        className="hidden"
                        id="file-upload"
                        accept=".pdf,.ai,.psd,.png,.jpg"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        data-testid="input-file"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          {file ? file.name : "Click to upload or drag and drop"}
                        </p>
                      </label>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full" data-testid="button-submit-quote">
                    Submit Quote Request
                  </Button>
                </form>
              </Form>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Price</p>
                  <p className="text-2xl font-bold" data-testid="text-estimated-price">
                    ${estimatedPrice.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Cost</span>
                  <span className="font-medium">${(estimatedPrice * 0.7).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Material</span>
                  <span className="font-medium">${(estimatedPrice * 0.2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">${(estimatedPrice * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>${estimatedPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                * This is an estimated price. Final quote will be provided within 24 hours.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
