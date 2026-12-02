import { publicAsset } from '../config'
import { Link } from 'react-router-dom'
import type { Drug } from '../data/mock'
import { defaultImage, getImage } from '../utils/media'

interface Props {
  drug: Drug
  canDelete: boolean
  onDelete: (id: number) => void
}

export default function DrugCard({ drug, canDelete, onDelete }: Props) {
  return (
    <div className="grid-item">
      <div
        className="image-wrapper"
        style={{ backgroundImage: `url(${defaultImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <Link to={`/feed/${drug.id}`}>
          <img
            src={getImage(drug.image_key)}
            alt={drug.title}
            onError={(e) => { e.currentTarget.src = defaultImage }}
          />
          <div className="likes-badge">
            <img
              src={drug.is_liked ? publicAsset('icons/like-activate.png') : publicAsset('icons/like-not-activate.png')}
              alt="Лайки"
              className="heart-icon"
            />
            <span className="likes-count">{drug.like_count}</span>
          </div>
          <div className="card-info">
            <span className="card-title">{drug.title}</span>
            <span> Доза: {drug.adult_dose} мг/кг </span>
            <span> Концентрация: {drug.concentration} % </span>
          </div>
        </Link>

        {canDelete && drug.is_mine && (
          <form
            className="delete-form"
            onSubmit={(e) => { e.preventDefault(); onDelete(drug.id) }}
          >
            <button type="submit" className="delete-btn" title="Удалить">
              <img src={publicAsset('icons/delete.png')} alt="Удалить" className="delete-icon" />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
