import {StyleSheet, Pressable, Text} from "react-native"
import {SymbolView} from "expo-symbols"
import type {AndroidSymbol, SFSymbol} from "expo-symbols"
import type {ImageSourcePropType} from "react-native"


type Props= {
  icon: {
    android: ImageSourcePropType; 
    ios: SFSymbol;
    web: AndroidSymbol;
  };

  label: string; 
  onPress: () => void;
}


export default function IconButton({icon, label, onPress}: Props){
  return(
    <Pressable style={styles.iconButton} onPress={onPress}>
      <SymbolView 
          name={{ios: icon.ios, android: icon.web, web: icon.web}}
          size={24}
          tintColor="#fff"
      />
      <Text style={styles.iconButtonLabel}>{label}</Text>
    </Pressable>
    
  )
}


const styles = StyleSheet.create({
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonLabel: {
    color: '#fff',
    marginTop: 12,
  },
});
