import {
	ActivityIndicator,
	FlatList,
	Image,
	RefreshControl,
	StyleSheet,
	Text,
	TouchableNativeFeedback,
	View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, FONTS, FONTSTYLES, SIZES } from "../../constants";
import Header from "../../components/common/header/header";
import { Badge, Skeleton, TextField } from "../../components";
// import { useLocalSearchParams, useRouter } from "expo-router";
import useFetch from "../../hook/useFetch";
import moment from "moment";
import "moment/locale/id";
import { logo } from "../../assets";
import { useEffect } from "react";
import { getEventStatus } from "../../utils";
import Base from "../../utils/base";

export default function ListEvent(props) {
	var base = new Base()
	const data = ["Accepted", "Rejected", "Waiting", "Interview", "Working", "Completed"];
	const preloaddata = ["", "", "", "", "", ""];

	// const router = useRouter();
	// const { refresh } = useLocalSearchParams();
	// const getApplication = useFetch("GET", "jobs/application", {});
	const getEvent = useFetch("GET", 'event?sort=[{"name":"start_date","sort":"desc"}]', {});

	const preloader = () => {
		return (
			<View style={{
				gap: SIZES.small + 2,
				flexDirection: "row",
				height: SIZES.medium * 5,
				alignItems: "center",
				justifyContent: "center",
			}}>
				<Skeleton
					width={SIZES.large * 2 + 2}
					height={SIZES.large * 2 + 2}
					borderRadius={SIZES.medium / 2}/>
				<View style={{ flexShrink: 1 }}>
					<Skeleton
						negWidth={SIZES.small * 15.5}
						height={SIZES.medium + 2}
						borderRadius={SIZES.medium / 2}/>
					<Skeleton
						negWidth={SIZES.small * 15.5 * 2}
						height={SIZES.small + 2}
						borderRadius={SIZES.medium / 2}/>
				</View>
				<Skeleton
					width={SIZES.medium * 5}
					height={SIZES.xSmall * 2.5}
					borderRadius={SIZES.medium * 5}/>
			</View>
		);
	};

	const renderItem = ({ item, index }) => {

		return (
			<TouchableNativeFeedback onPress={() => props.navigation.navigate('EventDetail', {screen: 'EventDetailIndex', params: {id: item.id,}})} key={index}>
				<View  style={styles.itemContainer}>
					<View style={styles.itemAvatarContainer}>
						{
							item?.image.length > 0 ?
								<Image
									source={{
										uri: `${base.host}/image/event?file_name=${item?.image[0].file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
									}}
									style={{ width: 42, height: 42 }}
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
						<Text numberOfLines={1} ellipsizeMode="tail" style={styles.jobTitle}>
							{item?.name}
						</Text>
						<Text style={styles.date}>
							{moment(item?.start_date).format("DD/MM/YYYY[ Pk. ]HH.mm")}
						</Text>
					</View>
					<View style={[styles.badgeContainer]}>
						{
							getEventStatus(item?.start_date, item?.end_date) === "Scheduled" ? <Badge.Scheduled />
							: getEventStatus(item?.start_date, item?.end_date) === "On Going" ? <Badge.OnGoing />
							: getEventStatus(item?.start_date, item?.end_date) === "Done" && <Badge.Completed2 />
						}
					</View>
				</View>
			</TouchableNativeFeedback>
		);
	};

	return (
		<View style={[styles.mainContainer, { marginTop: useSafeAreaInsets().top }]}>
			<Header noInsets navigation={props.navigation} withNotif title={"List Event"} />
			{
				getEvent.isLoading ?
				preloader()
				:
				<FlatList
					// data={
					// 	getEvent.data?.data?.sort((a, b) => {
					// 		const statusA = getEventStatus(a.start_date);
					// 		const statusB = getEventStatus(b.start_date);

					// 		const statusOrder = {
					// 			"On Going": 1,
					// 			Scheduled: 2,
					// 			Done: 3,
					// 		};

					// 		return statusOrder[statusA] - statusOrder[statusB];
					// 	})
					// }
					data={getEvent.data.data}
					ListHeaderComponentStyle={{ padding: SIZES.medium }}
					ListEmptyComponent={() => <Text style={styles.empty}>Tidak ada Event untuk saat ini</Text>}
					ItemSeparatorComponent={<View style={{ height: 1, marginHorizontal: SIZES.medium, backgroundColor: "#EAEAEA" }} />}
					refreshControl={
						<RefreshControl
							refreshing={getEvent.isLoading}
							onRefresh={() => getEvent.refetch()}/>
					}
					renderItem={(item, index) => renderItem(item, index)}/>
			}

		</View>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		backgroundColor: COLORS.white,
	},
	itemContainer: {
		gap: SIZES.xSmall,
		flexDirection: "row",
		height: SIZES.medium * 5,
		padding: SIZES.medium,
		alignItems: "center",
		justifyContent: "center",
	},
	itemAvatarContainer: {
		height: 42,
		width: 42,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: SIZES.medium / 2,
		backgroundColor: COLORS.white,
		overflow: "hidden",
	},
	jobTitle: {
		...FONTSTYLES.sBold14_222,
		color: COLORS.gray_22,
		flexShrink: 0,
	},
	date: {
		color: "#AAA",
		fontSize: SIZES.xSmall,
		fontFamily: FONTS.regular,
		lineHeight: 14,
	},
	badgeContainer: {
		// flexGrow: 1,
		alignItems: "flex-end",
	},
	empty: {
		...FONTSTYLES.p_black_12,
		paddingHorizontal: SIZES.medium,
	},
});
