import { StyleSheet, Text, View } from "react-native";
import React from "react";
// import { useRouter } from "expo-router";
import { Button } from "../common";
import { FONTSTYLES, SIZES } from "../../constants";

export default function ErrorPage({ errorContext, errorMessage, navigation, }) {
	// const router = useRouter();
	return (
		<View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
			<Text style={[FONTSTYLES.h1, { marginBottom: SIZES.medium }]}>{errorContext}</Text>
			<Text style={{ marginBottom: SIZES.medium }}>{errorMessage}</Text>
			<Button
				title="Go Back"
				onPress={() => navigation.goBack()}
				style={{ paddingHorizontal: SIZES.medium }}
			/>
		</View>
	);
}

const styles = StyleSheet.create({});
