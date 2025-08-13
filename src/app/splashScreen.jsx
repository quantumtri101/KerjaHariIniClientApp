import React, {useEffect, useState} from 'react';
import {
	View,
		Text,
		Image,
		ScrollView,
		ImageBackground,
		DeviceEventEmitter,
} from 'react-native';

import AsyncStorage, { useAsyncStorage } from "@react-native-async-storage/async-storage";
import useFetch from "../hook/useFetch";
import { COLORS } from "../constants";
// import notifee, { EventType } from "@notifee/react-native";
import messaging from "@react-native-firebase/messaging";

export default function SplashScreen(props) {
	useEffect(() => {
		setTimeout(async () => {
			// await AsyncStorage.removeItem("lastRequirementPage")
			// await AsyncStorage.removeItem("lastResumePage")
			// await AsyncStorage.removeItem("lastQuizPage")

			const token = await AsyncStorage.getItem("token");
			const tempToken = await AsyncStorage.getItem("tempToken");
			const isRequirementFinish = await AsyncStorage.getItem("isRequirementFinish");
			const lastAuthPage = await AsyncStorage.getItem("lastAuthPage");
			const lastRequirementPage = await AsyncStorage.getItem("lastRequirementPage");
			const lastResumePage = await AsyncStorage.getItem("lastResumePage");
			const lastQuizPage = await AsyncStorage.getItem("lastQuizPage");
			const notifRedirect = await AsyncStorage.getItem("notifRedirect");
			// await AsyncStorage.removeItem('notifRedirect')
			// console.log(lastResumePage)


			if (tempToken != null)
				props.navigation.replace('Auth', {screen : 'OTPScreen', params: {prev: 'login', }, })
			else if (token == null)
				props.navigation.replace('Auth', {screen : 'Login', })
			else if (lastAuthPage != null)
				props.navigation.replace('Auth', {screen : lastAuthPage, })
			else if (lastRequirementPage != null)
				props.navigation.replace('FormRekomendasi', {screen : lastRequirementPage, })
			else if (lastResumePage != null)
				props.navigation.replace('Resume', {screen : lastResumePage, params: {reviewResume: false, editResume: false,} })
			else if (lastQuizPage != null)
				props.navigation.navigate('Quiz', {screen : lastQuizPage, })
				// router.replace(lastRequirementPage);
			else if (notifRedirect != null) {
					// router.replace('/home')
					props.navigation.replace('Home', {screen : notifRedirect, })
					// router.push("/" + notifRedirect);
					await AsyncStorage.removeItem("notifRedirect");
			}
			else
				props.navigation.replace('Home', {screen : 'HomeTab'})
		}, 3000)
	}, [])

	return (
		<View>
			<View style={{height : '100%', backgroundColor: 'white', }}>
				<ImageBackground source={{}} resizeMode='cover' style={{width : '100%'}}>
					<View style={{alignItems : 'center', justifyContent : 'center', height : '100%'}}>
						<Image source={require('../assets/png/logo.png')} style={{height : 'auto', width : '80%', aspectRatio : 1, resizeMode : 'contain'}} />
					</View>
				</ImageBackground>
			</View>
		</View>
	)
}
