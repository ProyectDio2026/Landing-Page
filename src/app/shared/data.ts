/** Contenido de la landing: módulos, sinergias, estándares y preguntas. */

export type ModuleKey = 'ERP' | 'HCM' | 'EAM' | 'FSM' | 'CRM';

export interface Module {
  key: ModuleKey;
  name: string;
  area: string;
  icon: IconName;
  summary: string;
  value: string[];
  connects: string;
  /** Clases literales para que Tailwind las incluya. */
  tone: { chip: string; icon: string; ring: string; dot: string; text: string; glow: string };
}

export type IconName =
  | 'finance' | 'people' | 'gear' | 'truck' | 'handshake' | 'database' | 'shield' | 'layers'
  | 'chart' | 'check' | 'arrow' | 'plus' | 'spark' | 'key' | 'box' | 'clock' | 'globe' | 'menu' | 'close'
  | 'chevron' | 'left' | 'right' | 'login' | 'bolt' | 'users';

export const MODULES: Module[] = [
  {
    key: 'ERP', name: 'Enterprise Resource Planning', area: 'Finanzas y abastecimiento', icon: 'finance',
    summary: 'Columna vertebral financiera, contable y de abastecimiento. Estandariza compras, control presupuestal, inventarios y cumplimiento fiscal auditable.',
    value: ['Contabilidad multi-entidad, tesorería y cierre financiero estructurado.', 'Requisiciones, órdenes de compra y almacenes centralizados.'],
    connects: 'Recibe el asiento de nómina de HCM y el valor de los activos de EAM.',
    tone: { chip: 'bg-brand-50 text-brand-700 ring-brand-200', icon: 'from-brand-600 to-brand-400', ring: 'hover:border-brand-300', dot: 'bg-brand-500', text: 'text-brand-600', glow: 'shadow-brand-500/30' },
  },
  {
    key: 'HCM', name: 'Human Capital Management', area: 'Talento y nómina', icon: 'people',
    summary: 'Ciclo de vida del colaborador: contratos, ausencias, turnos y una nómina colombiana con parámetros vigentes y asiento contable cuadrado.',
    value: ['Expediente único, contratos y saldos de vacaciones automáticos.', 'Nómina regular, prima, cesantías y liquidación con desprendibles.'],
    connects: 'Entrega a FSM las cuadrillas aptas y a ERP el asiento de nómina.',
    tone: { chip: 'bg-accent-50 text-accent-700 ring-accent-200', icon: 'from-accent-600 to-accent-400', ring: 'hover:border-accent-300', dot: 'bg-accent-500', text: 'text-accent-600', glow: 'shadow-accent-500/30' },
  },
  {
    key: 'EAM', name: 'Enterprise Asset Management', area: 'Gestión de activos', icon: 'gear',
    summary: 'Gobierno sobre activos críticos: jerarquías técnicas, mantenimiento preventivo y predictivo, historial de fallas y confiabilidad.',
    value: ['Catálogo técnico de equipos, ubicaciones y rutinas.', 'Historial de intervenciones, medidores y análisis de confiabilidad.'],
    connects: 'Dispara órdenes en FSM y reserva repuestos en ERP.',
    tone: { chip: 'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200', icon: 'from-fuchsia-600 to-fuchsia-400', ring: 'hover:border-fuchsia-300', dot: 'bg-fuchsia-500', text: 'text-fuchsia-600', glow: 'shadow-fuchsia-500/30' },
  },
  {
    key: 'FSM', name: 'Field Service Management', area: 'Operación en campo', icon: 'truck',
    summary: 'Operación en terreno: rutas y despachos, ejecución móvil con o sin conexión, protocolos de seguridad y actas digitales de cierre.',
    value: ['Tablero de despacho, trazabilidad GPS y checklists en el móvil.', 'Evidencia fotográfica, firmas digitales y control de SLA.'],
    connects: 'Al cerrar, actualiza el activo en EAM, el inventario en ERP y las horas en HCM.',
    tone: { chip: 'bg-amber-50 text-amber-700 ring-amber-200', icon: 'from-amber-500 to-orange-400', ring: 'hover:border-amber-300', dot: 'bg-amber-500', text: 'text-amber-600', glow: 'shadow-amber-500/30' },
  },
  {
    key: 'CRM', name: 'Customer Relationship Management', area: 'Clientes y ventas', icon: 'handshake',
    summary: 'Cuentas, contactos, prospectos y un pipeline de oportunidades por etapas, con productos y cotizaciones calculadas en el servidor.',
    value: ['Pipeline comercial configurable y actividades pendientes.', 'Catálogo de productos y cotizaciones con totales confiables.'],
    connects: 'Comparte clientes con ERP y crea la orden de servicio en FSM.',
    tone: { chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200', icon: 'from-emerald-600 to-emerald-400', ring: 'hover:border-emerald-300', dot: 'bg-emerald-500', text: 'text-emerald-600', glow: 'shadow-emerald-500/30' },
  },
];

export const MODULE_BY_KEY = Object.fromEntries(MODULES.map((m) => [m.key, m])) as Record<ModuleKey, Module>;

export const ADDONS = [
  { name: 'Procurement & Supplier Portal', text: 'Homologación de proveedores, licitaciones y trazabilidad documental de entregas.', icon: 'box' as IconName },
  { name: 'Supply Chain & Warehouse', text: 'Lotes, series, almacenes móviles de técnicos y reposición automatizada.', icon: 'layers' as IconName },
  { name: 'Enterprise Analytics & BI', text: 'Modelos semánticos transversales e indicadores unificados entre operación y finanzas.', icon: 'chart' as IconName },
];

export const CAPABILITIES = [
  'Inicio de sesión único', 'Datos maestros (MDM)', 'Multiempresa', 'Nómina Colombia 2026', 'Prima y cesantías',
  'Asiento contable cuadrado', 'Pipeline comercial', 'Cotizaciones', 'Mantenimiento preventivo', 'Despacho en campo',
  'Firmas digitales', 'Pistas de auditoría', 'Roles y permisos', 'APIs estándar', 'Trabajo sin conexión', 'Indicadores unificados',
];

export interface Scenario {
  id: string;
  modules: ModuleKey[];
  title: string;
  steps: { mod: string; title: string; text: string }[];
  result: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'mant', modules: ['EAM', 'FSM', 'ERP'], title: 'Ciclo cerrado de mantenimiento de activos y ejecución en campo',
    steps: [
      { mod: 'EAM', title: 'Detección y planificación', text: 'Una lectura de condición o un plan preventivo dispara la necesidad técnica sobre un activo crítico.' },
      { mod: 'ERP', title: 'Reserva de repuestos', text: 'Se verifica existencia, se reservan materiales y se genera la requisición si hay faltante.' },
      { mod: 'FSM', title: 'Despacho y ejecución móvil', text: 'El técnico recibe la orden con checklist, historial del activo y materiales asignados.' },
      { mod: 'EAM + ERP', title: 'Cierre y trazabilidad', text: 'Al firmar el acta se descarga el inventario y se actualiza la hoja de vida del activo.' },
    ],
    result: 'Trazabilidad completa desde la detección técnica hasta la reposición de inventario y el registro contable del activo.',
  },
  {
    id: 'cuadrillas', modules: ['HCM', 'FSM', 'EAM'], title: 'Cuadrillas certificadas para cada intervención',
    steps: [
      { mod: 'EAM', title: 'Orden técnica', text: 'El activo exige una intervención con requisitos de seguridad específicos.' },
      { mod: 'HCM', title: 'Personal apto', text: 'Se filtran técnicos con certificaciones vigentes, turno disponible y sin ausencias.' },
      { mod: 'FSM', title: 'Asignación y ruta', text: 'La cuadrilla recibe la orden y la ruta óptima en su dispositivo.' },
      { mod: 'HCM', title: 'Horas a nómina', text: 'Las horas extra y recargos del parte llegan solos a la corrida de nómina.' },
    ],
    result: 'Solo trabaja quien está habilitado, y cada hora en campo se paga sin recaptura.',
  },
  {
    id: 'nomina', modules: ['ERP', 'HCM'], title: 'Nómina que llega contabilizada',
    steps: [
      { mod: 'HCM', title: 'Novedades del periodo', text: 'Horas extra, recargos, ausencias e ingresos se cargan antes de calcular.' },
      { mod: 'HCM', title: 'Cálculo y aprobación', text: 'La corrida aplica parámetros vigentes, retención por tramos y queda aprobada.' },
      { mod: 'ERP', title: 'Asiento por centro de costo', text: 'El mapa contable arma el asiento; si no cuadra, no se envía.' },
      { mod: 'ERP', title: 'Pago y cierre', text: 'Tesorería programa el pago y el cierre financiero refleja el costo laboral real.' },
    ],
    result: 'Del cálculo de nómina al estado financiero sin hojas de cálculo intermedias.',
  },
  {
    id: 'venta', modules: ['CRM', 'ERP', 'FSM'], title: 'De la cotización a la instalación',
    steps: [
      { mod: 'CRM', title: 'Oportunidad ganada', text: 'La cotización aprobada cierra la oportunidad en el pipeline.' },
      { mod: 'ERP', title: 'Pedido y facturación', text: 'El cliente y los productos ya existen: se genera el pedido sin redigitar.' },
      { mod: 'FSM', title: 'Instalación programada', text: 'Se crea la orden de servicio con dirección, contacto y materiales.' },
      { mod: 'CRM', title: 'Cliente al día', text: 'El acta firmada vuelve a la cuenta del cliente como actividad cumplida.' },
    ],
    result: 'Ventas, finanzas y operación ven el mismo cliente y el mismo estado, en tiempo real.',
  },
];

export const STANDARDS = [
  {
    icon: 'shield' as IconName, tag: 'Estándares', title: 'Adopción de estándares internacionales',
    text: 'Flujos preconfigurados bajo marcos de referencia de gestión de activos, calidad, seguridad laboral y control financiero.',
    items: ['Procesos alineados con mejores prácticas sectoriales.', 'Pistas de auditoría: quién ejecutó, aprobó o modificó cada transacción.', 'Homologación operativa entre sedes y filiales.'],
  },
  {
    icon: 'database' as IconName, tag: 'Núcleo MDM', title: 'Calidad y consistencia del dato',
    text: 'Un modelo de datos maestro gobernado elimina las hojas de cálculo aisladas y las versiones contradictorias.',
    items: ['Fuente única de verdad para activos, materiales, proveedores y colaboradores.', 'Validación en origen, en oficina o en el móvil en campo.', 'Historia confiable para diagnósticos y auditorías.'],
  },
  {
    icon: 'layers' as IconName, tag: 'Gobierno', title: 'Gobernanza, continuidad y escalabilidad',
    text: 'Una base institucional sólida que reduce la dependencia del conocimiento informal y prepara la analítica avanzada.',
    items: ['Matriz unificada de roles y segregación de funciones.', 'Visibilidad ejecutiva compartida sin conciliaciones.', 'Integración con ecosistemas externos vía APIs estándar.'],
  },
];

export const PLAN_STEPS = [
  { title: 'Incorporación gradual', text: 'Inicie con un sistema para su prioridad inmediata y active otros cuando su organización esté lista.' },
  { title: 'Alcance adaptable', text: 'Ajuste usuarios, cuadrillas, activos o unidades operativas a medida que crece.' },
  { title: 'Evolución incluida', text: 'Mejoras funcionales, actualizaciones normativas y parches de seguridad dentro del mismo esquema.' },
  { title: 'Soporte experto', text: 'Infraestructura de alta disponibilidad, respaldo de datos y acompañamiento técnico permanente.' },
];

export const FAQ = [
  { q: '¿Puedo empezar con un solo módulo?', a: 'Sí. Cada sistema funciona solo desde el primer día. Cuando active otro, se conecta con el que ya tiene sobre el mismo núcleo de datos maestros, sin migraciones.' },
  { q: '¿Cómo entran los usuarios a cada módulo?', a: 'Con un solo inicio de sesión en el portal DIO. Quien tiene un módulo entra directo; quien tiene varios los elige desde el inicio. Los accesos se asignan desde el módulo de Permisos.' },
  { q: '¿La nómina está adaptada a Colombia?', a: 'Sí. HCM trae los conceptos de nómina colombiana y los parámetros de referencia vigentes desde el 1 de enero de 2026, editables por vigencia: salario mínimo, auxilio de transporte, horas extra, recargos y retención en la fuente por tramos.' },
  { q: '¿Qué es el núcleo de datos maestros?', a: 'Es el catálogo único de colaboradores, clientes, activos, materiales y proveedores que comparten todos los módulos. Un dato se registra una vez y se usa en todas partes.' },
  { q: '¿Cada empresa ve solo su información?', a: 'Sí. La plataforma es multiempresa: cada operación queda limitada a la empresa del usuario, y la base de datos aplica esa separación en cada consulta.' },
  { q: '¿Esta página es una oferta de precio?', a: 'No. Cualquier propuesta se formaliza por escrito después de la sesión consultiva y, si hay contratación, mediante el acuerdo correspondiente.' },
];
