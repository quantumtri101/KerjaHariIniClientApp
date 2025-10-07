import {
	ScrollView,
	StyleSheet,
	Text,
	View,
	FlatList,
	TouchableNativeFeedback,
	ToastAndroid,
	ActivityIndicator,
	KeyboardAvoidingView,
} from "react-native";
import React, { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import Header from "../../components/common/header/header";
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import { Button, TextField, HeaderResume, } from "../../components";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import useFetch from "../../hook/useFetch";
import { element } from "prop-types";

export default function ResumeSkill(props) {

	const Item = ({ label, checked, index }) => {
		const iconComponent = useMemo(
			() => (
				<MaterialIcons
					name={checked ? "check-box" : "check-box-outline-blank"}
					size={20}
					color={COLORS.gray}
				/>
			),
			[checked]
		);

		
		const handleSwitchCheck = useCallback(() => {
			dispatch({ type: "SwitchCheck", index });
		}, [index]);

		return (
			<View style={{ borderRadius: 8, overflow: "hidden" }}>
				<TouchableNativeFeedback onPress={handleSwitchCheck}>
					<View style={styles.itemContainer}>
						<View style={{ flexDirection: "row", alignItems: "stretch", gap: SIZES.xSmall }}>
							{iconComponent}
							<Text style={[FONTSTYLES.p, { flex: 1, color: COLORS.gray_22 }]}>{label}</Text>
						</View>
					</View>
				</TouchableNativeFeedback>
			</View>
		);
	};

	const [addSkill, setAddSkill] = useState(false);
	const [postResumeQuery, setPostResumeQuery] = useState();

	const getSkill = useFetch("GET", "skill", {});
	const getResume = useFetch("GET", "resume", {}, false);
	const postResume = useFetch("POST", "resume/edit", postResumeQuery, false);

	const [title, setTitle] = useState("");

	const reducer = (state, action) => {
		switch (action.type) {
			case "AddList":
				return [...state, action.payload];
			case "SwitchCheck": {
				state[action.index].checked = !state[action.index].checked;

				return [...state];
			}
			case "SwitchCheckFromAPI": {
				for (var state1 of state) {
					console.log("STATE1", action.payload);
					if (state1.skill.id == action.payload.skill_id) {
						state1.checked = true;
					}
					state1.id = action.payload.id;
				}

				return [...state];
			}
			default:
				return state;
		}
	};

	const [list, dispatch] = useReducer(reducer, []);

	useEffect(() => {
		AsyncStorage.setItem('lastResumePage', 'Skill')

		if (props.route.params.reviewResume) {
			reviewInit();
		}
	}, []);

	useEffect(() => {
		if (!props.route.params.reviewResume) {
			getSkill.data.status == "success" &&
				getSkill.data.data.forEach((element) => {
					dispatch({
						type: "AddList",
						payload: { id: "", label: element?.name, checked: false, skill: { id: element?.id } },
					});
				});
			props.route.params.editResume && getResume.fetchData();
		}
	}, [getSkill.data]);

	const handleNext = async () => {
		var arr = [];
		for (let skill of list) {
			if (skill.checked) arr.push(skill);
		}
		await AsyncStorage.setItem("arr_skill", JSON.stringify(arr));

		if (props.route.params.reviewResume) {
			props.navigation.navigate('Resume', {screen : 'Review', params: {}, })
		} else if (props.route.params.editResume) {
			var arr_putResume = [];
			arr.forEach((e) => {
				if (e.skill != null) {
					arr_putResume.push({
						id: e.id != null ? e.id : null,
						skill: e.skill,
					});
				} else {
					arr_putResume.push({
						custom_skill: e.label,
					});
				}
			});
			setPostResumeQuery({
				id: getResume.data.data?.id,
				arr_skill: arr_putResume,
			});
			props.navigation.goBack()
		} else {
			props.navigation.navigate('Resume', {screen : 'Ktp', params: {}, })
		}
	};

	const reviewInit = async () => {
		const skillAsync = JSON.parse(await AsyncStorage.getItem("arr_skill"));
		skillAsync.forEach((e) => dispatch({ type: "AddList", payload: e }));
	};

	const dummyList = [{}, {}];

	useEffect(() => {
		getResume.data != [] &&
			getResume.data.status == "success" &&
			getResume.data.data.skill.forEach((element) => {
				dispatch({ type: "SwitchCheckFromAPI", payload: element });
			});
	}, [getResume.data]);

	useEffect(() => {
		postResume.fetchData();
	}, [postResumeQuery]);

	useEffect(() => {
		if(postResume.data.status == "success"){
			props.navigation.goBack()
			props.route.params.onRefresh()
		}
		else
			console.log(postResume.data.message)
	}, [postResume.data]);

	return (
		<View style={{ flex: 1, }}>
			<View style={{ backgroundColor: "white" }}>
				<Header backButton title={"Pengisian Resume"} navigation={props.navigation}/>
			</View>
			<HeaderResume numText='4' title="Skill"/>

			<View style={{ flex: 1, }}>
				{getSkill.isLoading ? (
					<View style={{ flex: 1, alignItems: "center", backgroundColor: COLORS.white }}>
						<ActivityIndicator size={"large"} color={COLORS.primary} />
					</View>
				) : (
					<FlatList
						data={list}
						ItemSeparatorComponent={<View style={{ height: 16 }} />}
						renderItem={({ item, index }) => (
							<Item label={item.label} checked={item.checked} index={index} />
						)}
						keyExtractor={(item, index) => String(index)}
						ListFooterComponent={
							addSkill ? null : (
								<View style={styles.footerItemContainer}>
									<TouchableNativeFeedback onPress={() => setAddSkill(true)}>
										<View style={styles.footerItemContainerInside}>
											<MaterialCommunityIcons name={"plus-circle"} size={28} color={COLORS.primary} />
											<Text style={styles.footerItemText}>Tambahkan skill</Text>
										</View>
									</TouchableNativeFeedback>
								</View>
							)
						}
						style={{ backgroundColor: "white", paddingHorizontal: SIZES.xLarge }}
					/>
				)}
			</View>

			<View style={{ padding: 16, backgroundColor: COLORS.white }}>
				{
					addSkill ?
					<View style={{  }}>
						<TextField
							containerStyle={{ marginBottom: SIZES.medium + 4, }}
							label={"Tambahkan skill"}
							onChangeText={(text) => setTitle(text)} />

						<View style={{ flexDirection: "row",  }}>
							<Button
								outline
								title={"batalkan"}
								style={{ flex: 1, height: 30, marginRight: SIZES.small / 2, }}
								onPress={() => setAddSkill(false)}
							/>
							<Button
								title={"simpan"}
								style={{ flex: 1, height: 30, marginLeft: SIZES.small / 2, }}
								onPress={() =>
									dispatch({ type: "AddList", payload: { id: "", label: title, checked: true } }) ||
									setAddSkill(false)
								}
							/>
						</View>
					</View>
					:
					<Button
						title={(props.route.params.reviewResume, props.route.params.editResume) ? "Simpan" : "Lanjut"}
						style={{ height: 30 }}
						onPress={() => handleNext()}
					/>
				}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	numBox: {
		...FONTSTYLES.sBold16_secondary,
		width: 35,
		height: 35,
		textAlign: "center",
		textAlignVertical: "center",
		borderRadius: 8,
		borderWidth: 1,
		borderColor: COLORS.gray,
	},
	itemContainer: {
		padding: SIZES.medium,
		borderRadius: SIZES.medium / 2,
		backgroundColor: COLORS.lightWhite2,
		gap: SIZES.xSmall / 2,
	},
	footerItemContainer: {
		borderRadius: 8,
		borderWidth: 1,
		borderColor: COLORS.primary,
		borderStyle: "dashed",
		overflow: "hidden",
		marginTop: SIZES.xLarge,
	},
	footerItemContainerInside: {
		padding: SIZES.medium,
		flexDirection: "row",
		gap: SIZES.small,
		alignItems: "center",
	},
	footerItemText: {
		...FONTSTYLES.p_12,
		color: COLORS.primary,
	},
});
