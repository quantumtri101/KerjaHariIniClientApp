import { Image, StyleSheet, Text, View } from "react-native";
import { useContext, useEffect, useState } from "react";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import { useIsFocused } from "@react-navigation/native";
import { avatar_new, logo } from "../../assets";
import { Badge } from "../../components";
import ListApplicantItem from "../../components/job-detail/ListApplicantsItem";

export default function ListApproval({ onStateChange, data, isLoading, navigation, }) {
	const [conHeight, setConHeight] = useState(0);

	const isFocused = useIsFocused();

	const find_dimensions = (layout) => {
		// const { x, y, width, height } = layout;
		// setConHeight(height);
		// onStateChange(height);
	};

	const ListHeader = ({ value, total, subject }) => {
		return (
			<View
				style={{
					flex: 1,
					flexDirection: "row",
					alignItems: "center",
					gap: 8,
				}}>

				<MaterialCommunityIcons
					name="account-multiple"
					size={SIZES.medium}
					color={COLORS.rockBlue}/>

				<Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
					<Text style={FONTSTYLES.sBold12_222}>
						{value}
						{total && ` / ${total}`}
					</Text> {subject}
				</Text>

			</View>
		);
	};

	return isFocused &&
		<View
			style={[styles.mainContainer, { minHeight: conHeight }]}
			onLayout={(event) => find_dimensions(event.nativeEvent.layout)}>

			<View style={{ flexDirection: "row", paddingHorizontal: SIZES.medium, gap: SIZES.medium }}>
				<ListHeader
					value={data?.application.filter((item) => item.status === "accepted" || item.status === "done" || item.status === "working").length}
					subject={"Pelamar"}/>
			</View>

			{
				data?.application
					.filter((item) => item.status === "accepted")
					.map((item, index) =>
						<ListApplicantItem
							key={index}
							data={item}
							resumeId={item.resume_id}
							status={item.status}/>
					)
			}
			{
				data?.application
					.filter((item) => item.status === "working")
					.map((item, index) =>
						<ListApplicantItem
							key={index}
							data={item}
							resumeId={item.resume_id}
							status={item.status}/>
					)
			}
			{
				data?.application
					.filter((item) => item.status === "done")
					.map((item, index) =>
						<ListApplicantItem
							key={index}
							data={item}
							navigation={navigation}
							resumeId={item.resume_id}
							status={item.status}/>
					)
			}
		</View>
}

const styles = StyleSheet.create({
	mainContainer: {
		backgroundColor: COLORS.lightWhite,
		paddingHorizontal: SIZES.medium,
		paddingVertical: SIZES.large,
	},
});
