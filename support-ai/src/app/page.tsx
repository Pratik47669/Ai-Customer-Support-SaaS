import HomeClient from "@/components/HomeClient"
import { getSession } from "@/lib/getSession"

export default async function Page() {

  const session = await getSession()

  return <HomeClient email={session?.user?.email || ""} />

}

