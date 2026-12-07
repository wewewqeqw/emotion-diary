import React, { useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import { useNavigate } from 'react-router-dom'

const RATING_LIST = [1, 2, 3, 4, 5]

// Date 객체를 input[type="date"]용 'YYYY-MM-DD' 문자열로 변환
const getStringedDate = (targetDate) => {
  const date = targetDate instanceof Date ? targetDate : new Date(targetDate)
  if (Number.isNaN(date.getTime())) return ''

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const Editor = ({ initData, onSubmit }) => {
  const nav = useNavigate()
  const [input, setInput] = useState({
    createdDate: new Date(),
    title: '',
    rating: 5,
    content: '',
  })

  useEffect(() => {
    if (initData) {
      setInput({
        createdDate: initData.createdDate ? new Date(initData.createdDate) : new Date(),
        title: initData.title || '',
        rating: Number(initData.rating) || 5,
        content: initData.content || '',
      })
    }
  }, [initData])

  const onChangeInput = (e) => {
    const { name } = e.target
    let { value } = e.target

    if (name === 'createdDate') {
      value = new Date(value)
    } else if (name === 'rating') {
      value = Number(value)
    }

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const onSubmitButtonClick = () => {
    if (!input.title.trim()) {
      alert('작품 제목을 입력해 주세요.')
      return
    }
    onSubmit({
      ...input,
      title: input.title.trim(),
    })
  }

  return (
    <div className='Editor'>
      <section className="date-section">
        <h4>감상 날짜</h4>
        <input
          type="date"
          name='createdDate'
          value={getStringedDate(input.createdDate)}
          onChange={onChangeInput}
        />
      </section>

      <section className="title-section">
        <h4>작품 제목</h4>
        <input
          type="text"
          name='title'
          placeholder='책 제목 또는 영화 제목을 입력하세요'
          value={input.title}
          onChange={onChangeInput}
        />
      </section>

      <section className="rating-section">
        <h4>별점 ({input.rating}점)</h4>
        <div className="option-group">
          {RATING_LIST.map((score) => (
            <button
              key={score}
              type="button"
              className={`rating-btn ${score <= input.rating ? 'is-active' : ''}`}
              onClick={() =>
                onChangeInput({
                  target: { name: 'rating', value: score },
                })
              }
            >
              {'⭐'.repeat(score)} ({score}점)
            </button>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h4>감상평</h4>
        <textarea
          name='content'
          placeholder='인상 깊었던 장면이나 구절, 생각을 적어보세요'
          value={input.content}
          onChange={onChangeInput}
        />
      </section>

      <section className="button-section">
        <Button text="취소하기" onClick={() => nav(-1)} />
        <Button text="작성완료" type="POSITIVE" onClick={onSubmitButtonClick} />
      </section>
    </div>
  )
}

export default Editor