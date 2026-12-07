import React from 'react'
import './Viewer.css'

const Viewer = ({ category = 'book', title = '', rating = 0, content = '' }) => {
    const isBook = category === 'book'
    const safeRating = Math.min(5, Math.max(0, Number(rating) || 0))
    const stars = '⭐'.repeat(safeRating) || '☆'

    return (
        <div className='Viewer'>
            <section className="viewer-info-section">
                <h4>작품 정보</h4>
                <div className={`info-card category-${category}`}>
                    <span className="category-badge">
                        {isBook ? '📚 독서' : '🎬 영화'}
                    </span>
                    <div className="work-title">
                        {title || '제목 없음'}
                    </div>
                    <div className="work-rating" aria-label={`별점 ${safeRating}점`}>
                        {stars} <span className="rating-number">({safeRating}점)</span>
                    </div>
                </div>
            </section>

            <section className="content-section">
                <h4>감상평</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer