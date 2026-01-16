'use server'

import { supabase } from '@/lib/storage'
import { v4 as uuidv4 } from 'uuid'

export async function uploadImage(formData: FormData, folder: string = 'uploads') {
  const file = formData.get('file') as File
  if (!file) {
    return { success: false, message: 'No file provided' }
  }

  const fileExt = file.name.split('.').pop()
  const fileName = `${folder}/${uuidv4()}.${fileExt}`

  try {
    const { data, error } = await supabase.storage
      .from('chickens')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) {
      console.error('Upload Error:', error)
      return { success: false, message: error.message }
    }

    const { data: publicUrlData } = supabase.storage
      .from('chickens')
      .getPublicUrl(fileName)

    return {
      success: true,
      message: 'Upload successful',
      url: publicUrlData.publicUrl,
      path: fileName,
    }
  } catch (error) {
    console.error('Server Action Error:', error)
    return { success: false, message: 'Internal Server Error' }
  }
}

export async function deleteFiles(paths: string[]) {
  if (!paths.length) return { success: true }
  
  try {
    const { data, error } = await supabase.storage
      .from('chickens')
      .remove(paths)

    if (error) {
      console.error('Delete Error:', error)
      return { success: false, message: error.message }
    }

    return { success: true, message: 'Files deleted' }
  } catch (error) {
    console.error('Server Action Error:', error)
    return { success: false, message: 'Internal Server Error' }
  }
}
