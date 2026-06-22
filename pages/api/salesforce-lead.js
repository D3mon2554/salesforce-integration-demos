const SALESFORCE_LOGIN_URL =
  process.env.SALESFORCE_LOGIN_URL || "https://login.salesforce.com";

const SALESFORCE_API_VERSION =
  process.env.SALESFORCE_API_VERSION || "v67.0";

function cleanObject(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function getSalesforceAccessToken() {
  const params = new URLSearchParams();

  params.set("grant_type", "client_credentials");
  params.set("client_id", process.env.SALESFORCE_CLIENT_ID);
  params.set("client_secret", process.env.SALESFORCE_CLIENT_SECRET);

  const response = await fetch(`${SALESFORCE_LOGIN_URL}/services/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Salesforce auth error:", data);
    throw new Error("Salesforce authentication failed.");
  }

  return {
    accessToken: data.access_token,
    instanceUrl: data.instance_url,
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const {
      firstName,
      lastName,
      company,
      email,
      phone,
      website,
      serviceInterest,
      message,
      honeypot,
      startedAt,
    } = req.body;

    // Basic spam trap
    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted.",
      });
    }

    // Basic time check: form should not be submitted instantly
    const timeTaken = Date.now() - Number(startedAt || 0);

    if (!startedAt || timeTaken < 2500) {
      return res.status(400).json({
        success: false,
        message: "Please try submitting the form again.",
      });
    }

    if (!lastName || !email) {
      return res.status(400).json({
        success: false,
        message: "Last name and email are required.",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const { accessToken, instanceUrl } = await getSalesforceAccessToken();

    const leadPayload = cleanObject({
      FirstName: firstName,
      LastName: lastName,
      Company: company || "Website Enquiry",
      Email: email,
      Phone: phone,
      Website: website,
      Status: "New",
      LeadSource: "Web",

      // Custom fields
      Demo_Source__c: "Portfolio Website",
      Lead_Decision__c: "Pending",
      Service_Interest__c: serviceInterest,
      Website_Message__c: message,

      Description: message,
    });

    const createLeadResponse = await fetch(
      `${instanceUrl}/services/data/${SALESFORCE_API_VERSION}/sobjects/Lead/`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leadPayload),
      }
    );

    const createLeadData = await createLeadResponse.json();

    if (!createLeadResponse.ok) {
      console.error("Salesforce create lead error:", createLeadData);

      return res.status(400).json({
        success: false,
        message: "Salesforce could not create the lead.",
        details: createLeadData,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thank you. Your enquiry has been submitted.",
      leadId: createLeadData.id,
    });
  } catch (error) {
    console.error("Lead submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while submitting the form.",
    });
  }
}