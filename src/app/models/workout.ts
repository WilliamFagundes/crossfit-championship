export interface Workout {
  id: number;
  nome: string;
  descricao: string;
  tipo: 'AMRAP' | 'FOR_TIME' | 'MAX_WEIGHT';
  data: string;
  scoreType: 'reps' | 'time' | 'weight';
}
