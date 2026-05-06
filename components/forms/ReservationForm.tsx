"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Check, AlertCircle } from "lucide-react";

const schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  partySize: z.number().min(1).max(20),
  specialRequests: z.string().max(500).optional(),
  dietary: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof schema>;

const timeSlots = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

const dietaryOptions = [
  { id: "vegan", label: "Vegan" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "gluten-free", label: "Gluten-Free" },
  { id: "allergies", label: "Allergies (specify in notes)" },
];

export function ReservationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      partySize: 2,
      dietary: [],
    },
  });

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", { ...data, dietary: selectedDietary });
    setIsSubmitted(true);
  };

  const toggleDietary = (id: string) => {
    setSelectedDietary((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (isSubmitted) {
    return (
      <div className="bg-brand-cream rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-display text-2xl text-brand-green mb-2">
          Reservation Requested!
        </h3>
        <p className="text-stone-600 mb-4">
          You&apos;ll receive a confirmation email within 5 minutes.
        </p>
        <div className="bg-white rounded-lg p-4 text-left text-sm">
          <p className="font-medium text-brand-green">Booking Summary</p>
          <p className="text-stone-600">We look forward to hosting you!</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            First Name *
          </label>
          <input
            {...register("firstName")}
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
            placeholder="John"
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.firstName.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Last Name *
          </label>
          <input
            {...register("lastName")}
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
            placeholder="Doe"
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Email *
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Phone (optional)
          </label>
          <input
            {...register("phone")}
            type="tel"
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
            placeholder="+49 30 1234 5678"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Date *
          </label>
          <input
            {...register("date")}
            type="date"
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
          />
          {errors.date && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.date.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Time *
          </label>
          <select
            {...register("time")}
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all bg-white"
          >
            <option value="">Select time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.time.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-green mb-1">
            Party Size *
          </label>
          <select
            {...register("partySize", { valueAsNumber: true })}
            className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all bg-white"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(
              (num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "person" : "people"}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-green mb-2">
          Dietary Requirements
        </label>
        <div className="flex flex-wrap gap-3">
          {dietaryOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => toggleDietary(option.id)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                selectedDietary.includes(option.id)
                  ? "bg-brand-green text-brand-cream border-brand-green"
                  : "bg-white text-stone-600 border-stone-200 hover:border-brand-green"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-green mb-1">
          Special Requests
        </label>
        <textarea
          {...register("specialRequests")}
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all resize-none"
          placeholder="Any special occasions, seating preferences, or allergies..."
        />
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        Request Reservation
      </Button>

      <p className="text-sm text-stone-500 text-center">
        For parties of 10+, please call us directly at{" "}
        <a href="tel:+493088724411" className="text-brand-green hover:underline">
          +49 30 8872 4411
        </a>
      </p>
    </form>
  );
}
