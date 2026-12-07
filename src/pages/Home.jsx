import React, { useState, useContext, useMemo } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import DiaryList from '../components/DiaryList'
import { DiaryStateContext } from '../App'
import useTitle from '../hooks/useTitle'

const Home = () => {
  const [pivotDate, setPivotDate] = useState(new Date())
  const data = useContext(DiaryStateContext)

  useTitle('독서 · 영화 감상 기록장')

  const onIncrementMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1)
    )
  }

  const onDecrementMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1)
    )
  }

  const monthlyData = useMemo(() => {
    const beginTime = new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth(),
      1, 0, 0, 0
    ).getTime()

    const endTime = new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth() + 1,
      0, 23, 59, 59
    ).getTime()

    return (data || []).filter((item) => {
      const targetTime = Number(item.createdDate)
      return beginTime <= targetTime && targetTime <= endTime
    })
  }, [pivotDate, data])

  return (
    <div>
      <Header
        leftChild={<Button text="<" onClick={onDecrementMonth} />}
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        rightChild={<Button text=">" onClick={onIncrementMonth} />}
      />

      <DiaryList data={monthlyData} />
    </div>
  )
}

export default Home