import {
	StyleSheet,
	Text,
	View,
	ScrollView,
	TouchableNativeFeedback,
	Image,
	FlatList,
} from "react-native";
import React, { useEffect, useState, } from "react";
// import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { COLORS, SIZES, FONTSTYLES, FONTS } from "../../constants";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Badge, Card, Header, Skeleton } from "../../components";
// import { MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import useFetch from "../../hook/useFetch";
import { getEventStatus } from "../../utils";
import moment from "moment";
import { logo } from "../../assets";
import Base from "../../utils/base";
import { RefreshControl } from "react-native-gesture-handler";

export default function EventDetail(props) {
	var base = new Base()
	// const { id } = useLocalSearchParams();
	// const router = useRouter();
	const getEvent = useFetch("GET", `event?id=${props.route.params.id}`, {});
	const getJobs = useFetch("GET", `jobs?event_id=${props.route.params.id}`, {});
	const [eventStartDate, setEventStartDate] = useState(moment())
	const [eventEndDate, setEventEndDate] = useState(moment())
	const [eventStatus, setEventStatus] = useState('')

	useEffect(() => {
		setEventStartDate(moment(getEvent.data?.data?.start_date))
		setEventEndDate(moment(getEvent.data?.data?.end_date))
	}, [getEvent.data, ])

	useEffect(() => {
		setEventStatus(getEventStatus(eventStartDate, eventEndDate))
	}, [eventStartDate, eventEndDate,])

	function onRefresh(){
		getEvent.refetch()
		getJobs.refetch()
	}

	return (
		<View style={[styles.mainContainer]}>
			<View
				style={{
					backgroundColor: "white",
					height: useSafeAreaInsets().top,
					width: "100%",
					zIndex: 11,
					position: "absolute",
					top: 0,
				}}/>

			<ScrollView
				style={{ backgroundColor: "white", position: "relative" }}
				stickyHeaderIndices={[1]}
				refreshControl={<RefreshControl refreshing={getJobs.isLoading} onRefresh={() => onRefresh()}/>}>
				{/* <Stack.Screen
					options={{
						header: () => null,
					}}
				/> */}

				<View style={{ }}>
					<Header backButton navigation={props.navigation} title={"Detail Event"} />
				</View>

				{
					getEvent.isLoading ?
						<Skeleton
							negWidth={32}
							height={SIZES.medium * 9}
							style={{ marginLeft: SIZES.medium, marginBottom: SIZES.medium }}
							borderRadius={SIZES.medium}/>
					:
						<View style={{ paddingVertical: 16, backgroundColor: 'white', }}>
							<View style={_jobs.touchableContainer}>
								<View style={_jobs.mainContainer}>
									<View style={[_jobs.titleContainer]}>

										<View style={_jobs.clientAvatarContainer}>
											{
												getEvent.data?.data?.company_id != null && getEvent.data?.data?.image.length > 0 ?
													<Image
														source={{
															uri: `${base.host}/image/event?file_name=${getEvent.data?.data?.image[0].file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
														}}
														style={{ width: SIZES.medium * 3, height: SIZES.medium * 3 }}
														resizeMode="contain"
													/>
												:
													<Image
														source={logo}
														style={{ width: SIZES.medium * 3 }}
														resizeMode="contain"
													/>
											}
										</View>

										<View style={{ flex: 1 }}>
											<Text numberOfLines={2} ellipsizeMode="tail" style={_jobs.jobsTitle}>
												{getEvent.data?.data?.name}
											</Text>
										</View>

										<View>
											{
												eventStatus === "Scheduled" ? <Badge.Scheduled />
												: eventStatus === "On Going" ? <Badge.OnGoing />
												: eventStatus === "Done" && <Badge.Completed2 />
											}
										</View>

									</View>

									<View style={_jobs.detailContainer}>

										<View
											style={{
												flexDirection: "row",
												marginTop: SIZES.xSmall,
												alignItems: "baseline",
											}}>
											<Text style={[FONTSTYLES.reg12_rockBlue, { flex: 1 }]}>ID Event</Text>
											<Text style={[FONTSTYLES.sBold12_222, { color: COLORS.secondary, flex: 2 }]}>
												{getEvent.data?.data?.id}
											</Text>
										</View>

										<View
											style={{
												flexDirection: "row",
												marginVertical: SIZES.xSmall / 2,
												alignItems: "baseline",
											}}
										>
											<Text style={[FONTSTYLES.reg12_rockBlue, { flex: 1 }]}>Tanggal Event</Text>
											<Text style={[FONTSTYLES.sBold12_222, { color: COLORS.secondary, flex: 2 }]}>
												{
													eventStartDate.isSame(eventEndDate, 'M') ?
														eventStartDate.format("DD") + eventEndDate.format(" - DD MMMM YYYY")
													:
														eventStartDate.format("DD MMM") + eventEndDate.format(" - DD MMM YYYY")
												}
											</Text>
										</View>

									</View>
								</View>
							</View>
						</View>
				}

				{
					getJobs.isLoading ?
						<Skeleton
							width={SIZES.medium * 8}
							height={SIZES.xLarge}
							style={{ marginLeft: SIZES.medium, marginBottom: SIZES.medium }}
							borderRadius={SIZES.xSmall / 2}/>
					:
						<View
							style={{
								paddingHorizontal: SIZES.xLarge,
								paddingVertical: SIZES.medium,
								flexDirection: "row",
							}}>
							<MaterialCommunityIcons
								name="calendar-week"
								size={SIZES.medium}
								color={COLORS.rockBlue}/>
							<Text
								style={[
									FONTSTYLES.reg12_rockBlue,
									{ color: COLORS.secondary, paddingLeft: SIZES.xSmall },
								]}>
								Total <Text style={FONTSTYLES.sBold12_222}>{getJobs.data?.data?.length}</Text> pekerjaan
							</Text>
						</View>
				}

				{
					getJobs.isLoading ?
						<View>
							<Skeleton
								negWidth={32}
								height={SIZES.medium * 9}
								style={{ marginLeft: SIZES.medium, marginBottom: SIZES.medium }}
								borderRadius={SIZES.medium}/>
							<Skeleton
								negWidth={32}
								height={SIZES.medium * 9}
								style={{ marginLeft: SIZES.medium }}
								borderRadius={SIZES.medium}/>
						</View>
					:
					getJobs.data?.data?.map((item, index) =>
						<View style={[_jobs.touchableContainer, { marginBottom: SIZES.medium }]} key={index}>
							<TouchableNativeFeedback onPress={() => props.navigation.navigate('JobDetail', {screen: 'JobDetailIndex', params: { id: item.id, }})}>
								<View style={_jobs.mainContainer}>
									<View style={[_jobs.titleContainer]}>
										<View style={_jobs.clientAvatarContainer}>
											{
												(item?.image.length > 0 && item.image[0].file_name != null) ?
													<Image
														source={{
															uri: `${base.host}/image/jobs?file_name=${item?.image[0].file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
														}}
														style={{ width: SIZES.medium * 3, height: SIZES.medium * 3 }}
														resizeMode="contain"/>
												:
													<Image
														source={logo}
														style={{ width: SIZES.medium * 3 }}
														resizeMode="contain"/>	
											}
										</View>
										<View style={{ gap: 4 }}>
											{item?.is_live_app === 1 ? <Badge.Live /> : <Badge.NotLive />}
											<Text numberOfLines={2} ellipsizeMode="tail" style={_jobs.jobsTitle}>
												{item?.name}
											</Text>
										</View>
										<View style={{ flex: 1 }} />
										<View style={_jobs.rightArrowContainer}>
											<MaterialCommunityIcons
												name="chevron-right"
												size={SIZES.xLarge}
												color={COLORS.rockBlue}/>
										</View>
									</View>
									<View style={_jobs.divider} />
									<View style={_jobs.detailContainer}>
										<View style={_jobs.detailContainerRow}>
											<MaterialCommunityIcons
												name="clock"
												size={SIZES.medium}
												color={COLORS.rockBlue}/>
											<Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
												{moment(item?.shift[0]?.start_date).format("dddd, DD MMM YYYY | [Pk.] HH.mm")}
											</Text>
										</View>

										<View style={{ flexDirection: "row" }}>
											<View style={[_jobs.detailContainerRow, { flex: 1 }]}>
												<MaterialCommunityIcons
													name="account-multiple"
													size={SIZES.medium}
													color={COLORS.rockBlue}/>
												<Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
													<Text style={FONTSTYLES.sBold12_222}>{item?.application.length}</Text>{" "}
													Pelamar
												</Text>
											</View>

											<View style={[_jobs.detailContainerRow, { flex: 1 }]}>
												<MaterialCommunityIcons
													name="account-multiple"
													size={SIZES.medium}
													color={COLORS.rockBlue}/>
												<Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
													<Text style={FONTSTYLES.sBold12_222}>
														{
															item?.application.filter(
																(item) =>
																	item.status === "accepted" ||
																	item.status === "done" ||
																	item.status === "working"
															).length
														} / {item?.num_people_required}
													</Text>{" "}
													Diterima
												</Text>
											</View>
										</View>
									</View>
								</View>
							</TouchableNativeFeedback>
						</View>
					)
				}
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		backgroundColor: COLORS.white,
	},
});

const _jobs = StyleSheet.create({
	touchableContainer: {
		marginHorizontal: SIZES.medium,
		borderRadius: SIZES.medium,
		overflow: "hidden",
	},
	mainContainer: {
		// gap: SIZES.xSmall,
		backgroundColor: COLORS.lightWhite2,
		borderRadius: SIZES.medium,
	},
	clientAvatarContainer: {
		backgroundColor: COLORS.white,
		width: SIZES.medium * 3,
		height: SIZES.medium * 3,
		borderRadius: SIZES.medium / 2,
		alignItems: "center",
		justifyContent: "center",
		overflow: "hidden",
	},
	jobsTitle: {
		...FONTSTYLES.sBold14_222,
		color: COLORS.secondary,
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
	titleContainer: {
		paddingTop: SIZES.medium,
		paddingHorizontal: SIZES.medium,
		flexDirection: "row",
		gap: SIZES.xSmall,
		alignItems: "center",
	},
	detailContainer: {
		paddingHorizontal: SIZES.medium,
		paddingBottom: SIZES.medium,
		gap: SIZES.medium / 4,
	},
	detailContainerRow: {
		flexDirection: "row",
		gap: SIZES.xSmall / 2,
		alignItems: "center",
		// paddingHorizontal: SIZES.xxLarge,
		// paddingVertical: SIZES.medium,
	},
	urgentBadge: {
		// flexShrink: 0,
		// width: "auto",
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
