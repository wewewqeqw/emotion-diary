import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Viewer from '../components/Viewer'
import useDiary from '../hooks/useDiary'
import { getStringDate } from '../util/getStringDate'
import useTitle from '../hooks/useTitle'

const Diary = () => {
    const { id } = useParams()
    const nav = useNavigate()
    const curDiaryItem = useDiary(id)

    useTitle(
        curDiaryItem?.title
            ? `${curDiaryItem.title} - 감상 기록 보기`
            : `${id}번 감상 기록 보기`
    )

    if (!curDiaryItem) {
        return <div>불러오는 중....</div>
    }

    const { createdDate, category, title: workTitle, rating, content } = curDiaryItem
    const headerTitle = `${getStringDate(new Date(createdDate))} 감상`

    return (
        <div>
            <Header
                leftChild={<Button text={"< 뒤로가기"} onClick={() => nav(-1)} />}
                rightChild={
                    <Button
                        text={"수정하기"}
                        type="POSITIVE"
                        onClick={() => nav(`/edit/${id}`)}
                    />
                }
                title={headerTitle}
            />
            <Viewer
                category={category}
                title={workTitle}
                rating={rating}
                content={content}
            />
        </div>
    )
}

export default Diary