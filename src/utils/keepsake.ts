import { cardFields, story, type CardDetails } from '../config/personalization'

const formatSince = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Tokyo', month: 'long', day: 'numeric', year: 'numeric',
})

export function japanDate(date: Date) {
  return formatSince.format(date)
}

function loadPhoto(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function box(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath()
  context.roundRect(x, y, width, height, radius)
}

export async function saveKeepsake(card: CardDetails, since?: string) {
  const photo = await loadPhoto(story.photos[2].src)
  await Promise.all([
    document.fonts.load('600 53px "Cormorant Garamond Variable"'),
    document.fonts.load('700 25px "Nunito Sans Variable"'),
  ])
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 1420
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')

  const background = context.createLinearGradient(0, 0, 900, 1420)
  background.addColorStop(0, '#ffeaf2')
  background.addColorStop(0.45, '#fffaf7')
  background.addColorStop(1, '#f2bdd0')
  context.fillStyle = background
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.strokeStyle = '#c3839c'
  context.lineWidth = 2
  box(context, 32, 32, 836, 1356, 42)
  context.stroke()
  box(context, 49, 49, 802, 1322, 35)
  context.stroke()

  context.textAlign = 'center'
  context.fillStyle = '#a84d74'
  context.font = '42px Georgia, serif'
  context.fillText('♡', 450, 111)
  context.fillStyle = '#633748'
  context.font = '600 53px "Cormorant Garamond Variable", Georgia, serif'
  context.fillText(card.title, 450, 182, 700)

  const frameX = 70
  const frameY = 215
  const frameWidth = 760
  const frameHeight = 760
  const scale = Math.max(frameWidth / photo.naturalWidth, frameHeight / photo.naturalHeight)
  const photoWidth = photo.naturalWidth * scale
  const photoHeight = photo.naturalHeight * scale
  context.save()
  box(context, frameX, frameY, frameWidth, frameHeight, 34)
  context.clip()
  context.imageSmoothingQuality = 'high'
  context.drawImage(photo, frameX + (frameWidth - photoWidth) / 2, frameY + (frameHeight - photoHeight) / 2, photoWidth, photoHeight)
  context.restore()
  context.strokeStyle = '#d995af'
  box(context, frameX, frameY, frameWidth, frameHeight, 34)
  context.stroke()

  cardFields(card, since).forEach(([label, value], index) => {
    const x = index % 2 === 0 ? 275 : 625
    const y = 1030 + Math.floor(index / 2) * 101
    context.fillStyle = '#8c4964'
    context.font = '700 20px "Nunito Sans Variable", sans-serif'
    context.fillText(label.toUpperCase(), x, y)
    context.fillStyle = '#633748'
    context.font = '700 25px "Nunito Sans Variable", sans-serif'
    context.fillText(value, x, y + 36, 300)
  })

  context.fillStyle = '#a84d74'
  context.font = '32px Georgia, serif'
  context.fillText('♡', 450, 1345)

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error('PNG generation failed')), 'image/png')
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'my-favorite-girl-keepsake.png'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 3000)
}
