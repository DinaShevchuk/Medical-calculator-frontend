import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DRUGS_MOCK } from '../data/mock'
import type { Drug } from '../data/mock'
import { defaultImage, defaultVideo, getVideo } from '../utils/media'

interface SlideProps {
  drug: Drug
  onNext: () => void
}

function FeedSlide({ drug, onNext }: SlideProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="feed-page">
      <div
        className="image-wrapper-big"
        style={{ backgroundImage: `url(${defaultImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <video
          src={getVideo(drug.video_key)}
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => { e.currentTarget.src = defaultVideo }}
        />

        <div className="top-right-info">
          <div className="likes-badge">
            <img src="/icons/like-not-activate.png" alt="Лайки" className="heart-icon-big" />
            <span className="likes-count-big">{drug.like_count}</span>
          </div>
          <div className="info-pill">Доза: {drug.adult_dose} мг/кг</div>
          <div className="info-pill">Концентрация: {drug.concentration}%</div>
        </div>

        <div className="card-info-big">
          <div className="main-info">
            <span className="card-title-big">{drug.title}</span>
          </div>
          <div className="description-block">
            <input
              type="checkbox"
              id="descToggle"
              className="desc-toggle-input"
              checked={expanded}
              onChange={() => setExpanded((v) => !v)}
            />
            <p className="description-text">{drug.description}</p>
            <label htmlFor="descToggle" className="more-btn"></label>
          </div>
        </div>

        <button type="button" className="next-btn" onClick={onNext}>
          <img src="/icons/next.png" alt="Следующий" className="travel-icon-big" />
        </button>
      </div>
    </div>
  )
}

export default function FeedPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const index = Math.max(0, DRUGS_MOCK.findIndex((d) =>
    String(d.id) === id))
  const drug = DRUGS_MOCK[index]

  const handleNext = () => {
    const next = DRUGS_MOCK[(index + 1) % DRUGS_MOCK.length]
    navigate(`/feed/${next.id}`)
  }

  return <FeedSlide key={drug.id} drug={drug} onNext={handleNext} />
}
