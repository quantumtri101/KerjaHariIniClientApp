import {
  Image,
  StyleSheet,
  Text,
  TouchableNativeFeedback,
  View,
} from "react-native";
// import { MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import React, { useEffect } from "react";
import { COLORS, FONTS, FONTSTYLES, SIZES, } from "../../constants";
import { Badge, Card, Header, Skeleton, } from "./index";
import Base from "../../utils/base";
// import { useRouter } from "expo-router";
import moment from "moment";
import "moment/locale/id";
import useFetch from "../../hook/useFetch";
import { logo } from "../../assets/png";

const Event = ({ data, keys, userID, navigation, }) => {
	var base = new Base()
  var arrStatusColor = {
    on_going: {
      text: "On Going",
      backgroundColor: "#D2EFE1",
      color: "#55A17D",
    },
    scheduled: {
      text: "Scheduled",
      backgroundColor: "#E4F2FD",
      color: "#0085FF",
    },
    ended: {
      text: "Ended",
      backgroundColor: "#FCD5D5",
      color: "#DF2626",
    },
  }
  // const router = useRouter();
  // console.log('UrgentData', data)
  // const getJobsImage = data.company.file_name == null ? null : useFetch('GET', 'image/company?file_name='+data.company.file_name, {})
  // console.log('data.application', data.application)
  useEffect(() => {
    // console.log('keys', keys)
    // console.log('userID', userID)
    // console.log('data application: ', data)
  }, []);

	function onDetail(){
		navigation.navigate('EventDetail', {screen: 'EventDetailIndex', params: {id: data.id,}})
	}

  return (
    <View style={[_unjs.touchableContainer,]} key={keys}>
      <TouchableNativeFeedback onPress={() => onDetail()}>
        <View style={_unjs.mainContainer}>
          <View style={{ flexDirection: "row" }}>
            {/* <View
              style={[
                _unjs.urgentBadge,
                { backgroundColor: arrStatusColor[data.status].backgroundColor, },
              ]}>
              <Text style={[_unjs.urgentBadgeText, {color: arrStatusColor[data.status].color, }]}>
                {arrStatusColor[data.status].text}
              </Text>
            </View> */}
            {
              data.status == "scheduled" ? <Badge.Scheduled />
              : data.status == "on_going" ? <Badge.OnGoing />
              : data.status == "ended" && <Badge.Completed2 />
            }
          </View>
          <View style={{
              flexDirection: "row",
              gap: SIZES.xSmall,
              alignItems: "center",
            }}>
            <View style={_unjs.clientAvatarContainer}>
              {
								data.image.length > 0 && data.image[0].file_name != null ?
                  <Image
                  source={{
                    uri: `${base.host}/image/event?file_name=${data.image[0].file_name}&rnd=${moment().format("YYYYMMDDHHmmss")}`,
                  }}
                  style={{ width: SIZES.small * 3, height: SIZES.small * 3 }}
                  resizeMode="contain"/>
                :
                	<Image
                  	source={logo}
                  	style={{ width: SIZES.small * 3 }}
                  	resizeMode="contain"/>	
              }
            </View>
            <Text
              numberOfLines={2}
              ellipsizeMode="tail"
              style={_unjs.jobsTitle}>
              {data.name}
              {/* {data.id} */}
              {/* {data.company.file_name} */}
              {/* Doorbell 6 Jam di acara Pernikahan */}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: SIZES.xSmall / 2,
              alignItems: "center",
            }}>
            <MaterialCommunityIcons
              name="clock"
              size={SIZES.medium}
              color={COLORS.rockBlue}
            />
            <Text style={FONTSTYLES.reg12_rockBlue}>
              {/* Sabtu, 2 Jan 2023 | Pk. 09.00 */}
              {moment(data.start_date).format(
                "dddd, DD MMM YYYY | [Pk.] HH.mm"
              )}
              {/* {moment(data.shift[0].end_date_format).format('dddd, DD MMM YYYY | [Pk.] HH.mm')} */}
            </Text>
          </View>
        </View>
      </TouchableNativeFeedback>
    </View>
  );
};

const _unjs = StyleSheet.create({
  touchableContainer: {
    borderRadius: SIZES.xSmall,
    overflow: "hidden",
  },
  mainContainer: {
    width: SIZES.xSmall * 23,
    gap: SIZES.xSmall,
    padding: SIZES.medium,
    backgroundColor: COLORS.lightWhite2,
    borderRadius: SIZES.xSmall,
  },
  urgentBadge: {
    flexShrink: 0,
    height: SIZES.xLarge,
    justifyContent: "center",
    backgroundColor: "red",
    paddingHorizontal: SIZES.medium,
    borderRadius: SIZES.xLarge / 4,
  },
  urgentBadgeText: {
    // color: COLORS.white,
    fontFamily: FONTS.semibold,
    fontSize: SIZES.xSmall,
    lineHeight: 18,
    textTransform: "uppercase",
  },
  clientAvatarContainer: {
    backgroundColor: COLORS.white,
    width: SIZES.small * 3,
    height: SIZES.small * 3,
    borderRadius: SIZES.xSmall * 20,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  jobsTitle: {
    ...FONTSTYLES.sBold14_222,
    flexShrink: 1,
  },
});

const Jobs = ({ data, from, keys, userID, navigation, }) => {
  // const router = useRouter();
	var base = new Base()
  const getCity = useFetch("GET", "city?id=" + data.city_id, {});
  return (
    <View style={_jobs.touchableContainer} key={keys}>
      <TouchableNativeFeedback
        onPress={() =>
					navigation.navigate('JobDetail', {screen: 'JobDetailIndex', params: {from: from, id: data.id, userID: userID,}, })
          // router.push(
          //   "job-detail/[id]?from=" +
          //     from +
          //     "&id=" +
          //     data.id +
          //     "&userID=" +
          //     userID
          // )
        }
      >
        <View style={_jobs.mainContainer}>

          <View
            style={[
              _jobs.titleContainer,
              {
                paddingTop:
                  data.application[0] == null && data.is_urgent == 0
                    ? SIZES.medium
                    : SIZES.xSmall,
              },
            ]}>
            <View style={_jobs.clientAvatarContainer}>
              {
								data.image.length > 0 && data.image[0].file_name == null ?
                <Image
                  source={logo}
                  style={{ width: SIZES.medium * 3 }}
                  resizeMode="contain"
                />
              	:
                <Image
                  source={{
                    uri: `${base.host}/image/jobs?file_name=${
                      data.image[0].file_name
                    }&rnd=${moment().format("YYYYMMDDHHmmss")}`,
                  }}
                  style={{ width: SIZES.medium * 3, height: SIZES.medium * 3 }}
                  resizeMode="contain"
                />
              }
            </View>
            <View style={{ flexDirection: 'column', }}>
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={_jobs.jobsTitle}
              >
                {data.name}
                {/* Doorbell 6 Jam di acara Pernikahan */}
              </Text>
              <Badge.Custom 
                style={{ marginTop: 8, }}
                backgroundColor={COLORS._Rejected}
                textColor={COLORS._RejectedText}
                text={
                  data.jobs_approve_status ? "Perlu Approve"
                  : data.jobs_approve_check_log_status ? "Perlu Approve Absensi"
                  : data.jobs_approve_salary_status && "Perlu Approve Gaji"
                }/>
            </View>
            <View style={{ flex: 1 }} />
            <View style={_jobs.rightArrowContainer}>
              <MaterialCommunityIcons
                name="chevron-right"
                size={SIZES.xLarge}
                color={COLORS.rockBlue}
              />
            </View>
          </View>
          <View style={_jobs.divider} />
          <View style={_jobs.detailContainer}>
            <View style={_jobs.detailContainerRow}>
              <MaterialCommunityIcons
                name="clock"
                size={SIZES.medium}
                color={COLORS.rockBlue}
              />
              <Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
                {moment(data.shift[0].start_date).format("dddd, DD MMM YYYY | [Pk.] HH.mm")}
              </Text>
            </View>
            <View style={_jobs.detailContainerRow}>
              <MaterialCommunityIcons
                name="map-marker"
                size={SIZES.medium}
                color={COLORS.rockBlue}
              />
              <Text style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}>
                {/* Hotel Marriott Surabaya */}
                {getCity.data.data?.name}
              </Text>
            </View>
            <View style={_jobs.detailContainerRow}>
              <MaterialCommunityIcons
                name="cash"
                size={SIZES.medium}
                color={COLORS.rockBlue}
              />
              <Text
                style={[FONTSTYLES.reg12_rockBlue, { color: COLORS.secondary }]}
              >
                {data.salary_casual_format}
                {/* Rp. 3.500.000 */}
              </Text>
            </View>
          </View>
        </View>
      </TouchableNativeFeedback>
    </View>
  );
};

const _jobs = StyleSheet.create({
  touchableContainer: {
    marginHorizontal: SIZES.medium,
    borderRadius: SIZES.medium,
    overflow: "hidden",
  },
  mainContainer: {
    // gap: SIZES.xSmall,
    backgroundColor: COLORS.lightWhite2,
    borderRadius: SIZES.medium,
  },
  clientAvatarContainer: {
    backgroundColor: COLORS.white,
    width: SIZES.medium * 3,
    height: SIZES.medium * 3,
    borderRadius: SIZES.medium / 2,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  jobsTitle: {
    ...FONTSTYLES.sBold14_222,
    color: COLORS.secondary,
    flexShrink: 1,
  },
  rightArrowContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: SIZES.xSmall * 3,
    height: SIZES.xSmall * 3,
  },
  divider: {
    height: 1,
    marginVertical: SIZES.xSmall,
    backgroundColor: "#EDF1F7",
  },
  titleContainer: {
    paddingTop: SIZES.medium,
    paddingHorizontal: SIZES.medium,
    flexDirection: "row",
    gap: SIZES.xSmall,
    alignItems: "center",
  },
  detailContainer: {
    paddingHorizontal: SIZES.medium,
    paddingBottom: SIZES.medium,
    gap: SIZES.medium / 4,
  },
  detailContainerRow: {
    flexDirection: "row",
    gap: SIZES.xSmall / 2,
    alignItems: "center",
  },
  urgentBadge: {
    flexShrink: 0,
    height: SIZES.xLarge,
    justifyContent: "center",
    backgroundColor: "red",
    paddingHorizontal: SIZES.medium,
    borderRadius: SIZES.xLarge / 4,
  },
  urgentBadgeText: {
    color: COLORS.white,
    fontFamily: FONTS.semibold,
    fontSize: SIZES.xSmall,
    lineHeight: 18,
    textTransform: "uppercase",
  },
});

export default {
  Event,
  Jobs,
};
