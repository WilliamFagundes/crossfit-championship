export type TeamTipo = 'mista' | 'masculina' | 'feminina';

export interface Team {
  id: number;
  nome: string;
  tipo: TeamTipo;
  categoriaId: number;
  membro1: string;
  membro2: string;
}
