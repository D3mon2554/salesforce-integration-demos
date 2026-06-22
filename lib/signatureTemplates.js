function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatAddress(user) {
  const parts = [
    user.street,
    user.city,
    user.postalCode,
    user.country,
  ].filter(Boolean);

  return parts.join(", ");
}

export const signatureTemplates = [
  {
    id: "sandbox-logic",
    name: "SandBox Logic Signature",
  },
  {
    id: "sandbox-logic-compact",
    name: "SandBox Logic Compact",
  },
];

export function buildSignatureHtml(user, templateId = "sandbox-logic") {
  const fullName = escapeHtml(
    `${user.firstName || ""} ${user.lastName || ""}`.trim()
  );

  const division = escapeHtml(user.division || "");
  const email = escapeHtml(user.email || "");
  const phone = escapeHtml(user.phone || "");
  const address = escapeHtml(formatAddress(user));
  const managerName = escapeHtml(user.managerName || "");
const managerDivision = escapeHtml(user.managerDivision || "");
const managerEmail = escapeHtml(user.managerEmail || "");
const managerPhone = escapeHtml(user.managerPhone || "");

  const websiteUrl = "https://sandboxlogic.com";
  const logoUrl =
    "https://sbsl-v1.s3.eu-north-1.amazonaws.com/img/Light_Logo.png";

  const googleMapsUrl =
    "https://www.google.com/maps/place/SandBox+Logic/@-25.8021193,28.148291,17z/data=!3m1!4b1!4m6!3m5!1s0x67cb2c1a895d2d1:0x5a46522a1230c3c0!8m2!3d-25.8021193!4d28.148291!16s%2Fg%2F11vjp_h0w0";

  if (templateId === "sandbox-logic-compact") {
    return `
      <table cellpadding="0" cellspacing="0" style="background-color:#ffffff;font-family:Arial,sans-serif;color:#1e2a38;">
        <tr>
          <td style="padding:0 12px 0 0;vertical-align:middle;">
            <a href="${websiteUrl}" target="_blank">
              <img src="${logoUrl}" alt="SandBox Logic" style="width:220px;height:auto;display:block;border:0;">
            </a>
          </td>

          <td style="border-left:4px solid #0d3836;padding-left:12px;vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;color:#1e2a38;">
              <tr>
                <td style="font-size:14px;font-weight:700;padding-bottom:6px;">
                  ${fullName}${division ? ` | ${division}` : ""}
                </td>
              </tr>
              <tr>
                <td style="font-size:13px;line-height:1.5;">
                  Email: <a href="mailto:${email}" style="color:#0d3836;text-decoration:none;">${email}</a><br>
                  Phone: <a href="tel:${phone.replaceAll(" ", "")}" style="color:#0d3836;text-decoration:none;">${phone}</a><br>
                  ${address ? `Address: <a href="${googleMapsUrl}" target="_blank" style="color:#0d3836;text-decoration:none;">${address}</a>` : ""}
                  ${managerName || managerPhone ? `
  <br>
  <span style="display:block;margin-top:8px;font-size:12px;color:#5a6a85;">
    Manager: ${managerName}${managerDivision ? ` | ${managerDivision}` : ""}<br>
    ${managerPhone ? `Manager Cell: <a href="tel:${managerPhone.replaceAll(" ", "")}" style="color:#0d3836;text-decoration:none;">${managerPhone}</a><br>` : ""}
    ${managerEmail ? `Manager Email: <a href="mailto:${managerEmail}" style="color:#0d3836;text-decoration:none;">${managerEmail}</a>` : ""}
  </span>
` : ""}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    `;
  }

  return `
    <table cellpadding="0" cellspacing="0" style="background-color:#ffffff;font-family:Arial,sans-serif;color:#1e2a38;">
      <tr>
        <td style="padding:0;">
          <table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;color:#1e2a38;">
            <tr>
              <td style="vertical-align:middle;padding-right:14px;">
                <a href="${websiteUrl}" target="_blank">
                  <img src="${logoUrl}" alt="SandBox Logic" style="width:300px;height:auto;display:block;border:0;">
                </a>
              </td>

              <td style="border-left:4px solid #0d3836;padding-left:14px;vertical-align:middle;">
                <table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;color:#1e2a38;">
                  <tr>
                    <td style="font-size:15px;font-weight:700;padding-bottom:8px;">
                      ${fullName}${division ? ` | ${division}` : ""}
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:13px;line-height:1.6;">
                      Email: <a href="mailto:${email}" style="color:#0d3836;text-decoration:none;">${email}</a><br>
                      Phone: <a href="tel:${phone.replaceAll(" ", "")}" style="color:#0d3836;text-decoration:none;">${phone}</a><br>
                      ${address ? `Address: <a href="${googleMapsUrl}" target="_blank" style="color:#0d3836;text-decoration:none;">${address}</a>` : ""}
                      ${managerName || managerPhone ? `
  <br>
  <span style="display:block;margin-top:8px;font-size:12px;color:#5a6a85;">
    Manager: ${managerName}${managerDivision ? ` | ${managerDivision}` : ""}<br>
    ${managerPhone ? `Manager Cell: <a href="tel:${managerPhone.replaceAll(" ", "")}" style="color:#0d3836;text-decoration:none;">${managerPhone}</a><br>` : ""}
    ${managerEmail ? `Manager Email: <a href="mailto:${managerEmail}" style="color:#0d3836;text-decoration:none;">${managerEmail}</a>` : ""}
  </span>
` : ""}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;
}