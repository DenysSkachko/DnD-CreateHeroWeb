import { supabase } from '@/lib/supabaseClient'

export const uploadAvatar = async (file: File, user_id: string) => {
  try {
    console.log('uploadAvatar called with file:', file)

    const fileExt = file.name.split('.').pop()
    const fileName = `${crypto.randomUUID()}.${fileExt}`
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
    const filePath = `${user_id}-${Date.now()}-${fileName}`

    console.log('Normalized file path:', filePath)

    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(filePath, file)

    if (error) {
      console.error('Storage upload error:', error)
      return null
    }

    const publicUrl = supabase.storage.from('avatars').getPublicUrl(filePath).data.publicUrl
    console.log('Public URL:', publicUrl)
    return publicUrl
  } catch (err) {
    console.error('Unexpected upload error:', err)
    return null
  }
}
