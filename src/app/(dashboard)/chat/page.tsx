import { SIdebarToggle } from "@/components/sidebar-toggle"
import { Button } from "@/components/ui/button"

export default function Page({ children }: Readonly<{ children: React.ReactNode }>) {

    return (
        <div className="p-4">
            <SIdebarToggle />
        </div>
    )
}