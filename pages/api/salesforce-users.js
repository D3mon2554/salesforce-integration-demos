import { getSalesforceAccessToken } from "../../lib/salesforceAuth";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const { accessToken, instanceUrl, apiVersion } =
      await getSalesforceAccessToken();

    const soql = `
SELECT Id, FirstName, LastName, Email, Title, CompanyName, Department,
         Division, Country, Street, City, PostalCode, Phone, MobilePhone,
         ManagerId, Manager.Name, Manager.Email, Manager.Phone,
         Manager.MobilePhone, Manager.Division
  FROM User
  WHERE IsActive = true
  AND UserType = 'Standard'
  ORDER BY LastName ASC
  LIMIT 50
    `;

    const response = await fetch(
      `${instanceUrl}/services/data/${apiVersion}/query?q=${encodeURIComponent(
        soql
      )}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Salesforce user query error:", data);

      return res.status(400).json({
        success: false,
        message: "Could not retrieve Salesforce users.",
        details: data,
      });
    }

    const users = data.records.map((user) => ({
id: user.Id,
  firstName: user.FirstName || "",
  lastName: user.LastName || "",
  fullName: `${user.FirstName || ""} ${user.LastName || ""}`.trim(),
  email: user.Email || "",
  title: user.Title || "",
  company: user.CompanyName || "",
  department: user.Department || "",
  division: user.Division || "",
  country: user.Country || "",
  street: user.Street || "",
  city: user.City || "",
  postalCode: user.PostalCode || "",

  // Employee phone
  phone: user.MobilePhone || user.Phone || "",

  // Manager details
  managerName: user.Manager?.Name || "",
  managerDivision: user.Manager?.Division || "",
  managerEmail: user.Manager?.Email || "",
  managerPhone: user.Manager?.MobilePhone || user.Manager?.Phone || "",
    }));

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error("Salesforce users API error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong.",
    });
  }
}