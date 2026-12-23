import { MATHS_PRACTICE_1, Paper } from './mathsPractice1';
import { MATHS_PRACTICE_2 } from './mathsPractice2';
import { MATHS_PRACTICE_3 } from './mathsPractice3';
import { BIOLOGY_PRACTICE_1 } from './biologyPractice1';
import { PHYSICS_PRACTICE_1 } from './physicsPractice1';
import { PHYSICS_WAVES } from './physicsWaves';
import { CHEMISTRY_PRACTICE_1 } from './chemistryPractice1';
import { BIOLOGY_PRACTICE_2 } from './biologyPractice2';
import { CHEMISTRY_PRACTICE_2 } from './chemistryPractice2';
import { PHYSICS_PRACTICE_2 } from './physicsPractice2';

export type { Paper };
export const PAPERS: Record<string, Paper> = { [MATHS_PRACTICE_1.id]: MATHS_PRACTICE_1, [MATHS_PRACTICE_2.id]: MATHS_PRACTICE_2, [MATHS_PRACTICE_3.id]: MATHS_PRACTICE_3, [BIOLOGY_PRACTICE_1.id]: BIOLOGY_PRACTICE_1, [PHYSICS_PRACTICE_1.id]: PHYSICS_PRACTICE_1, [PHYSICS_WAVES.id]: PHYSICS_WAVES, [CHEMISTRY_PRACTICE_1.id]: CHEMISTRY_PRACTICE_1, [BIOLOGY_PRACTICE_2.id]: BIOLOGY_PRACTICE_2, [CHEMISTRY_PRACTICE_2.id]: CHEMISTRY_PRACTICE_2, [PHYSICS_PRACTICE_2.id]: PHYSICS_PRACTICE_2 };
