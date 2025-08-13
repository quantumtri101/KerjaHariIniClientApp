import {
	ActivityIndicator,
	Keyboard,
	ScrollView,
	StyleSheet,
	Text,
	ToastAndroid,
	TouchableWithoutFeedback,
	View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
// import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import Header from "../../components/common/header/header";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, FONTSTYLES, SIZES } from "../../constants";
import { Button, TextField, HeaderResume } from "../../components";
import DateTimePicker from "@react-native-community/datetimepicker";
import { isEighteenOrOlder } from "../../utils";
import useFetch from "../../hook/useFetch";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";
import {
	AutocompleteDropdown,
	AutocompleteDropdownContextProvider,
} from "react-native-autocomplete-dropdown";

export default function Informasi01(props) {
	// const router = useRouter();
	// const { reviewResume, editResume } = useLocalSearchParams();
	const getData = useFetch("GET", "auth/profile", {});
	const getCity = useFetch("GET", "city/all", {});
	const getResume = useFetch("GET", "resume", {}, false);

	let data = {};
	const [nama, setNama] = useState();
	const [noHP, setNoHP] = useState();
	const [ttl, setTtl] = useState();
	const [alamat, setAlamat] = useState("");
	const [kota, setKota] = useState("");
	const [preSelectedLabelCity, setpreSelectedLabelCity] = useState();
	const refTTL = useRef();
	const refAlamat = useRef();
	const refKota = useRef();

	const maxDate = moment().subtract(18, "years");

	const [alamatError, setAlamatError] = useState();
	const [kotaError, setKotaError] = useState();

	const [date, setDate] = useState(moment().subtract(18, "years"));
	const [datePicker, setDatePicker] = useState(false);

	const [autoCompleteSuggestList, setAutoCompleteSuggestList] = useState(null);
	const [autoCompleteSelectedItem, setAutoCompleteSelectedItem] = useState(null);

	const postResume = useFetch(
		"POST",
		"resume/edit",
		{
			id: getResume.data.data?.id,
			city_id: kota,
			name: nama,
			phone: noHP,
			birth_date: date,
			address: alamat,
		},
		false
	);

	const collectData = async () => {
		// let cityLabel = getCity.data.data.filter((e) => e.id == kota);
		// console.log("cityLabel", cityLabel[0].name);
		data = {
			name: nama,
			phone: noHP,
			birth_date: date,
			address: alamat,
			city: {
				id: autoCompleteSelectedItem.id,
				label: autoCompleteSelectedItem.title,
			},
		};

		await AsyncStorage.setItem("informasi_01", JSON.stringify(data));

		if (props.route.params.reviewResume) {
			props.navigation.navigate('Resume', {screen : 'Review', params: {}, })
			// router.replace("/resume/review");
		} else if (props.route.params.editResume) {
			// console.log(getResume.data.data?.id)
			postResume.fetchData();
		} else {
			props.navigation.navigate('Resume', {screen : 'Informasi02', params: {}, })
			// router.push("/resume/informasi_02");
		}
	};

	const showDatePicker = () => {
		setDatePicker(true);
	};

	const checkAlamat = () => {
		if (alamat == "") {
			setAlamatError(true);
			return true;
		} else {
			setAlamatError(false);
			return false;
		}
	};

	const checkKota = () => {
		if (kota == "") {
			setKotaError(true);
			return true;
		} else {
			setKotaError(false);
			return false;
		}
	};

	const handleDatePicker = (event, selectedDate) => {
		setDatePicker(false);
		setDate(moment(selectedDate));
	};

	const handleNextButton = () => {
		if ((checkAlamat() == true, checkKota() == true)) {
			ToastAndroid.show("Alamat dan kota tidak boleh kosong", ToastAndroid.SHORT);
		} else {
			collectData();
		}
	};

	const handleEdit = async () => {
		const getAsync_informasi_01 = JSON.parse(await AsyncStorage.getItem("informasi_01"));
		setDate(moment(getAsync_informasi_01.birth_date));
		setAlamat(getAsync_informasi_01.address);
		setKota(getAsync_informasi_01.city.id);
		setpreSelectedLabelCity(getAsync_informasi_01.city.label);
	};

	useEffect(() => {
		const tmpData = getData.data.data;
		setNama(tmpData?.name);
		setNoHP(tmpData?.phone);
	}, [getData.data]);

	useEffect(() => {
		props.route.params.reviewResume && handleEdit();
	}, [props.route.params.reviewResume]);

	useEffect(() => {
		// console.log(postResume.data)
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

	// useEffect(() => {
	//   console.log('PostStatus', postData.data.status)
	// }, [postData.data])

	// useEffect(() => {
	//   // return (() => { })
	// }, [alamat, kota])

	useEffect(() => {
		// console.log("reviewResume", reviewResume);
		// console.log("editResume", editResume);
		props.route.params.editResume && getResume.fetchData();
		AsyncStorage.setItem('lastResumePage', 'Informasi01')
	}, []);

	useEffect(() => {
		setAlamat(getResume.data.data?.address);
		setKota(getResume.data.data?.city.id);
		setpreSelectedLabelCity(getResume.data.data?.city.name);
		setDate(moment(getResume.data.data?.birth_date));
	}, [getResume.data]);

	return (
		<AutocompleteDropdownContextProvider>
			{/* <Stack.Screen
				options={{
					header: () => null,
				}}
			/> */}
			<View style={{ backgroundColor: "white" }}>
				<Header backButton title={props.route.params.editResume ? "Edit Resume" : "Pengisian Resume"} navigation={props.navigation}/>
			</View>
			<HeaderResume numText='1' title="Informasi Anda"/>

			{(getData.isLoading, getCity.isLoading) ? (
				<View
					style={{
						flex: 1,
						alignItems: "center",
						justifyContent: "center",
						backgroundColor: "white",
					}}>
					<ActivityIndicator size={"large"} color={COLORS.primary} />
				</View>
			) : (
				<>
					<ScrollView
						style={{
							backgroundColor: "white",
							paddingHorizontal: SIZES.xLarge,
						}}>
						<TextField
							containerStyle={{ marginTop: 8 }}
							editable={false}
							keyboardType={"default"}
							label={"Nama"}
							placeholder={nama}
							required
							onChangeText={(text) => setNama(text)}
							value={nama}
						/>
						<TextField
							editable={false}
							keyboardType={"phone-pad"}
							label={"Nomor Handphone"}
							placeholder={noHP}
							required
							onChangeText={(text) => setNoHP(text)}
							value={noHP}
						/>
						<View style={styles.container}>
							<Text style={[FONTSTYLES.inputLabel, { marginBottom: SIZES.xSmall / 2 }]}>
								Tanggal Lahir
								<Text style={FONTSTYLES.asterisk}>*</Text>
							</Text>
							<TouchableWithoutFeedback onPress={() => showDatePicker()}>
								<Text style={styles.TextField}>{date.format("YYYY-MM-DD")}</Text>
							</TouchableWithoutFeedback>
						</View>
						<TextField
							ref={refAlamat}
							keyboardType={"default"}
							label={"Alamat Tinggal"}
							multiline
							numberOfLines={4}
							placeholder={"Alamat"}
							required
							onChangeText={(text) => setAlamat(text)}
							onBlur={() => checkAlamat()}
							onSubmitEditing={() => checkAlamat() || refKota.current.focus()}
							value={alamat}
							error={alamatError}
							errorMessage={"Alamat tidak boleh kosong"}
						/>
						{/* <TextField
              picker
              pickerData={getCity.data.data}
              label={"Kota Tinggal"}
              placeholder={"Pilih Kota"}
              required
              value={(v) => setKota(v)}
              error={kotaError}
              errorMessage={"Kota tidak boleh kosong"}
              preSelected={kota}
              preSelectedLabel={preSelectedLabelCity}
            /> */}
						<View style={{ paddingBottom: SIZES.small }}>
							<Text style={[FONTSTYLES.inputLabel, { marginBottom: SIZES.xSmall / 2 }]}>
								Kota Tinggal
								<Text style={FONTSTYLES.asterisk}>*</Text>
							</Text>
							<AutocompleteDropdown
								initialValue={kota}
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

						{
							datePicker &&
							<DateTimePicker
								value={date.toDate()}
								maximumDate={maxDate.toDate()}
								mode="date"
								onChange={(e, v) => handleDatePicker(e, v)}
							/>
						}
						{/* <TextField label={'Surat Lamaran'} required keyboardType={'default'} placeholder={'Isi Surat Lamaran'} multiline numberOfLines={10}/> */}
					</ScrollView>
					<View style={{ padding: 16, backgroundColor: COLORS.white }}>
						{postResume.isLoading ? (
							<ActivityIndicator size={"large"} color={COLORS.primary} />
						) : (
							<Button
								title={props.route.params.reviewResume ? "Simpan" : props.route.params.editResume ? "Simpan" : "Lanjut"}
								style={{ height: 30 }}
								onPress={() => handleNextButton()}
							/>
						)}
						{/* <Button title={reviewResume ? 'Simpan' : 'Lanjut'} style={{ height: 30 }} onPress={() => {}} /> */}
					</View>
				</>
			)}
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
	container: {
		flexDirection: "column",
		marginBottom: SIZES.small,
	},
	TextField: {
		flex: 1,
		// ...FONTSTYLES.TextField,
		paddingHorizontal: SIZES.medium,
		paddingVertical: SIZES.small,
		borderWidth: 1,
		height: SIZES.medium * 3.3,
		textAlignVertical: "center",
		borderRadius: SIZES.medium / 2,
		borderColor: COLORS.gray,
		backgroundColor: COLORS.white,
		overflow: "hidden",
	},
});
