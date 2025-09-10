import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/lib/supabaseClient"

export interface Hero {
  id: string
  user_id: string
  name: string
  heroclass: string
  subclass: string
  race: string
  level: number
  avatar_url: string | null
  created_at: string
}

export function useHeroes(userId: string | undefined) {
  return useQuery({
    queryKey: ["heroes", userId],
    queryFn: async () => {
      if (!userId) return []
      const { data, error } = await supabase
        .from("hero")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })

      if (error) throw error
      return data as Hero[]
    },
    enabled: !!userId,
  })
}

export function useDeleteHero() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("hero").delete().eq("id", id)
      if (error) throw error
      return id
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["heroes"] })
    },
  })
}
