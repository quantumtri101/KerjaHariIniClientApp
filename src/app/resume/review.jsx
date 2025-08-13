import {
	StyleSheet,
	Text,
	View,
	Image,
	ScrollView,
	TouchableNativeFeedback,
	ActivityIndicator,
	BackHandler,
	TouchableOpacity,
	RefreshControl,
} from "react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import RNFS from 'react-native-fs';
// import {
// 	Stack,
// 	useFocusEffect,
// 	useLocalSearchParams,
// 	useLocalSearchstate,
// 	useRouter,
// } from "expo-router";
import Header from "../../components/common/header/header";
import { COLORS, FONTSTYLES, SIZES, FONTS } from "../../constants";
import { Button, CheckBox, HeaderResume, } from "../../components";
// import { FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from "@react-native-async-storage/async-storage";
import cityLabel from "../../hook/getLabel";
import useFetch from "../../hook/useFetch";
import moment from "moment";
import skill from "./skill";
// import * as MediaLibrary from "expo-media-library";
// import * as FileSystem from "expo-file-system";
// import useBackHandler from "../../hook/useBackHandler";

const statusData = [
	{ name: 'Belum Kawin', id: 'unmarried', },
	{ name: 'Kawin', id: 'married', },
	{ name: 'Cerai Hidup', id: 'divorce_by_living', },
	{ name: 'Cerai Mati', id: 'divorce_by_death', },
]

const CardItemList = ({ item }) => {
	return (
		<View style={styles.detailContainerRow}>
			<MaterialCommunityIcons name="circle-medium" size={SIZES.medium} color={COLORS.rockBlue} />
			<Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>{item}</Text>
		</View>
	);
};

const CardHeader = ({ title, icon, route }) => {
	// const router = useRouter();
	return (
		<>
			<View style={styles.cardHeaderContainer}>
				<MaterialCommunityIcons name={icon} size={36} color={COLORS.rockBlue} />
				<Text numberOfLines={2} ellipsizeMode="tail" style={styles.cardTitle}>
					{title}
				</Text>
				<View style={{ flex: 1 }} />
				<View style={{ borderRadius: SIZES.large, overflow: "hidden" }}>
					{/* <TouchableNativeFeedback onPress={() => router.push('/resume/' + route + '?reviewResume=true')}> */}
					<View style={{ padding: SIZES.small / 2 }}>
						<MaterialCommunityIcons
							name="chevron-right"
							size={SIZES.xLarge}
							color={COLORS.rockBlue}
						/>
					</View>
					{/* </TouchableNativeFeedback> */}
				</View>
				{/* <FontAwesome name="file-text" size={36} color="black" /> */}
			</View>
			<View style={styles.divider} />
		</>
	);
};

export default function ReviewResume(props) {
	// const router = useRouter();
	// const { editResume, refresh } = useLocalSearchParams();
	const [informasi_01, setInformasi_01] = useState();
	const [informasi_02, setInformasi_02] = useState();
	const [arr_experience, setArr_experience] = useState();
	const [arr_skill, setArr_skill] = useState();
	const [id_image, setId_image] = useState();
	const [selfie_image, setSelfie_image] = useState();
	const [id_image_base64, setId_image_base64] = useState();
	const [selfie_image_base64, setSelfie_image_base64] = useState();
	const [agreement, setAgreement] = useState(false);
	const [postData, setPostData] = useState();
	const [countRefresh, setCountRefresh] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

  const firstRender = useRef(true);

	const getResume = useFetch("GET", "resume", {}, false);
	const postResume = useFetch("POST", "resume", {}, false);

  // useBackHandler()

	const initDataFromAPI = () => {
		var temp = {}
		for(let status of statusData){
			if(getResume.data.data?.marital_status == status.id){
				temp = status
				break
			}
		}
		setInformasi_01({
			name: getResume.data.data?.name,
			phone: getResume.data.data?.phone,
			birth_date: getResume.data.data?.birth_date,
			address: getResume.data.data?.address,
			city: getResume.data.data?.city.name,
		});
		setInformasi_02({
			marital_status: temp.name,
			height: getResume.data.data?.height,
			weight: getResume.data.data?.weight,
			education: getResume.data.data?.education.name,
			bank: getResume.data.data?.bank.name,
			acc_no: getResume.data.data?.acc_no,
			acc_name: getResume.data.data?.acc_name,
			id_no: getResume.data.data?.id_no,
		});
		setArr_experience(getResume.data.data?.experience);
		setArr_skill(getResume.data.data?.skill);
		setId_image(getResume.data.data?.id_file_name);
		setSelfie_image(getResume.data.data?.selfie_file_name);
	};

	const getAsyncStorage = async () => {
		const a = await AsyncStorage.getAllKeys();
		const informasi_01 = await AsyncStorage.getItem("informasi_01");
		const informasi_02 = await AsyncStorage.getItem("informasi_02");
		const arr_experience = await AsyncStorage.getItem("arr_experience");
		const arr_skill = await AsyncStorage.getItem("arr_skill");
		const id_image = await AsyncStorage.getItem("id_image");
		const selfie_image = await AsyncStorage.getItem("selfie_image");
		setInformasi_01(JSON.parse(informasi_01));
		setInformasi_02(JSON.parse(informasi_02));
		setArr_experience(JSON.parse(arr_experience));
		setArr_skill(JSON.parse(arr_skill));
		setId_image(JSON.parse(id_image));
		setSelfie_image(JSON.parse(selfie_image));
	};

	const handleNext = async () => {
		setIsLoading(true)

		var informasi_01 = await AsyncStorage.getItem("informasi_01");
		var informasi_02 = await AsyncStorage.getItem("informasi_02");
		var arr_experience = await AsyncStorage.getItem("arr_experience");
		var arr_skill = await AsyncStorage.getItem("arr_skill");
		var id_image = await AsyncStorage.getItem("id_image");
		var selfie_image = await AsyncStorage.getItem("selfie_image");

		informasi_01 = JSON.parse(informasi_01);
		informasi_02 = JSON.parse(informasi_02);
		arr_experience = JSON.parse(arr_experience);
		arr_skill = JSON.parse(arr_skill);
		id_image = JSON.parse(id_image);
		selfie_image = JSON.parse(selfie_image);
		var id_image_base64 = await fetchImageBase64(id_image);
		var selfie_image_base64 = await fetchImageBase64(selfie_image);

		for (let skill of arr_skill) {
			if (skill.skill == null) skill.custom_skill = skill.label;
		}

		let data = {
			city_id: informasi_01.city.id,
			education_id: informasi_02.education.id,
			bank_id: informasi_02.bank_id.id,
			name: informasi_01.name,
			phone: informasi_01.phone,
			birth_date: moment(informasi_01.birth_date).format("YYYY-MM-DD"),
			address: informasi_01.address,
			marital_status: informasi_02.marital_status,
			height: informasi_02.height,
			weight: informasi_02.weight,
			acc_no: informasi_02.acc_no,
			acc_name: informasi_02.acc_name,
			id_no: informasi_02.id_no,
			is_publish: "",
			arr_experience: arr_experience != null ? arr_experience : [],
			arr_skill: arr_skill != null ? arr_skill : [],
			id_image: id_image_base64,
			selfie_image: selfie_image_base64,
		};
		postResume.setRefetch(data);
		// postResume.consoleQuery(data)
	};

	const fetchImageBase64 = async (image) => {
		// const asset = await MediaLibrary.getAssetInfoAsync(id);
		const response = await RNFS.readFile(`file://${image.path}`, 'base64')
		return response;
	};

	const fetchData = useCallback(() => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // setData('Refreshed data: ' + new Date().toLocaleTimeString());
        // resolve();
        getResume.refetch()
        resolve()
      }, 300);
    });
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData().then(() => setRefreshing(false));
  }, [fetchData]);

  // useFocusEffect(
  //   useCallback(() => {
  //     if (firstRender.current) {
  //       firstRender.current = false;
  //       return;
  //     }
  //     onRefresh();
  //   }, [onRefresh])
  // );

	useEffect(() => {
		props.route.params.editResume ? getResume.refetch() : getAsyncStorage();
		// const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
		// 	return true;
		// });
		// return () => backHandler.remove();
		// console.log()

		AsyncStorage.setItem('lastResumePage', 'Review')
	}, []);

	useEffect(() => {
		// console.log(getResume.data);
		initDataFromAPI();
	}, [getResume.data]);

	// useEffect(() => {
	//   console.log('id_image', id_image)
	//   id_image && fetchImageBase64(id_image.id, 'id_image');
	// }, [id_image]);

	// useEffect(() => {
	//   console.log('selfie_image', selfie_image)
	//   selfie_image && fetchImageBase64(selfie_image.id, 'selfie_image');
	// }, [selfie_image]);

	// useEffect(() => {
	//   console.log('postData', postData)
	//   postData != null && postResume.fetchData()
	// },[postData])

	useEffect(() => {
		// console.log(postResume.data.data)
		if (postResume.data != null) {
			if (postResume.data.status == "success") {
				AsyncStorage.removeItem("informasi_01");
				AsyncStorage.removeItem("informasi_02");
				AsyncStorage.removeItem("arr_experience");
				AsyncStorage.removeItem("arr_skill");
				AsyncStorage.removeItem("id_image");
				AsyncStorage.removeItem("selfie_image");
				props.navigation.navigate('Resume', {screen : 'Finish', params: {}, })
				// router.replace("/resume/finish");
			}
			// console.log('Fetch Error :', postResume.data?.message)
			else console.log("Fetch Error :", postResume.data?.message);
		} else console.log("Fetch Error 2 :");

		postResume.consoleQuery();
	}, [postResume.data]);

	return (
		<View style={{ flex: 1, }}>
			{/* <Stack.Screen
				options={{
					header: () => null,
				}}
			/> */}
			<View style={{ flexDirection: 'row', }}>
				<Header
					style={{ flex: 1, }}
					backButton={props.route.params.editResume}
					title={props.route.params.editResume ? "Edit Resume" : "Review Resume"}
					navigation={props.navigation}
				/>
			</View>

			<ScrollView
				refreshControl={
					<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
				}
				style={{ backgroundColor: "white", paddingHorizontal: SIZES.xLarge }}>

				{/* Informasi 1 */}
				<TouchableOpacity
					onPress={() =>
						props.navigation.navigate('Resume', {screen : 'Informasi01', params: {editResume: props.route.params.editResume, reviewResume: !props.route.params.editResume, onRefresh: () => getResume.refetch(), }, })
						// router.push(
						// 	"/resume/informasi_01?" + (editResume ? "editResume=true" : "reviewResume=true")
						// )
					}>
					<View style={styles.cardContainer}>
						<CardHeader title={"Informasi 1"} icon={"file"} route={"informasi_01"} />
						<View style={styles.detailContainer}>
							{
								informasi_01 == null || getResume.isLoading ?
									<ActivityIndicator size={"large"} color={COLORS.primary} />
								:
									<>
										<CardItemList item={informasi_01.name} />
										<CardItemList item={informasi_01.phone} />
										<CardItemList item={moment(informasi_01.birth_date).format("YYYY-MM-DD")} />
										<CardItemList item={informasi_01.address} />
										{props.route.params.editResume ? (
											<CardItemList item={informasi_01.city} />
										) : (
											<CardItemList item={informasi_01.city?.label} />
										)}
									</>
							}
						</View>
					</View>
				</TouchableOpacity>

				{/* Informasi 2 */}
				<TouchableOpacity
					onPress={() =>
						props.navigation.navigate('Resume', {screen : 'Informasi02', params: {editResume: props.route.params.editResume, reviewResume: !props.route.params.editResume, onRefresh: () => getResume.refetch(), }, })
						// router.push(
						// 	"/resume/informasi_02?" + (editResume ? "editResume=true" : "reviewResume=true")
						// )
					}>
					<View style={styles.cardContainer}>
						<CardHeader title={"Informasi 2"} icon={"file"} route={"informasi_02"} />
						<View style={styles.detailContainer}>
							{
								informasi_02 == null || getResume.isLoading ?
									<ActivityIndicator size={"large"} color={COLORS.primary} />
								:
									<>
										<CardItemList item={informasi_02.marital_status} />
										<CardItemList item={informasi_02.height + " KG"} />
										<CardItemList item={informasi_02.weight + " CM"} />
										{props.route.params.editResume ? (
											<CardItemList item={informasi_02.education} />
										) : (
											<CardItemList item={informasi_02.education?.label} />
										)}
										{props.route.params.editResume ? (
											<CardItemList item={informasi_02.bank} />
										) : (
											<CardItemList item={informasi_02.bank_id?.label} />
										)}
										<CardItemList item={informasi_02.acc_no} />
										<CardItemList item={informasi_02.acc_name} />
										<CardItemList item={informasi_02.id_no} />
									</>
							}
						</View>
					</View>
				</TouchableOpacity>

				{/* Pengalaman Kerja */}
				<TouchableOpacity
					onPress={() =>
						props.navigation.navigate('Resume', {screen : 'PengalamanKerja', params: {editResume: props.route.params.editResume, reviewResume: !props.route.params.editResume, onRefresh: () => getResume.refetch(), }, })
						// router.push(
						// 	"/resume/pengalamanKerja?" + (editResume ? "editResume=true" : "reviewResume=true")
						// )
					}>
					<View style={styles.cardContainer}>
						<CardHeader title={"Pengalaman Kerja"} icon={"file"} route={"pengalamanKerja"} />
						<View style={styles.detailContainer}>
							{
								arr_experience == null || getResume.isLoading ?
									<ActivityIndicator size={"large"} color={COLORS.primary} />
								: arr_experience.length > 0 ?
									arr_experience.map((item, index) => <CardItemList item={item.name} key={index} />)
								:
									<Text style={{ textAlign: "center" }}>Tidak ada data Pengalaman Kerja</Text>
							}
						</View>
					</View>
				</TouchableOpacity>

				{/* Skill */}
				<TouchableOpacity
					onPress={() =>
						props.navigation.navigate('Resume', {screen : 'Skill', params: {editResume: props.route.params.editResume, reviewResume: !props.route.params.editResume, onRefresh: () => getResume.refetch(), }, })
						// router.push("/resume/skill?" + (editResume ? "editResume=true" : "reviewResume=true"))
					}>
					<View style={styles.cardContainer}>
						<CardHeader title={"Skill"} icon={"file"} route={"skill"} />
						<View style={styles.detailContainer}>
							{
								arr_skill == null || getResume.isLoading ?
									<ActivityIndicator size={"large"} color={COLORS.primary} />
								: arr_skill.length > 0 ?
									arr_skill.map((item, index) =>
										props.route.params.editResume ?
											<CardItemList item={item.name} key={index} />
										:
											<CardItemList item={item?.label} key={index} />
									)
								:
									<Text style={{ textAlign: "center" }}>Tidak ada data Skill</Text>
							}
						</View>
					</View>
				</TouchableOpacity>

				{/* KTP */}
				{/* <TouchableOpacity onPress={() => router.push('/resume/ktp?' + (editResume == true ? 'editResume=true' : 'reviewResume=true'))} > */}
				<View style={styles.cardContainer}>
					<CardHeader title={"KTP"} icon={"file"} route={"ktp"} />
					{
						id_image != null &&
						<View style={[styles.detailContainerRow, { paddingBottom: 5 }]}>
							<MaterialCommunityIcons
								name="check-circle-outline"
								size={16}
								color={COLORS._AcceptedText}
							/>
							<Text style={[FONTSTYLES.reg10_7373, { color: COLORS._AcceptedText }]}>KTP.jpg</Text>
						</View>
					}
					{
						selfie_image != null &&
						<View style={[styles.detailContainerRow, { paddingBottom: 5 }]}>
							<MaterialCommunityIcons
								name="check-circle-outline"
								size={16}
								color={COLORS._AcceptedText}
							/>
							<Text style={[FONTSTYLES.reg10_7373, { color: COLORS._AcceptedText }]}>
								KTP_Selfie.jpg
							</Text>
						</View>
					}
				</View>
				{/* </TouchableOpacity> */}

				{/* <Text>{id_image}</Text> */}
			</ScrollView>
			{
				!props.route.params.editResume &&
				<View style={{ padding: 16, backgroundColor: COLORS.white }}>
					<CheckBox
						text={"Dengan ini saya menyetujui bahwa data ini adalah benar adanya."}
						textStyle={styles.checkBoxText}
						onPress={() => setAgreement(!agreement)}
					/>
					{/* <Button title={'Lanjut'} style={{ height: 30 }} onPress={() => { router.push('/resume/finish') }} disable={!agreement}/> */}
					{
						postResume.isLoading || isLoading ?
							<ActivityIndicator
								size={"large"}
								style={{ marginTop: SIZES.large }}
								color={COLORS.primary}
							/>
						:
							<Button
								title={"Lanjut"}
								style={{ height: 30 }}
								onPress={() => handleNext()}
								disable={!agreement}
							/>
					}
				</View>
			}
		</View>
	);
}

const styles = StyleSheet.create({
	cardContainer: {
		backgroundColor: COLORS.lightWhite,
		borderRadius: SIZES.medium,
		padding: SIZES.large,
		marginBottom: SIZES.medium,
	},
	photoContainer: {},
	cardHeaderContainer: {
		flexDirection: "row",
		gap: SIZES.medium,
		alignItems: "center",
		marginBottom: 6,
	},
	cardTitle: {
		...FONTSTYLES.sBold14_222,
		color: COLORS._coolToneBlue_alt1,
		flexShrink: 1,
	},
	rightArrowContainer: {
		alignItems: "center",
		justifyContent: "center",
		width: SIZES.xSmall * 3,
		height: SIZES.xSmall * 3,
	},
	divider: {
		height: 1,
		marginVertical: SIZES.xSmall,
		backgroundColor: "#EDF1F7",
	},
	detailContainer: {
		// paddingHorizontal: SIZES.medium,
		// paddingBottom: SIZES.medium,
		gap: SIZES.medium / 4,
	},
	detailContainerRow: {
		flexDirection: "row",
		gap: SIZES.xSmall / 2,
		alignItems: "center",
	},
	checkBoxText: {
		...FONTSTYLES.reg10_7373,
		color: COLORS.gray_22,
	},
});
