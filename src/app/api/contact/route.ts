import { NextRequest, NextResponse } from "next/server";
import { pushToGoogleSheets } from "@/lib/googleSheets";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      company,
      email,
      phone,
      service,
      enquiryType,
      location,
      projectDate,
      budget,
      message,
    } = body;

    const selectedService = service || enquiryType;

    if (!name || !email || !phone || !selectedService || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, phone, service, and message are required." },
        { status: 400 }
      );
    }

    pushToGoogleSheets({
      name,
      company,
      email,
      phone,
      service: selectedService,
      location,
      projectDate,
      budget,
      message,
    }).catch(console.error);

    return NextResponse.json(
      {
        success: true,
        data: { id: `spark-${Date.now()}` },
        message: "Enquiry submitted successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { success: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
