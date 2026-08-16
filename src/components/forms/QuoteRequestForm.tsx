import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Input } from '@/components/primitives/Input';
import { Select } from '@/components/primitives/Select';
import { Textarea } from '@/components/primitives/Textarea';
import { Button } from '@/components/primitives/Button';
import { FormField } from './FormField';
import { FormSuccess } from './FormSuccess';
import { categoryMeta } from '@/data/products';
import { countries } from '@/data/countries';

// Client-provided Formspree endpoint (a static-site-friendly hosted form
// backend — this does not count as "backend infrastructure" we're building
// or maintaining, it's a third-party service the client already has).
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xoeankkr';

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  productInterest: string;
  quantity: string;
  message: string;
}

const initialValues: FormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  productInterest: '',
  quantity: '',
  message: '',
};

function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.company.trim()) errors.company = 'Enter your company name.';
  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.message.trim()) errors.message = 'Tell us a bit about what you need.';
  return errors;
}

/**
 * §3.10: pre-fills Product Interest from a `?product=slug` query param
 * arriving from a Product Detail page's "Request Quote for This Product"
 * CTA. Submits to the client's Formspree endpoint (FORMSPREE_ENDPOINT) via
 * a plain fetch POST with an Accept: application/json header, which tells
 * Formspree to return JSON instead of redirecting — this stays a static
 * site with no backend of our own.
 */
export function QuoteRequestForm() {
  const [searchParams] = useSearchParams();
  const prefillCategory = searchParams.get('product');

  const [values, setValues] = useState<FormValues>({
    ...initialValues,
    productInterest: prefillCategory ?? '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);

    const productLabel =
      categoryMeta.find((c) => c.category === values.productInterest)?.label ??
      (values.productInterest === 'oem-private-label' ? 'OEM / Private Label' : values.productInterest);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          company: values.company,
          email: values.email,
          phone: values.phone,
          country: values.country,
          productInterest: productLabel || undefined,
          quantity: values.quantity || undefined,
          message: values.message,
          _subject: `Quote Request — ${values.company || values.name}`,
        }),
      });

      if (!response.ok) throw new Error('Formspree returned an error response');
      setSubmitted(true);
    } catch {
      setSubmitError(
        "We couldn't send that just now — please try again, or reach us directly via WhatsApp, phone, or email below.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <FormSuccess
        onReset={() => {
          setValues(initialValues);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField label="Name" required error={errors.name}>
          <Input value={values.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" />
        </FormField>
        <FormField label="Company" required error={errors.company}>
          <Input value={values.company} onChange={(e) => update('company', e.target.value)} autoComplete="organization" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField label="Email" required error={errors.email}>
          <Input type="email" value={values.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" />
        </FormField>
        <FormField label="Phone / WhatsApp" error={errors.phone}>
          <Input type="tel" value={values.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <FormField label="Country" error={errors.country}>
          <Select value={values.country} onChange={(e) => update('country', e.target.value)}>
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Product Interest" error={errors.productInterest}>
          <Select value={values.productInterest} onChange={(e) => update('productInterest', e.target.value)}>
            <option value="">Select a category</option>
            {categoryMeta.map((c) => (
              <option key={c.category} value={c.category}>
                {c.label}
              </option>
            ))}
            <option value="oem-private-label">OEM / Private Label</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Quantity" error={errors.quantity} helpText="Approximate order quantity, if known.">
        <Input value={values.quantity} onChange={(e) => update('quantity', e.target.value)} />
      </FormField>

      <FormField label="Message" required error={errors.message}>
        <Textarea value={values.message} onChange={(e) => update('message', e.target.value)} rows={4} />
      </FormField>

      {submitError && (
        <p role="alert" className="text-body-sm text-error">
          {submitError}
        </p>
      )}

      <Button type="submit" variant="primary" size="hero" loading={submitting} className="w-full md:w-auto">
        Submit Quote Request
      </Button>
    </form>
  );
}
