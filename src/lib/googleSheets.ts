export interface ContactSheetPayload {
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  location?: string;
  projectDate?: string;
  budget?: string;
  message: string;
}

/**
 * Forward a SPARK contact enquiry to a configured Google Sheets Apps Script webhook.
 */
export async function pushToGoogleSheets(data: ContactSheetPayload) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn("GOOGLE_SHEETS_WEBHOOK_URL is not set. Skipping Google Sheets update.");
    return;
  }

  try {
    const payload = {
      Timestamp: new Date().toLocaleString(),
      "Form Type": "Contact",
      Name: data.name || "-",
      Company: data.company || "-",
      Email: data.email || "-",
      Phone: data.phone || "-",
      Service: data.service || "-",
      Location: data.location || "-",
      "Project Date": data.projectDate || "-",
      Budget: data.budget || "-",
      Message: data.message || "-",
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error("Google Sheets webhook failed with status:", response.status);
    }
  } catch (error) {
    console.error("Failed to push contact enquiry to Google Sheets:", error);
  }
}
