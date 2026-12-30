import { ImagePlus, Star, Trash2 } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { compressImage } from '@/shared/lib/image'
import styles from './PhotoPicker.module.css'

interface PhotoPickerProps {
  /** A primeira foto é a capa. */
  images: string[]
  label?: string
  max?: number
  onChange: (images: string[]) => void
}

export function PhotoPicker({
  images,
  label = 'Fotos do produto',
  max = 6,
  onChange,
}: PhotoPickerProps) {
  const [error, setError] = useState<string>()
  const [isProcessing, setIsProcessing] = useState(false)
  const remaining = max - images.length

  const handleFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const files = [...(input.files ?? [])]
    setError(files.length > remaining ? `Limite de fotos: ${max}.` : undefined)
    setIsProcessing(true)
    try {
      const added = await Promise.all(files.slice(0, remaining).map((file) => compressImage(file)))
      onChange([...new Set([...images, ...added])])
    } catch {
      setError('Não foi possível ler a foto. Use JPG, PNG ou WebP.')
    } finally {
      setIsProcessing(false)
      input.value = ''
    }
  }

  const makeCover = (image: string) =>
    onChange([image, ...images.filter((current) => current !== image)])

  return (
    <section className={styles.picker} aria-label={label}>
      {images.length > 0 && (
        <ul className={styles.photos}>
          {images.map((image, index) => (
            <li key={image}>
              <img src={image} alt={`Foto ${index + 1}`} />
              <div className={styles.tools}>
                {index === 0 ? (
                  <span>{max > 1 && 'Capa'}</span>
                ) : (
                  <button
                    type="button"
                    aria-label={`Usar foto ${index + 1} como capa`}
                    onClick={() => makeCover(image)}
                  >
                    <Star size={18} aria-hidden />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`Remover foto ${index + 1}`}
                  onClick={() => onChange(images.filter((current) => current !== image))}
                >
                  <Trash2 size={18} aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {remaining > 0 && (
        <label className={styles.upload}>
          <ImagePlus size={30} strokeWidth={1.5} aria-hidden />
          <span>{isProcessing ? 'Preparando foto' : 'Adicionar foto'}</span>
          <input
            type="file"
            accept="image/*"
            multiple={max > 1}
            disabled={isProcessing}
            onChange={(event) => void handleFiles(event)}
          />
        </label>
      )}
      {max > 1 && (
        <p className={styles.hint}>
          Até {max} fotos. A capa aparece na vitrine; use a estrela para trocar.
        </p>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </section>
  )
}
