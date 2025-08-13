import {
	ScrollView,
	StyleSheet,
	Text,
	View,
	FlatList,
	TouchableNativeFeedback,
	ToastAndroid,
	BackHandler,
	Alert,
	ActivityIndicator,
} from "react-native";
import React, { useEffect, useReducer, useState } from "react";
// import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import Header from "../../components/common/header/header";
import { COLORS, FONTS, FONTSTYLES, SIZES } from "../../constants";
import { Button, TextField, HeaderResume, } from "../../components";
// import { FontAwesome5 } from "@expo/vector-icons";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from "moment";
import useFetch from "../../hook/useFetch";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
	AutocompleteDropdown,
	AutocompleteDropdownContextProvider,
} from "react-native-autocomplete-dropdown";

export default function PengalamanKerja(props) {
	const getCity = useFetch("GET", "city/all", {});
	const getResume = useFetch("GET", "resume", {}, false);

	//===ItemListStart===//
	const ItemList = ({ item, index }) => {
		// const a = getCity.data.data?.filter(i => i.id == ((editResume, !flag_afterInitRecord) ? item?.city_id : (editResume, flag_afterInitRecord) && item.city?.id))
		const a = getCity.data.data?.filter((i) => i.id == item.city.id);

		return (
			<View style={{ borderRadius: 8, overflow: "hidden" }} key={index}>
				<TouchableNativeFeedback onPress={() => setView("form") || handleEdit(index)}>
					<View style={styles.itemContainer}>
						<Text style={FONTSTYLES.sBold14_secondary}>
							{"#"}
							{index + 1} {item.name}
						</Text>
						<View
							style={{
								flexDirection: "row",
								alignItems: "stretch",
								gap: SIZES.xSmall,
							}}>
							<MaterialCommunityIcons name="calendar-month" size={16} color={COLORS.gray} />
							<Text style={[FONTSTYLES.p_12, { flex: 1, marginLeft: SIZES.xSmall, }]}>
								{item.start_year}-{item.end_year}
							</Text>
							<MaterialCommunityIcons name="map-marker" size={16} color={COLORS.gray} />
							{/* <Text style={[FONTSTYLES.p_12, { flex: 1 }]}>{a?.[0]?.name}</Text> */}
							<Text style={[FONTSTYLES.p_12, { flex: 1, marginLeft: SIZES.xSmall, }]}>{a?.[0].name}</Text>
							{/* <Text style={[FONTSTYLES.p_12, { flex: 1 }]}>{(editResume, !flag_afterInitRecord) ? a.city_id : (editResume, flag_afterInitRecord) ? item.city.id : item.city.id}</Text> */}
						</View>
						<Text style={[FONTSTYLES.p_12]}>{item.corporation}</Text>
					</View>
				</TouchableNativeFeedback>
			</View>
		);
	};
	//===ItemListEnd===//

	// const router = useRouter();
	// const { reviewResume, editResume } = useLocalSearchParams();

	const [view, setView] = useState("list");

	const pengalaman = [];
	// const pengalamanLength = pengalaman.length + 1
	const year = [];
	for (let i = 1970; i <= moment().get("year"); i++) {
		year.push({ name: i.toString(), id: i });
	}
	const [arrEndYear, setArrEndYear] = useState([]);

	const [edit, setEdit] = useState(false);

	const [name, setName] = useState();
	const [start_year, setStart_year] = useState();
	const [end_year, setEnd_year] = useState();
	const [corporation, setCorporation] = useState();
	const [city, setCity] = useState();
	const [description, setDescription] = useState();
	const [selectedRecord, setSelectedRecord] = useState();

	const [nameError, setNameError] = useState(false);
	const [start_yearError, setStart_yearError] = useState(false);
	const [end_yearError, setEnd_yearError] = useState(false);
	const [corporationError, setCorporationError] = useState(false);
	const [cityError, setCityError] = useState(false);
	const [descriptionError, setDescriptionError] = useState(false);
	const [recordError, setRecordError] = useState(false);
	const [flag_afterInitRecord, setflag_afterInitRecord] = useState(false);

	const [record, setRecord] = useState([]);

	const [cityLabel, setCityLabel] = useState();

	const [autoCompleteSuggestList, setAutoCompleteSuggestList] = useState(null);
	const [autoCompleteSelectedItem, setAutoCompleteSelectedItem] = useState(null);

	const postResume = useFetch(
		"POST",
		"resume/edit",
		{
			id: getResume.data.data?.id,
			arr_experience: record,
		},
		false
	);

	const handleError = (state, setErrorState) => {
		if (state == null || state == "") {
			setErrorState(true);
			return true;
		} else {
			setErrorState(false);
			return false;
		}
	};

	const handleRecord = () => {
		// console.log(name)
		if (
			(handleError(name, setNameError),
			handleError(start_year, setStart_yearError),
			handleError(end_year, setEnd_yearError),
			handleError(corporation, setCorporationError) ==
				// handleError(city, setCityError)
				false)
		) {
			if (edit == true) {
				const r = [...record];
				r[selectedRecord] = {
					id: r.id,
					city: {
						id: autoCompleteSelectedItem.id,
						label: autoCompleteSelectedItem.title,
					},
					name: name,
					start_year: start_year,
					end_year: end_year,
					corporation: corporation,
					description: description,
				};
				setflag_afterInitRecord(true);
				setRecord(r);
			} else {
				setflag_afterInitRecord(true);
				setRecord((prev) => [
					...prev,
					{
						city: {
							id: autoCompleteSelectedItem.id,
							label: autoCompleteSelectedItem.title,
						},
						name: name,
						start_year: start_year,
						end_year: end_year,
						corporation: corporation,
						description: description,
					},
				]);
			}
			setView("list");
			resetState();
		}
	};

	const handleEdit = (index) => {
		setEdit(true);
		setSelectedRecord(index);
		const a = record[index];
		// const c = getCity.data.data?.filter(i => i.id == ((editResume, !flag_afterInitRecord) ? a.city_id : (editResume, !flag_afterInitRecord) ? a.city?.id : a.city?.id))
		const c = getCity.data.data?.filter((i) => i.id == a.city.id);

		setName(a.name);
		setStart_year(a.start_year);
		setEnd_year(a.end_year);
		setCorporation(a.corporation);
		// setCity((editResume, !flag_afterInitRecord) ? a.city_id : (editResume, !flag_afterInitRecord) ? a.city?.id : a.city?.id)
		setCity(a.city.id);
		setDescription(a.description);
		setCityLabel(c?.[0].name);
		// console.log('SelectedName', name)
	};

	const handleCancel = () => {
		setView("list");
		resetState();
	};

	const deleteRecord = () => {
		record.splice(selectedRecord, 1);
		resetState();
		setView("list");
	};

	const handleDelete = () => {
		Alert.alert(
			"Hapus Pengalaman Kerja",
			"Apakah anda yakin ingin menghapus pengalaman kerja ini?",
			[
				{
					text: "Cancel",
					onPress: () => null,
					style: "cancel",
				},
				{ text: "YES", onPress: () => deleteRecord() },
			]
		);
	};

	const resetState = () => {
		setName("");
		setStart_year(0);
		setEnd_year(0);
		setCorporation("");
		setCity("");
		setCityLabel("");
		setDescription("");
	};

	const selectedIndex = () => {
		return edit == true ? selectedRecord + 1 : record.length + 1;
	};

	const handleNext = async () => {
		await AsyncStorage.setItem("arr_experience", JSON.stringify(record));

		if (props.route.params.reviewResume) {
			props.navigation.navigate('Resume', {screen : 'Review', params: {}, })
			// router.replace("/resume/review");
		} else if (props.route.params.editResume) {
			postResume.fetchData();
		} else {
			props.navigation.navigate('Resume', {screen : 'Skill', params: {}, })
			// router.push("/resume/skill");
		}
	};

	const handleHeaderBackButton = () => {
		view == "form" ? handleCancel() : props.navigation.goBack();
	};

	const handleReviewEdit = async () => {
		const getAsync_arr_experience = JSON.parse(await AsyncStorage.getItem("arr_experience"));
		setRecord(getAsync_arr_experience);
	};

	useEffect(() => {
		var arr = [];
		for (let x = start_year; x <= moment().get("year"); x++)
			arr.push({ name: x.toString(), id: x });
		setArrEndYear(arr);
	}, [start_year]);

	useEffect(() => {
		const backAction = () => {
			view == "form" ? handleCancel() : props.navigation.goBack();
			// Alert.alert('Hold on!', 'Are you sure you want to go back?', [
			//   {
			//     text: 'Cancel',
			//     onPress: () => null,
			//     style: 'cancel',
			//   },
			//   {text: 'YES', onPress: () => BackHandler.exitApp()},
			// ]);
			return true;
		};

		const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

		return () => backHandler;
	}, [view]);

	// useEffect(() => {
	// }, [reviewResume])

	useEffect(() => {
		props.route.params.reviewResume && handleReviewEdit();
		props.route.params.editResume && getResume.fetchData();

		AsyncStorage.setItem('lastResumePage', 'PengalamanKerja')
	}, []);

	useEffect(() => {
		let arrExp = [];
		getResume.data.data?.experience.forEach((e) => {
			arrExp.push({
				id: e.id,
				city: {
					id: e.city_id,
				},
				name: e.name,
				start_year: e.start_year,
				end_year: e.end_year,
				corporation: e.corporation,
				description: e.description,
			});
		});
		setRecord(arrExp);
	}, [getResume.data]);

	useEffect(() => {
		if(postResume.data.status == "success"){
			props.navigation.goBack()
			props.route.params.onRefresh()
		}
		else
			console.log(postResume.data.message)
			// router.replace("resume/review?editResume=true&refresh=true");
	}, [postResume.data]);

	useEffect(() => {
		const citySuggest = getCity.data.data?.map((item) => ({
			id: item.id,
			title: item.name,
		}));
		setAutoCompleteSuggestList(citySuggest);
	}, [getCity.data]);

	useEffect(() => {
		console.log("record", record);
	}, [record]);

	// useEffect(() => {
	//   console.log("autoCompleteSelectedItem", autoCompleteSelectedItem);
	// }, [autoCompleteSelectedItem]);

	return (
		<AutocompleteDropdownContextProvider>
			{/* <Stack.Screen
				options={{
					header: () => null,
				}}
			/> */}
			<View style={{ backgroundColor: "white" }}>
				<Header
					backButton
					title={"Pengisian Resume"}
					onBackPress={() => handleHeaderBackButton()}
					navigation={props.navigation}
				/>
			</View>
			<HeaderResume numText='3' title="Pengalaman Kerja"/>

			{(getCity.isLoading, getResume.isLoading) ? (
				<View
					style={{
						flex: 1,
						alignItems: "center",
						justifyContent: "center",
						backgroundColor: "white",
					}}>
					<ActivityIndicator size={"large"} color={COLORS.primary} />
				</View>
			) : view == "form" ? (
				<ScrollView style={{ backgroundColor: "white", paddingHorizontal: SIZES.xLarge }}>
					<TextField
						required
						containerStyle={{ marginTop: 8 }}
						label={"Pengalaman Kerja #" + selectedIndex()}
						placeholder={"(Posisi) di (Perusahaan)"}
						onChangeText={(v) => setName(v) || setNameError(v == "" ? true : false)}
						error={nameError}
						errorMessage={"Silahkan lengkapi judul pengalaman"}
						value={name}
					/>
					<View style={{ flexDirection: "row", gap: SIZES.medium }}>
						<TextField
							required
							picker
							pickerData={year}
							containerStyle={{ flex: 1 }}
							keyboardType={"numeric"}
							label={"Tahun Mulai"}
							placeholder={"Pilih tahun"}
							value={(v) => setStart_year(v) || setStart_yearError(v == "" ? true : false)}
							error={start_yearError}
							errorMessage={"Silahkan pilih Tahun Mulai"}
							preSelected={start_year}
							preSelectedLabel={start_year}
						/>
						<Text style={{ marginTop: 40, marginHorizontal: SIZES.medium, }}>/</Text>
						<TextField
							required
							picker
							pickerData={arrEndYear}
							containerStyle={{ flex: 1 }}
							keyboardType={"numeric"}
							label={"Tahun Berakhir"}
							placeholder={"Pilih tahun"}
							value={(v) => setEnd_year(v) || setEnd_yearError(v == "" ? true : false)}
							error={end_yearError}
							errorMessage={"Silahkan pilih Tahun Mulai"}
							preSelected={end_year}
							preSelectedLabel={end_year}
						/>
					</View>
					<TextField
						required
						label={"Perusahaan"}
						placeholder={"Nama Perusahaan"}
						onChangeText={(v) => setCorporation(v) || setCorporationError(v == "" ? true : false)}
						error={corporationError}
						errorMessage={"Silahkan lengkapi nama perusahaan"}
						value={corporation}
					/>
					{/* <TextField
            picker
            pickerData={getCity.data.data}
            required
            label={"Lokasi Bekerja"}
            placeholder={"Kota"}
            error={cityError}
            errorMessage={"Silahkan Pilih Kota"}
            value={(v) => setCity(v) || setCityError(v == "" ? true : false)}
            preSelected={city}
            preSelectedLabel={cityLabel}
          /> */}
					<View style={{ paddingBottom: SIZES.small }}>
						<Text style={[FONTSTYLES.inputLabel, { marginBottom: SIZES.xSmall / 2 }]}>
							Lokasi Bekerja
							<Text style={FONTSTYLES.asterisk}>*</Text>
						</Text>
						<AutocompleteDropdown
							initialValue={city}
							dataSet={autoCompleteSuggestList}
							onSelectItem={setAutoCompleteSelectedItem}
							inputContainerStyle={{
								paddingVertical: SIZES.medium / 3,
								backgroundColor: "white",
								borderWidth: 1,
								borderRadius: SIZES.medium / 2,
								borderColor: COLORS.gray,
							}}
							textInputProps={{
								placeholder: "Pilih Kota / Kabupaten",
								placeholderTextColor: "#9e9e9e",
								style: {
									color: COLORS.gray_22,
									fontSize: 14,
									paddingStart: SIZES.medium,
								},
							}}
							emptyResultText="Kota / Kabupaten Tidak Ditemukan"
						/>
					</View>
					<TextField
						label={"Deskripsi Pekerjaan"}
						placeholder={"Deskripsi"}
						multiline
						numberOfLines={4}
						onChangeText={(v) => setDescription(v)}
						value={description}
					/>
				</ScrollView>
			) : (
				<FlatList
					data={record}
					ItemSeparatorComponent={<View style={{ height: 16 }} />}
					renderItem={({ item, index }) => <ItemList item={item} index={index} />}
					keyExtractor={(item, index) => String(index)}
					ListFooterComponent={
						<View
							style={[
								styles.footerItemContainer,
								{ marginTop: record.length == 0 ? null : SIZES.xLarge },
							]}>
							<TouchableNativeFeedback onPress={() => setView("form") || setEdit(false)}>
								<View style={styles.footerItemContainerInside}>
									<MaterialCommunityIcons name={"plus-circle"} size={28} color={COLORS.primary}/>
									<Text style={styles.footerItemText}>Tambah Pengalaman Kerja</Text>
								</View>
							</TouchableNativeFeedback>
						</View>
					}
					style={{
						flex: 1,
						backgroundColor: "white",
						paddingTop: 8,
						paddingHorizontal: SIZES.xLarge,
					}}
				/>
			)}
			<View style={{ padding: 16, backgroundColor: COLORS.white }}>
				{view == "form" ? (
					<>
						{!edit && (
							<Button
								title={"Batalkan"}
								outline
								style={{ height: 30, marginBottom: SIZES.medium }}
								onPress={() => handleCancel()}
							/>
						)}
						<Button
							title={"Simpan"}
							style={{ height: 30, marginBottom: edit ? SIZES.medium : null }}
							onPress={() => handleRecord()}
						/>
						{edit && (
							<Button
								title={"Hapus"}
								outline
								style={{ height: 30 }}
								onPress={() => handleDelete()}
							/>
						)}
					</>
				) : postResume.isLoading ? (
					<ActivityIndicator size={"large"} color={COLORS.primary} />
				) : (
					<Button
						title={(props.route.params.reviewResume, props.route.params.editResume) ? "Simpan" : "Lanjut"}
						style={{ height: 30 }}
						onPress={() => (view == "form" ? setView("list") : handleNext())}
					/>
				)}
			</View>
		</AutocompleteDropdownContextProvider>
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
