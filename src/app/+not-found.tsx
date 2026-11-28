import {Stack, Link} from "expo-router"
import {View, StyleSheet} from "react-native"

export default function NotFound(){
  return(
    <>
      <Stack>
        <Stack.Screen options={{title: "Oops not found", headerShown: false}}/>
      </Stack>
      <View style={styles.container}>
        <Link href="/" style={styles.button}>
          Go to home
        </View>
      </Link>
    </>
  )
}

const styles =  StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#25292e', 
    justifyContent: 'center', 
    alignItems: 'center',
  }, 
  button: {
    fontSize: 20, 
    textDecorationLine: 'underline',
    color: "#fff"
  }
})
