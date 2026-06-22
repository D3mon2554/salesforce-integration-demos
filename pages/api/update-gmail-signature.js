import { buildSignatureHtml } from "../../lib/signatureTemplates";
import {
  getWorkspaceUserByEmail,
  updateUserGmailSignature,
} from "../../lib/googleWorkspaceAuth";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const { user, templateId } = req.body;

    if (!user?.email) {
      return res.status(400).json({
        success: false,
        message: "A Salesforce user with an email address is required.",
      });
    }

    const signatureHtml = buildSignatureHtml(user, templateId);

    const workspaceUser = await getWorkspaceUserByEmail(user.email);

    if (!workspaceUser?.primaryEmail) {
      return res.status(404).json({
        success: false,
        message: `No Google Workspace user found for ${user.email}.`,
      });
    }

    const result = await updateUserGmailSignature({
      userEmail: workspaceUser.primaryEmail,
      signatureHtml,
    });

    return res.status(200).json({
      success: true,
      message: `Gmail signature updated successfully for ${workspaceUser.primaryEmail}.`,
      matchedGoogleWorkspaceUser: {
        id: workspaceUser.id,
        primaryEmail: workspaceUser.primaryEmail,
        name: workspaceUser.name?.fullName,
      },
      updatedAlias: result.updatedAlias,
      signatureHtml,
    });
  } catch (error) {
    console.error("Gmail signature update error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while updating Gmail.",
      details: error?.response?.data || null,
    });
  }
}