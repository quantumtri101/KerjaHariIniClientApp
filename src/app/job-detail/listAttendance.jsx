import { Image, StyleSheet, Text, View } from "react-native";
import { memo, useContext, useEffect, useRef, useState } from "react";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import { useIsFocused } from "@react-navigation/native";
import { avatar_new, logo } from "../../assets";
import { Badge, Skeleton, TextField } from "../../components";
import ListApplicantItem from "../../components/job-detail/ListApplicantsItem";
import useFetch from "../../hook/useFetch";

const MemoizedTextField = memo(TextField);

export default function ListAttendance({ onStateChange, data, isLoading, navigation, }) {
	const [conHeight, setConHeight] = useState(0);
	const [search, setSearch] = useState("");
	const [filteredCheckLog, setFilteredCheckLog] = useState();
	const [filtered, setFilteredData] = useState();

	const searchInputRef = useRef(null);

	const handleSearchChange = (value) => {
		setSearch(value)
		setFilteredData(data?.filter((item) => item.user_name.toLowerCase().includes(value.toLowerCase())))
		searchInputRef.current.focus();
	};

	const isFocused = useIsFocused();

	const find_dimensions = (layout) => {
		// const { height } = layout;
		// setConHeight(height);
		// onStateChange(height);
	};

	useEffect(() => {
		setFilteredData(data)
	}, [isFocused])

	return isFocused &&
		<View
			style={styles.mainContainer}
			onLayout={(event) => find_dimensions(event.nativeEvent.layout)}>

			{
				isLoading ?
					<Skeleton
						width={SIZES.xxLarge * 3}
						height={SIZES.xSmall * 2}
						borderRadius={SIZES.xSmall}
						style={{ marginBottom: SIZES.small + 2 }}/>
				:
					<View>
						<View
							style={{
								flexDirection: "row",
								gap: SIZES.small,
								marginBottom: SIZES.xSmall,
								paddingHorizontal: SIZES.medium,
							}}>

							<MemoizedTextField
								search
								ref={searchInputRef}
								value={search}
								containerStyle={{ flex: 1 }}
								onChangeText={(value) => handleSearchChange(value)}/>

							<View
								style={{
									flexDirection: "row",
									width: SIZES.medium * 4,
									gap: SIZES.xSmall / 2,
									alignItems: "center",
								}}>
								<Text style={FONTSTYLES.sBold12_222}>Check In</Text>
							</View>

							<View
								style={{
									flexDirection: "row",
									width: SIZES.medium * 4,
									gap: SIZES.xSmall / 2,
									alignItems: "center",
								}}>
								<Text style={FONTSTYLES.sBold12_222}>Check Out</Text>
							</View>

						</View>
						{
							filtered?.map((item, index) =>
								item?.jobs?.shift?.map((item2, index) =>
									<ListApplicantItem
										key={index}
										attendance
										username={item?.user_name}
										data={item2}
										navigation={navigation}
										resumeId={item.resume_id}
										status={item.status}/>
								)
							)
						}
					</View>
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
