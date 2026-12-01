import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { fetchNftByVerifyCode, type M2sUserNft } from '../services/web3Service';

export const VerifyNftPage: React.FC = () => {
  const { code = '' } = useParams<{ code: string }>();
  const [nft, setNft] = useState<M2sUserNft | null>(null);
  const [loading, setLoading] = useState(true);

  useSEO({
    title: `Xác minh Chứng chỉ ${code} | Marketing2Student`,
    description: 'Tra cứu và xác thực tính hợp lệ của Chứng chỉ Thực hành Digital Marketing & AI trên Testnet.',
    canonicalUrl: `https://marketing2student.com/verify/${code}`,
  });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void fetchNftByVerifyCode(code).then((res) => {
      if (!cancelled) {
        setNft(res);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <div className="bg-surface-100 min-h-[75vh] py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-soft border border-slate-200 p-6 sm:p-8 space-y-6">
        <Link to="/web3" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Ví VNE Points & NFT</span>
        </Link>

        {loading ? (
          <p className="text-sm text-ink-500">Đang kiểm tra chứng chỉ trên hệ thống...</p>
        ) : nft ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Chứng chỉ hợp lệ (Testnet Verified)
                </span>
                <h1 className="text-xl font-extrabold text-ink-900">{nft.title}</h1>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-ink-400 block">Mã xác minh</span>
                <span className="font-mono font-bold text-ink-900">{nft.verifyCode}</span>
              </div>
              <div>
                <span className="text-ink-400 block">Mạng lưới</span>
                <span className="font-bold text-ink-900">{nft.network}</span>
              </div>
              <div>
                <span className="text-ink-400 block">Chủ sở hữu</span>
                <span className="font-bold text-ink-900">{nft.ownerName || 'Sinh viên Marketing2Student'}</span>
              </div>
              <div>
                <span className="text-ink-400 block">Ngày cấp</span>
                <span className="font-bold text-ink-900">{nft.mintedAt.slice(0, 10)}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-ink-400 block">SHA-256 Proof</span>
                <span className="font-mono text-[11px] break-all text-ink-700">{nft.sha256Proof}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-ink-400 block">Transaction / Signature Hash</span>
                <span className="font-mono text-[11px] break-all text-brand-700">{nft.txHash}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-ink-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Chứng chỉ học tập thuộc hệ sinh thái Marketing2Student × VNEconomics (0đ tiền thật).</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 space-y-3">
            <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
            <h2 className="text-lg font-extrabold text-ink-900">Không tìm thấy chứng chỉ "{code}"</h2>
            <p className="text-xs text-ink-500">
              Mã xác minh không tồn tại hoặc chưa được đồng bộ lên Firestore.
            </p>
            <Award className="w-5 h-5 text-slate-300 mx-auto" />
          </div>
        )}
      </div>
    </div>
  );
};
