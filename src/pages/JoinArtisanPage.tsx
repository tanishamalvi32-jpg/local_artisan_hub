import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  X,
} from 'lucide-react';
import { CRAFT_CATEGORIES } from '../data/craftData';
import type { PageRoute } from '../components/Navbar';

interface JoinArtisanPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface FormState {
  name: string;
  location: string;
  villageTown: string;
  contact: string;
  craftType: string;
  experienceYears: string;
  craftDescription: string;
  productName: string;
  productDescription: string;
  productCategory: string;
  aboutStory: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  location: '',
  villageTown: '',
  contact: '',
  craftType: '',
  experienceYears: '',
  craftDescription: '',
  productName: '',
  productDescription: '',
  productCategory: '',
  aboutStory: '',
};

export function JoinArtisanPage({ onNavigate }: JoinArtisanPageProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [imageFileName, setImageFileName] = useState<string>('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  const craftOptions = [
    ...CRAFT_CATEGORIES.map((c) => c.name),
    'Woodwork',
    'Traditional Clothing',
    'Other Traditional Craft',
  ];

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageFileName('');
    setImagePreviewUrl('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.location.trim())
      nextErrors.location = 'Please enter your state or region.';
    if (!form.villageTown.trim())
      nextErrors.villageTown = 'Please enter your village or town.';
    if (!form.contact.trim())
      nextErrors.contact = 'Please enter a phone number or email address.';
    if (!form.craftType.trim())
      nextErrors.craftType = 'Please select your craft type.';
    if (!form.experienceYears.trim())
      nextErrors.experienceYears = 'Please enter your years of experience.';
    if (!form.craftDescription.trim())
      nextErrors.craftDescription =
        'Please provide a short description of your craft.';
    if (!form.productName.trim())
      nextErrors.productName = 'Please enter a product name.';
    if (!form.productCategory.trim())
      nextErrors.productCategory = 'Please choose a product category.';
    if (!form.productDescription.trim())
      nextErrors.productDescription = 'Please describe your product.';
    if (!form.aboutStory.trim())
      nextErrors.aboutStory =
        'Please share a short note about your craft and story.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setForm(INITIAL_FORM);
    clearImage();
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="paper-grain min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-[#FFFDF9] border-b border-[#E3D8C6] py-12 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38] mb-2">
            Join as an Artisan
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2A20] leading-tight">
            Bring Your Craft to a Wider Audience
          </h1>
          <p className="text-base sm:text-lg text-[#665144] mt-3 leading-relaxed">
            Are you a rural artisan or part of a traditional craft community?
            Create a profile and showcase your work through LOCAL ARTISAN HUB.
          </p>
        </div>
      </section>

      {/* Form or Confirmation State */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-8 sm:p-10 space-y-6">
              <div className="flex items-start gap-4 bg-[#7D8B68]/10 border border-[#7D8B68]/30 rounded-lg p-5">
                <CheckCircle2
                  className="w-7 h-7 text-[#5B6948] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h2 className="font-serif text-2xl font-semibold text-[#3B2A20]">
                    Thank you for your interest in LOCAL ARTISAN HUB. Your
                    artisan profile request has been recorded.
                  </h2>
                  <p className="text-sm text-[#665144]">
                    Prototype note: This Design Thinking prototype validates and
                    displays your recorded submission locally without sending
                    data to an external backend.
                  </p>
                </div>
              </div>

              {/* Recorded Summary */}
              <div className="bg-[#F8F3EA] border border-[#E3D8C6] rounded-lg p-6 space-y-3 text-sm">
                <h3 className="font-serif text-lg font-semibold text-[#3B2A20]">
                  Recorded Profile Summary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#665144]">
                  <p>
                    <span className="font-medium text-[#3B2A20]">Artisan:</span>{' '}
                    {form.name}
                  </p>
                  <p>
                    <span className="font-medium text-[#3B2A20]">Location:</span>{' '}
                    {form.villageTown}, {form.location}
                  </p>
                  <p>
                    <span className="font-medium text-[#3B2A20]">Craft:</span>{' '}
                    {form.craftType} ({form.experienceYears} years)
                  </p>
                  <p>
                    <span className="font-medium text-[#3B2A20]">
                      Featured Product:
                    </span>{' '}
                    {form.productName} ({form.productCategory})
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors"
                >
                  <span>Explore Crafts</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md border border-[#3B2A20] text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors"
                >
                  Submit Another Profile
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-6 sm:p-10 space-y-10"
            >
              {/* Section 1: Personal Information */}
              <fieldset className="space-y-5">
                <legend className="font-serif text-2xl font-semibold text-[#3B2A20] pb-2 border-b border-[#EFE7D8] w-full">
                  Personal Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="join-name"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Name <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="e.g. Meena Devi"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.name && (
                      <FieldError message={errors.name} />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-location"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Location (State / Region){' '}
                      <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-location"
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        handleFieldChange('location', e.target.value)
                      }
                      placeholder="e.g. Gujarat, Rajasthan"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.location && <FieldError message={errors.location} />}
                  </div>

                  <div>
                    <label
                      htmlFor="join-village"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Village / Town <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-village"
                      type="text"
                      value={form.villageTown}
                      onChange={(e) =>
                        handleFieldChange('villageTown', e.target.value)
                      }
                      placeholder="e.g. Bhujodi, Kutch"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.villageTown && (
                      <FieldError message={errors.villageTown} />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-contact"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Phone or Email <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) =>
                        handleFieldChange('contact', e.target.value)
                      }
                      placeholder="Phone number or email address"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.contact && <FieldError message={errors.contact} />}
                  </div>
                </div>
              </fieldset>

              {/* Section 2: Craft Information */}
              <fieldset className="space-y-5">
                <legend className="font-serif text-2xl font-semibold text-[#3B2A20] pb-2 border-b border-[#EFE7D8] w-full">
                  Craft Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="join-craft-type"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Craft Type <span className="text-[#B85C38]">*</span>
                    </label>
                    <select
                      id="join-craft-type"
                      value={form.craftType}
                      onChange={(e) =>
                        handleFieldChange('craftType', e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    >
                      <option value="">Select your craft type</option>
                      {craftOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.craftType && (
                      <FieldError message={errors.craftType} />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-experience"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Years of Experience{' '}
                      <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-experience"
                      type="number"
                      min="0"
                      max="90"
                      value={form.experienceYears}
                      onChange={(e) =>
                        handleFieldChange('experienceYears', e.target.value)
                      }
                      placeholder="e.g. 12"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] tabular-nums focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.experienceYears && (
                      <FieldError message={errors.experienceYears} />
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-craft-desc"
                    className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                  >
                    Short Description of Your Craft{' '}
                    <span className="text-[#B85C38]">*</span>
                  </label>
                  <textarea
                    id="join-craft-desc"
                    rows={3}
                    value={form.craftDescription}
                    onChange={(e) =>
                      handleFieldChange('craftDescription', e.target.value)
                    }
                    placeholder="Briefly describe the materials, tools, and traditional techniques you practice."
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                  />
                  {errors.craftDescription && (
                    <FieldError message={errors.craftDescription} />
                  )}
                </div>
              </fieldset>

              {/* Section 3: Product Information */}
              <fieldset className="space-y-5">
                <legend className="font-serif text-2xl font-semibold text-[#3B2A20] pb-2 border-b border-[#EFE7D8] w-full">
                  Product Information
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="join-product-name"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Product Name <span className="text-[#B85C38]">*</span>
                    </label>
                    <input
                      id="join-product-name"
                      type="text"
                      value={form.productName}
                      onChange={(e) =>
                        handleFieldChange('productName', e.target.value)
                      }
                      placeholder="e.g. Hand-painted Clay Pot"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    />
                    {errors.productName && (
                      <FieldError message={errors.productName} />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-product-category"
                      className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                    >
                      Product Category <span className="text-[#B85C38]">*</span>
                    </label>
                    <select
                      id="join-product-category"
                      value={form.productCategory}
                      onChange={(e) =>
                        handleFieldChange('productCategory', e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                    >
                      <option value="">Select category</option>
                      {CRAFT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    {errors.productCategory && (
                      <FieldError message={errors.productCategory} />
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="join-product-desc"
                    className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                  >
                    Product Description{' '}
                    <span className="text-[#B85C38]">*</span>
                  </label>
                  <textarea
                    id="join-product-desc"
                    rows={3}
                    value={form.productDescription}
                    onChange={(e) =>
                      handleFieldChange('productDescription', e.target.value)
                    }
                    placeholder="Describe what makes this handmade product special."
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                  />
                  {errors.productDescription && (
                    <FieldError message={errors.productDescription} />
                  )}
                </div>

                {/* Product Image Upload */}
                <div>
                  <label
                    htmlFor="join-product-image"
                    className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                  >
                    Product Image Upload
                  </label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label
                      htmlFor="join-product-image"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-dashed border-[#B85C38]/60 bg-[#F8F3EA] hover:bg-[#EFE7D8] text-sm font-medium text-[#3B2A20] cursor-pointer transition-colors"
                    >
                      <ImagePlus className="w-4 h-4 text-[#B85C38]" aria-hidden="true" />
                      <span>
                        {imageFileName ? 'Change Image' : 'Choose Craft Image'}
                      </span>
                      <input
                        id="join-product-image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>

                    {imageFileName && (
                      <div className="flex items-center gap-3 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md px-3 py-1.5">
                        {imagePreviewUrl && (
                          <img
                            src={imagePreviewUrl}
                            alt="Uploaded product preview"
                            className="w-10 h-10 object-cover rounded"
                          />
                        )}
                        <span className="text-xs text-[#3B2A20] truncate max-w-[200px]">
                          {imageFileName}
                        </span>
                        <button
                          type="button"
                          onClick={clearImage}
                          aria-label="Remove uploaded image"
                          className="p-1 text-[#665144] hover:text-[#3B2A20] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Section 4: About You */}
              <fieldset className="space-y-4">
                <legend className="font-serif text-2xl font-semibold text-[#3B2A20] pb-2 border-b border-[#EFE7D8] w-full">
                  About You
                </legend>
                <div>
                  <label
                    htmlFor="join-about-story"
                    className="block text-sm font-medium text-[#3B2A20] mb-1.5"
                  >
                    Tell us briefly about your craft, your techniques or your
                    story. <span className="text-[#B85C38]">*</span>
                  </label>
                  <textarea
                    id="join-about-story"
                    rows={4}
                    value={form.aboutStory}
                    onChange={(e) =>
                      handleFieldChange('aboutStory', e.target.value)
                    }
                    placeholder="Share how you learned your craft, your community traditions, or what inspires your work."
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none"
                  />
                  {errors.aboutStory && (
                    <FieldError message={errors.aboutStory} />
                  )}
                </div>
              </fieldset>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EFE7D8]">
                <p className="text-xs text-[#665144]">
                  Fields marked with <span className="text-[#B85C38]">*</span>{' '}
                  are required.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm sm:text-base font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors whitespace-nowrap"
                >
                  Submit Artisan Profile
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#9A4828]">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
