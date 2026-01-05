"use client"

import { Button } from "./ui/button"
import { FiSidebar } from "react-icons/fi";
import { useSidebar } from "@/components/ui/sidebar"

export function SIdebarToggle() {
    const { toggleSidebar, open } = useSidebar()

    return (
        <Button
            variant={"ghost"}
            size={"icon-lg"}
            onClick={toggleSidebar}
        >
            <FiSidebar className="size-6" />
        </Button>
    )
}