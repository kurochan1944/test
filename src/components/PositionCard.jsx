import React, { useState } from 'react';
import { theme } from '../styles/theme';

const PositionCard = ({ position, onClose, onModify }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isProfit = position.profit >= 0;
  const profitColor = isProfit ? theme.colors.profit : theme.colors.loss;
  const typeColor = position.type === 'buy' ? theme.colors.buy : theme.colors.sell;

  const formatNumber = (num, decimals = 2) => {
    return num.toFixed(decimals);
  };

  const formatPrice = (price, symbol) => {
    // Most currency pairs use 5 decimals, JPY pairs use 3, Gold uses 2
    if (symbol.includes('JPY')) return formatNumber(price, 3);
    if (symbol.includes('XAU') || symbol.includes('GOLD')) return formatNumber(price, 2);
    return formatNumber(price, 5);
  };

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div style={styles.card} onClick={handleToggle}>
      {/* Header Row */}
      <div style={styles.headerRow}>
        <div style={styles.symbolSection}>
          <span style={styles.symbol}>{position.symbol}</span>
          <span style={{ ...styles.type, color: typeColor }}>
            {position.type.toUpperCase()}
          </span>
        </div>
        <div style={styles.profitSection}>
          <span style={{ ...styles.profit, color: profitColor }}>
            {isProfit ? '+' : ''}{formatNumber(position.profit)} USD
          </span>
        </div>
      </div>

      {/* Details Row */}
      <div style={styles.detailsRow}>
        <div style={styles.detailItem}>
          <span style={styles.detailLabel}>Volume</span>
          <span style={styles.detailValue}>{formatNumber(position.volume)}</span>
        </div>
        <div style={styles.detailItem}>
          <span style={styles.detailLabel}>Open Price</span>
          <span style={styles.detailValue}>
            {formatPrice(position.openPrice, position.symbol)}
          </span>
        </div>
        <div style={styles.detailItem}>
          <span style={styles.detailLabel}>Current</span>
          <span style={{ ...styles.detailValue, color: profitColor }}>
            {formatPrice(position.currentPrice, position.symbol)}
          </span>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <>
          <div style={styles.divider} />
          <div style={styles.expandedSection}>
            <div style={styles.expandedRow}>
              <div style={styles.expandedItem}>
                <span style={styles.detailLabel}>Stop Loss</span>
                <span style={styles.detailValue}>
                  {position.stopLoss ? formatPrice(position.stopLoss, position.symbol) : '-'}
                </span>
              </div>
              <div style={styles.expandedItem}>
                <span style={styles.detailLabel}>Take Profit</span>
                <span style={styles.detailValue}>
                  {position.takeProfit ? formatPrice(position.takeProfit, position.symbol) : '-'}
                </span>
              </div>
            </div>
            <div style={styles.expandedRow}>
              <div style={styles.expandedItem}>
                <span style={styles.detailLabel}>Swap</span>
                <span style={styles.detailValue}>
                  {formatNumber(position.swap)} USD
                </span>
              </div>
              <div style={styles.expandedItem}>
                <span style={styles.detailLabel}>Open Time</span>
                <span style={styles.detailValue}>{position.openTime}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={styles.actionButtons}>
              <button
                style={{ ...styles.actionButton, ...styles.modifyButton }}
                onClick={(e) => {
                  e.stopPropagation();
                  onModify && onModify(position);
                }}
              >
                Modify
              </button>
              <button
                style={{ ...styles.actionButton, ...styles.closeButton }}
                onClick={(e) => {
                  e.stopPropagation();
                  onClose && onClose(position);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    userSelect: 'none',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  symbolSection: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  symbol: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  type: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.medium,
    textTransform: 'uppercase',
    padding: '2px 6px',
    borderRadius: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  profitSection: {
    display: 'flex',
    alignItems: 'center',
  },
  profit: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
  detailsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  detailLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  detailValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.medium,
  },
  divider: {
    height: '1px',
    backgroundColor: theme.colors.border,
    margin: `${theme.spacing.md} 0`,
  },
  expandedSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
  expandedRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  expandedItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1,
  },
  actionButtons: {
    display: 'flex',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  actionButton: {
    flex: 1,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },
  modifyButton: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.textPrimary,
  },
  closeButton: {
    backgroundColor: theme.colors.loss,
    color: theme.colors.textPrimary,
  },
};

export default PositionCard;
