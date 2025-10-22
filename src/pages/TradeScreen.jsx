import React, { useState } from 'react';
import TabNavigation from '../components/TabNavigation';
import PositionCard from '../components/PositionCard';
import AccountSummary from '../components/AccountSummary';
import {
  mockPositions,
  mockOrders,
  mockHistory,
  mockAccountSummary,
} from '../data/mockData';
import { theme } from '../styles/theme';

const TradeScreen = () => {
  const [activeTab, setActiveTab] = useState('positions');

  const tabs = [
    { id: 'positions', label: 'Positions' },
    { id: 'orders', label: 'Orders' },
    { id: 'history', label: 'History' },
  ];

  const handleClosePosition = (position) => {
    console.log('Closing position:', position);
    alert(`Close position ${position.symbol} #${position.id}?`);
  };

  const handleModifyPosition = (position) => {
    console.log('Modifying position:', position);
    alert(`Modify position ${position.symbol} #${position.id}`);
  };

  const renderPositions = () => {
    if (mockPositions.length === 0) {
      return (
        <div style={styles.emptyState}>
          <span style={styles.emptyText}>No open positions</span>
        </div>
      );
    }

    return (
      <div style={styles.listContainer}>
        {mockPositions.map((position) => (
          <PositionCard
            key={position.id}
            position={position}
            onClose={handleClosePosition}
            onModify={handleModifyPosition}
          />
        ))}
      </div>
    );
  };

  const renderOrders = () => {
    if (mockOrders.length === 0) {
      return (
        <div style={styles.emptyState}>
          <span style={styles.emptyText}>No pending orders</span>
        </div>
      );
    }

    return (
      <div style={styles.listContainer}>
        {mockOrders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <span style={styles.orderSymbol}>{order.symbol}</span>
              <span style={styles.orderType}>{order.type}</span>
            </div>
            <div style={styles.orderDetails}>
              <div style={styles.orderDetailItem}>
                <span style={styles.orderLabel}>Volume</span>
                <span style={styles.orderValue}>{order.volume}</span>
              </div>
              <div style={styles.orderDetailItem}>
                <span style={styles.orderLabel}>Price</span>
                <span style={styles.orderValue}>{order.price}</span>
              </div>
              <div style={styles.orderDetailItem}>
                <span style={styles.orderLabel}>SL</span>
                <span style={styles.orderValue}>{order.stopLoss || '-'}</span>
              </div>
              <div style={styles.orderDetailItem}>
                <span style={styles.orderLabel}>TP</span>
                <span style={styles.orderValue}>{order.takeProfit || '-'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderHistory = () => {
    if (mockHistory.length === 0) {
      return (
        <div style={styles.emptyState}>
          <span style={styles.emptyText}>No trade history</span>
        </div>
      );
    }

    return (
      <div style={styles.listContainer}>
        {mockHistory.map((trade) => {
          const isProfit = trade.profit >= 0;
          const profitColor = isProfit ? theme.colors.profit : theme.colors.loss;

          return (
            <div key={trade.id} style={styles.historyCard}>
              <div style={styles.historyHeader}>
                <div style={styles.historySymbolSection}>
                  <span style={styles.historySymbol}>{trade.symbol}</span>
                  <span
                    style={{
                      ...styles.historyType,
                      color:
                        trade.type === 'buy' ? theme.colors.buy : theme.colors.sell,
                    }}
                  >
                    {trade.type.toUpperCase()}
                  </span>
                </div>
                <span style={{ ...styles.historyProfit, color: profitColor }}>
                  {isProfit ? '+' : ''}
                  {trade.profit.toFixed(2)} USD
                </span>
              </div>
              <div style={styles.historyDetails}>
                <div style={styles.historyDetailRow}>
                  <span style={styles.historyLabel}>Open</span>
                  <span style={styles.historyValue}>{trade.openPrice}</span>
                </div>
                <div style={styles.historyDetailRow}>
                  <span style={styles.historyLabel}>Close</span>
                  <span style={styles.historyValue}>{trade.closePrice}</span>
                </div>
                <div style={styles.historyDetailRow}>
                  <span style={styles.historyLabel}>Volume</span>
                  <span style={styles.historyValue}>{trade.volume}</span>
                </div>
                <div style={styles.historyDetailRow}>
                  <span style={styles.historyLabel}>Close Time</span>
                  <span style={styles.historyValue}>{trade.closeTime}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'positions':
        return renderPositions();
      case 'orders':
        return renderOrders();
      case 'history':
        return renderHistory();
      default:
        return renderPositions();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerTitle}>Trade</span>
      </div>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} tabs={tabs} />

      <div style={styles.content}>{renderContent()}</div>

      <AccountSummary summary={mockAccountSummary} />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.backgroundSecondary,
    borderBottom: `1px solid ${theme.colors.border}`,
  },
  headerTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    overflowX: 'hidden',
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    minHeight: '200px',
  },
  emptyText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
  },
  orderCard: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  orderSymbol: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  orderType: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.medium,
  },
  orderDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: theme.spacing.sm,
  },
  orderDetailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  orderLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  orderValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.medium,
  },
  historyCard: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  historyHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  historySymbolSection: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  historySymbol: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  historyType: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.medium,
    textTransform: 'uppercase',
  },
  historyProfit: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
  },
  historyDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: theme.spacing.sm,
  },
  historyDetailRow: {
    display: 'flex',
    justifyContent: 'space-between',
  },
  historyLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  historyValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.medium,
  },
};

export default TradeScreen;
