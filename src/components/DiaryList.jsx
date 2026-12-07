import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import './DiaryList.css'
import DiaryItem from './DiaryItem'
import Button from './Button'

const DiaryList = ({ data = [] }) => {
    const nav = useNavigate()
    const [sortType, setSortType] = useState('latest')
    const [search, setSearch] = useState('')

    const onChangeSearch = (e) => {
        setSearch(e.target.value)
    }

    const onChangeSortType = (e) => {
        setSortType(e.target.value)
    }

    const sortData = useMemo(() => {
        const trimmedSearch = search.trim().toLowerCase()

        const searchedData = trimmedSearch === ''
            ? data
            : data.filter((item) =>
                item.title?.toLowerCase().includes(trimmedSearch) ||
                item.content?.toLowerCase().includes(trimmedSearch)
            )

        return [...searchedData].sort((a, b) => {
            if (sortType === 'oldest') {
                return Number(a.createdDate) - Number(b.createdDate)
            }
            return Number(b.createdDate) - Number(a.createdDate)
        })
    }, [data, search, sortType])

    return (
        <div className='DiaryList'>
            <div className="menu-bar">
                <select value={sortType} onChange={onChangeSortType}>
                    <option value="latest">최신순</option>
                    <option value="oldest">오래된순</option>
                </select>

                <Button text="새 감상 쓰기" type="POSITIVE" onClick={() => nav('/new')} />
            </div>

            <input
                type="text"
                className='search'
                placeholder='작품 제목 또는 감상내용 검색'
                value={search}
                onChange={onChangeSearch}
            />

            <div className="list-wrapper">
                {sortData.length > 0 ? (
                    sortData.map((item) => (
                        <DiaryItem key={item.id} {...item} />
                    ))
                ) : (
                    <p className="empty-message">표시할 감상 기록이 없습니다.</p>
                )}
            </div>
        </div>
    )
}

export default DiaryList