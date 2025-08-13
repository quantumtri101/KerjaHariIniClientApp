import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Button,
	ScrollView,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import Header from "../../components/common/header/header";
import { avataaars, avatar_new, svg_avatar } from "../../assets";
import { Alert, HomeBanner, Skeleton } from "../../components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Geolocation from '@react-native-community/geolocation';
import Card from "../../components/common/Card";
// import { useRouter } from "expo-router";
import moment from "moment";
import useFetch from "../../hook/useFetch";
import Base from "../../utils/base";
import { TouchableOpacity } from "react-native-gesture-handler";
// import { MaterialIcons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import "moment/locale/id";
import { LocalSvg } from "react-native-svg/css";

// import * as Device from "expo-device";
// import * as Notifications from 'expo-notifications';
// import Constants from "expo-constants";
// import { fcmGetToken } from "../../hook/getDeviceToken";
import AsyncStorage from "@react-native-async-storage/async-storage";

// import { registerForExpoPushNotificationsAsync, registerForPushNotificationsAsync } from '../../hook/getDeviceToken'

// const { status } = await Notifications.requestPermissionsAsync();
// if (status !== 'granted') {
//   alert('You need to enable permissions in order to receive notifications');
//   return;
// }

// Can use this function below or use Expo's Push Notification Tool from: https://expo.dev/notifications

export default function Home(props) {
	var base = new Base()
  const getJobs = useFetch(
    "GET",
    `jobs?is_approve=0&filter=job_not_started&sort=[{"name":"created_at","sort":"desc"}]`,
    {},
    false
  );
  const insets = useSafeAreaInsets();
  // const router = useRouter();
  const getProfile = useFetch("GET", "auth/profile", {});
  const getEvent = useFetch("GET", 'event?sort=[{"name":"start_date","sort":"desc"}]', {});

	const [arrEvent, setArrEvent] = useState([])
  const [pushToken, setPushToken] = useState("");
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();
  const [message, setMessage] = useState();

  const postNotification = useFetch(
    "POST",
    "communication/test-send",
    message,
    false
  );

  const redirect = async () => {
    const notifRedirect = await AsyncStorage.getItem("notifRedirect");
    if (notifRedirect) {
			props.navigation.navigate(notifRedirect)
      // router.push(notifRedirect);
      await AsyncStorage.removeItem("notifRedirect");
    }
  };

  useEffect(() => {
    redirect();
  }, []);

	useEffect(() => {
    if(getEvent.data.status != null){
			if(getEvent.data.status == 'success'){
				for(let data of getEvent.data.data){
					var start_date_moment = moment(data.start_date)
					var end_date_moment = moment(data.end_date)

					if(moment().isBefore(start_date_moment))
						data.status = "scheduled"
					else if(moment().isBetween(start_date_moment, end_date_moment))
						data.status = "on_going"
					else if(moment().isAfter(end_date_moment))
						data.status = "ended"
				}
				setArrEvent(getEvent.data.data)
			}
			else
				base.alertSnackbar(getEvent.data.message)
		}
  }, [getEvent.data, ]);

  const setRefresh = () => {
    getJobs.data.data = [];
    getProfile.refetch();
    getJobs.refetch();
  };

  useEffect(() => {
    getJobs.refetch();
  }, []);

  return (
		<ScrollView style={{ backgroundColor: 'white', flex: 1, }}
			refreshControl={
				<RefreshControl
					refreshing={getJobs.isLoading}
					onRefresh={() => setRefresh()}
				/>
			}>
			<View style={{  }}>
				<Header withNotif navigation={props.navigation}/>
				<View style={styles.userSection}>
					{
						!getProfile.isLoading &&
						(getProfile.data.data?.file_name == null ?
							<LocalSvg asset={svg_avatar} width={42} height={42} />
						:
							<Image
								source={{
									uri: `${base.host}/image/user?file_name=${getProfile.data.data?.file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
								}}
								style={styles.avatar}
							/>
						)
					}
					<View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', }}>
						<View style={{ justifyContent: "center", }}>
							<Text style={[FONTSTYLES.p]}>{moment().format("LL")}</Text>
							<Text style={[FONTSTYLES.med16_gray]}>
								Hi, {getProfile.data.data?.name}
							</Text>
						</View>

						<View style={{  }}>
							{
								getProfile.data.data?.available_to_check_in ?
								<TouchableOpacity onPress={() => props.navigation.navigate('ScanQR', {params: {state: 'check_in', }})}>
									<View
										style={{
											width: SIZES.xSmall * 4.5,
											height: SIZES.xSmall * 4.5,
											backgroundColor: COLORS.secondary,
											borderRadius: SIZES.xSmall * 4.5,
											alignItems: "center",
											justifyContent: "center",
										}}
									>
										<MaterialIcons
											name="qr-code-scanner"
											color={COLORS.white}
											size={SIZES.xLarge}
										/>
									</View>
								</TouchableOpacity>
								: getProfile.data.data?.available_to_check_out ?
								<TouchableOpacity onPress={() => props.navigation.navigate('ScanQR', {params: {state: 'check_out', }})}>
									<View
										style={{
											width: SIZES.xSmall * 4.5,
											height: SIZES.xSmall * 4.5,
											backgroundColor: COLORS.secondary,
											borderRadius: SIZES.xSmall * 4.5,
											alignItems: "center",
											justifyContent: "center",
										}}
									>
										<MaterialIcons
											name="qr-code-scanner"
											color={COLORS.white}
											size={SIZES.xLarge}
										/>
									</View>
								</TouchableOpacity>
								: null
							}
						</View>
					</View>

				</View>

				<View style={{ paddingVertical: SIZES.xLarge, gap: SIZES.xSmall }}>
					<Text style={styles.sectionTitle}>List Event</Text>
					<FlatList
						data={arrEvent}
						ListHeaderComponent={() => <View style={{ width: SIZES.small }} />}
						ListFooterComponent={() => <View style={{ width: SIZES.small }} />}
						ListEmptyComponent={() => <Text style={styles.empty_2}>Belum ada event saat ini</Text>}
						maxToRenderPerBatch={3}
						keyExtractor={(item) => item.id}
						renderItem={({ item, index }) =>
							getJobs.isLoading ?
								<Skeleton
									width={SIZES.xSmall * 23}
									height={SIZES.xSmall * 13}
									borderRadius={SIZES.medium}
									key={index}/>
							:
								<Card.Event
									keys={index}
									key={index}
									data={item}
									navigation={props.navigation}
									userID={getProfile.data.data?.id}/>
						}
						ItemSeparatorComponent={({ item, index }) => <View style={{ width: SIZES.small }} key={index} />}
						horizontal
						showsHorizontalScrollIndicator={false}
						nestedScrollEnabled/>
				</View>

				<View style={{ paddingTop: SIZES.small, paddingBottom: SIZES.xSmall }}>
					<Text style={[styles.sectionTitle, { marginBottom: 8, }]}>List Pekerjaan yang Perlu direspon</Text>
					<FlatList
						data={getJobs.isLoading ? [{}] : getJobs.data.data}
						ItemSeparatorComponent={() => <View style={{ height: SIZES.small }} />}
						ListEmptyComponent={() => <Text style={styles.empty}>Belum ada pekerjaan baru untuk anda saat ini</Text>}
						ListFooterComponent={() => <View style={{ height: SIZES.small }} />}
						ListHeaderComponent={() => <View style={{ width: SIZES.small }} />}
						keyExtractor={(item) => item.id}
						renderItem={({ item, index }) =>
							getJobs.isLoading ?
								<Skeleton
									negWidth={32}
									height={SIZES.medium * 10}
									style={{ marginLeft: SIZES.medium }}
									borderRadius={SIZES.medium}
									key={index}/>
							:
								<Card.Jobs
									data={item}
									keys={index}
									key={index}
									from={"home"}
									navigation={props.navigation}
									userID={getProfile.data.data?.id}/>
						}/>
				</View>


			</View>
		</ScrollView>
  );
};

const styles = StyleSheet.create({
  userSection: {
    paddingVertical: SIZES.medium / 2,
    paddingHorizontal: SIZES.large,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 42,
  },
  homeBannerSection: {
    paddingVertical: SIZES.medium / 2,
    paddingHorizontal: SIZES.medium,
  },
  sectionTitle: {
    ...FONTSTYLES.sBold16_dBlue,
    paddingHorizontal: SIZES.medium,
  },
  empty: {
    ...FONTSTYLES.p_black_12,
    paddingHorizontal: SIZES.medium,
  },
  empty_2: {
    ...FONTSTYLES.p_black_12,
    paddingHorizontal: SIZES.medium / 4,
  },
});
