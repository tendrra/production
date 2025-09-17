"use client";

import { MessageSquare, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import type * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

// Mock chat history data
const chatHistory = [
  {
    id: "1",
    title: "React Best Practices",
    timestamp: "2h",
    isActive: true,
  },
  {
    id: "2",
    title: "TypeScript Generics Guide",
    timestamp: "1d",
    isActive: false,
  },
  {
    id: "3",
    title: "Next.js App Router",
    timestamp: "2d",
    isActive: false,
  },
  {
    id: "4",
    title: "CSS Grid vs Flexbox",
    timestamp: "3d",
    isActive: false,
  },
  {
    id: "5",
    title: "Database Schema Design",
    timestamp: "5d",
    isActive: false,
  },
  {
    id: "6",
    title: "JWT vs Session Auth",
    timestamp: "1w",
    isActive: false,
  },
  {
    id: "7",
    title: "React Performance Tips",
    timestamp: "1w",
    isActive: false,
  },
  {
    id: "8",
    title: "API Rate Limiting",
    timestamp: "2w",
    isActive: false,
  },
];

interface ChatSidebarProps extends React.ComponentProps<typeof Sidebar> {
  onNewChat: () => void;
  onChatSelect: (chatId: string) => void;
}

export function ChatSidebar({
  onNewChat,
  onChatSelect,
  ...props
}: ChatSidebarProps) {
  return (
    <Sidebar className="bg-gray-950 border-gray-800" {...props}>
      <SidebarHeader className="p-3 border-b border-gray-800">
        <Button
          onClick={onNewChat}
          className="w-full justify-start gap-2 h-9 bg-gray-900 hover:bg-gray-800 text-gray-100 border-gray-700"
          variant="outline"
        >
          <Plus className="h-4 w-4" />
          New chat
        </Button>
      </SidebarHeader>

      <SidebarContent className="bg-gray-950">
        <SidebarGroup>
          <SidebarGroupContent className="px-2 py-2">
            <SidebarMenu>
              {chatHistory.map((chat) => (
                <SidebarMenuItem key={chat.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={chat.isActive}
                    className={`
                      h-10 px-3 rounded-lg group relative
                      ${
                        chat.isActive
                          ? "bg-gray-800 text-gray-100"
                          : "text-gray-300 hover:bg-gray-900 hover:text-gray-100"
                      }
                    `}
                    onClick={() => onChatSelect(chat.id)}
                  >
                    <div className="w-full cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <MessageSquare className="h-4 w-4 shrink-0 opacity-60" />
                        <span className="text-sm truncate">{chat.title}</span>
                      </div>
                      <span className="text-xs text-gray-500 ml-2 shrink-0">
                        {chat.timestamp}
                      </span>
                    </div>
                  </SidebarMenuButton>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <SidebarMenuAction
                        showOnHover
                        className="text-gray-400 hover:text-gray-100 hover:bg-gray-800"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </SidebarMenuAction>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-32 bg-gray-900 border-gray-700"
                    >
                      <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-gray-800">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
