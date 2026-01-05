"use client";

import { RiRobot2Fill } from "react-icons/ri";
import { MdHistory } from "react-icons/md";
import { HiDatabase } from "react-icons/hi";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link";
import { usePathname } from "next/navigation";

const CUSTOM_BUTTON_CLASS = '[&>svg]:size-6 font-semibold gap-3 text-muted-foreground hover:text-primary transition';

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="mb-4">
                        <h1 className="text-base font-semibold">Squii</h1>
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <Link href="/chat">
                                    <SidebarMenuButton
                                        className={CUSTOM_BUTTON_CLASS + (pathname === '/chat' ? ' text-primary' : '')}
                                        size="lg"
                                    >
                                        <RiRobot2Fill />
                                        <span>Assistant</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <Link href="/history">
                                    <SidebarMenuButton
                                        className={CUSTOM_BUTTON_CLASS + (pathname === '/history' ? ' text-primary' : '')}
                                        size="lg"
                                    >
                                        <MdHistory />
                                        <span>History</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <Link href="/database">
                                    <SidebarMenuButton
                                        className={CUSTOM_BUTTON_CLASS + (pathname === '/database' ? ' text-primary' : '')}
                                        size="lg"
                                    >
                                        <HiDatabase />
                                        <span>Database</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}