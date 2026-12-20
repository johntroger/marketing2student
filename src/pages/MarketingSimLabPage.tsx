import React, { Suspense } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { SIM_LAB_CATALOG } from '../services/simEconomyService';
import { SIM_LAB_COMPONENTS } from '../components/sim/labs/registry';

const LabView: React.FC<{ lab: (typeof SIM_LAB_CATALOG)[number] }> = ({ lab }) => {
  const Lab = SIM_LAB_COMPONENTS[lab.slug];
  return Lab ? <Lab lab={lab} /> : null;
};

export const MarketingSimLabPage: React.FC = () => {
  const { labSlug } = useParams<{ labSlug: string }>();
  const { tx } = useTranslation();

  const lab = SIM_LAB_CATALOG.find((item) => item.slug === labSlug);

  useSEO({
    title: lab
      ? `${tx({ vi: lab.titleVi, en: lab.titleEn, zh: lab.titleZh })} | Marketing2Student`
      : 'Marketing Simulation Lab | Marketing2Student',
    description: lab
      ? tx({ vi: lab.shortDescVi, en: lab.shortDescEn, zh: lab.shortDescZh })
      : tx({
          vi: 'Phòng Lab Mô phỏng Marketing & Digital Marketing thực chiến.',
          en: 'Applied Marketing & Digital Marketing Simulation Lab.',
          zh: '市场营销与数字营销实战模拟实验室。',
        }),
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
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-ink-500" role="status">
              {tx({ vi: 'Đang tải phòng lab…', en: 'Loading the lab…', zh: '正在加载实验室…' })}
            </div>
          }
        >
          <LabView key={lab.slug} lab={lab} />
        </Suspense>
      </div>
    </div>
  );
};
