import { Button } from "@/components/ui/button"
import { signIn } from "@/auth"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function Page() {
  const session = await auth()

  if (session) {
    redirect("/chat")
  }

  return (
    <div className="p-4">
      <h1>landing Page</h1>
      <form
        action={async () => {
          "use server"
          await signIn()
        }}
      >
        <Button type="submit">Sign in</Button>
      </form>

    </div>
  )
}