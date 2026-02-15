import * as WebBrowser from 'expo-web-browser';

const RIFF_TICKET_URL = 'https://riff.is';

export async function openTicketUrl(url?: string): Promise<void> {
  await WebBrowser.openBrowserAsync(url || RIFF_TICKET_URL);
}
