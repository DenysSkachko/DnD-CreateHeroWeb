'use client'

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'

export type Stats = {
  id: number
  hero_id: number
  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
  proficiency_bonus: number
}

export const useStats = (hero_id: number) => {
  return useQuery({
    queryKey: ['stats', hero_id],
    queryFn: async (): Promise<Stats | null> => {
      if (!hero_id) return null
      const { data, error } = await supabase
        .from('stats')
        .select('*')
        .eq('hero_id', hero_id)
        .single()
      if (error) throw error
      return data as Stats
    },
    enabled: !!hero_id,
  })
}

export const useCreateStats = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (newStats: Omit<Stats, 'id'>) => {
      const { data, error } = await supabase
        .from('stats')
        .insert([newStats])
        .select()
        .single()
      if (error) throw error
      return data as Stats
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['stats', data.hero_id] })
    },
  })
}
