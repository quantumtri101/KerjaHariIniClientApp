import {
	View,
	Text,
	ScrollView,
	TextInput,
	TouchableOpacity,
	StyleSheet,
	ActivityIndicator,
	ToastAndroid,
	Image,
	PermissionsAndroid,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Header from "../../components/common/header/header";
import { COLORS, FONTS, FONTSTYLES, SIZES } from "../../constants";
import { Skeleton, TextField, Button } from "../../components";
import useFetch from "../../hook/useFetch";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Utils from "../../utils";
import messaging from "@react-native-firebase/messaging";

export default function LoginScreen(props) {
	const [phoneNum, setPhoneNum] = useState();
	const [password, setPassword] = useState();
	const [fcmToken, setFcmToken] = useState();
	const [isPhoneError, setIsPhoneError] = useState(false);
	const [isPhoneErrorMessage, setIsPhoneErrorMessage] = useState("");
	const [isPassError, setIsPassError] = useState(false);
	const [isPassErrorMessage, setIsPassErrorMessage] = useState(false);
	const [requirementPage, setRequirementPage] = useState(null);
	const [requirementFinish, setRequirementFinish] = useState(null);
	const passRef = useRef();
	const phoneRef = useRef();
	const { data, isLoading, error, refetch, fetchData } = useFetch("POST", "auth/login", {
		email: phoneNum,
		password: password,
		token: fcmToken,
		type: 'staff',
	}, false);

	const checkFieldPhone = () => {
		let phoneCheck = Utils.Check_TextField_Phone(phoneNum);
		phoneCheck != null
			? setIsPhoneError(true) & setIsPhoneErrorMessage(phoneCheck)
			: setIsPhoneError(false);
	};

	const handleLogin = () => {
		let passCheck = password;
		checkFieldPhone();
		if (passCheck == "") {
			setIsPassError(true);
			setIsPassErrorMessage("Password is required");
		} else {
			fetchData();
		}
	};

	const setToken = async (token) => {
		return await AsyncStorage.setItem("token", token);
	};

	const setTempToken = async (tempToken) => {
		return await AsyncStorage.setItem("tempToken");
	};

	const isRequirementFinish = async () => {
		const getIsRequirementFinish = await AsyncStorage.getItem("isRequirementFinish");
		return setRequirementFinish(getIsRequirementFinish);
	};

	const lastRequirementPage = async () => {
		const getLastRequirementPage = await AsyncStorage.getItem("lastRequirementPage");
		return setRequirementPage(getLastRequirementPage);
	};

	onChangeText = (text) => {
		// Check if the text is equal to or starts with the default value
		if (text.length < 3) {
			setPhoneNum("+62"); // Update the state with the new text
		} else {
			setPhoneNum(text); // Update the state with the new text
		}
	};

	const generateFCMDeviceToken = async () => {
		const token = await messaging().getToken();
		setFcmToken(token);
	};

	useEffect(() => {
		PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
		generateFCMDeviceToken();
	}, []);

	useEffect(() => {
		if (data.status == "success") {
			isRequirementFinish();
			lastRequirementPage();

			setToken(data.token);
			props.navigation.replace('Home', {screen : 'HomeTab'})
		} else if (data.status == "error") {
			setIsPhoneError(false);
			setIsPassError(false);
			ToastAndroid.show(data.message, ToastAndroid.LONG);
			if (data.type == "email") {
				setIsPhoneError(true);
				setIsPhoneErrorMessage(data.message);
			} else if (data.type == "password") {
				setIsPassError(true);
				setIsPassErrorMessage(data.message);
			}
		}
	}, [data]);

	return (
		<View style={{ flex: 1, }}>


			<ScrollView style={styles.scrollView}>
				<View style={{ flex: 1, }}>
					<Header/>

					<View style={styles.container}>
						<Text style={FONTSTYLES.h1}>Selamat Datang{"\n"}Kembali</Text>
						<Text style={FONTSTYLES.p}>Lakukan Pengisian Data Anda</Text>
						<TextField
							ref={phoneRef}
							containerStyle={{ marginTop: 40 }}
							label={"No. Handphone"}
							placeholder={"+62"}
							defaultValue={"+62"}
							keyboardType={"phone-pad"}
							value={phoneNum}
							required
							error={isPhoneError}
							errorMessage={isPhoneErrorMessage}
							onChangeText={(value) => onChangeText(value)}
							onSubmitEditing={() => checkFieldPhone() || passRef.current.focus()}
						/>
						<TextField
							ref={passRef}
							label={"Password"}
							placeholder={"********"}
							error={isPassError}
							errorMessage={isPassErrorMessage}
							onChangeText={(value) => setPassword(value)}
							onSubmitEditing={() => handleLogin()}
							secureTextEntry
							returnKeyType={"done"}
							required
						/>
						<Text
							onPress={() => {
								props.navigation.navigate('Auth', {screen : 'ForgotPassword', })
							}}
							style={[
								FONTSTYLES.p,
								{
									color: COLORS.primary,
									fontFamily: FONTS.bold,
									textAlign: "right",
								},
							]}>
							Lupa Password?
						</Text>
						{
							isLoading ?
								<ActivityIndicator
									size={"large"}
									style={{ marginTop: SIZES.large }}
									color={COLORS.primary}
								/>
							:
								<Button title="Masuk" onPress={() => handleLogin()} style={{ marginTop: SIZES.large }} />
						}
					</View>
				</View>
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: SIZES.xLarge,
		paddingVertical: SIZES.xSmall,
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#fff",
	},
	space_1: {
		marginTop: 44,
		...FONTSTYLES.inputLabel,
	},
	test: {
		marginTop: 20,
	},
	textInput: {
		borderColor: COLORS.gray,
	},
});
