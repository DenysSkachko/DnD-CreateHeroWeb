'use client'

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useAccount } from '@/context/AccountContext'

export type Hero = {
  id: number
  user_id: string
  name: string
  heroclass: string
  subclass?: string
  race: string
  level: string
}

export const useHeroes = () => {
  const { user } = useAccount()

  return useQuery({
    queryKey: ['heroes', user?.id],
    queryFn: async (): Promise<Hero[]> => {
      if (!user) throw new Error('Нет пользователя')

      const { data, error } = await supabase.from('hero').select('*').eq('user_id', user.id)

      if (error) throw error
      return data as Hero[]
    },
    enabled: !!user,
  })
}

export const useCreateHero = () => {
  const { user } = useAccount()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (newHero: Omit<Hero, 'id' | 'user_id'>) => {
      if (!user) throw new Error('Нет пользователя')

      const { data, error } = await supabase
        .from('hero')
        .insert([{ ...newHero, user_id: user.id }])
        .select()
        .single()

      if (error) throw error
      return data as Hero
    },
    onSuccess: hero => {
      queryClient.invalidateQueries({ queryKey: ['heroes', hero.user_id] })
    },
  })
}
