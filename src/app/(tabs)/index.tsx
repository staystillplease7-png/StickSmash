import {View, Text, StyleSheet} from "react-native"
import ImageViewer from "@/components/ImageViewer"
import {Image} from "expo-image"

const placeholderImage =  require('@/assets/images/hello.jpg')

export default function Index(){
  return(
    <View>
      <Image source={placeholderImage} style={styles.card}/>
      <Text>This is tLe home page</Text>
    </View>
  )
}


const styles = StyleSheet.create({
  card : {
    width: 120 ,
    height: 120, 
  }
})
