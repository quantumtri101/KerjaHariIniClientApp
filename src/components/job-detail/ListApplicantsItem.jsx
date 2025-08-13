/* eslint-disable react/prop-types */
import React from "react";
import { Image, Text, TouchableNativeFeedback, View } from "react-native";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import moment from "moment";
import { useRouter } from "expo-router";
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import { Badge } from "..";
import { logo } from "../../assets";
import Base from "../../utils/base";

function Attendance({ time }) {
	return (
		<View
			style={{
				flexDirection: "row",
				width: SIZES.medium * 4,
				gap: SIZES.xSmall / 2,
				alignItems: "center",
			}}>
			<MaterialIcons
				name={time != null ? "check-box" : "check-box-outline-blank"}
				size={SIZES.large}
				color={time != null ? COLORS.primary : COLORS.rockBlue}
			/>
			<Text style={[FONTSTYLES.p_12, { opacity: time != null ? 1 : 0 }]}>
				{moment(time).format("HH:mm")}
			</Text>
		</View>
	);
}

export default function ListApplicantItem({ attendance, data, username, resumeId, status, navigation, }) {
	var base = new Base()
	// const router = useRouter();
	return (
		<TouchableNativeFeedback
			onPress={() => navigation.navigate('JobDetail', {screen: 'JobDetailResume', params: { status: status, resumeId: resumeId, }})}
		>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					gap: SIZES.xSmall,
					padding: SIZES.medium,
					borderBottomColor: "#EAEAEA",
					borderBottomWidth: 1,
				}}
			>
				<View style={{ borderRadius: SIZES.small * 3.5, overflow: "hidden" }}>
					{
						data?.user?.file_name == null ?
							<Image
								source={logo}
								style={{ width: SIZES.medium * 5 }}
								resizeMode="contain"
								resizeMethod="auto"
							/>
						:
							<Image
								source={{
									uri: `${base.host}/image/user?file_name=${data?.user?.file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
								}}
								style={{ width: SIZES.small * 3.5, height: SIZES.small * 3.5 }}
								resizeMode="cover"
							/>
					}
				</View>
				<View style={{ flexDirection: "row" }} />
				<View style={{ flex: 1 }}>
					<Text style={FONTSTYLES.sBold12_222}>{attendance ? username : data?.user?.name}</Text>
					<Text style={FONTSTYLES.reg12_rockBlue}>
						{ attendance ? moment(data?.start_date_format).format("DD/MM/YYYY HH:mm") : moment(data?.time).format("DD/MM/YYYY HH:mm") }
					</Text>
				</View>
				{
					attendance ?
						<View style={{ flexDirection: "row", gap: SIZES.small }}>
							<Attendance time={data?.arr_check_log[0]?.date} />
							<Attendance time={data?.arr_check_log[1]?.date} />
						</View>
					:
						<View>
							{data?.resume != null && <Ionicons name="attach" size={SIZES.xLarge} />}
							{data?.status === "expired" && <Badge.Expired />}
							{data?.status === "accepted" && <Badge.Accepted />}
							{data?.status === "declined" && <Badge.Rejected />}
							{data?.status === "wait" && <Badge.Waiting />}
							{data?.status === "interview" && <Badge.Interview />}
							{data?.status === "working" && <Badge.Working />}
							{data?.status === "done" && <Badge.Completed />}
							{/* <Badge.Accepted /> */}
						</View>
				}
			</View>
		</TouchableNativeFeedback>
	);
}
