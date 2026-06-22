const SALESFORCE_LOGIN_URL = process.env.SALESFORCE_LOGIN_URL;
const SALESFORCE_API_VERSION = process.env.SALESFORCE_API_VERSION || "v67.0";

export async function getSalesforceAccessToken() {
  const clientId = process.env.SALESFORCE_CLIENT_ID?.trim();
  const clientSecret = process.env.SALESFORCE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret || !SALESFORCE_LOGIN_URL) {
    throw new Error("Missing Salesforce OAuth environment variables.");
  }

  const params = new URLSearchParams();

  params.set("grant_type", "client_credentials");
  params.set("client_id", clientId);
  params.set("client_secret", clientSecret);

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
    apiVersion: SALESFORCE_API_VERSION,
  };
}