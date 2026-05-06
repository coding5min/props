import { View,Text,StyleSheet } from "react-native";

function User({name} : {name :string}){
  return <Text>{name}</Text>
}

function Profile({title} : {title :string}){
  return <Text>{title}</Text>
}

export default function index(){
  const username = "Nurlan"
  const title = "@nurlan.Almuko"
  return(
    <View>
      <Text>Name : {username}</Text>
      <Text>Profile : {title}</Text>
    </View>
  )
}
const s = StyleSheet.create({
  container :{
    flex :1,
    backgroundColor :'#000000',
    alignItems :'center',
    justifyContent:'center'
  },
  text :{
    color :'#00a6ff',
    fontSize :30,
    fontWeight :'bold'
  }
})
