// El idioma se decide al compilar: hay un archivo para español y otro para inglés (build.mjs)
export const EN = typeof __EN__ !== 'undefined' && __EN__;
export const MIL = EN ? ',' : '.', DEC = EN ? '.' : ',';
