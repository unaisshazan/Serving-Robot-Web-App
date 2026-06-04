'use client'

import { analytics } from './firebase';
import { logEvent } from 'firebase/analytics';

// Type-safe analytics event logging
// Using string type for custom events (Firebase Analytics supports custom event names)
export const logAnalyticsEvent = (
  eventName: string,
  eventParams?: { [key: string]: any }
) => {
  if (analytics) {
    // Type assertion for custom events - Firebase Analytics accepts custom event names
    logEvent(analytics, eventName as any, eventParams);
  }
};

// Predefined event helpers
export const analyticsEvents = {
  // Page views
  pageView: (pageName: string) => {
    logAnalyticsEvent('page_view', { page_title: pageName });
  },

  // Contact form
  contactFormSubmit: () => {
    logAnalyticsEvent('contact_form_submit');
  },

  contactFormStart: () => {
    logAnalyticsEvent('contact_form_start');
  },

  // Service clicks
  serviceClick: (serviceName: string) => {
    logAnalyticsEvent('service_click', { service_name: serviceName });
  },

  // CTA clicks
  ctaClick: (ctaName: string, location: string) => {
    logAnalyticsEvent('cta_click', {
      cta_name: ctaName,
      location: location,
    });
  },

  // Button clicks
  buttonClick: (buttonName: string, location: string) => {
    logAnalyticsEvent('button_click', {
      button_name: buttonName,
      location: location,
    });
  },

  // Link clicks
  linkClick: (linkText: string, linkUrl: string) => {
    logAnalyticsEvent('link_click', {
      link_text: linkText,
      link_url: linkUrl,
    });
  },

  // Scroll depth
  scrollDepth: (depth: number) => {
    logAnalyticsEvent('scroll_depth', { depth: depth });
  },
};
