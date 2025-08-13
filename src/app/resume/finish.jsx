import React, {useEffect, } from 'react'
// import { Stack, useRouter } from 'expo-router'
import { StartFinish } from '../../components'
import { svg_resumeSuccess } from '../../assets'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function ResumeFinish(props) {
  // const router = useRouter()
  const title = 'Resume anda telah tersimpan'
  const subtitle = 'Resume akan dikirimkan saat Anda melakukan lamaran Pekerjaan.'

  const handleNext = async() => {
		props.navigation.replace('Quiz', {screen : 'Start', params: {}, })
    // router.push('/quiz/start')
  }

	useEffect(() => {
		AsyncStorage.removeItem('lastResumePage')
	}, [])

  return (
    <>
      {/* <Stack.Screen options={{header: () => null}} /> */}
      <StartFinish
        svg={svg_resumeSuccess}
        title={title}
        subtitle={subtitle}
        buttonTitle={'Lanjut'}
        onPress={() => handleNext()}
      />
    </>
  )
}