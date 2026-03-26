'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  ChefHat, 
  Bath, 
  Home, 
  Warehouse, 
  LayoutGrid, 
  Building2 
} from 'lucide-react'

const formSchema = z.object({
  serviceType: z.string().min(1, 'Please select a service'),
  city: z.string().min(2, 'City is required'),
  timeline: z.string().min(1, 'Please select a timeline'),
  budgetRange: z.string().min(1, 'Please select a budget range'),
  description: z.string().min(10, 'Please provide a bit more detail (min 10 chars)'),
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  source: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

const QuoteForm = () => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceType: '',
      timeline: '',
      budgetRange: '',
    }
  })

  const serviceType = watch('serviceType')
  const timeline = watch('timeline')
  const budgetRange = watch('budgetRange')

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        setIsSuccess(true)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => setStep(s => s + 1)
  const prevStep = () => setStep(s => s - 1)

  const services = [
    { id: 'kitchen-remodeling', label: 'Kitchen', icon: ChefHat },
    { id: 'bathroom-remodeling', label: 'Bathroom', icon: Bath },
    { id: 'garage-conversions', label: 'Garage', icon: Warehouse },
    { id: 'home-additions', label: 'Addition', icon: Home },
    { id: 'full-renovations', label: 'Full Reno', icon: LayoutGrid },
    { id: 'other', label: 'Other', icon: Building2 },
  ]

  if (isSuccess) {
    return (
      <div className="text-center py-20 px-6 animate-reveal in-view">
        <div className="w-20 h-20 bg-green-50 text-green-400 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="font-display text-display-lg text-neutral-900 mb-4">You're in good hands.</h2>
        <p className="font-body text-neutral-500 max-w-sm mx-auto mb-10 leading-relaxed">
          We've received your project details. Orel will personally review your request and call you within 2 hours.
        </p>
        <div className="space-y-4 max-w-xs mx-auto mb-12">
            <div className="flex items-start gap-4 text-left">
                <div className="bg-green-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
                <p className="text-sm text-neutral-600"><span className="font-bold text-neutral-900">Review:</span> Orel looks over your site details and photos.</p>
            </div>
            <div className="flex items-start gap-4 text-left">
                <div className="bg-green-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
                <p className="text-sm text-neutral-600"><span className="font-bold text-neutral-900">Call:</span> You'll get a quick 5-min call to clarify scope.</p>
            </div>
            <div className="flex items-start gap-4 text-left">
                <div className="bg-green-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
                <p className="text-sm text-neutral-600"><span className="font-bold text-neutral-900">Visit:</span> We schedule an on-site visit for a firm quote.</p>
            </div>
        </div>
        <Button variant="outline" href="/projects">View our latest work</Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-feat shadow-2xl overflow-hidden border border-neutral-100">
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-neutral-100">
        <div 
          className="h-full bg-green-400 transition-all duration-500 ease-out" 
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12">
        {step === 1 && (
          <div className="animate-reveal in-view">
            <h3 className="font-display text-2xl font-bold text-neutral-900 mb-2">What are we building?</h3>
            <p className="font-body text-sm text-neutral-500 mb-8">Select the service you're interested in.</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setValue('serviceType', s.id)}
                  className={cn(
                    'flex flex-col items-center justify-center p-6 rounded-card border-2 transition-all group',
                    serviceType === s.id 
                      ? 'border-green-400 bg-green-50/50 text-green-400' 
                      : 'border-neutral-100 hover:border-green-100 text-neutral-400 hover:text-neutral-600'
                  )}
                >
                  <s.icon className={cn('mb-3 w-8 h-8 transition-colors', serviceType === s.id ? 'text-green-400' : 'text-neutral-300 group-hover:text-neutral-500')} />
                  <span className="font-body text-[11px] font-bold uppercase tracking-widest">{s.label}</span>
                </button>
              ))}
            </div>
            
            <div className="mb-10">
              <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">Which city is the project in?</label>
              <input 
                {...register('city')}
                placeholder="e.g. Fort Lauderdale"
                className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm"
              />
              {errors.city && <p className="text-xs text-red-500 mt-2 font-medium">{errors.city.message}</p>}
            </div>

            <Button 
              type="button" 
              onClick={nextStep} 
              disabled={!serviceType || watch('city')?.length < 2}
              className="w-full"
            >
              Continue to timeline
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-reveal in-view">
            <h3 className="font-display text-2xl font-bold text-neutral-900 mb-2">Project Details</h3>
            <p className="font-body text-sm text-neutral-500 mb-8">Help us understand the scope of your vision.</p>

            <div className="mb-8">
              <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">When do you want to start?</label>
              <div className="grid grid-cols-2 gap-3">
                {['ASAP', '1-3 Months', '3-6 Months', 'Planning Ahead'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setValue('timeline', t)}
                    className={cn(
                      'px-4 py-3 rounded-brand border text-xs font-bold uppercase tracking-widest transition-all',
                      timeline === t 
                        ? 'border-green-400 bg-green-50/50 text-green-400' 
                        : 'border-neutral-100 text-neutral-500 hover:border-neutral-200'
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
               <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">Estimated Budget Range</label>
               <select 
                {...register('budgetRange')}
                className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm appearance-none bg-white"
               >
                 <option value="">Select a range</option>
                 <option value="under-25k">Under $25,000</option>
                 <option value="25k-50k">$25,000 — $50,000</option>
                 <option value="50k-100k">$50,000 — $100,000</option>
                 <option value="over-100k">$100,000+</option>
               </select>
            </div>

            <div className="mb-10">
              <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">Briefly describe the project</label>
              <textarea 
                {...register('description')}
                rows={4}
                placeholder="What are your goals? Any specific materials or layouts in mind?"
                className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm resize-none"
              />
              {errors.description && <p className="text-xs text-red-500 mt-2 font-medium">{errors.description.message}</p>}
            </div>

            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={prevStep}
                className="px-6 border border-neutral-200 rounded-brand text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <Button 
                type="button" 
                onClick={nextStep} 
                disabled={!timeline || !watch('budgetRange') || watch('description')?.length < 10}
                className="flex-1"
              >
                Last step: Your info
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-reveal in-view">
            <h3 className="font-display text-2xl font-bold text-neutral-900 mb-2">Final Step</h3>
            <p className="font-body text-sm text-neutral-500 mb-8">Who should we ask for when we call?</p>

            <div className="space-y-6 mb-10">
              <div>
                <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">Full Name</label>
                <input 
                  {...register('name')}
                  placeholder="John Doe"
                  className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm"
                />
                {errors.name && <p className="text-xs text-red-500 mt-2 font-medium">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">Phone Number</label>
                  <input 
                    {...register('phone')}
                    placeholder="(754) 260-8034"
                    className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm"
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-2 font-medium">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">Email Address</label>
                  <input 
                    {...register('email')}
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-2 font-medium">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="block font-body text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">How did you hear about us?</label>
                <select 
                  {...register('source')}
                  className="w-full px-5 py-4 rounded-brand border border-neutral-200 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition-all font-body text-sm appearance-none bg-white"
                >
                  <option value="">Select an option</option>
                  <option value="google">Google Search</option>
                  <option value="facebook">Facebook / Instagram</option>
                  <option value="referral">Friend / Family</option>
                  <option value="neighbor">Saw a job site in the neighborhood</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={prevStep}
                className="px-6 border border-neutral-200 rounded-brand text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <Button 
                type="submit" 
                loading={isSubmitting}
                className="flex-1"
              >
                Send Request to Orel
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

export { QuoteForm }
