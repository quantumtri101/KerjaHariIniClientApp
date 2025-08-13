import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native'
import React from 'react'
import { Card, Skeleton } from '../../../components';
import { COLORS, FONTSTYLES, SIZES } from '../../../constants';
// import { useRouter } from 'expo-router';
import useFetch from '../../../hook/useFetch';

const data = [
  'Pria',
  'Pria',
  'Pria',
  'Pria',
];

export default function TawaranPekerjaan(props) {
  // const router = useRouter()
  const getRecommendation = useFetch('GET', 'jobs?api_type=offering&is_live_app=1&is_approve=1', {})

  return <FlatList
    ListHeaderComponent={<Text style={styles.title}>{getRecommendation.data.recordsFiltered} Tawaran Pekerjaan</Text>}
    ListFooterComponent={() => <View style={{ height: SIZES.medium }} />}
    ItemSeparatorComponent={() => <View style={{ height: SIZES.medium }} />}
    refreshControl={<RefreshControl refreshing={getRecommendation.isLoading} onRefresh={() => getRecommendation.refetch()} />}
    ListEmptyComponent={() => <Text style={styles.empty}>Belum ada tawaran pekerjaan untuk anda saat ini</Text>}
    // data={getRecommendation.isLoading ? [{}] : getRecommendation.data.data}
    data={getRecommendation.isLoading ? [{}] : getRecommendation.data.data}
    // renderItem={({item, index}) => <Card.Jobs data={item}/>}
    renderItem={({ item, index }) =>
      getRecommendation.isLoading ?
        <Skeleton negWidth={SIZES.medium*2} height={157} borderRadius={8} style={{ marginHorizontal: 16 }} />
        :
        <Card.Jobs data={item} key={index} from={'rekomendasi'}/>
    }
    style={{ flex: 1, backgroundColor: COLORS.white }}
  />;
}

const styles = StyleSheet.create({
  title: {
    ...FONTSTYLES.topTabBar_Active,
    paddingHorizontal: SIZES.medium,
    paddingTop: SIZES.medium,
    paddingBottom: SIZES.xSmall
  },
  empty: {
    ...FONTSTYLES.p_black_12,
    paddingHorizontal: SIZES.medium
  }
})