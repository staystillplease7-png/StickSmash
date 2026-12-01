import {useState} from "react"
import {Platform, View, Text, StyleSheet} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";


import Button from "@/components/button";
import ImageViewer from "@/components/ImageViewer";

import {Image} from "expo-image";
const placeholderImage =  require('@/assets/images/hello.jpg');

export default function Index(){
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const pickImageAsync = async() => {
  const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true, 
      quality: 1,
    })


    if(!result.canceled){
      setSelectedImage(result.assets[0].uri)
      console.log(result)
    }else {
      alert("You did not select any image")
    }
  }


  return(
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={placeholderImage} selectedImage={selectedImage}/>
      </View>
      <View style={styles.footerContainer}>
        <Button 
          theme="primary"
          label="Choose a photo"
          onPress={pickImageAsync}
        />
        <Button label="Use this photo" onPress={() => alert("You pressed a button")}/>
      </View>
    </SafeAreaView>

  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: "#25292e", 
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({web: 96, default: 20}),
  },
  card: {
    width: 320, 
    height: 440, 
    borderRadius: 18,
  },
  footerContainer: {
    flex: 1 / 3, 
    alignItems: 'center',
  }
})
