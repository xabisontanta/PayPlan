import React, { useState, useEffect } from 'react';
import { Cloud, CloudOff, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type SyncState = 'synced' | 'syncing' | 'offline' | 'error';

interface SyncStatusProps {
  state: SyncState;
  lastSyncTime?: Date;
}

export function SyncStatus({ state, lastSyncTime }: SyncStatusProps) {
  const [showStatus, setShowStatus] = useState(true);

  useEffect(() => {
    // Auto-hide after successful sync
    if (state === 'synced') {
      const timer = setTimeout(() => setShowStatus(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setShowStatus(true);
    }
  }, [state]);

  const getStatusConfig = () => {
    switch (state) {
      case 'synced':
        return {
          icon: <CheckCircle2 className="w-4 h-4" />,
          text: 'Synced',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary/30',
        };
      case 'syncing':
        return {
          icon: <Loader2 className="w-4 h-4 animate-spin" />,
          text: 'Syncing...',
          color: 'text-blue-500',
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/30',
        };
      case 'offline':
        return {
          icon: <CloudOff className="w-4 h-4" />,
          text: 'Offline',
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
        };
      case 'error':
        return {
          icon: <CloudOff className="w-4 h-4" />,
          text: 'Sync Error',
          color: 'text-red-500',
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/30',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <AnimatePresence>
      {showStatus && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-lg border ${config.bgColor} ${config.borderColor} backdrop-blur-sm`}
        >
          <span className={config.color}>{config.icon}</span>
          <span className={`text-sm ${config.color}`}>{config.text}</span>
          {lastSyncTime && state === 'synced' && (
            <span className="text-xs text-muted-foreground">
              {lastSyncTime.toLocaleTimeString()}
            </span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Hook to manage sync status
export function useSyncStatus() {
  const [syncState, setSyncState] = useState<SyncState>('synced');
  const [lastSyncTime, setLastSyncTime] = useState<Date | undefined>();

  const setSyncing = () => setSyncState('syncing');
  const setSynced = () => {
    setSyncState('synced');
    setLastSyncTime(new Date());
  };
  const setOffline = () => setSyncState('offline');
  const setError = () => setSyncState('error');

  return {
    syncState,
    lastSyncTime,
    setSyncing,
    setSynced,
    setOffline,
    setError,
  };
}
