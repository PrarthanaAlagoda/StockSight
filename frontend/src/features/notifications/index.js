
import React, { useCallback, useEffect, useState } from 'react';

import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';

import {
    ArrowLeft,
    Bell,
    Check,
    CheckCheck,
    Trash2,
    RefreshCw,
} from 'lucide-react-native';

import {
    getNotificationsByEmployee,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    removeNotification,
} from './notificationService';

// StockSight theme colours
const COLORS = {
    primary: '#155B35',
    primaryDark: '#17432E',
    primaryLight: '#EAF7EE',
    background: '#F2F7F3',
    card: '#FFFFFF',
    border: '#DCEBE0',
    unreadBorder: '#A9D7B7',
    text: '#173F2B',
    secondaryText: '#64748B',
    muted: '#94A3B8',
    delete: '#DC2626',
    deleteLight: '#FEF2F2',
};

export default function Notifications({ employeeId, onBack }) {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    const unreadCount = notifications.filter(
        (item) => item.is_read === false
    ).length;

    const loadNotifications = useCallback(async (isRefresh = false) => {
        if (!employeeId) {
            setNotifications([]);
            setLoading(false);
            return;
        }

        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const data = await getNotificationsByEmployee(employeeId);
            setNotifications(data || []);
        } catch (error) {
            console.error('Notification loading error:', error);
            Alert.alert('Error', 'Unable to load notifications.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [employeeId]);

    useEffect(() => {
        loadNotifications();
    }, [loadNotifications]);

    const handleMarkAsRead = async (notificationId) => {
        try {
            await markNotificationAsRead(notificationId);

            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notificationId
                        ? { ...item, is_read: true }
                        : item
                )
            );
        } catch (error) {
            console.error('Mark as read error:', error);
            Alert.alert('Error', 'Could not update notification.');
        }
    };

    const handleMarkAllAsRead = async () => {
        if (unreadCount === 0) return;

        try {
            setActionLoading(true);

            await markAllNotificationsAsRead(employeeId);

            setNotifications((previous) =>
                previous.map((item) => ({ ...item, is_read: true }))
            );

            Alert.alert('Success', 'All notifications marked as read.');
        } catch (error) {
            console.error('Mark all as read error:', error);
            Alert.alert('Error', 'Could not update all notifications.');
            await loadNotifications(true);
        } finally {
            setActionLoading(false);
        }
    };

    const handleDelete = (notificationId) => {
        Alert.alert(
            'Delete Notification',
            'Are you sure you want to delete this notification?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await removeNotification(notificationId);

                            setNotifications((previous) =>
                                previous.filter(
                                    (item) => item.id !== notificationId
                                )
                            );
                        } catch (error) {
                            console.error('Delete notification error:', error);
                            Alert.alert('Error', 'Could not delete notification.');
                        }
                    },
                },
            ]
        );
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return 'Date unavailable';

        const date = timestamp.toDate
            ? timestamp.toDate()
            : new Date(timestamp);

        if (Number.isNaN(date.getTime())) {
            return 'Date unavailable';
        }

        return date.toLocaleString();
    };

    const renderNotification = (item) => {
        const isUnread = item.is_read === false;

        return (
            <View
                key={item.id}
                style={[
                    styles.notificationCard,
                    isUnread && styles.unreadCard,
                ]}
            >
                <View style={styles.cardTop}>
                    <View style={styles.iconContainer}>
                        <Bell size={21} color={COLORS.primary} />
                    </View>

                    <View style={styles.notificationContent}>
                        <Text style={styles.notificationTitle}>
                            {item.title || 'Notification'}
                        </Text>

                        <Text style={styles.notificationMessage}>
                            {item.message || ''}
                        </Text>

                        <Text style={styles.dateText}>
                            {formatDate(item.created_at)}
                        </Text>

                        <Text
                            style={[
                                styles.statusText,
                                isUnread ? styles.unreadText : styles.readText,
                            ]}
                        >
                            {isUnread ? 'Unread' : 'Read'}
                        </Text>
                    </View>
                </View>

                <View style={styles.actionRow}>
                    {isUnread && (
                        <TouchableOpacity
                            style={styles.readButton}
                            onPress={() => handleMarkAsRead(item.id)}
                        >
                            <Check size={16} color={COLORS.primary} />
                            <Text style={styles.readButtonText}>
                                Mark as read
                            </Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => handleDelete(item.id)}
                    >
                        <Trash2 size={16} color={COLORS.delete} />
                        <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={onBack}
                >
                    <ArrowLeft size={22} color={COLORS.text} />
                </TouchableOpacity>

                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>Notifications</Text>
                    <Text style={styles.headerSubtitle}>
                        Stay updated on your inspections
                    </Text>
                </View>
            </View>

            {/* Unread summary */}
            <View style={styles.summaryCard}>
                <View>
                    <Text style={styles.summaryLabel}>
                        Unread Notifications
                    </Text>

                    <Text style={styles.summaryNumber}>
                        {unreadCount}
                    </Text>
                </View>

                <View style={styles.summaryIcon}>
                    <Bell size={26} color={COLORS.primary} />
                </View>
            </View>

            {/* Notifications heading */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    All Notifications
                </Text>

                <TouchableOpacity
                    onPress={() => loadNotifications(true)}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={19}
                        color={COLORS.primary}
                    />
                </TouchableOpacity>
            </View>

            {/* Mark all as read */}
            {unreadCount > 0 && (
                <TouchableOpacity
                    style={styles.markAllButton}
                    onPress={handleMarkAllAsRead}
                    disabled={actionLoading}
                >
                    {actionLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <>
                            <CheckCheck size={17} color="#FFFFFF" />
                            <Text style={styles.markAllText}>
                                Mark all as read
                            </Text>
                        </>
                    )}
                </TouchableOpacity>
            )}

            {/* Notification list */}
            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator
                        size="large"
                        color={COLORS.primary}
                    />

                    <Text style={styles.loadingText}>
                        Loading notifications...
                    </Text>
                </View>
            ) : (
                <ScrollView
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                >
                    {notifications.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Bell size={42} color={COLORS.muted} />

                            <Text style={styles.emptyTitle}>
                                No Notifications
                            </Text>

                            <Text style={styles.emptyMessage}>
                                You don't have any notifications yet.
                            </Text>
                        </View>
                    ) : (
                        notifications.map(renderNotification)
                    )}
                </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 20,
        paddingTop: 45,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 22,
    },

    backButton: {
        padding: 8,
        marginRight: 10,
    },

    headerTextContainer: {
        flex: 1,
    },

    headerTitle: {
        fontSize: 23,
        fontWeight: '700',
        color: COLORS.text,
    },

    headerSubtitle: {
        fontSize: 13,
        color: COLORS.secondaryText,
        marginTop: 3,
    },

    summaryCard: {
        backgroundColor: COLORS.primaryLight,
        borderRadius: 14,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 25,
    },

    summaryLabel: {
        fontSize: 14,
        color: COLORS.text,
    },

    summaryNumber: {
        fontSize: 30,
        fontWeight: '700',
        color: COLORS.primary,
        marginTop: 5,
    },

    summaryIcon: {
        backgroundColor: '#D7EFDF',
        padding: 13,
        borderRadius: 30,
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
    },

    markAllButton: {
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: 9,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        gap: 8,
    },

    markAllText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },

    listContent: {
        paddingBottom: 30,
    },

    notificationCard: {
        backgroundColor: COLORS.card,
        borderRadius: 12,
        padding: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    unreadCard: {
        borderColor: COLORS.unreadBorder,
        backgroundColor: '#F8FCF9',
    },

    cardTop: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },

    iconContainer: {
        backgroundColor: COLORS.primaryLight,
        padding: 10,
        borderRadius: 25,
        marginRight: 12,
    },

    notificationContent: {
        flex: 1,
    },

    notificationTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
    },

    notificationMessage: {
        fontSize: 14,
        color: COLORS.secondaryText,
        marginTop: 5,
        lineHeight: 20,
    },

    dateText: {
        fontSize: 11,
        color: COLORS.muted,
        marginTop: 8,
    },

    statusText: {
        fontSize: 12,
        fontWeight: '600',
        marginTop: 6,
    },

    unreadText: {
        color: COLORS.primary,
    },

    readText: {
        color: COLORS.secondaryText,
    },

    actionRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 12,
        gap: 18,
    },

    readButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    readButtonText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: '600',
    },

    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    deleteButtonText: {
        color: COLORS.delete,
        fontSize: 12,
        fontWeight: '600',
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    loadingText: {
        color: COLORS.secondaryText,
        marginTop: 10,
    },

    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },

    emptyTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text,
        marginTop: 15,
    },

    emptyMessage: {
        fontSize: 13,
        color: COLORS.secondaryText,
        marginTop: 6,
        textAlign: 'center',
    },
});
