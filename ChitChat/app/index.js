import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View, TextInput, Pressable,Alert } from 'react-native';
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { Image } from "expo-image";
import { registerRootComponent } from 'expo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from "expo-font";
import { router } from "expo-router";


SplashScreen.preventAutoHideAsync();

export default function index() {

  const [getMobile, setMobile] = useState("");
  const [getPassword, setPassword] = useState("");
  const [getName, setName] = useState("");

  const [loaded, error] = useFonts(
    {
      'NotoSansMono-Bold': require("../assets/fonts/NotoSansMono-Bold.ttf"),
      'NotoSansMono-Light': require("../assets/fonts/NotoSansMono-Light.ttf"),
      'NotoSansMono-Regular': require("../assets/fonts/NotoSansMono-Regular.ttf"),
    }
  );

  useEffect(

    () => {
      async function checkUserInAsyncStorage() {
        //   console.log("2");
        try {
          let userJson = await AsyncStorage.getItem("user");
          if (userJson != null) {
            router.replace("/home");
          }

        } catch (e) {
          console.log(e);
        }
      }
      checkUserInAsyncStorage();
    }, []

  )

  useEffect(
    () => {

      // console.log("3");
      if (loaded || error) {
        SplashScreen.hideAsync();
      }
    }, [loaded, error]);

  if (!loaded && !error) {
    //  console.log("4");
    return null;
  }

  const logoPath = require("../assets/chat2.png");


  return (
    <View style={stylesheet.signInMain}>
      <StatusBar hidden={false} backgroundColor={"#0B192C"} />
      <Image source={logoPath} style={stylesheet.signUpImage} />
      <View>
        <Text style={stylesheet.text3}>{getName}</Text>
      </View>
      <View style={stylesheet.view1}>
        <FontAwesome6 name={"phone"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} maxLength={10} placeholder="Mobile" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setMobile(text);

          }
        } onEndEditing={
          async () => {
            if (getMobile.length == 10) {
              let response = await fetch("https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/GetLetters?mobile=" + getMobile);

              if (response.ok) {
                let json = await response.json();
                setName(json.letter);
              }
            }
          }

        } />
      </View>

      <View style={stylesheet.view1}>
        <FontAwesome6 name={"key"} style={stylesheet.signUpIcon1} />
        <TextInput style={stylesheet.input1} autoCorrect={false} maxLength={20} secureTextEntry={true} placeholder="Password" placeholderTextColor={"#ffb6b5"} onChangeText={
          (text) => {
            setPassword(text);
          }
        } />
      </View>


      <Pressable style={stylesheet.SignUpButton1} onPress={
        async () => {

          let response = await fetch(
            "https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/SignIn",
            {
              method: "POST",
              body: JSON.stringify(
                {
                  mobile: getMobile,
                  password: getPassword,
                }
              ),
              headers: {
                "Content-Type": "application/json"
              }
            }
          );

          if (response.ok) {
            let json = await response.json();
            if (json.success) {
              //user SignIn Success

              let user = json.user;

              try {

                await AsyncStorage.setItem("user", JSON.stringify(user));
                router.replace("/home");
              } catch (e) {
                Alert.alert("Error", "Unable to Process Your Request");

              }


            } else {
              //problem occured
              Alert.alert("Error", json.message);
            }
          }


        }
      } >
        <Text style={stylesheet.text2}>Sign In</Text>
      </Pressable>
      <Pressable style={stylesheet.SignUpButton3} onPress={
        () => {
          router.replace("/signup");
        }
      }>
        <Text style={stylesheet.text4}>New to ChitChat? Sign Up Now!</Text>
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
      fontWeight: "500",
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
      marginTop: 25,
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
      marginTop: 10,

    },
    signUpImage: {
      width: 130,
      height: 130,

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
