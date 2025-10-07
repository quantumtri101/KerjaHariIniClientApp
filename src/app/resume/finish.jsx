import React, {useEffect, } from 'react'
import { StartFinish } from '../../components'
import { svg_resumeSuccess } from '../../assets'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function ResumeFinish(props) {
  const title = 'Resume anda telah tersimpan'
  const subtitle = 'Resume akan dikirimkan saat Anda melakukan lamaran Pekerjaan.'

  const handleNext = async() => {
		props.navigation.replace('Quiz', {screen : 'Start', params: {}, })
  }

	useEffect(() => {
		AsyncStorage.removeItem('lastResumePage')
	}, [])

  return (
    <>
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