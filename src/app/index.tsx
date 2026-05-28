import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import Header from '@/components/Header'

import Colors from '@/constants/colors'
import { FilterOptions, Task, TASKS } from '@/constants/tasks'
import Dateselector from '@/components/Dateselector'
import Filtertab from '@/components/Filtertab'
import TaskCard from '@/components/TaskCard'

const Index = () => {
  const insets=useSafeAreaInsets()
  const [activeAll,setActiveAll]=useState<FilterOptions>("All")
  const filterdata=activeAll==="All"?TASKS:TASKS.filter((v)=>v.status===activeAll)
  return (
    <View style={[styles.container,{paddingTop:insets.top}]}>
      <StatusBar style="light"/>
     <FlatList
     data={filterdata}
     keyExtractor={(item)=>item.id
     }
     renderItem={({item})=>
    
    <TaskCard task={item}/>}
     ListHeaderComponent={
      <>
      {/* header */}
      <Header/>
      {/* dateselector */}
      <Dateselector/>
      {/* filtertabs */}
      <Filtertab selected={activeAll} onSelected={setActiveAll}/>
      </>
     }
     contentContainerStyle={styles.list}
     showsVerticalScrollIndicator={false}
     />
    </View>
  )
}

export default Index

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:Colors.background
  },
  list:{

  }

})