import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, ScrollView } from 'react-native';
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { registerRootComponent } from 'expo';
import { FlashList } from "@shopify/flash-list";
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { router } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';


SplashScreen.preventAutoHideAsync();


export default function home() {

    const [getChatArray, setChatArray] = useState([]);

    const [loaded, error] = useFonts(
        {
            'Montserrat-Bold': require("../assets/fonts/Montserrat-Bold.ttf"),
            'Montserrat-Light': require("../assets/fonts/Montserrat-Light.ttf"),
            'Montserrat-Regular': require("../assets/fonts/Montserrat-Regular.ttf"),
        }
    );

    useEffect(
        () => {
            async function fetchData() {

                let userJson = await AsyncStorage.getItem("user");
                let user = JSON.parse(userJson);

                let response = await fetch("https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/LoadHomeData?id=" + user.id);

                if (response.ok) {
                    let json = await response.json();
                    if (json.success) {
                        let chatArray = json.jsonChatArray;
                        setChatArray(chatArray);
                    }
                }

            }

            fetchData();
        }, []
    )

    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    if (!loaded && !error) {
        return null;
    }

    return (
        <View style={stylesheet.home}>
            <StatusBar hidden={false} backgroundColor={"#0B192C"} />
            <View style={stylesheet.homeMain}>
                <View style={stylesheet.homeView2}>
                    <Text style={stylesheet.homeText}>Chat</Text>
                </View>
                <View style={stylesheet.homeView1}>
                    <Pressable>
                        <FontAwesome6 name={"magnifying-glass"} size={20} color="#000" style={stylesheet.homeInput1Image} />


                    </Pressable>

                    <Pressable onPress={
                        ({ item }) => {
                            //Alert.alert("view Chat","User"+item.other_user_id);
                            router.push(
                                {
                                    pathname: "/updateprofile",
                                    params: item
                                }
                            );
                        }
                    }>
                        <FontAwesome6 name={"user"} size={20} color="#000" style={stylesheet.homeInput1Image} />
                    </Pressable>
                    {/* {elementVisible ? (  <TextInput style={stylesheet.homeInput1} onChangeText={p} placeholder="Search..." placeholderTextColor={"white"} /> ) : null} */}

                </View>

            </View>

            <FlashList
                data={getChatArray}
                renderItem={
                    ({ item }) =>
                        <Pressable style={stylesheet.view5} onPress={
                            () => {
                                //Alert.alert("view Chat","User"+item.other_user_id);
                                router.push(
                                    {
                                        pathname: "/chat",
                                        params: item
                                    }
                                );
                            }
                        }>

                            <View style={stylesheet.view6_2}>
                                {item.avatar_image_found ?
                                    <Image
                                        source={"https://8b18-2402-d000-a400-d9cc-fd7e-60c1-8c27-73e7.ngrok-free.app/ChitChat/AvatarImages/" + item.other_user_mobile + ".png"}
                                        contentFit="contain"
                                        style={stylesheet.image1}
                                    />
                                    :
                                    <Text style={stylesheet.text6}>{item.other_user_avatar_letters}</Text>
                                }
                                {/* <Text style={stylesheet.text6}>{item.other_user_avatar_letters}</Text> */}
                            </View>
                            <View style={stylesheet.view4}>
                                <View style={stylesheet.view8}>
                                    <Text style={stylesheet.text1}>{item.other_user_name}</Text>
                                    <Text style={stylesheet.text4} numberOfLines={1}>{item.message}</Text>

                                </View>
                                <View style={stylesheet.view7}>
                                    <Text style={stylesheet.text5}>{item.dateTime}</Text>
                                    <View style={[stylesheet.itemShape1, item.chat_count != "0" ? stylesheet.itemShapeColor : null]} >
                                        <Text style={stylesheet.itemText4}>{item.chat_count != "0" ? item.chat_count : null}</Text>
                                    </View>
                                </View>
                            </View>


                            {/* <View style={stylesheet.itemLine}></View> */}

                        </Pressable>


                }
                estimatedItemSize={200}

            />


        </View>


    );

}

const stylesheet = StyleSheet.create(

    {
        home: {
            flex: 1,

        },
        homeMain: {
            backgroundColor: "#0B192C",
            width: "100%",
            flexDirection: "row",
            padding: 5,

        },
        homeText: {
            fontSize: 28,
            paddingVertical: 15,
            color: "white",
            fontFamily: "Montserrat-Bold",
            paddingStart: 10,
        },
        homeInput1: {
            height: 45,
            borderStyle: "solid",
            borderBottomWidth: 1,
            width: "70%",
            borderRadius: 2,
            fontSize: 15,
            paddingLeft: 15,
            paddingEnd: 45,
            borderColor: "#e6e3e3",
            color: "white",
        },
        homeView1: {
            flex: 1,
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            columnGap: 20,
            paddingEnd: 20,
        },
        homeView2: {
            flex: 1,
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
        },
        homeInput1Image: {
            color: "white",
        },
        homeFlat: {
            backgroundColor: "white",
            paddingTop: 50,
            borderTopRightRadius: 25,
            borderTopLeftRadius: 25,
        },
        itemLine: {
            backgroundColor: '#e6e3e3',
            height: 1,
            width: 280,
            marginStart: 100
        },
        itemShape1: {
            width: 26,
            height: 26,
            borderRadius: 20,
            // backgroundColor:"#ffb6b5",
            justifyContent: "center",
            alignItems: "center",
        },
        itemShapeColor: {
            backgroundColor: "#ffb6b5",
        },
        flashList1: {
            color: "white",
        },









        view1: {
            flex: 1,
            paddingVertical: 50,
            paddingHorizontal: 25
        },


        text1: {
            fontFamily: "Montserrat-Bold",
            fontSize: 16,
        },
        text2: {
            fontFamily: "Montserrat-Regular",
            fontSize: 16,
        },
        text3: {
            fontFamily: "Montserrat-Regular",
            fontSize: 14,
            alignSelf: "flex-end"
        },
        view4: {
            flex: 1,
            flexDirection: "row",

        },
        view5: {
            flexDirection: "row",
            marginVertical: 5,
            alignItems: "center",
            columnGap: 10,
            padding: 10,
        },
        view6_1: {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderRadius: 40,
            borderStyle: "dotted",
            borderWidth: 4,
            borderColor: "#0B192C",
            justifyContent: "center",
            alignItems: "center"
        },
        view6_2: {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderRadius: 40,
            borderStyle: "dotted",
            borderWidth: 1,
            borderColor: "#0B192C",
            justifyContent: "center",
            alignItems: "center"
        },
        text4: {
            fontFamily: "Montserrat-Regular",
            fontSize: 14,

        },
        text5: {
            fontFamily: "Montserrat-Regular",
            fontSize: 12,
        },
        scrollView1: {
            marginTop: 10,
            flex: 1,
            padding: 10,
            borderTopRightRadius: 25,
            borderTopLeftRadius: 25,

        },
        view7: {
            flex: 1,
            rowGap: 10,

            alignSelf: "center",
            alignItems: "flex-end"
        },
        view8: {
            flex: 1,
            justifyContent: "center",
            rowGap: 10,
        },
        text6: {
            fontFamily: "Montserrat-Bold",
            fontSize: 24,
        },
        image1: {
            width: 70,
            height: 70,
            borderRadius: 35,
            justifyContent: "center",
            alignSelf: "center",
            backgroundColor: "white"
        }
    }
);

