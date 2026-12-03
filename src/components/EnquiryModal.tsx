import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

interface EnquiryModalProps {
  isOpen: boolean;
  productName: string;
  artisanName: string;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  productName,
  artisanName,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [productOfInterest, setProductOfInterest] = useState(productName);
  const [message, setMessage] = useState(
    'I am interested in this product and would like to know more about its availability.'
  );
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    productOfInterest?: string;
    message?: string;
  }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync product name whenever modal opens for a product
  useEffect(() => {
    if (isOpen) {
      setProductOfInterest(productName);
      setMessage(
        'I am interested in this product and would like to know more about its availability.'
      );
      setErrors({});
      setIsSubmitted(false);
    }
  }, [isOpen, productName]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateContact = (value: string) => {
    const trimmed = value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmed.replace(/\D/g, '');
    return emailRegex.test(trimmed) || digitsOnly.length >= 10;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!contact.trim()) {
      nextErrors.contact = 'Please enter your email address or phone number.';
    } else if (!validateContact(contact)) {
      nextErrors.contact =
        'Enter a valid email address or a phone number with at least 10 digits.';
    }
    if (!productOfInterest.trim()) {
      nextErrors.productOfInterest = 'Please specify the product of interest.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please enter a short message for the enquiry.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2A20]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg shadow-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E3D8C6] flex items-start justify-between gap-4 bg-[#F8F3EA]">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38] mb-1">
              Product Enquiry
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-serif text-2xl font-semibold text-[#3B2A20]"
            >
              Enquire About This Product
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="p-2 rounded-md text-[#665144] hover:text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3.5 bg-[#7D8B68]/10 border border-[#7D8B68]/30 rounded-lg p-4">
                <CheckCircle2
                  className="w-6 h-6 text-[#5B6948] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-semibold text-[#3B2A20]">
                    Thank you! Your enquiry has been submitted.
                  </h3>
                  <p className="text-sm text-[#3B2A20]/85 leading-relaxed">
                    The artisan can now be contacted regarding the product.
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F3EA] border border-[#E3D8C6] rounded-md p-4 text-sm space-y-1.5 text-[#665144]">
                <p>
                  <span className="font-medium text-[#3B2A20]">Product:</span>{' '}
                  {productOfInterest}
                </p>
                <p>
                  <span className="font-medium text-[#3B2A20]">Artisan:</span>{' '}
                  {artisanName}
                </p>
                <p>
                  <span className="font-medium text-[#3B2A20]">Enquirer:</span>{' '}
                  {name} ({contact})
                </p>
              </div>

              <p className="text-xs text-[#665144] leading-relaxed">
                Prototype note: This demonstration records your enquiry in the
                browser preview only; no live message has been transmitted to an
                external server.
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#3B2A20] text-[#F8F3EA] hover:bg-[#523B2E] cursor-pointer transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Your Name */}
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                >
                  Your Name <span className="text-[#B85C38]">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-2.5 bg-[#F8F3EA] border rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-[#B85C38]'
                      : 'border-[#E3D8C6] focus:border-[#B85C38]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A4828]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email or Phone */}
              <div>
                <label
                  htmlFor="enquiry-contact"
                  className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                >
                  Email or Phone <span className="text-[#B85C38]">*</span>
                </label>
                <input
                  id="enquiry-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g. name@example.com or 9876543210"
                  className={`w-full px-3.5 py-2.5 bg-[#F8F3EA] border rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:outline-none transition-colors ${
                    errors.contact
                      ? 'border-[#B85C38]'
                      : 'border-[#E3D8C6] focus:border-[#B85C38]'
                  }`}
                />
                {errors.contact && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A4828]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.contact}</span>
                  </p>
                )}
              </div>

              {/* Product of Interest */}
              <div>
                <label
                  htmlFor="enquiry-product"
                  className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                >
                  Product of Interest <span className="text-[#B85C38]">*</span>
                </label>
                <input
                  id="enquiry-product"
                  type="text"
                  value={productOfInterest}
                  onChange={(e) => setProductOfInterest(e.target.value)}
                  className={`w-full px-3.5 py-2.5 bg-[#EFE7D8]/70 border rounded-md text-sm font-medium text-[#3B2A20] focus:bg-[#FFFDF9] focus:outline-none transition-colors ${
                    errors.productOfInterest
                      ? 'border-[#B85C38]'
                      : 'border-[#E3D8C6] focus:border-[#B85C38]'
                  }`}
                />
                {errors.productOfInterest && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A4828]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.productOfInterest}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                >
                  Message <span className="text-[#B85C38]">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`w-full px-3.5 py-2.5 bg-[#F8F3EA] border rounded-md text-sm text-[#3B2A20] leading-relaxed focus:bg-[#FFFDF9] focus:outline-none transition-colors ${
                    errors.message
                      ? 'border-[#B85C38]'
                      : 'border-[#E3D8C6] focus:border-[#B85C38]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A4828]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium rounded-md border border-[#E3D8C6] text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors whitespace-nowrap"
                >
                  Send Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
