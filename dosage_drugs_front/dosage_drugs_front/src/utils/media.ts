import defaultImage from '../assets/image.png'
import defaultVideo from '../assets/video.mp4'

export { defaultImage, defaultVideo }

const toUrl = (value: string) =>
  value.startsWith('http') ? value : `/minio/media/${encodeURIComponent(value)}`

export const getImage = (value?: string | null) => (value ? toUrl(value) : defaultImage)
export const getVideo = (value?: string | null) => (value ? toUrl(value) : defaultVideo)
