'use client'

import Image from 'next/image'
import { useRef, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { uploadTaskImages } from '@/lib/tasks/api'
import { imageAccept, maxImagesPerTask, taskImagesSchema, type Task } from '@/lib/tasks/schema'

export function TaskImages({ task }: { task: Task }) {
  const queryClient = useQueryClient()
  const fileInput = useRef<HTMLInputElement>(null)
  const remainingImageSlots = maxImagesPerTask - task.images.length

  async function addSelectedImages(images: File[]) {
    const imageCheck = taskImagesSchema.safeParse(images)
    if (!imageCheck.success) throw new Error(imageCheck.error.issues[0].message)
    if (images.length > remainingImageSlots) {
      throw new Error(`A task can have at most ${maxImagesPerTask} images.`)
    }

    await uploadTaskImages(task.id, imageCheck.data)
  }

  const uploadImagesRequest = useMutation({
    mutationFn: addSelectedImages,
    onSuccess: () => {
      if (fileInput.current) fileInput.current.value = ''
      return queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })

  function submitImageUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const selectedImages = Array.from(fileInput.current?.files ?? [])
    uploadImagesRequest.mutate(selectedImages)
  }

  return (
    <section className="grid gap-3 border-t pt-4" aria-label="Task images">
      <h3 className="text-sm font-semibold">Images ({task.images.length} / {maxImagesPerTask})</h3>
      {task.images.length === 0 && <p className="text-sm text-muted-foreground">No images attached.</p>}
      {task.images.length > 0 && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {task.images.map((image, index) => (
            <li key={image.id} className="rounded-md border p-2">
              <a href={image.url} target="_blank" rel="noreferrer" aria-label={`Open image ${index + 1}`} className="relative block h-24">
                <Image src={image.url} alt={`Task image ${index + 1}`} fill unoptimized className="rounded-sm bg-muted object-contain" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {remainingImageSlots > 0 && (
        <form className="grid gap-2" onSubmit={submitImageUpload}>
          <label htmlFor="more-task-images" className="text-sm">Add up to {Math.min(remainingImageSlots, 5)} images</label>
          <Input id="more-task-images" type="file" accept={imageAccept} multiple ref={fileInput} disabled={uploadImagesRequest.isPending} />
          <Button type="submit" variant="outline" className="justify-self-start" disabled={uploadImagesRequest.isPending}>
            {uploadImagesRequest.isPending ? 'Uploading…' : 'Upload images'}
          </Button>
        </form>
      )}
      {uploadImagesRequest.isError && <p className="error" role="alert">{uploadImagesRequest.error.message}</p>}
    </section>
  )
}
