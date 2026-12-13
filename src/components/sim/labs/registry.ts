import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { SimLabMeta, SimLabSlug } from '../../../services/simEconomyService';

/**
 * Danh mục phòng lab: mỗi lab là một chunk riêng, chỉ tải khi sinh viên mở lab đó.
 * Thêm lab mới: tạo component trong labs/, thêm meta vào SIM_LAB_CATALOG, thêm một dòng ở đây.
 */
type LabComponent = LazyExoticComponent<ComponentType<{ lab: SimLabMeta }>>;

export const SIM_LAB_COMPONENTS: Record<SimLabSlug, LabComponent> = {
  'ngan-sach-da-kenh': lazy(() => import('./BudgetMmmLab').then((m) => ({ default: m.BudgetMmmLab }))),
  'dau-thau-tim-kiem-seo': lazy(() => import('./SemSeoLab').then((m) => ({ default: m.SemSeoLab }))),
  'san-tmdt-livestream': lazy(() => import('./EcommerceLiveLab').then((m) => ({ default: m.EcommerceLiveLab }))),
  'crm-giu-chan-ab-test': lazy(() => import('./CrmAbTestLab').then((m) => ({ default: m.CrmAbTestLab }))),
  'chien-luoc-stp-4p': lazy(() => import('./Stp4pLab').then((m) => ({ default: m.Stp4pLab }))),
  'dinh-gia-tam-ly': lazy(() => import('./PricingLab').then((m) => ({ default: m.PricingLab }))),
};
