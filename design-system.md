# RankSurge Design System

## Brand Overview
RankSurge is a professional SEO and digital marketing platform focused on helping businesses improve their search engine rankings. The design should convey trust, professionalism, growth, and technological expertise.

## 1. Color Palette

### Primary Colors
```css
/* Professional Blues/Teals */
--primary-50: #f0f9ff;   /* Light background tints */
--primary-100: #e0f2fe;  /* Subtle backgrounds */
--primary-200: #bae6fd;  /* Disabled states */
--primary-300: #7dd3fc;  /* Borders and dividers */
--primary-400: #38bdf8;  /* Secondary elements */
--primary-500: #0ea5e9;  /* Primary brand color */
--primary-600: #0284c7;  /* Hover states */
--primary-700: #0369a1;  /* Active states */
--primary-800: #075985;  /* Text on light backgrounds */
--primary-900: #0c4a6e;  /* Headings and emphasis */
```

### Accent Colors
```css
/* Success Green */
--success-50: #f0fdf4;
--success-100: #dcfce7;
--success-500: #22c55e;  /* Success messages, checkmarks */
--success-600: #16a34a;  /* Hover states */
--success-700: #15803d;  /* Active states */

/* CTA Orange */
--cta-50: #fff7ed;
--cta-100: #ffedd5;
--cta-500: #f97316;      /* Primary CTA buttons */
--cta-600: #ea580c;      /* CTA hover states */
--cta-700: #c2410c;      /* CTA active states */

/* Warning/Alert */
--warning-50: #fefce8;
--warning-500: #eab308;
--warning-600: #ca8a04;

/* Error Red */
--error-50: #fef2f2;
--error-500: #ef4444;
--error-600: #dc2626;
```

### Neutral Colors
```css
/* Grays for text and backgrounds */
--neutral-50: #fafafa;   /* Page backgrounds */
--neutral-100: #f5f5f5;  /* Card backgrounds */
--neutral-200: #e5e5e5;  /* Borders */
--neutral-300: #d4d4d4;  /* Disabled text */
--neutral-400: #a3a3a3;  /* Placeholder text */
--neutral-500: #737373;  /* Secondary text */
--neutral-600: #525252;  /* Body text */
--neutral-700: #404040;  /* Emphasis text */
--neutral-800: #262626;  /* Headings */
--neutral-900: #171717;  /* High contrast text */
--white: #ffffff;
--black: #000000;
```

### Usage Guidelines
- **Primary Blue**: Main brand elements, links, primary buttons
- **CTA Orange**: Call-to-action buttons, conversion elements
- **Success Green**: Positive feedback, checkmarks, success states
- **Neutrals**: Text hierarchy, backgrounds, borders
- **Always ensure 4.5:1 contrast ratio for accessibility**

## 2. Typography System

### Font Families
```css
/* Primary Font Stack */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Headings Font (Alternative) */
--font-headings: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Monospace for code/technical content */
--font-mono: 'JetBrains Mono', 'Fira Code', Monaco, 'Cascadia Code', monospace;
```

### Type Scale
```css
/* Font Sizes */
--text-xs: 0.75rem;      /* 12px - Small labels, captions */
--text-sm: 0.875rem;     /* 14px - Secondary text */
--text-base: 1rem;       /* 16px - Body text */
--text-lg: 1.125rem;     /* 18px - Large body text */
--text-xl: 1.25rem;      /* 20px - Small headings */
--text-2xl: 1.5rem;      /* 24px - Section headings */
--text-3xl: 1.875rem;    /* 30px - Page headings */
--text-4xl: 2.25rem;     /* 36px - Hero headings */
--text-5xl: 3rem;        /* 48px - Large hero text */
--text-6xl: 3.75rem;     /* 60px - Display headings */

/* Line Heights */
--leading-tight: 1.25;   /* Headings */
--leading-snug: 1.375;   /* Subheadings */
--leading-normal: 1.5;   /* Body text */
--leading-relaxed: 1.625; /* Large text blocks */

/* Letter Spacing */
--tracking-tight: -0.025em;  /* Large headings */
--tracking-normal: 0em;      /* Body text */
--tracking-wide: 0.025em;    /* Small caps, buttons */
```

### Typography Usage
```css
/* Heading Styles */
.heading-hero {
  font-family: var(--font-headings);
  font-size: var(--text-5xl);
  font-weight: 700;
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--neutral-900);
}

.heading-section {
  font-family: var(--font-headings);
  font-size: var(--text-3xl);
  font-weight: 600;
  line-height: var(--leading-snug);
  color: var(--neutral-800);
}

.heading-subsection {
  font-family: var(--font-headings);
  font-size: var(--text-xl);
  font-weight: 600;
  line-height: var(--leading-snug);
  color: var(--neutral-700);
}

/* Body Text Styles */
.text-body {
  font-family: var(--font-primary);
  font-size: var(--text-base);
  font-weight: 400;
  line-height: var(--leading-normal);
  color: var(--neutral-600);
}

.text-large {
  font-family: var(--font-primary);
  font-size: var(--text-lg);
  font-weight: 400;
  line-height: var(--leading-relaxed);
  color: var(--neutral-600);
}

.text-small {
  font-family: var(--font-primary);
  font-size: var(--text-sm);
  font-weight: 400;
  line-height: var(--leading-normal);
  color: var(--neutral-500);
}
```

## 3. Component Designs

### CTA Buttons

#### Primary Button
```css
.btn-primary {
  background: var(--cta-500);
  color: var(--white);
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-family: var(--font-primary);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: var(--tracking-wide);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.btn-primary:hover {
  background: var(--cta-600);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
}

.btn-primary:active {
  background: var(--cta-700);
  transform: translateY(0);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: var(--primary-600);
  border: 2px solid var(--primary-600);
  border-radius: 8px;
  padding: 10px 22px;
  font-family: var(--font-primary);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: var(--tracking-wide);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: var(--primary-600);
  color: var(--white);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.3);
}
```

#### Button Sizes
```css
.btn-small {
  padding: 8px 16px;
  font-size: var(--text-sm);
}

.btn-large {
  padding: 16px 32px;
  font-size: var(--text-lg);
}
```

### Pricing Cards
```css
.pricing-card {
  background: var(--white);
  border: 1px solid var(--neutral-200);
  border-radius: 12px;
  padding: 32px 24px;
  position: relative;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.pricing-card:hover {
  border-color: var(--primary-300);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.pricing-card.featured {
  border-color: var(--primary-500);
  box-shadow: 0 8px 25px rgba(14, 165, 233, 0.15);
}

.pricing-card.featured::before {
  content: "Most Popular";
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  color: var(--white);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: var(--text-sm);
  font-weight: 600;
}

.pricing-amount {
  font-size: var(--text-4xl);
  font-weight: 700;
  color: var(--neutral-900);
  margin-bottom: 8px;
}

.pricing-period {
  color: var(--neutral-500);
  font-size: var(--text-sm);
}

.pricing-features {
  list-style: none;
  padding: 0;
  margin: 24px 0;
}

.pricing-features li {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  font-size: var(--text-sm);
  color: var(--neutral-600);
}

.pricing-features li::before {
  content: "✓";
  color: var(--success-500);
  font-weight: 600;
  margin-right: 12px;
  font-size: var(--text-base);
}
```

### Testimonial Cards
```css
.testimonial-card {
  background: var(--white);
  border-radius: 12px;
  padding: 24px;
  border: 1px solid var(--neutral-200);
  transition: all 0.3s ease;
  position: relative;
}

.testimonial-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.testimonial-quote {
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
  color: var(--neutral-700);
  margin-bottom: 20px;
  font-style: italic;
}

.testimonial-quote::before {
  content: """;
  font-size: var(--text-2xl);
  color: var(--primary-300);
  font-weight: 700;
}

.testimonial-quote::after {
  content: """;
  font-size: var(--text-2xl);
  color: var(--primary-300);
  font-weight: 700;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--primary-100);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: var(--primary-700);
}

.testimonial-name {
  font-weight: 600;
  color: var(--neutral-800);
  font-size: var(--text-sm);
}

.testimonial-role {
  color: var(--neutral-500);
  font-size: var(--text-xs);
}

.rating {
  display: flex;
  gap: 2px;
  margin-top: 4px;
}

.rating-star {
  color: #fbbf24;
  font-size: var(--text-sm);
}
```

### Feature Icons and Badges
```css
.feature-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-size: 24px;
  margin-bottom: 16px;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
}

.badge-success {
  background: var(--success-100);
  color: var(--success-700);
}

.badge-primary {
  background: var(--primary-100);
  color: var(--primary-700);
}

.badge-warning {
  background: var(--warning-100);
  color: var(--warning-700);
}
```

### Progress Indicators (3-Step Process)
```css
.process-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 600px;
  margin: 0 auto;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.process-step-number {
  width: 60px;
  height: 60px;
  background: var(--primary-500);
  color: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xl);
  font-weight: 600;
  margin-bottom: 12px;
  position: relative;
  z-index: 2;
}

.process-step.completed .process-step-number {
  background: var(--success-500);
}

.process-step-title {
  font-weight: 600;
  color: var(--neutral-800);
  text-align: center;
  font-size: var(--text-sm);
  margin-bottom: 4px;
}

.process-step-description {
  color: var(--neutral-500);
  text-align: center;
  font-size: var(--text-xs);
  max-width: 120px;
}

.process-connector {
  position: absolute;
  top: 30px;
  left: 60px;
  right: -60px;
  height: 2px;
  background: var(--neutral-200);
  z-index: 1;
}

.process-step.completed .process-connector {
  background: var(--success-500);
}

.process-step:last-child .process-connector {
  display: none;
}
```

## 4. Layout Specifications

### Grid System and Spacing
```css
/* Spacing Scale (8px base unit) */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
--space-32: 8rem;    /* 128px */

/* Container Widths */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1536px;

/* Content Max Width */
--content-max-width: 1200px;
```

### Section Padding and Margins
```css
.section {
  padding: var(--space-16) var(--space-4);
}

.section-large {
  padding: var(--space-24) var(--space-4);
}

.container {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 0 var(--space-4);
}

@media (min-width: 768px) {
  .section {
    padding: var(--space-20) var(--space-6);
  }

  .section-large {
    padding: var(--space-32) var(--space-6);
  }

  .container {
    padding: 0 var(--space-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 0 var(--space-8);
  }
}
```

### Mobile Breakpoints
```css
/* Mobile First Approach */
/* Default: 0-767px (Mobile) */

@media (min-width: 768px) {
  /* Tablet */
}

@media (min-width: 1024px) {
  /* Desktop */
}

@media (min-width: 1280px) {
  /* Large Desktop */
}

@media (min-width: 1536px) {
  /* Extra Large Desktop */
}
```

### Grid System
```css
.grid {
  display: grid;
  gap: var(--space-6);
}

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }

@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
  .md\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
}

@media (min-width: 1024px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
  .lg\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
}
```

## 5. Interaction Patterns

### Hover States
```css
/* Interactive Elements Base */
.interactive {
  transition: all 0.2s ease;
  cursor: pointer;
}

.interactive:hover {
  transform: translateY(-1px);
}

/* Card Hover Effects */
.card-hover {
  transition: all 0.3s ease;
}

.card-hover:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

/* Link Hover Effects */
.link {
  color: var(--primary-600);
  text-decoration: none;
  position: relative;
  transition: color 0.2s ease;
}

.link:hover {
  color: var(--primary-700);
}

.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-600);
  transition: width 0.3s ease;
}

.link:hover::after {
  width: 100%;
}
```

### Loading States
```css
.loading {
  position: relative;
  pointer-events: none;
  opacity: 0.7;
}

.loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  border: 2px solid var(--neutral-200);
  border-top: 2px solid var(--primary-500);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: translate(-50%, -50%) rotate(0deg); }
  100% { transform: translate(-50%, -50%) rotate(360deg); }
}

/* Form Loading State */
.form-loading .btn-primary {
  background: var(--neutral-400);
  cursor: not-allowed;
}

.form-loading .btn-primary::after {
  content: '';
  width: 16px;
  height: 16px;
  border: 2px solid var(--white);
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-left: 8px;
  display: inline-block;
}
```

### Success/Error Messages
```css
.message {
  padding: 12px 16px;
  border-radius: 8px;
  font-size: var(--text-sm);
  font-weight: 500;
  margin-bottom: var(--space-4);
  display: flex;
  align-items: center;
  gap: 8px;
}

.message-success {
  background: var(--success-50);
  color: var(--success-700);
  border: 1px solid var(--success-200);
}

.message-error {
  background: var(--error-50);
  color: var(--error-700);
  border: 1px solid var(--error-200);
}

.message-warning {
  background: var(--warning-50);
  color: var(--warning-700);
  border: 1px solid var(--warning-200);
}

.message-info {
  background: var(--primary-50);
  color: var(--primary-700);
  border: 1px solid var(--primary-200);
}

.message-icon {
  font-size: var(--text-base);
  flex-shrink: 0;
}
```

### Smooth Scroll Animations
```css
/* Scroll Behavior */
html {
  scroll-behavior: smooth;
}

/* Fade In Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

/* Intersection Observer Classes */
.fade-in {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease-out;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger Animation for Lists */
.stagger-animation > * {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.4s ease-out;
}

.stagger-animation.visible > *:nth-child(1) { transition-delay: 0.1s; }
.stagger-animation.visible > *:nth-child(2) { transition-delay: 0.2s; }
.stagger-animation.visible > *:nth-child(3) { transition-delay: 0.3s; }
.stagger-animation.visible > *:nth-child(4) { transition-delay: 0.4s; }

.stagger-animation.visible > * {
  opacity: 1;
  transform: translateY(0);
}
```

## 6. Logo Concept - RankSurge

### SVG Logo Design
```svg
<svg width="160" height="40" viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg">
  <!-- Background Circle -->
  <circle cx="20" cy="20" r="18" fill="url(#gradient1)" stroke="none"/>

  <!-- Arrow/Growth Symbol -->
  <path d="M10 25 L20 12 L30 18 L30 25"
        stroke="white"
        stroke-width="2.5"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"/>

  <!-- Arrow Head -->
  <path d="M25 15 L30 18 L27 22"
        stroke="white"
        stroke-width="2.5"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"/>

  <!-- Company Name -->
  <text x="45" y="16"
        font-family="Poppins, sans-serif"
        font-size="14"
        font-weight="700"
        fill="#0c4a6e">
    Rank
  </text>

  <text x="45" y="30"
        font-family="Poppins, sans-serif"
        font-size="14"
        font-weight="700"
        fill="#f97316">
    Surge
  </text>

  <!-- Gradient Definitions -->
  <defs>
    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0ea5e9"/>
      <stop offset="100%" style="stop-color:#0284c7"/>
    </linearGradient>
  </defs>
</svg>
```

### CSS Logo Alternative
```css
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-headings);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.logo-icon::before {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 6px;
  right: 6px;
  height: 2px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 1px;
}

.logo-icon::after {
  content: '↗';
  color: white;
  font-size: 18px;
  font-weight: 700;
  transform: rotate(-15deg);
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.logo-rank {
  color: var(--primary-800);
}

.logo-surge {
  color: var(--cta-500);
}
```

## 7. Form Styles

### Input Fields
```css
.form-group {
  margin-bottom: var(--space-4);
}

.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--neutral-700);
  margin-bottom: var(--space-2);
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--neutral-300);
  border-radius: 8px;
  font-size: var(--text-base);
  color: var(--neutral-700);
  background: var(--white);
  transition: all 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
}

.form-input::placeholder {
  color: var(--neutral-400);
}

.form-input.error {
  border-color: var(--error-500);
}

.form-input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.form-error {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
  color: var(--error-600);
}

.form-help {
  margin-top: var(--space-1);
  font-size: var(--text-xs);
  color: var(--neutral-500);
}
```

### Checkbox and Radio Styles
```css
.checkbox-group,
.radio-group {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.checkbox,
.radio {
  width: 18px;
  height: 18px;
  border: 2px solid var(--neutral-300);
  background: var(--white);
  cursor: pointer;
  transition: all 0.2s ease;
}

.checkbox {
  border-radius: 4px;
}

.radio {
  border-radius: 50%;
}

.checkbox:checked,
.radio:checked {
  background: var(--primary-500);
  border-color: var(--primary-500);
}

.checkbox:checked::after {
  content: '✓';
  color: white;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.radio:checked::after {
  content: '';
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
  margin: 3px;
}
```

## 8. Utility Classes

### Spacing Utilities
```css
/* Margin */
.m-0 { margin: 0; }
.m-1 { margin: var(--space-1); }
.m-2 { margin: var(--space-2); }
.m-4 { margin: var(--space-4); }
.m-6 { margin: var(--space-6); }
.m-8 { margin: var(--space-8); }

.mt-0 { margin-top: 0; }
.mt-1 { margin-top: var(--space-1); }
.mt-2 { margin-top: var(--space-2); }
.mt-4 { margin-top: var(--space-4); }
.mt-6 { margin-top: var(--space-6); }
.mt-8 { margin-top: var(--space-8); }

.mb-0 { margin-bottom: 0; }
.mb-1 { margin-bottom: var(--space-1); }
.mb-2 { margin-bottom: var(--space-2); }
.mb-4 { margin-bottom: var(--space-4); }
.mb-6 { margin-bottom: var(--space-6); }
.mb-8 { margin-bottom: var(--space-8); }

/* Padding */
.p-0 { padding: 0; }
.p-1 { padding: var(--space-1); }
.p-2 { padding: var(--space-2); }
.p-4 { padding: var(--space-4); }
.p-6 { padding: var(--space-6); }
.p-8 { padding: var(--space-8); }
```

### Text Utilities
```css
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }

.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }

.uppercase { text-transform: uppercase; }
.lowercase { text-transform: lowercase; }
.capitalize { text-transform: capitalize; }
```

### Display Utilities
```css
.block { display: block; }
.inline-block { display: inline-block; }
.inline { display: inline; }
.flex { display: flex; }
.grid { display: grid; }
.hidden { display: none; }

.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }

.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.items-end { align-items: flex-end; }

.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-start { justify-content: flex-start; }
.justify-end { justify-content: flex-end; }

.gap-1 { gap: var(--space-1); }
.gap-2 { gap: var(--space-2); }
.gap-4 { gap: var(--space-4); }
.gap-6 { gap: var(--space-6); }
.gap-8 { gap: var(--space-8); }
```

## 9. Accessibility Guidelines

### Color Contrast
- Ensure all text has at least 4.5:1 contrast ratio
- Use color plus additional indicators (icons, text) for important information
- Test with color blindness simulators

### Focus States
```css
.focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

button:focus-visible,
input:focus-visible,
a:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}
```

### Screen Reader Support
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## 10. Performance Considerations

### Critical CSS
Load critical styles inline for above-the-fold content:
- Typography system
- Layout containers
- Button styles
- Header/navigation styles

### Font Loading
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');

/* Font loading optimization */
.font-loading {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### Animation Performance
- Use `transform` and `opacity` for animations
- Prefer CSS animations over JavaScript for simple transitions
- Use `will-change` sparingly and remove after animation

This design system provides a comprehensive foundation for building the RankSurge landing page with consistent, professional, and accessible components. All colors, typography, and components are designed to work together harmoniously while maintaining excellent usability and visual hierarchy.