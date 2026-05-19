

import { cookies } from 'next/headers'
import { scalekit } from './scalekit'

export async function getSession() {

  const cookieStore = await cookies()
  const token = cookieStore.get("access_token")?.value

  if (!token) {
    return null
  }

  try {
    const result: any = await scalekit.validateToken(token)
    const user = await scalekit.user.getUser(result.sub)

    return user
  } catch (error) {
    console.error("Error validating session:", error)
    return null
  }
}// import { cookies } from 'next/headers';
// import { scalekit } from './scalekit';

// export async function getSession() {
//   const session = await cookies()
//   const token = session.get("access_token")?.value;
//   if (!token) {
//     return null;
//   }
//   try{
//     const result:any = await scalekit.validateToken(token);
//     const user = await scalekit.user.getUser(result.sub);
//     return user;
//   }
//   catch (error) {
//     console.error("Error validating session:", error);
//     return null;
//   }

// }