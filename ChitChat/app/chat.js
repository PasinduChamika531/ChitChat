import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { registerRootComponent } from 'expo';
import { FlashList } from "@shopify/flash-list";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as SplashScreen from 'expo-splash-screen';
import { router } from "expo-router";




export default function chat() {

    const item = useLocalSearchParams();


    //state chat array 
    const [getChatArray, setChatArray] = useState([]);
    const [getChatText, setChatText] = useState("");

    //fetch chat array from user

    useEffect(
        () => {
            async function fetchChatArray() {

                let userJson = await AsyncStorage.getItem("user");
                let user = JSON.parse(userJson);

                let response = await fetch("https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/LoadChat?logged_user_id=" + user.id + "&other_user_id=" + item.other_user_id)
                if (response.ok) {
                    let chatArray = await response.json();
                    //console.log(chatArray);
                    setChatArray(chatArray);

                }
            }

            fetchChatArray();

            setInterval(() => {
                fetchChatArray();
            }, 5000)

        }, []
    )

    return (
        <View style={stylesheet.chat}>
            <StatusBar hidden={false} backgroundColor={"#0B192C"} />
            <View style={stylesheet.chatView2}>
                <View style={stylesheet.chatView3}>
                    <View style={stylesheet.view3}>
                        {
                            item.avatar_image_found == "true"
                                ? <Image source={"https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/AvatarImages/" + item.other_user_mobile + ".png"} contentFit={"contain"} style={stylesheet.itemImage} />
                                : <Text style={stylesheet.text1}>{item.other_user_avatar_letters}</Text>

                        }
                    </View>

                    {/* <Image source={require('../assets/chat2.png')} contentFit={"contain"} /> */}
                    <Text style={stylesheet.chatText2}>{item.other_user_name}</Text>
                </View>

                <View style={stylesheet.chatView4}>
                    {
                        item.other_user_status == "2"
                            ? <>
                                <Text style={stylesheet.Text1} >Offline</Text>
                                <FontAwesome6 name={"user-slash"} style={stylesheet.chatIcon2} />
                            </>

                            : <>
                                <Text style={stylesheet.Text1} >Online</Text>
                                <FontAwesome6 name={"user"} style={stylesheet.chatIcon2} />
                            </>


                    }
                    {/* <Text style={stylesheet.Text1} >Offline</Text>
                    <FontAwesome6 name={"user-slash"} style={stylesheet.chatIcon2} /> */}
                    <FontAwesome6 name={"ellipsis-vertical"} style={stylesheet.chatIcon3} />
                </View>

            </View>

            <View style={stylesheet.center_view}>
                <FlashList
                    data={getChatArray}
                    renderItem={
                        ({ item }) =>
                            <View style={item.side == "right" ? stylesheet.chatViewRight : stylesheet.chatViewLeft}>
                                <Text style={stylesheet.chatText4}>{item.message}</Text>
                                <View style={stylesheet.chatView1}>
                                    <Text style={stylesheet.chatText3}>{item.date_time}</Text>
                                    {item.side == "right"
                                        ? <FontAwesome6 name={"check"} size={14} style={item.status == "1" ? stylesheet.chatIconSeen : stylesheet.chatIconSent} />
                                        : null
                                    }
                                </View>
                            </View>

                    }
                    estimatedItemSize={200}

                />

            </View>

            <View style={stylesheet.chatSendView}>
                <TextInput style={stylesheet.chatInput1} value={getChatText} placeholder={"Write a Message..."} onChangeText={
                    (text) => {
                        setChatText(text);
                    }
                } />
                <Pressable onPress={
                    async () => {

                        if (getChatText.length == 0) {

                            Alert.alert("Error", "message is empty");

                        } else {

                            let userJson = await AsyncStorage.getItem("user");
                            let user = JSON.parse(userJson);

                            let response = await fetch("https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/SendChat?logged_user_id=" + user.id + "&&other_user_id=" + item.other_user_id + "&&message=" + getChatText);
                            if (response.ok) {
                                let json = await response.json();

                                if (json.success) {
                                    console.log("message send");
                                    setChatText("");
                                }
                            }

                        }



                    }
                }>
                    <FontAwesome6 name={"paper-plane"} style={stylesheet.chatIcon1} />
                </Pressable>
            </View>

        </View>
    );
}


const stylesheet = StyleSheet.create(
    {
        chat: {
            flex: 1,

        },

        chatText2: {
            fontSize: 16,
            fontWeight: "bold",
            color: "white",
            paddingVertical: 10,
            marginStart: 20,

        },
        chatText3: {
            fontSize: 12,
            color: "#303030",
        },
        chatText4: {
            fontSize: 16,
            color: "black",

        },
        chatView1: {
            flexDirection: "row",
            alignItems: "center",
        },
        chatView2: {
            backgroundColor: "#0B192C",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
            padding: 10,
        },
        chatView3: {
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
        },
        chatView4: {
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end"

        },
        chatViewLeft: {
            backgroundColor: "#cccaca",
            paddingVertical: 5,
            paddingHorizontal: 15,
            borderRadius: 15,
            alignSelf: "flex-start",
            marginBottom: 5,
        },
        chatViewRight: {
            backgroundColor: "#f7c3c3",
            paddingVertical: 5,
            paddingHorizontal: 15,
            borderRadius: 15,
            alignSelf: "flex-end",
            marginBottom: 5,
        },
        chatList: {
            width: "100%",
            paddingVertical: 5,
            paddingHorizontal: 15,
        },
        chatIconSeen: {
            color: "blue",
            paddingLeft: 5,
        },
        chatIconSent: {
            color: "gray",
            paddingLeft: 5,
        },
        chatSendView: {
            width: "100%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 15,

            borderRadius: 10,
            backgroundColor: "#F2F3F4"
            // backgroundColor:"#cccaca",


        },
        chatInput1: {
            width: "80%",
            height: 40,
            borderStyle: "solid",
            // borderWidth:1,
            borderRadius: 10,
            paddingLeft: 10,
            fontSize: 18,
            borderColor: "#6F6F6F",
            backgroundColor: "white"

        },
        chatIcon1: {
            paddingHorizontal: 15,
            fontSize: 24,
            color: "#f59d9d"
        },
        chatIcon2: {
            paddingHorizontal: 15,
            fontSize: 24,
            color: "#f59d9d",

        },
        chatIcon3: {
            paddingHorizontal: 15,
            fontSize: 24,
            color: "#f59d9d"
        },
        itemImage: {
            width: 60,
            height: 60,
            borderRadius: 30,
        },


        scrollView1: {

            width: "100%",
            padding: 10,
            borderTopRightRadius: 25,
            borderTopLeftRadius: 25,

        },
        Text1: {
            color: "white"
        },
        view3: {
            backgroundColor: "white",
            width: 60,
            height: 60,
            borderRadius: 30,
            justifyContent: "center",
            alignItems: "center",
            borderStyle: "dashed",

            borderWidth: 1,
        },
        center_view: {
            flex: 1,
            marginVertical: 20,
            marginHorizontal: 10,
        }
    }
);