'use client';

type EventName =
  | 'quiz_started'
  | 'quiz_step'
  | 'quiz_completed'
  | 'report_generated'
  | 'blur_cta_clicked'
  | 'lead_registered'
  | 'product_clicked'
  | 'chat_message_sent'
  | 'consultation_clicked'
  | 'messenger_selected'
  | 'lesson_viewed'
  | 'telegram_club_clicked';

export function trackEvent(event: EventName, data?: Record<string, unknown>) {
  // Console log for dev, replace with real analytics later
  console.log(`[Analytics] ${event}`, data || {});

  // TODO: send to analytics service (e.g., Amplitude, Mixpanel, or custom endpoint)
}
