import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { DiaryDispatchContext } from '../App'
import useDiary from '../hooks/useDiary'
import useTitle from '../hooks/useTitle'

const Edit = () => {
  const { onDelete, onUpdate } = useContext(DiaryDispatchContext)
  const { id } = useParams()
  const nav = useNavigate()

  const curDiaryItem = useDiary(id)

  useTitle(
    curDiaryItem?.title
      ? `${curDiaryItem.title} - 감상 수정하기`
      : `${id}번 감상 수정하기`
  )

  const onClickDelete = () => {
    if (window.confirm('감상 기록을 정말 삭제할까요?')) {
      onDelete(id)
      nav('/', { replace: true })
    }
  }

  const onSubmit = (input) => {
    if (window.confirm('감상 기록을 정말 수정할까요?')) {
      onUpdate(
        id,
        input.createdDate.getTime(),
        input.category,
        input.title,
        input.rating,
        input.content
      )
      nav('/', { replace: true })
    }
  }

  return (
    <div>
      <Header
        title="감상 수정하기"
        leftChild={<Button onClick={() => nav(-1)} text="< 뒤로가기" />}
        rightChild={
          <Button onClick={onClickDelete} text="삭제하기" type="NEGATIVE" />
        }
      />
      <Editor initData={curDiaryItem} onSubmit={onSubmit} />
    </div>
  )
}

export default Edit