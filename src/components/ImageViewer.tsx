import {Image, ImageSource} from "expo-image"

type Props = {
  imgSource : ImageSource;
}

export default function ImageViewer ({imgSource}: Props){
  return(
    <Image source={imgSource} />
  )
}
