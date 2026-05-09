import { supabase } from '../config/supabase.js'

export const getAllQuestions = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('level', { ascending: true })

    if (error) throw error

    res.json(data)
  } catch (error) {
    console.error('Error al obtener preguntas:', error)
    res.status(500).json({ error: 'Error al obtener preguntas' })
  }
}

export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params

    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error

    if (!data) {
      return res.status(404).json({ error: 'Pregunta no encontrada' })
    }

    res.json(data)
  } catch (error) {
    console.error('Error al obtener pregunta:', error)
    res.status(500).json({ error: 'Error al obtener pregunta' })
  }
}

export const createQuestion = async (req, res) => {
  try {
    const questionData = req.body

    const { data, error } = await supabase
      .from('questions')
      .insert([questionData])
      .select()

    if (error) throw error

    res.status(201).json(data[0])
  } catch (error) {
    console.error('Error al crear pregunta:', error)
    res.status(500).json({ error: 'Error al crear pregunta' })
  }
}

export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params
    const questionData = req.body

    const { data, error } = await supabase
      .from('questions')
      .update(questionData)
      .eq('id', id)
      .select()

    if (error) throw error

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Pregunta no encontrada' })
    }

    res.json(data[0])
  } catch (error) {
    console.error('Error al actualizar pregunta:', error)
    res.status(500).json({ error: 'Error al actualizar pregunta' })
  }
}

export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params

    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', id)

    if (error) throw error

    res.status(204).send()
  } catch (error) {
    console.error('Error al eliminar pregunta:', error)
    res.status(500).json({ error: 'Error al eliminar pregunta' })
  }
}
