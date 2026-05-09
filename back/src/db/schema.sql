-- Tabla de preguntas
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category VARCHAR(50) NOT NULL,
  level INTEGER NOT NULL,
  question TEXT NOT NULL,
  code TEXT NOT NULL,
  options JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de puntuaciones
CREATE TABLE IF NOT EXISTS scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_name VARCHAR(100) NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  lives_remaining INTEGER DEFAULT 0,
  questions_answered INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_questions_level ON questions(level);
CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category);
CREATE INDEX IF NOT EXISTS idx_scores_score ON scores(score DESC);
CREATE INDEX IF NOT EXISTS idx_scores_created_at ON scores(created_at DESC);

-- Habilitar Row Level Security (RLS)
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso para questions (lectura pública, escritura autenticada)
CREATE POLICY "Permitir lectura pública de preguntas"
  ON questions FOR SELECT
  USING (true);

CREATE POLICY "Permitir escritura autenticada de preguntas"
  ON questions FOR ALL
  USING (auth.role() = 'authenticated');

-- Políticas de acceso para scores (lectura pública, escritura pública para insertar)
CREATE POLICY "Permitir lectura pública de scores"
  ON scores FOR SELECT
  USING (true);

CREATE POLICY "Permitir inserción pública de scores"
  ON scores FOR INSERT
  WITH CHECK (true);
