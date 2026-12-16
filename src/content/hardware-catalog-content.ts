import {
  formatCommercialModelsLabel,
  type HardwareCatalogEntry,
} from './hardware-catalog-groups';
import { HARDWARE_INFRA_ENTRIES } from './hardware-infra-catalog';
import {
  COMODATO_TERMS_LABEL,
  HARDWARE_TOTEM_ENTRIES,
} from './hardware-totems-catalog';

export {
  COMODATO_TERMS_LABEL,
  formatCommercialModelsLabel,
  type HardwareCatalogEntry,
};

export const HARDWARE_CATALOG_ENTRIES: readonly HardwareCatalogEntry[] = [
  ...HARDWARE_TOTEM_ENTRIES,
  ...HARDWARE_INFRA_ENTRIES,
];
