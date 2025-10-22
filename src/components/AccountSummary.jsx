import React from 'react';
import { theme } from '../styles/theme';

const AccountSummary = ({ summary }) => {
  const formatNumber = (num, decimals = 2) => {
    return num.toFixed(decimals);
  };

  const isProfit = summary.profit >= 0;
  const profitColor = isProfit ? theme.colors.profit : theme.colors.loss;

  const summaryItems = [
    { label: 'Balance', value: formatNumber(summary.balance), unit: 'USD' },
    { label: 'Equity', value: formatNumber(summary.equity), unit: 'USD' },
    {
      label: 'Profit',
      value: (isProfit ? '+' : '') + formatNumber(summary.profit),
      unit: 'USD',
      color: profitColor,
    },
    { label: 'Margin', value: formatNumber(summary.margin), unit: 'USD' },
    { label: 'Free Margin', value: formatNumber(summary.freeMargin), unit: 'USD' },
    { label: 'Margin Level', value: formatNumber(summary.marginLevel), unit: '%' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerText}>Account Summary</span>
      </div>
      <div style={styles.grid}>
        {summaryItems.map((item, index) => (
          <div key={index} style={styles.item}>
            <span style={styles.label}>{item.label}</span>
            <span
              style={{
                ...styles.value,
                color: item.color || theme.colors.textPrimary,
              }}
            >
              {item.value} {item.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderTop: `1px solid ${theme.colors.border}`,
    padding: theme.spacing.md,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  headerText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: theme.spacing.md,
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  value: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
  },
};

export default AccountSummary;
