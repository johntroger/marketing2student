import { useCallback, useEffect, useState } from 'react';
import {
  detectCardanoWallets,
  restoreCardanoWallet,
  restoreEvmWallet,
  subscribeEvmWalletEvents,
  type CardanoWalletState,
  type EvmWalletState,
} from '../services/web3Service';

const SESSION_KEY = 'm2s_wallet_session_v1';
export const WALLET_SESSION_UPDATED_EVENT = 'm2s:wallet-session-updated';

interface WalletSessionFlags {
  evm: boolean;
  cardanoId: string | null;
}

let sharedEvm: EvmWalletState | null = null;
let sharedCardano: CardanoWalletState | null = null;

function notifyWalletSessionUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(WALLET_SESSION_UPDATED_EVENT));
  }
}

function readFlags(): WalletSessionFlags {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) return { evm: false, cardanoId: null, ...(JSON.parse(raw) as Partial<WalletSessionFlags>) };
  } catch {
    // Ignore
  }
  return { evm: false, cardanoId: null };
}

function writeFlags(patch: Partial<WalletSessionFlags>): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ...readFlags(), ...patch }));
  } catch {
    // Ignore
  }
}

export function useWalletSession() {
  const [evm, setEvmState] = useState<EvmWalletState | null>(sharedEvm);
  const [cardano, setCardanoState] = useState<CardanoWalletState | null>(sharedCardano);

  const setEvm = useCallback((state: EvmWalletState | null) => {
    sharedEvm = state;
    writeFlags({ evm: Boolean(state) });
    setEvmState(state);
    notifyWalletSessionUpdated();
  }, []);

  const setCardano = useCallback((state: CardanoWalletState | null) => {
    sharedCardano = state;
    writeFlags({ cardanoId: state ? state.walletId : null });
    setCardanoState(state);
    notifyWalletSessionUpdated();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const flags = readFlags();

    const syncShared = () => {
      if (cancelled) return;
      setEvmState(sharedEvm);
      setCardanoState(sharedCardano);
    };

    const refreshEvm = async () => {
      const next = await restoreEvmWallet();
      if (cancelled) return;
      sharedEvm = next;
      setEvmState(next);
      if (!next) writeFlags({ evm: false });
      notifyWalletSessionUpdated();
    };

    if (flags.evm) void refreshEvm();

    if (flags.cardanoId && detectCardanoWallets().includes(flags.cardanoId)) {
      void restoreCardanoWallet(flags.cardanoId).then((next) => {
        if (cancelled) return;
        sharedCardano = next;
        setCardanoState(next);
        if (!next) writeFlags({ cardanoId: null });
        notifyWalletSessionUpdated();
      });
    }

    const unsubscribe = subscribeEvmWalletEvents(() => {
      if (readFlags().evm) void refreshEvm();
    });
    window.addEventListener(WALLET_SESSION_UPDATED_EVENT, syncShared);

    return () => {
      cancelled = true;
      unsubscribe();
      window.removeEventListener(WALLET_SESSION_UPDATED_EVENT, syncShared);
    };
  }, []);

  return { evm, cardano, setEvm, setCardano };
}
