import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import globalStyle from '../../styles/globalStyle';
import Colors from '../../constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons';

type Task = {
  id: string;
  name: string;
  address: string;
  status: string;
  type: string;
  items: number;
  time?: string;
};

interface CardProps {
  task: Task;
  /** true → bottom me time wala part hide ho jayega (Home UI jaisa) */
  hideTime?: boolean;
}

const Card: React.FC<CardProps> = ({ task, hideTime = false }) => {
  const { name, address, status, type, items, time } = task;

  // 🔹 Dynamic status pill styles
  let statusBg = '#E5E7EB';
  let statusColor = '#374151';

  if (status === 'In Progress') {
    statusBg = '#FEF3C7';
    statusColor = '#92400E';
  } else if (status === 'Completed') {
    statusBg = '#DCFCE7';
    statusColor = '#166534';
  }

  const statusPillStyle = { backgroundColor: statusBg };
  const statusTextStyle = { color: statusColor };

  return (
    <View style={styles.card}>
      {/* 🔼 Top: name + status */}
      <View style={styles.cardTopRow}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text
            style={[globalStyle.sixteen700Text, styles.cardName]}
            numberOfLines={1}
          >
            {name}
          </Text>

          {/* Location row */}
          <View style={styles.addressRow}>
            <Icon
              name="location-outline"
              size={14}
              color="#6B7280"
              style={{ marginTop: 2, marginRight: 6 }}
            />
            <Text style={styles.addressText} numberOfLines={2}>
              {address}
            </Text>
          </View>
        </View>

        {/* Status pill */}
        <View style={[styles.statusPill, statusPillStyle]}>
          <Text style={[styles.statusText, statusTextStyle]}>{status}</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* 🔽 Bottom: items + (optional time) + type + call */}
      <View style={styles.cardBottomRow}>
        <View style={styles.metaRow}>
          {/* Items */}
          <View style={styles.metaItem}>
            <Icon name="cube-outline" size={16} color="#6B7280" />
            <View style={styles.metaTextCol}>
              <Text style={styles.metaMainText}>{items}</Text>
              <Text style={styles.metaSubText}>items</Text>
            </View>
          </View>

          {/* Time: sirf tab dikhana jab hideTime = false ho AND time diya ho */}
          {!hideTime && !!time && (
            <View style={[styles.metaItem, { marginLeft: 24 }]}>
              <Icon name="time-outline" size={16} color="#6B7280" />
              <View style={styles.metaTextCol}>
                <Text style={styles.metaMainText}>{time}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Delivery pill + call icon */}
        <View style={styles.cardBottomRight}>
          <View style={styles.typePill}>
            <Text style={styles.typeText}>{type}</Text>
          </View>
          <TouchableOpacity style={styles.callIconWrapper}>
            <Icon name="call-outline" size={16} color="#FF8A2D" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderColor: '#DCDDDE',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    shadowColor: '#0000001A',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  // TOP
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardName: {
    color: '#111827',
  },
  addressRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressText: {
    flex: 1,
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },

  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minWidth: 80,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },

  // DIVIDER
  divider: {
    height: 1,
    backgroundColor: '#DCDDDE',
    marginTop: 12,
    marginBottom: 10,
  },

  // BOTTOM
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaTextCol: {
    marginLeft: 6,
  },
  metaMainText: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '500',
  },
  metaSubText: {
    fontSize: 12,
    color: '#6B7280',
  },

  cardBottomRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typePill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFEDE0',
    marginRight: 10,
  },
  typeText: {
    fontSize: 12,
    color: '#FF8A2D',
    fontWeight: '500',
  },
  callIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFE0C2',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
