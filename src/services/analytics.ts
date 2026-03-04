/**
 * Analytics facade.
 *
 * PostHog has been removed from the application.
 * Vercel Analytics is initialized in src/main.ts and used for event tracking.
 */

import { track } from '@vercel/analytics';

export async function initAnalytics(): Promise<void> {
  // Vercel Analytics is initialized via inject() in src/main.ts
  // This function is kept for backwards compatibility but is a no-op
}

export function trackEvent(name: string, props?: Record<string, unknown>): void {
  try {
    // Send custom event to Vercel Analytics
    track(name, props as Record<string, string | number | boolean | null | undefined>);
  } catch (error) {
    // Silently fail to avoid disrupting the user experience
    console.debug('[Analytics] Failed to track event:', name, error);
  }
}

export function trackEventBeforeUnload(name: string, props?: Record<string, unknown>): void {
  // sendBeacon would be ideal here but Vercel Analytics handles this internally
  trackEvent(name, props);
}

export function trackPanelView(panelId: string): void {
  trackEvent('panel_view', { panel_id: panelId });
}

export function trackApiKeysSnapshot(): void {
  trackEvent('api_keys_snapshot');
}

export function trackLLMUsage(provider: string, model: string, cached: boolean): void {
  trackEvent('llm_usage', { provider, model, cached });
}

export function trackLLMFailure(lastProvider: string): void {
  trackEvent('llm_failure', { last_provider: lastProvider });
}

export function trackPanelResized(panelId: string, newSpan: number): void {
  trackEvent('panel_resized', { panel_id: panelId, new_span: newSpan });
}

export function trackVariantSwitch(from: string, to: string): void {
  trackEvent('variant_switch', { from, to });
}

export function trackMapLayerToggle(layerId: string, enabled: boolean, source: 'user' | 'programmatic'): void {
  trackEvent('map_layer_toggle', { layer_id: layerId, enabled, source });
}

export function trackCountryBriefOpened(countryCode: string): void {
  trackEvent('country_brief_opened', { country_code: countryCode });
}

export function trackThemeChanged(theme: string): void {
  trackEvent('theme_changed', { theme });
}

export function trackLanguageChange(language: string): void {
  trackEvent('language_change', { language });
}

export function trackFeatureToggle(featureId: string, enabled: boolean): void {
  trackEvent('feature_toggle', { feature_id: featureId, enabled });
}

export function trackSearchUsed(queryLength: number, resultCount: number): void {
  trackEvent('search_used', { query_length: queryLength, result_count: resultCount });
}

export function trackMapViewChange(view: string): void {
  trackEvent('map_view_change', { view });
}

export function trackCountrySelected(code: string, name: string, source: string): void {
  trackEvent('country_selected', { code, name, source });
}

export function trackSearchResultSelected(resultType: string): void {
  trackEvent('search_result_selected', { result_type: resultType });
}

export function trackPanelToggled(panelId: string, enabled: boolean): void {
  trackEvent('panel_toggled', { panel_id: panelId, enabled });
}

export function trackFindingClicked(id: string, source: string, type: string, priority: string): void {
  trackEvent('finding_clicked', { id, source, type, priority });
}

export function trackUpdateShown(current: string, remote: string): void {
  trackEvent('update_shown', { current, remote });
}

export function trackUpdateClicked(version: string): void {
  trackEvent('update_clicked', { version });
}

export function trackUpdateDismissed(version: string): void {
  trackEvent('update_dismissed', { version });
}

export function trackCriticalBannerAction(action: string, theaterId: string): void {
  trackEvent('critical_banner_action', { action, theater_id: theaterId });
}

export function trackDownloadClicked(platform: string): void {
  trackEvent('download_clicked', { platform });
}

export function trackDownloadBannerDismissed(): void {
  trackEvent('download_banner_dismissed');
}

export function trackWebcamSelected(webcamId: string, city: string, viewMode: string): void {
  trackEvent('webcam_selected', { webcam_id: webcamId, city, view_mode: viewMode });
}

export function trackWebcamRegionFiltered(region: string): void {
  trackEvent('webcam_region_filtered', { region });
}

export function trackDeeplinkOpened(type: string, target: string): void {
  trackEvent('deeplink_opened', { type, target });
}
