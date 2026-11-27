import {NativeTabs} from "expo-router/native-tabs"

export default function Layout(){
  return(
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon  
          sf={{default: "house" , selected: "house.fill"}}
          md="house"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon 
          sf={{default: "info.circle" , selected: "info.circle.fill"}}
          md="info"
        />
      </NativeTabs.Trigger>
    </NativeTabs>

  )
}
