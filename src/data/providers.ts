
export type Provider = {
  id: string;
  name: string;
  category: string;
  description: string;
  complexity: "Low" | "Medium" | "High";
  estimatedHours: string;
  approvalWait: string;
  oauthType: string;
  documentationUrl: string;
  prerequisites: string[];
  scopes: string[];
};

export const providers: Provider[] = [
  {
    id: "google",
    name: "Google",
    category: "Productivity",
    description: "Connect Google services such as Gmail, Drive and Calendar.",
    complexity: "High",
    estimatedHours: "3–6 hours",
    approvalWait: "Variable; verification may be required",
    oauthType: "OAuth 2.0",
    documentationUrl: "https://developers.google.com/identity/protocols/oauth2",
    prerequisites: ["Google Cloud project", "OAuth consent configuration", "Authorized redirect URI"],
    scopes: ["openid", "email", "profile"],
  },
  {
    id: "slack",
    name: "Slack",
    category: "Communication",
    description: "Connect workspaces, messages and collaboration features.",
    complexity: "Medium",
    estimatedHours: "1–3 hours",
    approvalWait: "Depends on distribution and review requirements",
    oauthType: "OAuth 2.0",
    documentationUrl: "https://api.slack.com/authentication/oauth-v2",
    prerequisites: ["Slack account", "Slack app", "Redirect URL"],
    scopes: ["chat:write", "channels:read"],
  },
  {
    id: "notion",
    name: "Notion",
    category: "Productivity",
    description: "Connect Notion workspaces, pages and databases.",
    complexity: "Medium",
    estimatedHours: "1–3 hours",
    approvalWait: "Depends on integration distribution",
    oauthType: "OAuth 2.0",
    documentationUrl: "https://developers.notion.com/docs/authorization",
    prerequisites: ["Notion account", "Integration registration", "Redirect URI"],
    scopes: ["Read content", "Update content"],
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    description: "Connect CRM contacts, companies and sales workflows.",
    complexity: "Medium",
    estimatedHours: "2–4 hours",
    approvalWait: "Depends on app distribution and marketplace review",
    oauthType: "OAuth 2.0",
    documentationUrl: "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview",
    prerequisites: ["HubSpot developer account", "App configuration", "Redirect URI"],
    scopes: ["crm.objects.contacts.read", "crm.objects.companies.read"],
  },
];
