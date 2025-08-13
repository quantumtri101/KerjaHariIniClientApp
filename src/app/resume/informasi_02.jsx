import { ActivityIndicator, ScrollView, StyleSheet, Text, ToastAndroid, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
// import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import Header from '../../components/common/header/header'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { COLORS, FONTSTYLES, SIZES } from '../../constants'
import { Button, FieldPicker, TextField, HeaderResume, } from '../../components'
import { Picker } from '@react-native-picker/picker'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useFetch from '../../hook/useFetch'

const statusData = [
  { name: 'Belum Kawin', id: 'unmarried', },
  { name: 'Kawin', id: 'married', },
  { name: 'Cerai Hidup', id: 'divorce_by_living', },
  { name: 'Cerai Mati', id: 'divorce_by_death', },
]

export default function Informasi02(props) {
  // const router = useRouter()
  // const { reviewResume, editResume } = useLocalSearchParams()
  const getEducation = useFetch("GET", "education/all", {})
  const getBank = useFetch("GET", "bank/all", {})
  const getResume = useFetch("GET", "resume", {}, false)

  const heightRef = useRef()
  const weightRef = useRef()

  let data = {}

  const [education, setEducation] = useState('')
  const [marital_status, setMarital_status] = useState('')
  const [bank_id, setBank_id] = useState('')
  const [acc_no, setAcc_no] = useState('')
	const [acc_name, setAcc_name] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [id_number, setId_number] = useState('')

  const [heightError, setHeightError] = useState(false)
  const [weightError, setWeightError] = useState(false)

	const [preSelectedLabelMaritalStatus, setPreSelectedLabelMaritalStatus] = useState('')
  const [preSelectedLabelEducation, setPreSelectedLabelEducation] = useState('')
  const [preSelectedLabelBank, setPreSelectedLabelBank] = useState('')

  const postResume = useFetch('POST', 'resume/edit', {
    "id": getResume.data.data?.id,
    "marital_status": marital_status,
    "height": height,
    "weight": weight,
    "acc_no": acc_no,
		"acc_name": acc_name,
    "id_no": id_number,
    "bank_id": bank_id,
    "education_id": education
  }, false)

  // const checkHeight = () => {
  //   if (height == 0) {
  //     ToastAndroid.show('Tidak boleh kosong', ToastAndroid.SHORT)
  //     setHeightError(true)
  //     return true
  //   } else {
  //     setHeightError(false)
  //     return false
  //   }
  // }

  // const checkWeight = () => {
  //   if (weight == 0) {
  //     ToastAndroid.show('Tidak boleh kosong', ToastAndroid.SHORT)
  //     setWeightError(true)
  //     return true
  //   } else {
  //     setWeightError(false)
  //     return false
  //   }
  // }

	useEffect(() => {
		if(props.route.params.editResume)
			getResume.refetch()
		else
			AsyncStorage.setItem('lastResumePage', 'Informasi02')

	}, [])

  const handleNextButton = async () => {
    if (
      marital_status == null ||
      height == null ||
      weight == null ||
      education == null ||
      bank_id == null ||
      acc_no == null ||
			acc_name == null ||
      id_number == null
    ) {
      ToastAndroid.show('Silahkan lengkapi informasi anda', ToastAndroid.SHORT)
    } else {
      let educationLabel = getEducation.data.data.filter(e => e.id == education)
      let bankLabel = getBank.data.data.filter(e => e.id == bank_id)
			var temp = {}
			for(let status of statusData){
				if(marital_status == status.id){
					temp = status
					break
				}
			}
      data = {
        "education": {
          "id": education,
          "label": educationLabel[0].name
        },
        "marital_status": temp.name,
        "bank_id": {
          "id": bank_id,
          "label": bankLabel[0].name
        },
        "id_no": id_number,
        "acc_no": acc_no,
				"acc_name": acc_name,
        "height": height,
        "weight": weight
      }
      await AsyncStorage.setItem('informasi_02', JSON.stringify(data))

      if (props.route.params.reviewResume) {
				props.navigation.navigate('Resume', {screen : 'Review', params: {}, })
        // router.replace('/resume/review')
      }
			else if (props.route.params.editResume){
				postResume.setFetchBody({
					"id": getResume.data.data?.id,
					"marital_status": temp.name,
					"height": height,
					"weight": weight,
					"acc_no": acc_no,
					"acc_name": acc_name,
					"id_no": id_number,
					"bank_id": bank_id,
					"education_id": education
				})
        postResume.fetchData()
      }
			else {
				props.navigation.navigate('Resume', {screen : 'PengalamanKerja', params: {}, })
        // router.push('/resume/pengalamanKerja')
      }
    }
  }

  const handleEdit = async () => {
    const getAsync_informasi_02 = JSON.parse(await AsyncStorage.getItem('informasi_02'))
		var temp = {}
		for(let status of statusData){
			if(getAsync_informasi_02.marital_status == status.name){
				temp = status
				break
			}
		}

    setMarital_status(temp.id)
		setPreSelectedLabelMaritalStatus(temp.name)
    setHeight(getAsync_informasi_02.height)
    setWeight(getAsync_informasi_02.weight)
    setAcc_no(getAsync_informasi_02.acc_no)
		setAcc_name(getAsync_informasi_02.acc_name)
    setId_number(getAsync_informasi_02.id_no)
    setEducation(getAsync_informasi_02.education.id)
    setBank_id(getAsync_informasi_02.bank_id.id)
    setPreSelectedLabelEducation(getAsync_informasi_02.education.label)
    setPreSelectedLabelBank(getAsync_informasi_02.bank_id.label)
  }

  useEffect(() => {
    if(props.route.params.reviewResume)
			handleEdit()
  }, [props.route.params.reviewResume])

  useEffect(() => {
		if(id_number != null)
    	setId_number(id_number.substring(0, id_number.length > 16 ? 16 : id_number.length))
  }, [id_number, ])

  useEffect(() => {
    // console.log('Edu', getResume.data.data?.bank.id)
    // let getHeight = getResume.data.data?.height.toString()

		if(getResume.data.status != null){
			var temp = {}
			for(let status of statusData){
				if(getResume.data.data?.marital_status == status.id){
					temp = status
					break
				}
			}

    	setMarital_status(temp.id)
			setPreSelectedLabelMaritalStatus(temp.name)
    	setHeight(getResume.data.data?.height.toString())
    	setWeight(getResume.data.data?.weight.toString())
    	setAcc_no(getResume.data.data?.acc_no)
			setAcc_name(getResume.data.data?.acc_name)
    	setId_number(getResume.data.data?.id_no)
    	setEducation(getResume.data.data?.education.id)
    	setPreSelectedLabelEducation(getResume.data.data?.education.name)
    	setBank_id(getResume.data.data?.bank.id)
    	setPreSelectedLabelBank(getResume.data.data?.bank.name)
		}
  }, [getResume.data])

  useEffect(() => {
    if(postResume.data.status == 'success'){
			props.navigation.goBack()
			props.route.params.onRefresh()
		}
		else
			console.log(postResume.data.message)
			// router.replace('resume/review?editResume=true&refresh=true')
  }, [postResume.data])
  // useEffect(() => {
  //   console.log('EDucation', education)
  //   console.log('EDucation', preSelectedLabelEducation)
  // },[education, preSelectedLabelEducation])

  return (
    <View style={{ flex: 1, }}>
      {/* <Stack.Screen
        options={{
          header: () => null
        }}
      /> */}
      <View style={{ backgroundColor: 'white' }}>
        <Header backButton title={props.route.params.editResume ? 'Edit Resume' : 'Pengisian Resume'} navigation={props.navigation}/>
      </View>
			<HeaderResume numText='2' title="Informasi Anda"/>

      {
        (getBank.isLoading || getEducation.isLoading || getResume.isLoading) ?
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
            <ActivityIndicator size={'large'} color={COLORS.primary} />
          </View>
          :
          <View style={{ flex: 1, }}>
            <ScrollView style={{ backgroundColor: 'white', paddingHorizontal: SIZES.xLarge }}>
            	<TextField
              	containerStyle={{ marginTop: 8 }}
              	picker
              	pickerData={statusData}
              	label={'Status'}
              	placeholder={'Pilih Status'}
              	required
              	value={(v) => setMarital_status(v)}
              	preSelected={marital_status}
              	preSelectedLabel={preSelectedLabelMaritalStatus}
            	/>
            	<View style={{ flexDirection: 'row', }}>
              	<TextField
                	// useRef={heightRef}
                	containerStyle={{ flex: 1, marginRight: SIZES.medium / 2, }}
                	keyboardType={'numeric'}
                	label={'Tinggi Badan'}
                	placeholder={'0'}
                	required
                	rightLabelText={'CM'}
                	value={height}
                	onChangeText={(v) => setHeight(v)}
              	// error={heightError}
              	// errorMessage={'Tidak Boleh Kosong'}
              	// onBlur={() => checkHeight()}
              	/>
              	<TextField
                	// useRef={weightRef}
                	containerStyle={{ flex: 1, marginLeft: SIZES.medium / 2, }}
                	keyboardType={'numeric'}
                	label={'Berat Badan'}
                	placeholder={'0'}
                	required
                	rightLabelText={'KG'}
                	value={weight}
                	onChangeText={(v) => setWeight(v)}
              	// error={weightError}
              	// errorMessage={'Tidak Boleh Kosong'}
              	// onBlur={() => checkWeight()}
              	/>
            	</View>
            	<TextField
              	picker
              	pickerData={getEducation.data.data}
              	label={'Pendidikan Akhir'}
              	placeholder={'Pilih Pendidikan Akhir'}
              	required
              	value={(v) => setEducation(v)}
              	preSelected={education}
              	preSelectedLabel={preSelectedLabelEducation}
            	/>
            	<TextField
              	picker
              	pickerData={getBank.data.data}
              	label={'Bank'}
              	placeholder={'Pilih Bank'}
              	required
              	value={(v) => setBank_id(v)}
              	preSelected={bank_id}
              	preSelectedLabel={preSelectedLabelBank}
            	/>
            	<TextField
              	containerStyle={{ flex: 1 }}
              	keyboardType={'numeric'}
              	label={'No. Rekening'}
              	placeholder={'0000-0000-0000'}
              	onChangeText={(v) => setAcc_no(v)}
              	value={acc_no}
              	required
            	/>
							<TextField
								containerStyle={{ flex: 1 }}
								label={'Nama Rekening'}
								placeholder={'Test'}
								onChangeText={(v) => setAcc_name(v)}
								value={acc_name}
								required
							/>
            	<TextField
              	containerStyle={{ flex: 1 }}
              	keyboardType={'numeric'}
              	label={'No. KTP'}
              	placeholder={'Masukkan 16 digit Nomor KTP'}
              	onChangeText={(v) => setId_number(v)}
              	value={id_number}
              	required
            	/>
            </ScrollView>
            <View style={{ padding: 16, backgroundColor: COLORS.white }}>
              {/* <Button title={reviewResume ? 'Simpan' : 'Lanjut'} style={{ height: 30 }} onPress={() => {reviewResume ? router.back() : router.push('resume/pengalamanKerja') }} /> */}
              {
								postResume.isLoading ?
                	<ActivityIndicator size={'large'} color={COLORS.primary} />
                :
                	<Button title={props.route.params.reviewResume ? 'Simpan' : props.route.params.editResume ? 'Simpan' : 'Lanjut'} style={{ height: 30 }} onPress={handleNextButton} />
              }
            </View>
          </View>
      }
    </View>
  )
}

const styles = StyleSheet.create({
  numBox: {
    ...FONTSTYLES.sBold16_secondary,
    width: 35,
    height: 35,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray
  }
})