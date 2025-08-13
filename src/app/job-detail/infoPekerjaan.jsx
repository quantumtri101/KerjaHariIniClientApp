import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useIsFocused } from '@react-navigation/native';
import { COLORS, FONTSTYLES, SIZES } from '../../constants';
import { Skeleton } from "../../components"
// import { MaterialIcons } from '@expo/vector-icons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import useFetch from '../../hook/useFetch';

export default function InfoPekerjaan({ onStateChange, data, isLoading, navigation, }) {
  const [conHeight, setConHeight] = useState(0)

  const find_dimensions = ((layout) => {
    const { x, y, width, height } = layout;
    setConHeight(height);
    onStateChange(height)
  })
  const kualifikasi = [
    'Lorem ipsum dolor sit amet,',
    'Lorem ipsum dolor sit amet,',
    'Lorem ipsum dolor sit amet,',
    'Lorem ipsum dolor sit amet,',
    'Lorem ipsum dolor sit amet,',
  ]
  const isFocused = useIsFocused();

  const [isExpanded, setIsExpanded] = useState(false);
  const [workingArea, setWorkingArea] = useState([]);
	const [arrGeneralInfo, setArrGeneralInfo] = useState([
		{
			id: 'id',
			name: 'Job ID',
		},
		{
			id: 'staff_type',
			name: 'Open / Close',
		},
		{
			id: 'category_sub_category_format',
			name: 'Kategori / Sub Kategori',
		},
		{
			id: 'event_name',
			name: 'Nama Event',
		},
		{
			id: 'salary_oncall_regular_format',
			name: 'Gaji Oncall / Regular',
		},
		{
			id: 'benefit',
			name: 'Keuntungan',
		},
	])
	const [arrCriteria, setArrCriteria] = useState([
		{
			id: 'gender',
			name: 'Jenis Kelamin',
		},
		{
			id: 'education_name',
			name: 'Pendidikan',
		},
		{
			id: 'age_range',
			name: 'Rentang Umur',
		},
		{
			id: 'pkwt_pkhl_format',
			name: 'PKWT / PKHL',
		},
		{
			id: 'working_same_company_format',
			name: 'Harus bekerja dalam 1 Perusahaan yang sama',
		},
		{
			id: 'other',
			name: 'Kriteria Lain',
		},
	])
  const getEducation = useFetch('GET', 'education?id=' + data?.criteria[0].education_id, {}, false)


  useEffect(() => {
    setWorkingArea([])
    data?.working_area.map((item, index) => (
      // console.log('CIty_ID', item.city_id)
      setWorkingArea(prevState => [...prevState, item.city.name])
      // getCityName(item.city_id)
    ))
  }, [data?.working_area])

  useEffect(() => {
    getEducation.refetch()
		
		
  }, [data])

	if(isFocused)
  	return (
    	<View style={styles.mainContainer} onLayout={(event) => find_dimensions(event.nativeEvent.layout)}>

				{
					arrGeneralInfo.map((generalInfo, index) => 
						<View style={{ flexDirection: 'row', marginTop: 8, }}>
							<View style={{ flex: 1/2, }}>
								<Text style={[styles.detailTitle,]}>{generalInfo.name}</Text>
							</View>
							<View style={{ flex: 1/2, marginTop: 2, }}>
								<Text style={[FONTSTYLES.reg10_7373,]}>{data[generalInfo.id]}</Text>
							</View>
						</View>
					)
				}
				
				<View style={{ marginTop: 16, }}>
					<Text style={[styles.detailTitle, { fontSize: 14, }]}>Job Criteria</Text>
					{
						arrCriteria.map((criteria, index) => 
							<View style={{ flexDirection: 'row', marginTop: 8, }}>
								<View style={{ flex: 1/2, }}>
									<Text style={[styles.detailTitle,]}>{criteria.name}</Text>
								</View>
								<View style={{ flex: 1/2, marginTop: 2, }}>
									<Text style={[FONTSTYLES.reg10_7373,]}>{data.criteria[0][criteria.id]}</Text>
								</View>
							</View>
						)
					}
				</View>

				<View style={{ marginTop: 16, }}>
					<Text style={[styles.detailTitle, { fontSize: 14, }]}>Kualifikasi</Text>
					{
						data.qualification.map((qualification, index) => 
							<View style={{ flexDirection: 'row', marginTop: 8, }}>
								<MaterialIcons name={'check-circle'} size={16} color={COLORS.secondary} />
								<Text style={[FONTSTYLES.reg10_7373, { marginLeft: 8, }]}>{qualification.name}</Text>
							</View>
						)
					}
				</View>

    	</View>
  	)
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.lightWhite,
    paddingHorizontal: SIZES.xxLarge,
    paddingVertical: SIZES.large
  },
  detailTitle: {
    ...FONTSTYLES.med10_black,
		fontWeight: 700,
		fontSize: 12,
    // marginBottom: 5
  },
  detailText: {
    ...FONTSTYLES.reg10_7373,
    lineHeight: SIZES.large,
    // marginBottom: SIZES.medium
  },
  kualifikasiTitle: {
    ...FONTSTYLES.med10_black,
    marginTop: SIZES.medium,
    marginBottom: 5,
		fontWeight: 700,
		fontSize: 14,
  },
  kualifikasiItemContainer: {
    // marginBottom: 5,
    flexDirection: 'row',
    gap: SIZES.small,
    alignItems: 'flex-start'
  }
})