import { supabase } from '../config/supabase.js'

export const getScores = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) throw error

    res.json(data)
  } catch (error) {
    console.error('Error al obtener scores:', error)
    res.status(500).json({ error: 'Error al obtener scores' })
  }
}

export const getLeaderboard = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('scores')
      .select('*')
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10)

    if (error) throw error

    res.json(data)
  } catch (error) {
    console.error('Error al obtener leaderboard:', error)
    res.status(500).json({ error: 'Error al obtener leaderboard' })
  }
}

export const createScore = async (req, res) => {
  try {
    const { player_name, score, lives_remaining, questions_answered } = req.body

    if (!player_name || score === undefined) {
      return res.status(400).json({ 
        error: 'Faltan campos requeridos: player_name y score' 
      })
    }

    const { data, error } = await supabase
      .from('scores')
      .insert([{
        player_name,
        score,
        lives_remaining: lives_remaining || 0,
        questions_answered: questions_answered || 0
      }])
      .select()

    if (error) throw error

    res.status(201).json(data[0])
  } catch (error) {
    console.error('Error al crear score:', error)
    res.status(500).json({ error: 'Error al crear score' })
  }
}
