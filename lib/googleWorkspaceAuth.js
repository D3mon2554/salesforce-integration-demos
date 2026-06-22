import { google } from "googleapis";

const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/admin.directory.user.readonly",
  "https://www.googleapis.com/auth/gmail.settings.basic",
];

function getPrivateKey() {
  const key = process.env.GOOGLE_PRIVATE_KEY;

  if (!key) {
    throw new Error("Missing GOOGLE_PRIVATE_KEY.");
  }

  return key.replace(/\\n/g, "\n");
}

export function getGoogleAuth(subjectEmail) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;

  if (!clientEmail) {
    throw new Error("Missing GOOGLE_CLIENT_EMAIL.");
  }

  if (!subjectEmail) {
    throw new Error("Missing Google impersonation subject email.");
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: getPrivateKey(),
    scopes: GOOGLE_SCOPES,
    subject: subjectEmail,
  });
}

export async function getWorkspaceUserByEmail(email) {
  const adminEmail = process.env.GOOGLE_WORKSPACE_ADMIN_EMAIL;

  if (!adminEmail) {
    throw new Error("Missing GOOGLE_WORKSPACE_ADMIN_EMAIL.");
  }

  const auth = getGoogleAuth(adminEmail);

  const directory = google.admin({
    version: "directory_v1",
    auth,
  });

  const response = await directory.users.get({
    userKey: email,
  });

  return response.data;
}

export async function updateUserGmailSignature({ userEmail, signatureHtml }) {
  const auth = getGoogleAuth(userEmail);

  const gmail = google.gmail({
    version: "v1",
    auth,
  });

  const sendAsList = await gmail.users.settings.sendAs.list({
    userId: "me",
  });

  const aliases = sendAsList.data.sendAs || [];

  const matchingAlias =
    aliases.find(
      (alias) =>
        alias.sendAsEmail?.toLowerCase() === userEmail.toLowerCase()
    ) || aliases.find((alias) => alias.isPrimary);

  if (!matchingAlias?.sendAsEmail) {
    throw new Error(`No Gmail send-as alias found for ${userEmail}.`);
  }

  const updateResponse = await gmail.users.settings.sendAs.update({
    userId: "me",
    sendAsEmail: matchingAlias.sendAsEmail,
    requestBody: {
      signature: signatureHtml,
    },
  });

  return {
    updatedAlias: matchingAlias.sendAsEmail,
    googleResponse: updateResponse.data,
  };
}