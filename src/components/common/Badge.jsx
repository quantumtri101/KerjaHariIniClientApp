import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS, FONTS, SIZES } from "../../constants";

function Custom(props) {
	return (
		<View style={[styles.container2, { backgroundColor: props.backgroundColor, }, props.style != null ? props.style : {}, ]}>
			<Text style={[styles.text, { color: props.textColor }]}>{props.text}</Text>
		</View>
	);
}

function Accepted() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Accepted }]}>
			<Text style={[styles.text, { color: COLORS._AcceptedText }]}>Diterima</Text>
		</View>
	);
}

function Rejected() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Rejected }]}>
			<Text style={[styles.text, { color: COLORS._RejectedText }]}>Ditolak</Text>
		</View>
	);
}

function Waiting() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Waiting }]}>
			<Text style={[styles.text, { color: COLORS._WaitingText }]}>Menunggu</Text>
		</View>
	);
}

function Interview() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Interview }]}>
			<Text style={[styles.text, { color: COLORS._InterviewText }]}>Jadwal Interview</Text>
		</View>
	);
}

function Working() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Working }]}>
			<Text style={[styles.text, { color: COLORS._WorkingText }]}>Hari Kerja</Text>
		</View>
	);
}

function Completed() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Completed }]}>
			<Text style={[styles.text, { color: COLORS._CompletedText }]}>Selesai Kerja</Text>
		</View>
	);
}

function Expired() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS.gray_22 }]}>
			<Text style={[styles.text, { color: COLORS._CompletedText }]}>Kadaluwarsa</Text>
		</View>
	);
}

function OnGoing() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._OnGoing }]}>
			<Text style={[styles.text, { color: "white" }]}>Sedang Berlangsung</Text>
		</View>
	);
}

function Scheduled() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Scheduled }]}>
			<Text style={[styles.text, { color: "white" }]}>Terjadwal</Text>
		</View>
	);
}

function Completed2() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Completed2 }]}>
			<Text style={[styles.text, { color: "white" }]}>Berakhir</Text>
		</View>
	);
}

function Live() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._OnGoing }]}>
			<Text style={[styles.text, { color: "white" }]}>Live</Text>
		</View>
	);
}

function NotLive() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._Completed2 }]}>
			<Text style={[styles.text, { color: "white" }]}>Not Live</Text>
		</View>
	);
}

function WaitingForApproval() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._christmasOrange }]}>
			<Text style={[styles.text, { color: "white" }]}>Menunggu Persetujuan</Text>
		</View>
	);
}

function Declined() {
	return (
		<View style={[styles.container2, { backgroundColor: COLORS._RejectedText }]}>
			<Text style={[styles.text, { color: "white" }]}>Ditolak</Text>
		</View>
	);
}

export default {
	Accepted,
	Rejected,
	Waiting,
	Interview,
	Working,
	Completed,
	Expired,
	OnGoing,
	Scheduled,
	Completed2,
	Live,
	NotLive,
	WaitingForApproval,
	Declined,
	Custom,
};

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 100,
	},
	container2: {
		alignSelf: "flex-start",
		paddingHorizontal: SIZES.medium / 2,
		borderRadius: SIZES.xLarge / 4,
		height: SIZES.xLarge,
		justifyContent: "center",
	},
	text: {
		fontFamily: FONTS.medium,
		fontSize: SIZES.xSmall,
		lineHeight: SIZES.medium,
		textAlign: "center",
	},
});
