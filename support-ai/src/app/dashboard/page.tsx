import DashboardClient from "@/components/DashboardClient"
import { getSession } from "@/lib/getSession"

export default async function Page() {

  const session = await getSession()

  return (
    <DashboardClient ownerId={session?.user?.id!} />
  )

}


