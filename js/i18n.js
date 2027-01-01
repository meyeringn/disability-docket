(function (root) {
  "use strict";
  var T = {
    en: {
      skip: "Skip to main content", h1: "Filed. Stamped. Then what?",
      lede: "When Philadelphia City Council takes up a disability issue, the paper trail starts with a file number. This docket follows each one since 2020: what it asked for, who filed it, and what happened next.",
      drawerTitle: "Since 2020, Council authorized {n} disability hearings",
      drawerLine: "We found {heard} on the record. {related} had a related hearing under a newer number, {none} have no hearing we could find, and {new} was authorized in November 2026.",
      drawerNote: "\"No hearing found\" means we couldn't find one in the public records we checked. It doesn't prove a hearing never happened.",
      hHearings: "Hearings Council authorized", pHearings: "A resolution lets a committee hold a hearing. It doesn't set the date, and it doesn't make the hearing happen.",
      hBills: "Bills and the City Charter", pBills: "These change, or would change, city law.",
      hStatements: "Statements and special committees", pStatements: "These take a position, ask another government to act, or set up a committee. They don't change city law.",
      s_heard: "Hearing held", s_related: "Related hearing", s_none: "No hearing found", s_new: "Newly authorized", s_law: "Signed into law", s_voters: "Voters approved", s_held: "Held in committee", s_committee: "In committee", s_adopted: "Adopted",
      filed: "Filed by {who}", filedCo: "Filed by {who}, with {n} co-sponsors", filedCo1: "Filed by {who}, with 1 co-sponsor",
      takenUp: "Listed at a committee meeting", hearing: "Hearing held", authorized: "Council authorized the hearing", passed: "Passed by Council", passedVote: "Passed by Council, {v}", adopted: "Adopted by Council", signed: "Signed by the Mayor", voted: "Approved by voters",
      wait: "First hearing: {n} days after Council authorized it.", transcript: "Transcript (PDF)", official: "Official record: {f}", officialTitle: "Official title", history: "What happened",
      hMethod: "Before you quote this",
      m1: "This lists items whose official title is about disability, filed since January 2020. We searched titles, then read every match by hand. Items that affect Disabled people but don't say so in the title can be missing.",
      m2: "Honorary resolutions, such as Disability Pride Month, are left out. They're common, and they don't ask the City to do anything.",
      m3: "A hearing counts if the official record says it was held, or if a committee transcript exists for the date the item was listed.",
      m4: "Council's public record has gaps. If you know of a hearing we missed, please tell us.",
      m5: "Listing an item isn't an endorsement, and sponsor names appear as the public record shows them.",
      csv: "Download the docket (CSV)", dataLink: "Council data source", contact: "Council offices and phone numbers",
      verifiedLabel: "Data last verified:", footBy: "Built by Nico Meyering, a Disabled civic technologist. He chairs the Philadelphia Mayor's Commission on People with Disabilities. This is his personal project and doesn't speak for the Commission or the City.",
      footReport: "Report a mistake or a missing hearing", footBarrier: "Report an access barrier in this tool", sister: "Still Waiting: the same question for state bills", footCode: "Source code", footCount: "Page visits are counted anonymously with GoatCounter. No cookies.",
      title: "Disability Docket: what Philadelphia City Council did with its disability business"
    },
    es: {
      skip: "Saltar al contenido principal", h1: "Presentado. Sellado. ¿Y después?",
      lede: "Cuando el Concejo Municipal de Filadelfia trata un tema de discapacidad, todo empieza con un número de expediente. Este registro sigue cada uno desde 2020: qué pedía, quién lo presentó y qué pasó después.",
      drawerTitle: "Desde 2020, el Concejo autorizó {n} audiencias sobre discapacidad",
      drawerLine: "Encontramos constancia de {heard}. {related} tuvo una audiencia relacionada con un número más reciente, {none} no tienen ninguna audiencia que pudiéramos encontrar y {new} se autorizó en noviembre de 2026.",
      drawerNote: "\"Sin audiencia encontrada\" significa que no hallamos ninguna en los registros públicos que revisamos. No prueba que nunca se realizó.",
      hHearings: "Audiencias que autorizó el Concejo", pHearings: "Una resolución permite que un comité celebre una audiencia. No fija la fecha ni garantiza que ocurra.",
      hBills: "Proyectos de ley y la Carta Orgánica", pBills: "Cambian, o cambiarían, la ley de la ciudad.",
      hStatements: "Declaraciones y comités especiales", pStatements: "Toman una posición, piden que otro gobierno actúe o crean un comité. No cambian la ley de la ciudad.",
      s_heard: "Audiencia realizada", s_related: "Audiencia relacionada", s_none: "Sin audiencia encontrada", s_new: "Recién autorizada", s_law: "Convertido en ley", s_voters: "Aprobado por votantes", s_held: "Retenido en comité", s_committee: "En comité", s_adopted: "Adoptada",
      filed: "Presentado por {who}", filedCo: "Presentado por {who}, con {n} copatrocinadores", filedCo1: "Presentado por {who}, con 1 copatrocinador",
      takenUp: "Incluido en una reunión de comité", hearing: "Audiencia realizada", authorized: "El Concejo autorizó la audiencia", passed: "Aprobado por el Concejo", passedVote: "Aprobado por el Concejo, {v}", adopted: "Adoptada por el Concejo", signed: "Firmado por el alcalde o la alcaldesa", voted: "Aprobado por los votantes",
      wait: "Primera audiencia: {n} días después de la autorización del Concejo.", transcript: "Transcripción (PDF, en inglés)", official: "Registro oficial: {f}", officialTitle: "Título oficial (en inglés)", history: "Qué pasó",
      hMethod: "Antes de citar estos datos",
      m1: "Aquí aparecen los expedientes presentados desde enero de 2020 cuyo título oficial trata de discapacidad. Buscamos en los títulos y leímos cada resultado. Pueden faltar los que afectan a personas con discapacidad pero no lo dicen en el título.",
      m2: "No incluimos resoluciones honoríficas, como el Mes del Orgullo de la Discapacidad. Son frecuentes y no piden a la Ciudad que haga nada.",
      m3: "Una audiencia cuenta si el registro oficial dice que se realizó, o si existe una transcripción del comité de la fecha en que se incluyó el expediente.",
      m4: "El registro público del Concejo tiene lagunas. Si sabe de una audiencia que nos falta, avísenos.",
      m5: "Incluir un expediente no es respaldarlo, y los nombres aparecen como en el registro público.",
      csv: "Descargar el registro (CSV, en inglés)", dataLink: "Fuente de datos del Concejo", contact: "Oficinas y teléfonos del Concejo",
      verifiedLabel: "Última verificación de datos:", footBy: "Creado por Nico Meyering, tecnólogo cívico con discapacidad. Preside la Mayor's Commission on People with Disabilities de Filadelfia. Este es su proyecto personal y no habla en nombre de la Comisión ni de la Ciudad.",
      footReport: "Informar de un error o una audiencia que falta", footBarrier: "Informar de una barrera de acceso en esta herramienta", sister: "Still Waiting: la misma pregunta para proyectos estatales", footCode: "Código fuente", footCount: "Las visitas se cuentan de forma anónima con GoatCounter. Sin cookies.",
      title: "Disability Docket: qué hizo el Concejo de Filadelfia con sus asuntos de discapacidad"
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = T; else root.DD_TEXT = T;
})(this);
