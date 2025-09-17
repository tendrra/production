import {
    HomeIcon as HouseIcon,
    MessageSquare,
    PanelsTopLeftIcon,
    SettingsIcon,
    TrendingUp
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mcpServers } from "@/data"
import McpServers from "./mcp-servers"
import SectionCards from "./section-cards"

export default function TabMenu() {
    return (
        <Tabs defaultValue="tab-1" className="" >
            <ScrollArea>
                <TabsList className="text-foreground mb-3 h-auto gap-2 rounded-none border-b bg-transparent px-0 py-1">
                    <TabsTrigger
                        value="tab-1"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <HouseIcon className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        Overview
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-2"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <PanelsTopLeftIcon className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        Templates
                        <Badge className="bg-primary/15 ms-1.5 min-w-5 px-1" variant="secondary">
                            3
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-3"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <PanelsTopLeftIcon className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        MCP Server
                        <Badge className="bg-primary/15 ms-1.5 min-w-5 px-1" variant="secondary">
                            {mcpServers.length}
                        </Badge>
                    </TabsTrigger>

                    <TabsTrigger
                        value="tab-4"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <MessageSquare className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        Chat
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-5"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <TrendingUp className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        Analytics
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-6"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        <SettingsIcon className="-ms-0.5 me-1.5 opacity-60" size={16} aria-hidden="true" />
                        Settings
                    </TabsTrigger>
                </TabsList>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <TabsContent value="tab-1">
                <div className="flex flex-1 flex-col bg-background text-foreground">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <SectionCards />
                        </div>
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="tab-2">
                <p className="text-muted-foreground pt-1 text-center text-xs">Content for Tab 2</p>
            </TabsContent>
            <TabsContent value="tab-3">
                <McpServers />
            </TabsContent>
            <TabsContent value="tab-4">
                <div className="flex flex-1 flex-col bg-background text-foreground">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <div className="text-center py-8">
                                <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Chat Interface</h3>
                                <p className="text-muted-foreground">Start a conversation with AI models</p>
                            </div>
                        </div>
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="tab-5">
                <div className="flex flex-1 flex-col bg-background text-foreground">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <div className="text-center py-8">
                                <TrendingUp className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
                                <p className="text-muted-foreground">View your usage statistics and insights</p>
                            </div>
                        </div>
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="tab-6">
                <div className="flex flex-1 flex-col bg-background text-foreground">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <div className="text-center py-8">
                                <SettingsIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Settings</h3>
                                <p className="text-muted-foreground">Manage your account and preferences</p>
                            </div>
                        </div>
                    </div>
                </div>
            </TabsContent>
        </Tabs>
    )
}
