import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import type { Drug } from '../data/mock'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearError, createDrug, fetchDraft, publishDrug } from '../store/slices/drugsSlice'
import { defaultImage, defaultVideo, getImage, getVideo } from '../utils/media'

function CreateStep() {
  const dispatch = useAppDispatch()
  const [title, setTitle] = useState('')
  const [image, setImage] = useState<File | undefined>()
  const [video, setVideo] = useState<File | undefined>()
  const [imageUrl, setImageUrl] = useState(defaultImage)
  const [videoUrl, setVideoUrl] = useState(defaultVideo)

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    setImage(f)
    setImageUrl(f ? URL.createObjectURL(f) : defaultImage)
  }
  const handleVideo = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    setVideo(f)
    setVideoUrl(f ? URL.createObjectURL(f) : defaultVideo)
  }
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    dispatch(createDrug({ title: title.trim(), image, video }))
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Название</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Фото</label>
        <input className="form-group-file" type="file" accept="image/*" onChange={handleImage} />
      </div>
      <div className="file-preview">
        <img src={imageUrl} alt="Фото" />
      </div>
      <div className="form-group">
        <label>Видео</label>
        <input className="form-group-file" type="file" accept="video/*" onChange={handleVideo} />
      </div>
      <div className="file-preview">
        <video key={videoUrl} src={videoUrl} autoPlay muted loop playsInline />
      </div>
      <div className="form-actions center">
        <button type="submit" className="save-btn">Далее</button>
      </div>
    </form>
  )
}

function PublishStep({ draft }: { draft: Drug }) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [title, setTitle] = useState(draft.title)
  const [dose, setDose] = useState(draft.adult_dose ? String(draft.adult_dose) : '')
  const [conc, setConc] = useState(String(draft.concentration || 100))
  const [desc, setDesc] = useState(draft.description)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const d = await dispatch(
        publishDrug({
          id: draft.id,
          title: title.trim(),
          adult_dose: Number(dose),
          concentration_percent: Number(conc),
          description: desc,
        }),
      ).unwrap()
      navigate(`/feed/${d.id}`)
    } catch {
      // текст ошибки уже в Redux (drugs.error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Название</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="media-preview-row">
        <div className="media-preview-item">
          <img src={getImage(draft.image_key)} alt="Фото" onError={(e) => { e.currentTarget.src = defaultImage }} />
        </div>
        <div className="media-preview-item">
          <video src={getVideo(draft.video_key)} autoPlay muted loop playsInline />
        </div>
      </div>
      <div className="form-group">
        <label>Доза</label>
        <label style={{ fontSize: 13 }}>(взрослого)</label>
        <input type="number" min={1} value={dose} onChange={(e) => setDose(e.target.value)} required />
        <label>мг/кг</label>
      </div>
      <div className="form-group">
        <label>Концентрация</label>
        <input className="NoBorder" type="number" step="0.1" min={0} value={conc} onChange={(e) => setConc(e.target.value)} />
        <label>%</label>
      </div>
      <div className="form-group DescriptionText">
        <label>Дополнительная информация</label>
        <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
      </div>
      <div className="form-actions">
        <button type="submit" className="save-btn">Опубликовать</button>
      </div>
    </form>
  )
}

export default function AddPage() {
  const dispatch = useAppDispatch()
  const isAuth = useAppSelector((s) => s.auth.isAuth)
  const draft = useAppSelector((s) => s.drugs.draft)
  const error = useAppSelector((s) => s.drugs.error)

  useEffect(() => {
    dispatch(clearError())
    if (isAuth) dispatch(fetchDraft())
  }, [dispatch, isAuth])

  if (!isAuth) return <Navigate to="/login" replace />

  return (
    <>
      <div className="card-head">
        <label>Новый препарат</label>
      </div>
      <div className="add-page">
        {error && <div className="error-message">{error}</div>}
        {draft ? <PublishStep key={draft.id} draft={draft} /> : <CreateStep />}
      </div>
    </>
  )
}
