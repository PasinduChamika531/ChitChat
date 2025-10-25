import { SafeAreaView, StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from "react";
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';


SplashScreen.preventAutoHideAsync();

export default function updateprofile() {

  const [getId, setId] = useState("");
  const [getMobile, setMobile] = useState("");
  const [getFirstName, setFirstName] = useState("");
  const [getLastName, setLastName] = useState("");
  const [getOldPassword, setOldPassword] = useState("");
  const [getNewPassword, setNewPassword] = useState("");

  const [getImage, setImage] = useState(null);

  useEffect(

    () => {
      async function checkUserInAsyncStorage() {
        //   console.log("2");
        try {
          let userJson = await AsyncStorage.getItem("user");
          let loggedUser = await JSON.parse(userJson);
          setId(loggedUser.id);
          setMobile(loggedUser.mobile);
          setFirstName(loggedUser.first_name);
          setLastName(loggedUser.last_name);

          let ImagePath = "https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/AvatarImages/" + loggedUser.mobile + ".png";

          const checkImage = await fetch(ImagePath);
          if (checkImage.status == 200) {
            console.log("image found");
            setImage(ImagePath);
          } else {
            console.log("image not found");

          }

        } catch (e) {
          console.log(e);
        }
      }
      checkUserInAsyncStorage();
    }, []

  )


  return (
    <View style={stylesheet.signInMain}>
      <StatusBar hidden={false} backgroundColor={"#0B192C"} />
      <Pressable onPress={
        async () => {

          let result = await ImagePicker.launchImageLibraryAsync();

          if (!result.canceled) {
            setImage(result.assets[0].uri)
          }
        }
      } style={stylesheet.avatar1}>
        <Image source={getImage} style={stylesheet.avatar1} contentFit="contain" />

      </Pressable>
      {/* <View style={stylesheet.view1}>
        <Text style={stylesheet.text3}>Welcome to the ChitChat.Best Chat App in the World</Text>
      </View> */}

      <View style={stylesheet.view1}>
        <FontAwesome6 name={"user"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} value={getFirstName} maxLength={45} placeholder="First Name" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setFirstName(text);
          }
        } />
      </View>
      <View style={stylesheet.view1}>
        <FontAwesome6 name={"user"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} value={getLastName} maxLength={45} placeholder="Last Name" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setLastName(text);
          }
        } />
      </View>
      <View style={stylesheet.view1}>
        <FontAwesome6 name={"key"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} maxLength={20} secureTextEntry={true} placeholder="Old Password" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setOldPassword(text);
          }
        } />
      </View>
      <View style={stylesheet.view1}>
        <FontAwesome6 name={"key"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} maxLength={20} secureTextEntry={true} placeholder="New Password" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setNewPassword(text);
          }
        } />
      </View>

      {/* <View style={stylesheet.view1}>
      <FontAwesome6 name={"user"} style={stylesheet.signUpIcon2}/>
          <SelectDropdown
         
          
          defaultButtonText={'Select country'}
          buttonStyle={stylesheet.SignUpButton3}
          buttonTextStyle={stylesheet.text1}
          dropdownIconPosition={'right'}
          rowStyle={stylesheet.rowDrop1}
          rowTextStyle={stylesheet.rowText1}
          dropdownStyle={stylesheet.dropDown1}
          />
  
  
        </View> */}




      <Pressable style={stylesheet.SignUpButton1} onPress={
        async () => {

          let formData = new FormData();
          formData.append("userId", getId);
          formData.append("mobile", getMobile);
          formData.append("firstName", getFirstName);
          formData.append("lastName", getLastName);
          formData.append("oldPassword", getOldPassword);
          formData.append("newPassword", getNewPassword);

          if (getImage != null) {
            formData.append("avatarImage",
              {
                name: "avatar.png",
                type: "image/png",
                uri: getImage,
              }
            );
          }

          let response = await fetch(
            "https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/UpdateProfile",
            {
              method: "POST",
              body: formData
            }
          );

          if (response.ok) {
            let json = await response.json();
            if (json.success) {
              //Update complete
              //router.replace("/");
              let user = json.user;

              try {
                await AsyncStorage.setItem("user", JSON.stringify(user));
              } catch (e) {
                Alert.alert("Error", "Unable to Process Your Request");
              }
              Alert.alert("message", json.message);



            } else {
              //problem occured
              Alert.alert("Error", json.message);
            }
          }
        }
      }>
        <Text style={stylesheet.text2}>Update</Text>
      </Pressable>
      <Pressable onPress={
        async () => {

          let response = await fetch("https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/LogOut?id=" + getId);

          if (response.ok) {
            let json = await response.json();
            if (json.success) {
              Alert.alert("Message", "Logged Out!");
              //remove user from async storage

              try {
                let userJson = await AsyncStorage.removeItem("user");
                router.replace("/");


              } catch (e) {
                console.log(e);
              }

            }
          }
        }
      }>
        <Text style={stylesheet.text1}>LogOut</Text>

      </Pressable>

    </View>
  );
}



const stylesheet = StyleSheet.create(
  {
    signInMain: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: 10,
      backgroundColor: "#0B192C"
    },
    view1: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 2,
    },
    view2: {
      alignItems: "center",
      marginBottom: 10,
    },
    text1: {
      fontSize: 16,
      color: "white",
      fontWeight: "bold",

    },
    text2: {
      fontSize: 16,
      color: "black",
      fontWeight: "bold",

    },
    text3: {
      fontSize: 12,
      marginBottom: 20,
      color: "white",
      fontWeight: "300",
      paddingHorizontal: 100,


    },
    text4: {
      fontSize: 14,
      color: "#ffb6b5",


    },
    signUpIcon1: {
      fontSize: 26,
      position: "absolute",
      zIndex: 1,
      start: 10,
      color: "#f7c3c3",
      paddingStart: 5,
    },
    signUpIcon2: {
      fontSize: 16,
      position: "absolute",
      zIndex: 1,
      start: 190,
      color: "#f7c3c3",
      paddingStart: 5,
      paddingTop: 10,
    },
    input1: {
      width: "80%",
      height: 45,
      fontSize: 16,
      borderRadius: 20,
      // borderColor:"#f59d9d",
      backgroundColor: "#6d8bb5",
      borderWidth: 1,
      paddingStart: 50,
      color: "white",

    },
    SignUpButton1: {
      width: "75%",
      height: 45,
      backgroundColor: "#ffb6b5",
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
    },
    SignUpButton2: {
      width: "60%",
      height: 45,
      borderRadius: 20,
      borderBottomColor: "#f59d9d",
      borderColor: "#11203b",
      borderWidth: 1,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 10,
      backgroundColor: "#11203b",
    },
    SignUpButton3: {
      width: "60%",
      height: 20,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 60,

    },
    avatar1: {
      width: 120,
      height: 120,
      borderRadius: 60,

      marginBottom: 30,
      backgroundColor: "white"
    },
    rowDrop1: {
      backgroundColor: "#6d8bb5",
      borderRadius: 10,
    },
    rowText1: {
      color: "white",
    },
    dropDown1: {
      backgroundColor: "#6d8bb5",
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    }


  }
);
