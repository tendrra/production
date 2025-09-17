import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type TraceLog = {
    id: string;
    timestamp: string;
    service: string;
    action: string;
    status: "Success" | "Error" | "In Progress";
    duration: number;
};

const traceLogs: TraceLog[] = [
    { id: "log-001", timestamp: "2025-08-19T10:00:00Z", service: "API", action: "POST /api/chat", status: "Success", duration: 150 },
    { id: "log-002", timestamp: "2025-08-19T10:01:00Z", service: "Database", action: "SELECT * FROM users", status: "Success", duration: 25 },
    { id: "log-003", timestamp: "2025-08-19T10:02:00Z", service: "API", action: "GET /api/v1/templates", status: "Error", duration: 50 },
    { id: "log-004", timestamp: "2025-08-19T10:03:00Z", service: "Authentication", action: "signInWithGoogle", status: "In Progress", duration: 500 },
    { id: "log-005", timestamp: "2025-08-19T10:04:00Z", service: "API", action: "POST /api/v1/upload", status: "Success", duration: 350 },
    { id: "log-006", timestamp: "2025-08-19T10:05:00Z", service: "API", action: "GET /api/mcp-test", status: "Success", duration: 250 },
];

export default function AuditLog() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Trace Logs</h1>
                <p className="text-muted-foreground">
                    View and analyze trace logs for your services.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Logs</CardTitle>
                    <CardDescription>
                        A list of recent trace logs from your services.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Service</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Duration (ms)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {traceLogs.map((log) => (
                                <TableRow key={log.id}>
                                    <TableCell className="font-medium">{log.id}</TableCell>
                                    <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                                    <TableCell>{log.service}</TableCell>
                                    <TableCell>{log.action}</TableCell>
                                    <TableCell>
                                        <Badge variant={log.status === 'Success' ? 'default' : log.status === 'Error' ? 'destructive' : 'secondary'}>
                                            {log.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{log.duration}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
