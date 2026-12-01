/**
 * Shared validation helpers for website and admin panel forms.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value || '').trim());
}

export function isValidPhone(value) {
  const digits = String(value || '').replace(/[\s\-()+]/g, '');
  return /^\d{10,15}$/.test(digits);
}

export function isValidMediaUrl(value) {
  const v = String(value || '').trim();
  if (!v) return false;
  if (v.startsWith('/assets/') || v.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(v);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateContactForm(form) {
  const errors = {};
  const name = (form.name || '').trim();
  const phone = (form.phone || '').trim();
  const email = (form.email || '').trim();
  const state = (form.state || '').trim();
  const message = (form.message || '').trim();

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!phone) {
    errors.phone = 'Phone or WhatsApp number is required.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid 10–15 digit phone number.';
  }

  if (email && !isValidEmail(email)) {
    errors.email = 'Enter a valid email address (e.g. name@company.com).';
  }

  if ((form.enquiryType || '').includes('Dealership') && !state) {
    errors.state = 'Please enter your state or region for dealership enquiries.';
  }

  if (!message) {
    errors.message = 'Please describe your plant or chemical requirement.';
  } else if (message.length < 10) {
    errors.message = 'Please provide at least 10 characters of detail.';
  } else if (message.length > 1500) {
    errors.message = 'Message cannot exceed 1500 characters.';
  }

  return errors;
}

export function validateProductForm(form) {
  const errors = {};
  if (!(form.code || '').trim() || form.code.trim().length < 2) {
    errors.code = 'Product code is required (min 2 characters).';
  }
  if (!(form.categoryId || '').trim()) {
    errors.categoryId = 'Select a product category.';
  }
  if (!(form.subCategory || '').trim() || form.subCategory.trim().length < 2) {
    errors.subCategory = 'Sub-category is required.';
  }
  if (!(form.application || '').trim() || form.application.trim().length < 3) {
    errors.application = 'Primary application is required.';
  }
  if (!(form.summary || '').trim() || form.summary.trim().length < 10) {
    errors.summary = 'Technical summary must be at least 10 characters.';
  }
  return errors;
}

export function validateGalleryForm(form) {
  const errors = {};
  if (!(form.title || '').trim() || form.title.trim().length < 3) {
    errors.title = 'Title is required (min 3 characters).';
  }
  if (!(form.url || '').trim()) {
    errors.url = 'Upload a file or enter a valid media URL.';
  } else if (!isValidMediaUrl(form.url)) {
    errors.url = 'Enter a valid http(s) URL or /assets/ path.';
  }
  if (form.posterUrl && !isValidMediaUrl(form.posterUrl)) {
    errors.posterUrl = 'Poster URL must be a valid http(s) URL or /assets/ path.';
  }
  return errors;
}

export function validateSiteContentForm(form) {
  const errors = {};
  if (!(form.companyName || '').trim()) {
    errors.companyName = 'Company name is required.';
  }
  if (!(form.contactPerson || '').trim()) {
    errors.contactPerson = 'Contact person is required.';
  }
  if (!(form.phonePrimary || '').trim() || !isValidPhone(form.phonePrimary)) {
    errors.phonePrimary = 'Primary phone must be a valid 10–15 digit number.';
  }
  if ((form.phoneSecondary || '').trim() && !isValidPhone(form.phoneSecondary)) {
    errors.phoneSecondary = 'Secondary phone must be a valid 10–15 digit number.';
  }
  if (!(form.email || '').trim() || !isValidEmail(form.email)) {
    errors.email = 'A valid company email address is required.';
  }
  if (!isValidMediaUrl(form.companyLogoUrl)) {
    errors.companyLogoUrl = 'Company logo must be a valid URL or /assets/ path.';
  }
  return errors;
}
