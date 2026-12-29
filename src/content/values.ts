// The pillars come from the client's questionnaire (what sets the firm apart).
type Value = {
  name: string
  description: string
  // Background photo while this value is showing. Without one, a soft color shows.
  image?: string
}

export const values = {
  // Each value can have its own background photo. To add one, save the file in src/assets,
  // import it at the top of this file, and add image: yourImport to that value.
  // TODO(client): these sentences are samples. Write or approve one for each value.
  items: [
    { name: 'Experiencia', description: 'Conocemos el camino que sigue cada tipo de asunto.' },
    { name: 'Creatividad', description: 'Buscamos la estrategia adecuada para cada caso.' },
    { name: 'Celeridad', description: 'Actuamos a tiempo y sin demoras innecesarias.' },
    {
      name: 'Transparencia',
      description: 'Información clara sobre alcance, tiempos y honorarios.',
    },
    { name: 'Eficacia', description: 'Trabajamos con la mira puesta en resolver.' },
    { name: 'Compromiso', description: 'Tomamos cada asunto con seriedad.' },
    { name: 'Comunicación', description: 'Le explicamos cada paso en palabras claras.' },
    { name: 'Seguimiento puntual', description: 'Estamos al pendiente hasta la conclusión.' },
  ] as Value[],
  // TODO(client): confirm the wording of this summary
  summary:
    'Cada asunto es distinto, y lo atendemos con la experiencia y la creatividad necesarias para encontrar la estrategia adecuada. Actuamos con celeridad y eficacia, con transparencia y comunicación constante, y con el compromiso de dar seguimiento puntual a cada caso hasta su conclusión.',
}
