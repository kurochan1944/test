import React from 'react';
import { theme } from '../styles/theme';

const TabNavigation = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div style={styles.container}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          style={{
            ...styles.tab,
            ...(activeTab === tab.id ? styles.activeTab : {}),
          }}
          onClick={() => onTabChange(tab.id)}
        >
          <span
            style={{
              ...styles.tabText,
              ...(activeTab === tab.id ? styles.activeTabText : {}),
            }}
          >
            {tab.label}
          </span>
          {activeTab === tab.id && <div style={styles.indicator} />}
        </button>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    backgroundColor: theme.colors.backgroundSecondary,
    borderBottom: `1px solid ${theme.colors.border}`,
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  tab: {
    flex: 1,
    padding: `${theme.spacing.md} ${theme.spacing.sm}`,
    position: 'relative',
    cursor: 'pointer',
    backgroundColor: 'transparent',
    border: 'none',
    outline: 'none',
  },
  tabText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.regular,
    color: theme.colors.textSecondary,
  },
  activeTab: {
    backgroundColor: 'transparent',
  },
  activeTabText: {
    color: theme.colors.tabActive,
    fontWeight: theme.fontWeight.semibold,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: theme.colors.tabActive,
  },
};

export default TabNavigation;
