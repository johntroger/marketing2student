import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { SIM_LAB_CATALOG } from '../services/simEconomyService';
import { BudgetMmmLab } from '../components/sim/labs/BudgetMmmLab';
import { SemSeoLab } from '../components/sim/labs/SemSeoLab';
import { EcommerceLiveLab } from '../components/sim/labs/EcommerceLiveLab';
import { CrmAbTestLab } from '../components/sim/labs/CrmAbTestLab';
import { Stp4pLab } from '../components/sim/labs/Stp4pLab';
import { PricingLab } from '../components/sim/labs/PricingLab';

export const MarketingSimLabPage: React.FC = () => {
  const { labSlug } = useParams<{ labSlug: string }>();
  const { isEn } = useTranslation();

  const lab = SIM_LAB_CATALOG.find((item) => item.slug === labSlug);

  useSEO({
    title: lab
      ? `${isEn ? lab.titleEn : lab.titleVi} | Marketing2Student`
      : 'Marketing Simulation Lab | Marketing2Student',
    description: lab
      ? isEn
        ? lab.shortDescEn
        : lab.shortDescVi
      : 'Phòng Lab Mô phỏng Marketing & Digital Marketing thực chiến.',
    canonicalUrl: lab
      ? `https://marketing2student.com/mo-phong-marketing/${lab.slug}`
      : 'https://marketing2student.com/mo-phong-marketing',
  });

  if (!lab) {
    return <Navigate to="/mo-phong-marketing" replace />;
  }

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {lab.slug === 'ngan-sach-da-kenh' && <BudgetMmmLab lab={lab} />}
        {lab.slug === 'dau-thau-tim-kiem-seo' && <SemSeoLab lab={lab} />}
        {lab.slug === 'san-tmdt-livestream' && <EcommerceLiveLab lab={lab} />}
        {lab.slug === 'crm-giu-chan-ab-test' && <CrmAbTestLab lab={lab} />}
        {lab.slug === 'chien-luoc-stp-4p' && <Stp4pLab lab={lab} />}
        {lab.slug === 'dinh-gia-tam-ly' && <PricingLab lab={lab} />}
      </div>
    </div>
  );
};
