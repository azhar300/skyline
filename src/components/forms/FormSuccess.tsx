import { CheckCircle2 } from 'lucide-react';

interface FormSuccessProps {
  onReset?: () => void;
}

/** §10: full-panel confirmation state, cyan check icon, navy heading, no auto-redirect. */
export function FormSuccess({ onReset }: FormSuccessProps) {
  return (
    <div role="status" className="flex flex-col items-center rounded-md border border-border bg-white p-12 text-center">
      <CheckCircle2 className="size-12 text-cyan" aria-hidden="true" />
      <h2 className="mt-4 text-h3 text-primary-navy">Quote request received</h2>
      <p className="mt-2 max-w-[45ch] text-body text-text-muted">
        Thank you for reaching out. Our team will review your request and get back to you by email or phone.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-6 text-button text-blue hover:text-cyan hover:underline"
        >
          Submit another request
        </button>
      )}
    </div>
  );
}
