import defaultImage from '../assets/image.png'
import defaultVideo from '../assets/video.mp4'

export { defaultImage, defaultVideo }

export const getImage = (value?: string | null) =>
    value || defaultImage

export const getVideo = (value?: string | null) =>
    value || defaultVideo
