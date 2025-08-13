import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
// import { Stack, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, FONTSTYLES, SIZES } from "../../../constants";
import { Badge, Header } from "../../../components";
import { logo } from "../../../assets";
import useFetch from "../../../hook/useFetch";
import { calculateAge } from "../../../utils";
import moment from "moment";
// import { FontAwesome5 } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ErrorPage from "../../../components/page/ErrorPage";
import Base from "../../../utils/base";

export default function JobsApplicantUserDetail(props) {
	var base = new Base()
	// const { resumeId, status } = useLocalSearchParams();

	const getResume = useFetch("GET", `resume?id=${props.route.params.resumeId}`, {});
	const getCity = useFetch("GET", "city/all", {});

	const applicantInfo = [
		{ title: "User Id", value: getResume.data?.data?.user_id, },
		{ title: "Nama Pelamar", value: getResume.data?.data?.name, },
		{ title: "Email", value: getResume.data?.data?.user?.email, },
		{ title: "Jenis Kelamin", value: getResume.data?.data?.user?.gender === 0 ? "Wanita" : "Pria", },
		{ title: "Usia", value: moment().diff(moment(getResume.data?.data?.birth_date), 'y') + " Tahun", },
	];

	const personalInfo = [
		{ title: "Alamat", value: getResume.data?.data?.address },
		{ title: "Status Pernikahan", value: getResume.data?.data?.marital_status },
		{ title: "Pendidikan Terakhir", value: getResume.data?.data?.education?.name },
		{ title: "Tinggi Badan", value: getResume.data?.data?.height },
		{ title: "Berat Badan", value: getResume.data?.data?.weight },
	];

	return getResume.isLoading ?
		<View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
			<ActivityIndicator size={"large"} COLORS={COLORS.primary} />
		</View>
	: getResume.isError ?
		<ErrorPage errorContext={"getResume"} errorMessage={getResume.isError?.response.data.message} />
	:
		<View style={{ flex: 1, }}>
			{/* <Stack.Screen
				options={{
					header: () => null,
				}}
			/> */}
			<View style={{
				backgroundColor: "white",
				height: useSafeAreaInsets().top,
				width: "100%",
				zIndex: 11,
				position: "absolute",
				top: 0,
			}}/>

			<ScrollView
				stickyHeaderIndices={[0]}
				style={{ backgroundColor: "white", position: "relative" }}>
				<View style={{ }}>
					<Header backButton navigation={props.navigation} title={"Detail Pelamar"} />
				</View>

				<View style={styles.userProfileTopContainer}>
					<View style={styles.profilePicContainer}>
						{
							getResume.data?.data?.user?.file_name == null ?
								<Image source={logo} style={{ width: SIZES.small * 3 }} resizeMode="contain" />
							:
								<Image
									source={{
										uri: `${base.host}/image/user?file_name=${getResume.data?.data?.user?.file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
									}}
									style={{ width: SIZES.small * 3, height: SIZES.small * 3 }}
									resizeMode="contain"/>
						}
					</View>
					<Text style={[FONTSTYLES.sBold14_222, { flex: 1 }]}>{getResume.data?.data?.name}</Text>
					<View>
						{props.status === "expired" && <Badge.Expired />}
						{props.status === "accepted" && <Badge.Accepted />}
						{props.status === "declined" && <Badge.Rejected />}
						{props.status === "wait" && <Badge.Waiting />}
						{props.status === "interview" && <Badge.Interview />}
						{props.status === "working" && <Badge.Working />}
						{props.status === "done" && <Badge.Completed />}
					</View>
				</View>

				<View style={{ margin: SIZES.xLarge }}>
					<View>
						<Text style={[FONTSTYLES.sBold12_222, { marginBottom: SIZES.small }]}>
							Informasi Umum
						</Text>
						{
							applicantInfo.map((e, i) =>
								<View key={i} style={{ flexDirection: "row", marginBottom: SIZES.xSmall }}>
									<Text style={[FONTSTYLES.med10_black, { flex: 1 }]}>
										{i + 1}. {e.title}
									</Text>
									<Text style={[FONTSTYLES.reg10_7373, { flex: 1 }]}>{e.value}</Text>
								</View>
							)
						}
					</View>

					<View>
						<Text style={[FONTSTYLES.sBold12_222, { marginVertical: SIZES.small }]}>
							Informasi Pribadi
						</Text>
						{
							personalInfo.map((e, i) =>
								<View key={i} style={{ flexDirection: "row", marginBottom: SIZES.xSmall }}>
									<Text style={[FONTSTYLES.med10_black, { flex: 1 }]}>
										{i + 1}. {e.title}
									</Text>
									<Text style={[FONTSTYLES.reg10_7373, { flex: 1 }]}>{e.value}</Text>
								</View>
							)
						}
					</View>

					<View>
						<Text style={[FONTSTYLES.sBold12_222, { marginVertical: SIZES.small }]}>Skill</Text>
						{
							getResume.data?.data?.skill.length > 0 ?
								getResume.data?.data?.skill.map((e, i) =>
									<View key={i} style={{ flexDirection: "row", marginBottom: SIZES.xSmall }}>
										<Text style={[FONTSTYLES.med10_black, { flex: 1 }]}>
											{i + 1}. {e.custom_skill != null ? e.custom_skill : e.name}
										</Text>
									</View>
								)
							:
							<Text style={[FONTSTYLES.sBold12_222, { marginVertical: SIZES.small }]}>No Data Found</Text>
						}
					</View>

					<View>
						<Text style={[FONTSTYLES.sBold12_222, { marginVertical: SIZES.small }]}>
							Pengalaman Kerja
						</Text>
						{
							getResume.data?.data?.experience.length > 0 ?
								getResume.data?.data?.experience.map((e, i) =>
									<View style={{ borderRadius: 8, overflow: "hidden", marginBottom: SIZES.xSmall }} key={i}>
										<View style={styles.experienceContainer}>
											<Text style={FONTSTYLES.sBold14_secondary}>
												{"#"}
												{i + 1} {e.name}
											</Text>
											<View style={{ flexDirection: "row", alignItems: "stretch", gap: SIZES.xSmall }}>
												<MaterialCommunityIcons name="calendar-month" size={16} color={COLORS.gray} />
												<Text style={[FONTSTYLES.p_12, { flex: 1 }]}>
													{e.start_year}-{e.end_year}
												</Text>
												<MaterialCommunityIcons name="map-marker" size={16} color={COLORS.gray} />
												<Text style={[FONTSTYLES.p_12, { flex: 1 }]}>
													{getCity.data.data?.filter((i) => i.id === e.city_id)?.[0]?.name}
												</Text>
											</View>
											<Text style={[FONTSTYLES.p_12]}>{e.corporation}</Text>
										</View>
									</View>
								)
							:
							<Text style={[FONTSTYLES.med10_black, ]}>No Data Found</Text>
						}
					</View>

				</View>
			</ScrollView>
		</View>
}

const styles = StyleSheet.create({
	profilePicContainer: {
		backgroundColor: COLORS.white,
		width: SIZES.small * 3,
		height: SIZES.small * 3,
		borderRadius: SIZES.xSmall * 20,
		alignItems: "center",
		justifyContent: "center",
		overflow: "hidden",
	},
	userProfileTopContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: SIZES.medium,
		marginHorizontal: SIZES.medium,
		paddingHorizontal: SIZES.medium,
		paddingVertical: SIZES.large,
		backgroundColor: COLORS.lightWhite2,
		borderRadius: SIZES.medium / 2,
	},
	experienceContainer: {
		padding: SIZES.medium,
		borderRadius: SIZES.medium / 2,
		backgroundColor: COLORS.lightWhite2,
		gap: SIZES.xSmall / 2,
	},
});
