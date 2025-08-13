import {
	Dimensions,
	Image,
	RefreshControl,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import React, { useEffect, useState } from "react";
// import { Stack, useRouter, useLocalSearchParams } from "expo-router";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useIsFocused } from "@react-navigation/native";
import moment from "moment";
import Header from "../../components/common/header/header";
import { COLORS, FONTS, FONTSTYLES, SIZES } from "../../constants";
import { Badge, Button, CustomTopTabBar, Modals, Skeleton } from "../../components";


import { logo, svg_sentIllustration } from "../../assets";
import Base from "../../utils/base";
import useFetch from "../../hook/useFetch";
import "moment/locale/id";
import InfoPekerjaan from "./infoPekerjaan";
import Perusahaan from "./perusahaan";
import ListApplicant from "./listApplicant";
import ListApproval from "./listApproval";
import ListAttendance from "./listAttendance";

const Tab = createMaterialTopTabNavigator();

export default function JobDetail(props) {
	var base = new Base()
	const [viewHeight, setViewHeight] = useState(0);
	const [city_id, setCity_id] = useState("");
	const [action, setAction] = useState("");
	const [tabFocus, setTabFocus] = useState();
	const [decline_reason, setDecline_reason] = useState("");
	const [shiftStartDate, setShiftStartDate] = useState(moment())
	const [shiftEndDate, setShiftEndDate] = useState(moment())
	const [statusComponent, setStatusComponent] = useState(null)
	const [jobsData, setJobsData] = useState({})

	// const router = useRouter();
	// const { from, urgent, id, userID } = useLocalSearchParams();
	const getJobs = useFetch("GET", `jobs?id=${props.route.params.id}`, {});
	const getJobsAttendance = useFetch(
		"GET",
		`jobs/application?arr_status=["accepted","working","done"]&jobs_id=${props.route.params.id}`,
		{}
	);
	const getIsRecommendation = useFetch("GET", `jobs?api_type=offering&id=${props.route.params.id}`, {}, false);
	const getCity = useFetch("GET", `city?id=${city_id}`, {});
	const postApproveWorker = useFetch(
		"POST",
		"jobs/application/change-approve-worker",
		{
			id: props.route.params.from === "rekomendasi" ? getJobs.data.data?.application[0].id : "",
			is_approve_worker: 1,
		},
		false
	);
	const postDeclineWorker = useFetch(
		"POST",
		"jobs/application/change-approve-worker",
		{
			id: props.route.params.from === "rekomendasi" ? getJobs.data.data?.application[0].id : "",
			is_approve_worker: -1,
		},
		false
	);

	const postApproveJobs = useFetch(
		"POST",
		"jobs/approve/change-approve",
		{
			jobs_id: props.route.params.id,
			status_approve: (action === "accept" && "approved") || (action === "decline" && "declined"),
			decline_reason: action === "decline" ? decline_reason : null,
		},
		false
	);
	const postApproveCheckLog = useFetch(
		"POST",
		"check-log/approve/all",
		{
			jobs_id: props.route.params.id,
			is_approve: (action === "approveCheckLog" && "approved") || (action === "declineCheckLog" && "declined"),
			decline_reason: action === "declineCheckLog" ? decline_reason : null,
		},
		false
	);
	// post /jobs/application/change-approve-worker
	// {
	// }
	const [modalVisible, setModalVisible] = useState(false);

	const handleTabFocus = (value) => {
		setTabFocus(value);
	};

	function ModalCustomButton() {
		// const router = useRouter();
		return (
			<View style={{
				flexDirection: "row",
				gap: 10,
				flex: 1,
				alignSelf: "stretch",
				justifyContent: "center",
			}}>
				<Button onPress={() => setModalVisible(false)} title="Batal" style={{ flex: 1 }} outline />

				<Button
					onPress={() =>
						action == "accept"
						? postApproveJobs.refetch()
						: action == "decline"
						? postApproveJobs.refetch()
						: action == "approveCheckLog"
						? postApproveCheckLog.refetch()
						: action == "declineCheckLog"
						? postApproveCheckLog.refetch()
						: null
					}
					title={
						action == "accept"
						? "Setujui"
						: action == "decline"
						? "Tolak"
						: action == "approveCheckLog"
						? "Setujui"
						: action == "declineCheckLog"
						? "Tolak"
						: null
					}
					style={{ flex: 1 }}
				/>
			</View>
		);
	}

	const handleStateChange = (value) => {
		setViewHeight(value);
	};

	useEffect(() => {
		if (props.route.params.from == "home" || props.route.params.from == "rekomendasi-semua") {
			getIsRecommendation.fetchData();
		}
	}, []);

	useEffect(() => {
		if (getJobs.data.status == 'success') {
			setCity_id(getJobs.data.data?.city_id);
			if(getJobs.data.data?.shift.length > 0){
				setShiftStartDate(moment(getJobs.data.data?.shift[0].start_date))
				setShiftEndDate(moment(getJobs.data.data?.shift[0].end_date))
			}

			console.log(getJobs.data?.data.jobs_approve_status)
			if(getJobs.data?.data?.status == "not_yet_approved")
				setStatusComponent(<Badge.WaitingForApproval />)
			else if(getJobs.data?.data?.status == "ended")
				setStatusComponent(<Badge.Completed2 />)
			else if(getJobs.data?.data?.status == "declined")
				setStatusComponent(<Badge.Declined />)
			else if(getJobs.data?.data?.status == "approved" && getJobs.data?.data?.is_live_app == 1)
				setStatusComponent(<Badge.Live />)
			else if(getJobs.data?.data?.status == "approved" && getJobs.data?.data?.is_live_app == 0)
				setStatusComponent(<Badge.NotLive />)
			else if(getJobs.data?.data?.jobs_approve_status || getJobs.data?.data?.jobs_approve_check_log_status || getJobs.data?.data?.jobs_approve_salary_status)
				setStatusComponent(
					<Badge.Custom 
						style={{ marginTop: 8, }}
						backgroundColor={COLORS._Rejected}
						textColor={COLORS._RejectedText}
						text={
							getJobs.data?.data?.jobs_approve_status ? "Perlu Approve"
							: getJobs.data?.data?.jobs_approve_check_log_status ? "Perlu Approve Absensi"
							: getJobs.data?.data?.jobs_approve_salary_status && "Perlu Approve Gaji"
						}/>
				)


			getJobs.data.data.category_sub_category_format = getJobs.data.data.sub_category.category.name + " / " + getJobs.data.data.sub_category.name
			getJobs.data.data.salary_oncall_regular_format = 'Rp. ' + getJobs.data.data.salary_casual.toLocaleString(base.priceFormatIDR) + " / Rp. " + getJobs.data.data.salary_regular.toLocaleString(base.priceFormatIDR)
			if(getJobs.data.data.criteria.length > 0){
				getJobs.data.data.criteria[0].age_range = getJobs.data.data.criteria[0].min_age + " - " + getJobs.data.data.criteria[0].max_age
				getJobs.data.data.criteria[0].pkwt_pkhl_format = (getJobs.data.data.criteria[0].has_pkwt == 1 ? 'Yes' : 'No') + " - " + (getJobs.data.data.criteria[0].has_pkhl == 1 ? 'Yes' : 'No')
				getJobs.data.data.criteria[0].working_same_company_format = getJobs.data.data.criteria[0].is_working_same_company == 1 ? 'Yes' : 'No'
				getJobs.data.data.criteria[0].education_name = getJobs.data.data.criteria[0].education.name
				getJobs.data.data.criteria[0].other = getJobs.data.data.criteria[0].other != null ? getJobs.data.data.criteria[0].other : 'Tidak ada kriteria lain'
			}

			setJobsData(getJobs.data.data)
		}
	}, [getJobs.data]);

	useEffect(() => {
		if (postApproveWorker.data.status == "success") {
			props.navigation.navigate('JobDetail', {screen: 'ApplySuccess', })
		}
	}, [postApproveWorker.data]);

	useEffect(() => {
		if (postDeclineWorker.data.status == "success") {

		}
	}, [postDeclineWorker.data]);

	useEffect(() => {
		if (postApproveJobs.data.status === "success") {
			setModalVisible(false);
			getJobs.refetch();
			getJobsAttendance.refetch();
		}
	}, [postApproveJobs.data]);

	useEffect(() => {
		if (postApproveCheckLog.data.status === "success") {
			setModalVisible(false);
			getJobs.refetch();
			getJobsAttendance.refetch();
		}
	}, [postApproveCheckLog.data]);

	useEffect(() => {
		getCity.refetch();
	}, [city_id]);

	return (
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

			<View style={{ flex: 1, }}>
				<ScrollView
					stickyHeaderIndices={[0]}
					refreshControl={
						<RefreshControl
							refreshing={getJobs.isLoading}
							onRefresh={() => getJobs.refetch() && getJobsAttendance.refetch()}
						/>
					}
					style={{ backgroundColor: "white", position: "relative" }}>

					<View style={{ }}>
						<Header backButton navigation={props.navigation} title={jobsData.id ? jobsData.company.name : ''} />
					</View>

					<View style={styles.secondaryContainer}>
						<View style={styles.headContainer}>
							{
								!getJobs.isLoading && jobsData.id != null ?
									<View style={styles.avatarContainer}>
										{
											jobsData.image.length > 0 ?
												<Image
													source={{
														uri: `${base.host}/image/jobs?file_name=${jobsData.image[0].file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
													}}
													style={{
														width: SIZES.medium * 5,
														height: SIZES.medium * 5,
													}}
													resizeMode="contain"
												/>
											:
												<Image
													source={logo}
													style={{ width: SIZES.medium * 5 }}
													resizeMode="contain"
													resizeMethod="auto"
												/>
										}
									</View>
								:
									<Skeleton
										width={SIZES.medium * 5}
										height={SIZES.medium * 5}
										borderRadius={SIZES.xSmall}/>
							}
							<View>
								{ statusComponent }
								{
									getJobs.isLoading || jobsData.id == null ?
										<Skeleton
											negWidth={SIZES.xSmall * 14}
											height={SIZES.medium * 2}
											borderRadius={SIZES.xSmall}/>
									:
										<Text style={styles.jobTitle} ellipsizeMode="tail">
											{jobsData.name}
										</Text>
								}
								{
									getJobs.isLoading || jobsData.id == null ?
										<Skeleton
											negWidth={SIZES.xSmall * 14 * 2}
											height={SIZES.medium * 1.5}
											borderRadius={SIZES.xSmall}/>
									:
										<View style={{ flexDirection: "row", alignItems: "center" }}>
											<MaterialCommunityIcons name="map-marker" size={16} color={COLORS.secondary} />
											<Text style={styles.jobLocation}>{getCity.data.data?.name}, Indonesia</Text>
										</View>
								}
							</View>
						</View>

						<View
							style={{
								flexDirection: "row",
								marginTop: SIZES.large,
								marginBottom: SIZES.xxLarge,
							}}>
							<View style={{ flexGrow: 1, alignItems: "center" }}>
								{
									getJobs.isLoading || jobsData.id == null ?
										<Skeleton
											width={SIZES.xSmall * 10}
											height={SIZES.xLarge - 2}
											borderRadius={SIZES.xSmall}/>
									:
										<View>
											<Text style={FONTSTYLES.sBold12_secondary}>
												{jobsData.salary_casual_format}
											</Text>
											<Text style={FONTSTYLES.med10_gray}>GAJI</Text>
										</View>
								}
							</View>
							<View style={{ flexGrow: 1, alignItems: "center" }}>
								{
									getJobs.isLoading || jobsData.id == null ?
										<Skeleton
											width={SIZES.xSmall * 10}
											height={SIZES.xLarge - 2}
											borderRadius={SIZES.xSmall}/>
									:
										<View>
											<Text style={FONTSTYLES.sBold12_secondary}>
												{
													shiftStartDate.isSame(shiftEndDate, 'M')
													? shiftStartDate.format("DD") + shiftEndDate.format(" - DD MMMM YYYY")
													: shiftStartDate.format("DD MMM") + shiftEndDate.format(" - DD MMM YYYY")
												}
											</Text>
											<Text style={FONTSTYLES.med10_gray}>TANGGAL</Text>
										</View>
								}
							</View>
							<View style={{ flexGrow: 1, alignItems: "center" }}>
								{
									getJobs.isLoading || jobsData.id == null ?
										<Skeleton
											width={SIZES.xSmall * 10}
											height={SIZES.xLarge - 2}
											borderRadius={SIZES.xSmall}/>
									:
										<View>
											<Text style={FONTSTYLES.sBold12_secondary}>
												Pk. {shiftStartDate.format("HH.mm")}-{shiftEndDate.format("HH.mm")}
											</Text>
											<Text style={FONTSTYLES.med10_gray}>WAKTU</Text>
										</View>
								}
							</View>
						</View>

						{
							jobsData.id != null &&
							<View
								style={{
									height: viewHeight + 42,
									marginHorizontal: -SIZES.xLarge,
									backgroundColor: COLORS.lightWhite2,
								}}>
								<Tab.Navigator
									tabBar={(props) => <CustomTopTabBar {...props} />}
									sceneContainerStyle={{ backgroundColor: COLORS.lightWhite }}
									screenOptions={{
										swipeEnabled: false,
										animationEnabled: false,
									}}>
									<Tab.Screen name="Info Pekerjaan">
										{
											({ props1 }) =>
											<InfoPekerjaan
												{...props1}
												onStateChange={setViewHeight}
												data={getJobs.data.data}
												navigation={props.navigation}
												isLoading={getJobs.isLoading}/>
										}
									</Tab.Screen>

									<Tab.Screen name="Pelamar">
										{
											({ props1 }) =>
											<ListApplicant
												{...props1}
												onStateChange={setViewHeight}
												data={getJobs.data.data}
												navigation={props.navigation}
												isLoading={getJobs.isLoading}/>
										}
									</Tab.Screen>

									<Tab.Screen name="Diterima">
										{
											({ props1 }) =>
											<ListApproval
												{...props1}
												onStateChange={setViewHeight}
												data={getJobs.data.data}
												navigation={props.navigation}
												isLoading={getJobs.isLoading}/>
										}
									</Tab.Screen>

									{
										(
											jobsData.id != null &&
											moment().isSameOrAfter(jobsData.shift[0].start_date) &&
											jobsData.application.filter((item) => item.status === "accepted" || item.status === "done" || item.status === "working").length != 0
										) &&
										<Tab.Screen name="Absensi">
											{({ props1 }) =>
												<ListAttendance
													{...props1}
													onStateChange={setViewHeight}
													data={getJobsAttendance.data?.data}
													navigation={props.navigation}
													isLoading={getJobsAttendance.isLoading}/>
											}
										</Tab.Screen>
									}

								</Tab.Navigator>
							</View>
						}
						
					</View>
				</ScrollView>
				{
					!getJobs.isLoading && jobsData.id != null &&
					<View>
						<View style={{ padding: 16, backgroundColor: COLORS.lightWhite, gap: 8 }}>
							{
								jobsData.status === "open" && jobsData.approve[0]?.status_approve === "not_yet_approved" ?
									<View>
										<Button
											title={"Setujui Pekerjaan"}
											style={{ height: 30 }}
											onPress={() => setAction("accept") || setModalVisible(true)}/>
										<Button
											title={"Tolak Pekerjaan"}
											style={{ height: 30, marginTop: 8, }}
											outline
											onPress={() => setAction("decline") || setModalVisible(true)}/>
									</View>
								: jobsData.status === "open" && jobsData.approve[0]?.status_approve === "approved" &&
									<Button
										title={"Disetujui " + moment(jobsData.approve[0]?.approve_at).format("DD/MM/YYYY")}
										style={{ height: 30 }}
										disable
										onPress={() => setAction("accept") || setModalVisible(true)}/>
							}
							{
								jobsData.status === "ended" && (
									!jobsData.is_approve_check_log &&
									jobsData.application.filter((item) =>
										item.status === "accepted" || item.status === "done" || item.status === "working"
									).length != 0 ?
										<View>
											<Button
												title={"Setujui Absensi"}
												style={{ height: 30 }}
												onPress={() => setAction("approveCheckLog") || setModalVisible(true)}/>
											<Button
												title={"Tolak Absensi"}
												style={{ height: 30, marginTop: 8, }}
												outline
												onPress={() => setAction("declineCheckLog") || setModalVisible(true)}/>
										</View>
									: jobsData.is_approve_check_log &&
									<Button
										title={"Absensi Disetujui " + moment(jobsData.approve_check_log_at).format("DD/MM/YYYY")}
										style={{ height: 30 }}
										disable
										onPress={() => setAction("accept") || setModalVisible(true)}/>
								)
							}
						</View>
					</View>
				}
				<Modals
					title={`Apakah anda yakin ingin\n${
						action == "accept" ? "menyetujui"
						: action == "decline" ? "menolak"
						: action == "approveCheckLog" ? "menyetujui absensi"
						: action == "declineCheckLog" && "menolak absensi"
					} pekerjaan ini?`}
					titleSmall
					svg={svg_sentIllustration}
					visible={modalVisible}
					onRequestClose={() => setModalVisible(false)}
					customButton={<ModalCustomButton />}
					textField={action == "decline" || action == "declineCheckLog"}
					textFieldPlaceholder={"Alasan Penolakan (Opsional)"}
					textFieldValue={decline_reason}
					textFieldOnChange={(value) => setDecline_reason(value)}
					isPreload={postApproveCheckLog.isLoading || postApproveJobs.isLoading}
				/>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	secondaryContainer: {
		borderTopStartRadius: SIZES.xLarge,
		borderTopEndRadius: SIZES.xLarge,
		backgroundColor: COLORS.lightWhite,
		padding: SIZES.xLarge,
		zIndex: 10,
	},
	headContainer: {
		flexDirection: "row",
		gap: SIZES.xSmall,
		alignItems: "flex-start",
	},
	avatarContainer: {
		backgroundColor: COLORS.white,
		width: SIZES.medium * 5,
		height: SIZES.medium * 5,
		borderRadius: SIZES.xSmall,
		overflow: "hidden",
		alignItems: "center",
		justifyContent: "center",
	},
	tabsContainer: {
		minHeight: "100%",
	},
	jobTitle: {
		width: Dimensions.get("window").width - SIZES.xSmall * 14,
		fontSize: 18,
		fontFamily: FONTS.semibold,
	},
	jobLocation: {
		color: COLORS.secondary,
		fontSize: SIZES.xSmall,
		fontFamily: FONTS.medium,
		lineHeight: SIZES.xLarge,
	},
	urgentBadge: {
		alignSelf: "flex-start",
		height: SIZES.xLarge,
		justifyContent: "center",
		backgroundColor: "red",
		paddingHorizontal: SIZES.medium,
		borderRadius: SIZES.xLarge / 4,
	},
	urgentBadgeText: {
		color: COLORS.white,
		fontFamily: FONTS.semibold,
		fontSize: SIZES.xSmall,
		lineHeight: 18,
		textTransform: "uppercase",
	},
});
