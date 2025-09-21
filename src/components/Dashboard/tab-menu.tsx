import {
    HomeIcon as HouseIcon,
    MessageSquare,
    PanelsTopLeftIcon,
    SettingsIcon,
    TrendingUp
} from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { mcpServers } from "@/lib/constants"
import McpServers from "./mcp-servers"
import SectionCards from "./section-cards"

const prompts = [
    {
        id: "1",
        title: "Creative Writing Assistant",
        description: "Generate story ideas, characters, and plot twists.",
        tags: ["writing", "creative", "storytelling"],
        slug: "creative-writing-assistant",
    },
    {
        id: "2",
        title: "Code Generator",
        description: "Generate code snippets in various programming languages.",
        tags: ["development", "code", "programming"],
        slug: "code-generator",
    },
    {
        id: "3",
        title: "Email Responder",
        description: "Draft professional and friendly email responses.",
        tags: ["communication", "email", "productivity"],
        slug: "email-responder",
    },
    {
        id: "4",
        title: "Social Media Post Generator",
        description: "Create engaging posts for your social media accounts.",
        tags: ["marketing", "social-media", "content"],
        slug: "social-media-post-generator",
    },
    {
        id: "5",
        title: "Recipe Creator",
        description: "Generate unique recipes based on ingredients you have.",
        tags: ["food", "cooking", "lifestyle"],
        slug: "recipe-creator",
    },
    {
        id: "6",
        title: "Travel Itinerary Planner",
        description: "Plan your next trip with a detailed itinerary.",
        tags: ["travel", "planning", "organization"],
        slug: "travel-itinerary-planner",
    },
]

function PromptCard({ prompt }: { prompt: (typeof prompts)[0] }) {
    return (
        <Link href={`/prompts/${prompt.slug}`}>
            <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                    <CardTitle>{prompt.title}</CardTitle>
                    <CardDescription>{prompt.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                    <div className="flex flex-wrap gap-2">
                        {prompt.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </CardFooter>
            </Card>
        </Link>
    )
}

function PromptGallery() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {prompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} />
            ))}
        </div>
    )
}

export default function TabMenu() {
    return (
        <Tabs defaultValue="tab-1" className=" " >
            <ScrollArea className="w-screen ">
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
                        Prompts
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-4"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        LR Studio
                    </TabsTrigger>
                    <TabsTrigger
                        value="tab-3"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        Mcp Protocols 
                    
                    </TabsTrigger>

                    <TabsTrigger
                        value="tab-4"
                        className="hover:bg-accent hover:text-foreground data-[state=active]:after:bg-primary data-[state=active]:hover:bg-accent relative after:absolute after:inset-x-0 after:bottom-0 after:-mb-1 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                    >
                        Obserbilty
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
                <PromptGallery />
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
