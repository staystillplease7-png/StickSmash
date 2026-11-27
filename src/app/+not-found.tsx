import {Stack, Link} from "expo-router"

export default function NotFound(){
  return(
    <>
      <Stack>
        <Stack.Screen options={{title: "Oops not found", headerShown: false}}/>
      </Stack>
      <Link href="/">
        Go to home
      </Link>
    </>
  )
}
