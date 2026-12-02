import { publicAsset } from '../config'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Drug } from '../data/mock'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchFeedDrug, likeDrug } from '../store/slices/drugsSlice'
import { defaultImage, defaultVideo, getVideo } from '../utils/media'

interface SlideProps {
  drug: Drug
  isAuth: boolean
  onNext: () => void
  onLike: () => void
}

function FeedSlide({ drug, isAuth, onNext, onLike }: SlideProps) {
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
          <div
            className="likes-badge"
            style={{ cursor: isAuth ? 'pointer' : 'default' }}
            onClick={isAuth ? onLike : undefined}
          >
            <img
              src={drug.is_liked ? publicAsset('icons/like-activate.png') : publicAsset('icons/like-not-activate.png')}
              alt="Лайки"
              className="heart-icon-big"
            />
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
          <img src={publicAsset('icons/next.png')} alt="Следующий" className="travel-icon-big" />
        </button>
      </div>
    </div>
  )
}

export default function FeedPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const drug = useAppSelector((s) => s.drugs.feed)
  const isAuth = useAppSelector((s) => s.auth.isAuth)
  const error = useAppSelector((s) => s.drugs.error)

  useEffect(() => {
    dispatch(fetchFeedDrug({ id: id ? Number(id) : undefined }))
  }, [dispatch, id, isAuth])

  const handleNext = async () => {
    if (!drug) return
    try {
      const next = await dispatch(fetchFeedDrug({ id: drug.id, next: true })).unwrap()
      navigate(`/feed/${next.id}`)
    } catch {
      // текст ошибки уже в Redux (drugs.error)
    }
  }

  const handleLike = () => {
    if (drug) dispatch(likeDrug({ id: drug.id, value: drug.is_liked ? 0 : 1 }))
  }

  if (!drug) return <div className="error-message">{error ?? ''}</div>

  return <FeedSlide key={drug.id} drug={drug} isAuth={isAuth} onNext={handleNext} onLike={handleLike} />
}
