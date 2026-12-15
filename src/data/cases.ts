import type { ImageMetadata } from 'astro';

// Photos are optional: src/assets/img/cases/<slug>.(jpg|png|webp) is picked up by name.
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/img/cases/*.{jpg,jpeg,png,webp}', { eager: true });
export const photoFor = (slug: string) =>
  Object.entries(photos).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === slug)?.[1].default;

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'surv', label: 'Surveillance & networks' },
  { key: 'access', label: 'Entrance automation' },
  { key: 'track', label: 'Track & trace' },
];

interface Case {
  kind: 'surv' | 'access' | 'track';
  slug: string; alt: string; sector: string; title: string;
  stats: { value: string; label: string }[];
  built: string[]; result?: string;
  realPhoto?: boolean; // true once the photo shows the actual site: hides the "Illustrative image" note
}

export const cases: Case[] = [
  { kind: 'track', slug: 'logistics', alt: 'Workers scanning and sorting parcels along a conveyor in a logistics hub', sector: 'Logistics & warehousing, pan-India', title: 'Parcel track & trace across a national logistics network',
    stats: [{ value: '12,000+', label: 'cameras' }, { value: '400+', label: 'locations' }],
    built: ['Barcode scanners integrated directly with CCTV video feeds', 'Vehicle access management', 'Perimeter protection'],
    result: 'Pilferage curbed, and operations teams pull up video proof of any parcel scan in seconds.' },
  { kind: 'surv', slug: 'chemicals', alt: 'Process vessels, pipe racks and an internal road at a chemical plant', sector: 'Chemicals, market leader in surfactants', title: 'Resilient surveillance for continuous-process plants',
    stats: [{ value: '347+', label: 'cameras' }, { value: '2', label: 'manufacturing locations' }],
    built: ['Failover NVRs and redundant core switches', 'Ring network topology with generator backup', 'Automated health checks on every camera, hard disk and switch'],
    result: 'Everything viewable from one unified Central Monitoring Station.' },
  { kind: 'surv', slug: 'bearings', alt: 'Operator checking a bearing ring beside a grinding machine', sector: 'Manufacturing, large bearing enterprise', title: 'Complete IT network and CCTV across five factories',
    stats: [{ value: '370', label: 'cameras' }, { value: '5', label: 'factories' }],
    built: ['Complete wired and wireless IT network', 'Dual primary and backup routers', 'Redundant core switches'],
    result: 'All 370 cameras monitored centrally from head office.' },
  { kind: 'surv', slug: 'oil-gas', alt: 'Technician closing an electrical box at a fuel storage terminal', sector: 'Oil & gas, global major', title: 'Safety-critical surveillance under strict EH&S',
    stats: [{ value: '180', label: 'cameras' }, { value: '2', label: 'critical sites' }],
    built: ['Unified Central Monitoring Station', 'Executed under permit-to-work rules', 'Zero-tolerance EH&S protocols'] },
  { kind: 'access', slug: 'textiles', alt: 'Workers passing through tripod turnstiles at a mill gate', sector: 'Textile manufacturing complex', title: 'Entrance automation for high-volume shift changes',
    stats: [{ value: '6,500+', label: 'workers through daily shift changes' }],
    built: ['Access control integrated with turnstiles', 'Flap barriers', 'Metal detectors'],
    result: 'Gate bottlenecks eliminated, with an accurate audit trail for HR and security.' },
  { kind: 'surv', slug: 'automotive', alt: 'Car bodies and workers on an assembly line', sector: 'Automobile, market leader', title: 'Surveillance across a multi-location automotive operation',
    stats: [{ value: '2,000+', label: 'cameras' }, { value: '22', label: 'locations' }],
    built: ['Integrated CCTV surveillance', 'Multi-location deployment'] },
  { kind: 'access', slug: 'bpo', alt: 'Office staff entering through glass access gates in a lobby', sector: 'BPO', title: 'People access & entrance automation at scale',
    stats: [{ value: '50,000+', label: 'daily footfalls' }],
    built: ['People access management', 'Entrance automation'] },
];
