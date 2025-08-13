import React, {useEffect, } from 'react'
// import { Stack, useRouter } from 'expo-router'
import { StartFinish } from '../../components'
import { svg_formSuccess } from '../../assets'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function FormRekomendasiFinish(props) {
  // const router = useRouter()
  const title = 'Terima Kasih\natas pilihan anda'
  const subtitle = 'Anda akan mendapatkan rekomendasi\npekerjaan sesuai pilihan Anda.'

  const handleNext = async() => {
		props.navigation.replace('Resume', {screen : 'Start', params: {}, })
    // router.push('/resume/start')
  }

	useEffect(() => {
		AsyncStorage.removeItem('lastRequirementPage')
	}, [])

  return (
    <>
      <StartFinish
        svg={svg_formSuccess}
        title={title}
        subtitle={subtitle}
        buttonTitle={'Lanjut'}
        onPress={() => handleNext()}
      />
    </>
  )
}