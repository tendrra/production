
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const integrations = [
  {
    name: "Slack",
    description: "Receive notifications and alerts in your Slack channels.",
    logo: "/slack.svg", // Assuming you have a slack logo in public folder
  },
  {
    name: "Notion",
    description: "Create and update Notion pages from your dashboard.",
    logo: "/notion.svg", // Assuming you have a notion logo in public folder
  },
  {
    name: "Google Drive",
    description: "Access and manage your Google Drive files.",
    logo: "/google-drive.svg", // Assuming you have a google drive logo in public folder
  },
  {
    name: "Google Sheet",
    description: "Import and export data to Google Sheets.",
    logo: "/google-sheets.svg", // Assuming you have a google sheets logo in public folder
  },
  {
    name: "Gmail",
    description: "Integrate your Gmail account to send and receive emails.",
    logo: "/gmail.svg", // Assuming you have a gmail logo in public folder
  },
];

export default function IntegrationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your favorite apps and services to streamline your workflow.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.name}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center space-x-4">
                
                <CardTitle>{integration.name}</CardTitle>
              </div>
              <Switch />
            </CardHeader>
            <CardContent>
              <CardDescription>{integration.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
