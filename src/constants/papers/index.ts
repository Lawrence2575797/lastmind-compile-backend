import { MATHS_PRACTICE_1, Paper } from './mathsPractice1';
import { BIOLOGY_PRACTICE_1 } from './biologyPractice1';
import { PHYSICS_PRACTICE_1 } from './physicsPractice1';

export type { Paper };
export const PAPERS: Record<string, Paper> = { [MATHS_PRACTICE_1.id]: MATHS_PRACTICE_1, [BIOLOGY_PRACTICE_1.id]: BIOLOGY_PRACTICE_1, [PHYSICS_PRACTICE_1.id]: PHYSICS_PRACTICE_1 };
